import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_CONTENT, LEGACY_CONTENT, readStored, upgradeContent, upgradeProduct, storefrontProduct } from '../src/storage.js';

const storage = data => ({
  getItem: key => Object.hasOwn(data, key) ? data[key] : null,
});

test('All five legacy datasets are recovered without changing their backup', () => {
  const samples = {
    products: [{id: 'custom', name: 'Mi producto', price: 231.45, source: 'original'}],
    cart: [{id: 'custom', qty: 2}],
    favs: ['custom'],
    orders: [{id: 'DEMO-previous', items: [{name: 'Mi producto', qty: 2}], total: 462.9}],
    content: {...LEGACY_CONTENT, headline: 'Mi portada personalizada'},
  };
  const data = Object.fromEntries(Object.entries(samples).map(([name, value]) => [`etapel-${name}-v1`, JSON.stringify(value)]));
  const before = {...data};
  for (const [name, value] of Object.entries(samples)) assert.deepEqual(readStored(storage(data), name, null), value);
  assert.deepEqual(data, before);
});

test('New values always win, including empty carts, favorites, products and orders', () => {
  for (const name of ['cart', 'favs', 'products', 'orders']) {
    const data = {[`car-care-${name}-v1`]: '[]', [`etapel-${name}-v1`]: '["legacy"]'};
    assert.deepEqual(readStored(storage(data), name, null), []);
  }
  const custom = {...DEFAULT_CONTENT, headline: 'Nueva portada'};
  assert.deepEqual(readStored(storage({'car-care-content-v1': JSON.stringify(custom), 'etapel-content-v1': JSON.stringify(LEGACY_CONTENT)}), 'content', null), custom);
});

test('Broken or inaccessible storage cannot crash the storefront or revive older data', () => {
  const fallback = [{id: 'seed', name: 'Seed'}];
  for (const raw of ['{broken', 'null', '{}', '[null]']) {
    assert.deepEqual(readStored(storage({'car-care-products-v1': raw, 'etapel-products-v1': '[{"id":"old","name":"Old"}]'}), 'products', fallback), fallback);
  }
  assert.deepEqual(readStored({getItem() {throw new Error('Blocked');}}, 'products', fallback), fallback);
});

test('Default cover fields change individually while custom copy survives', () => {
  assert.deepEqual(upgradeContent(LEGACY_CONTENT), DEFAULT_CONTENT);
  assert.deepEqual(upgradeContent({...LEGACY_CONTENT, headline: 'Mi taller\nMi selección'}), {...DEFAULT_CONTENT, headline: 'Mi taller\nMi selección'});
  assert.equal(upgradeContent({...DEFAULT_CONTENT, subtitle: 'Selección Etapel para mi taller.'}).subtitle, 'Selección Tone Zone Collection para mi taller.');
});

test('Brand correction upgrades the previous cover without replacing current browser data', () => {
  const previous = {...DEFAULT_CONTENT, eyebrow: 'CAR CARE. ELEVATED.', headline: 'Mi portada personalizada', subtitle: 'Mi selección Car Care Collection.'};
  assert.deepEqual(upgradeContent(previous), {...previous, eyebrow: DEFAULT_CONTENT.eyebrow, subtitle: 'Mi selección Tone Zone Collection.'});
  const products = [{id: 'custom', name: 'Producto personalizado', price: 876.54}];
  const data = {'car-care-products-v1': JSON.stringify(products), 'etapel-products-v1': JSON.stringify([{id: 'legacy', name: 'Old'}])};
  assert.deepEqual(readStored(storage(data), 'products', []), products);
});

test('Unverified seed preserves price, stock, image and provenance; corrected manufacturers survive', () => {
  const product = {id: 'ep-009', sku: 'DEMO-009', name: 'Lijas', brand: 'ETAPEL', published: true, price: 991.25, stock: 13, image: '/assets/custom.webp', source: 'legacy-source', description: 'Texto personalizado'};
  const migrated = upgradeProduct(product);
  assert.equal(migrated.brand, 'Marca por confirmar');
  assert.equal(migrated.published, false);
  for (const key of ['price', 'stock', 'image', 'source', 'description']) assert.equal(migrated[key], product[key]);
  const corrected = {...product, brand: 'Fabricante verificado'};
  assert.equal(upgradeProduct(corrected).brand, corrected.brand);
  assert.equal(upgradeProduct(corrected).published, true);
});

test('Customer presentation removes source branding without mutating admin data', () => {
  const imported = {id: 'import-1', brand: 'ETAPEL', name: 'Lijas', description: 'Lijas, solución Etapel para lijas.', source: 'https://etapelv1-2.vercel.app/producto'};
  const customer = storefrontProduct(imported);
  assert.equal(customer.brand, 'Marca por confirmar');
  assert.equal(customer.description, 'Lijas, para lijas.');
  assert.equal(imported.brand, 'ETAPEL');
  assert.equal(customer.source, imported.source);
});
