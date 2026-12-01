import { normalizeProduct } from './commerce.js';

export const DEFAULT_CONTENT = {
  eyebrow: 'TONE ZONE COLLECTION',
  headline: 'El cuidado está\nen los detalles.',
  subtitle: 'Una colección de herramientas, equipo y consumibles para quienes hacen del cuidado automotriz un arte.',
};

export const LEGACY_CONTENT = {
  eyebrow: 'EQUIPA TU TALENTO.',
  headline: 'La precisión\nse elige.',
  subtitle: 'Las herramientas que transforman tu trabajo. Descubre equipo, pintura y consumibles para llevar tu taller al siguiente nivel.',
};

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const validators = {
  products: value => Array.isArray(value) && value.every(p => isObject(p) && typeof p.id === 'string' && typeof p.name === 'string'),
  cart: value => Array.isArray(value) && value.every(p => isObject(p) && typeof p.id === 'string' && Number.isInteger(p.qty) && p.qty > 0),
  favs: value => Array.isArray(value) && value.every(id => typeof id === 'string'),
  orders: value => Array.isArray(value) && value.every(order => isObject(order) && Array.isArray(order.items)),
  content: value => isObject(value) && ['eyebrow', 'headline', 'subtitle'].every(key => typeof value[key] === 'string'),
};

// Keep the existing storage namespace so a brand correction cannot reset data.
// A present current value always wins, including an intentionally empty list.
// Legacy keys stay untouched as a backup; Store persists the recovered state
// to the new keys only after hydration.
export function readStored(storage, name, fallback) {
  try {
    const source = storage ?? globalThis.localStorage;
    const current = source.getItem(`car-care-${name}-v1`);
    const raw = current === null ? source.getItem(`etapel-${name}-v1`) : current;
    if (raw === null) return fallback;
    const value = JSON.parse(raw);
    return validators[name](value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export function upgradeContent(content) {
  return Object.fromEntries(Object.entries(content).map(([key, value]) => [
    key,
    value === LEGACY_CONTENT[key] || (key === 'eyebrow' && value === 'CAR CARE. ELEVATED.')
      ? DEFAULT_CONTENT[key]
      : typeof value === 'string' ? value.replace(/\b(?:etapel|car care collection)\b/gi, 'Tone Zone Collection') : value,
  ]));
}

export function upgradeProduct(product) {
  // This seed's manufacturer was never verified. Keep every commercial edit
  // and its source URL, but require a confirmed brand before republishing it.
  if (product.id === 'ep-009' && product.sku === 'DEMO-009' && /^etapel$/i.test(product.brand || '')) {
    return normalizeProduct({
      ...product,
      brand: 'Marca por confirmar',
      published: false,
      description: product.description === 'Lijas de tecnología cerámica, solución Etapel para lijas.'
        ? 'Lijas de tecnología cerámica para preparación de superficies.' : product.description,
    });
  }
  return normalizeProduct(product);
}

// Keep import provenance and original descriptions inside the administration.
// The customer presentation must not imply an affiliation with that source.
export function storefrontProduct(product) {
  const copy = { ...product };
  for (const key of ['name', 'line', 'description']) {
    if (typeof copy[key] === 'string') {
      copy[key] = copy[key].replace(/solución\s+etapel\s+para/gi, 'para').replace(/\betapel\b/gi, 'catálogo de origen');
    }
  }
  if (/^etapel$/i.test(copy.brand || '')) copy.brand = 'Marca por confirmar';
  return copy;
}
