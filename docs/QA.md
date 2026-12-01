# Vérifications de la maquette

Effectuées le 3 novembre 2026 (Mexique).

- Installation des dépendances et build statique Astro réussis.
- Inspection en navigateur desktop : accueil, images, catalogue et administration.
- Inspection responsive dans un cadre de 390 px : composition mobile, navigation et catalogue.
- Pas d'image cassée détectée dans la page d'accueil desktop.
- Ajout SATA jet X, passage à deux unités : 16 900 × 2 = 33 800 MXN.
- Checkout de démonstration avec méthode SPEI : confirmation et création locale, sans appel à une passerelle.
- Édition prix/stock SATA jet X : 17 100 MXN et 8 unités retrouvés dans la table admin.
- Import SATAgraph 4 : sélection, révision, création en brouillon, prix absent et stock 0.
- Édition du brouillon et publication : SATAgraph 4 retrouvé par recherche dans la boutique avec prix de test 4 900 MXN.

Les changements de QA ont été faits dans le navigateur de prévisualisation et ne modifient pas le catalogue initial livré. Les résultats ne prouvent pas le fonctionnement d'une API Railway, d'un paiement, de la facturation ou d'une logistique : ces intégrations ne sont pas présentes dans la maquette.

## Mise à jour admin — 4 novembre 2026 (UTC)

- Sélecteur client/admin permanent vérifié dans les deux vues.
- Parcours « Probar con un producto » : modification du prix à 17 900,50 MXN, passage à `Sobre pedido` avec stock zéro et délai de 10 à 15 jours. Prix, disponibilité, délai et CTA mis à jour en direct puis retrouvés dans la fiche après enregistrement.
- Achat sur commande accepté à stock zéro.
- Passage du même produit à `No disponible` : aperçu désactivé, ancienne ligne de panier signalée et checkout bloqué.
- Mobile à 390 px : éditeur et onglet « Vista cliente en vivo », changement de délai à 5–8 jours reflété dans l'aperçu ; largeur du document 390 px sans débordement horizontal.
- Correction du style des boutons radio de disponibilité, vérifiée visuellement sur desktop et mobile.
- Cinq tests automatisés dans `tests/commerce.test.mjs` : limites de stock et commandes à stock nul ; revalidation du panier après changement ; validation de publication et brouillons ; libellés de livraison ; reprise des anciens produits sans perte ni délai inventé.
- `node --test tests/commerce.test.mjs` : 5 tests réussis. Build Astro statique réussi.

## Copie GitHub / Vercel — 9 novembre 2026 (Mexique)

- Dépôt cible : `o7digital/etapel-tienda`. Source : version 2 de Precision Store, commit Sites `1b9973466e9c9975697dc5088291006fd87ff199`.
- Code applicatif et assets conservés à l’identique ; ajout de la configuration Vercel, du script `npm test` et de Node.js 22 pour le déploiement.
- `npm test` : cinq tests réussis ; `npm run build` : build statique réussi.
- Chrome : accueil, catalogue de 12 produits, ajout au panier, éditeur de produit, import et largeur mobile de 390 px vérifiés sans erreur JavaScript.
- Les dépendances historiques de la démo sont conservées. `npm audit` signale quatre dépendances vulnérables (Astro et outils associés). Le déploiement est un export statique sans serveur Astro ni endpoint d’optimisation d’images. Une mise à niveau du framework reste à prévoir avant le passage à un backend de production.
- Le Site ChatGPT original et le site vitrine ne sont pas modifiés.

## Refonte Car Care Collection — 30 novembre 2026 (Mexique)

- Dépôt courant comparé à l’archive fournie ; `ProductEditor.jsx`, `Availability.jsx`, `commerce.js`, le catalogue source, les dépendances et la configuration Vercel sont conservés. La suppression des anciennes balises analytics reste effective.
- Association vérifiée avant modification : `o7digital/etapel-tienda`, projet `olivier-steineur/etapel-tienda` (`prj_WET6YXK6qIinykypFImLLmgLAAcV`), domaine existant `etapel-tienda.vercel.app`.
- `npm ci`, `npm test` et `npm run build` sous Node.js 22 : installation et build statique réussis, 11 tests réussis (5 commerciaux et 6 de conservation des données).
- Firefox, desktop 1440 px : header `rgb(16, 16, 16)`, logo blanc/jaune, accueil SATA sur disque jaune, catégories photographiques, section RUPES, toutes les images d’accueil chargées. Aucun contact ni lien commercial Etapel dans la vitrine ; métadonnée `noindex,nofollow` conservée.
- Recherche RUPES, catégories, filtres de marque, tri par prix, favoris et fiche produit vérifiés.
- Éditeur : prix `1 234,56 MXN` et stock 2 reflétés dans l’aperçu ; changement de disponibilité et délai `7–9 jours` visible avant enregistrement. Une plage inversée bloque la publication. Création en brouillon, modification et publication conservées ; produit indisponible bloqué à l’achat.
- Panier : quantité plafonnée au stock, augmentation/diminution, suppression et total `2 × 1 234,56 = 2 469,12 MXN` vérifiés.
- RUPES sur commande acheté à stock nul. Trois commandes fictives avec Tarjeta, SPEI et OXXO confirmées puis retrouvées dans l’admin ; délais conservés dans la commande. Aucun paiement réel.
- Import sélectif : recherche, sélection, revue et import d’une référence en brouillon avec prix absent, disponibilité désactivée et URL source préservée. Édition de la couverture et page de configuration vérifiées, puis persistance après rechargement.
- Firefox mobile 390 px : header et menu ouverts noirs, navigation lisible, catalogue, accès admin et onglet d’aperçu client fonctionnels, prix avec centavos visible. Correction du pied de page sur les petits écrans.
- Largeur globale de l’accueil vérifiée sans débordement à 320, 360, 390, 768, 1024 et 1920 px.
- Test navigateur isolé de reprise des cinq anciennes clés : produit personnalisé à `987,65 MXN`, stock 7, panier à deux unités, favori, commande et titre de couverture personnalisés préservés après rechargement. Anciennes clés inchangées ; nouveaux défauts appliqués champ par champ. Nouvelles listes vides prioritaires sur les anciennes données.
- Aucun échec JavaScript Firefox pendant les parcours. Les essais modifient uniquement le stockage de contextes de test isolés, sans changer le catalogue initial du dépôt ni les données d’Olivier.

## Correction de marque — TONE ZONE COLLECTION

Olivier confirme que la marque est **TONE ZONE COLLECTION**, selon `ToneZonelogos-1.pdf`. Cette correction remplace l’intitulé Car Care Collection de la première refonte ; les résultats historiques ci-dessus restent le journal de cette étape.

- Logos : extraction directe des 22 tracés vectoriels de la page 2 du PDF, sans police de substitution ni reconstruction des lettres. Variante blanche/jaune pour les fonds noirs, variante sombre/jaune pour les fonds clairs ; favicon issu du E jaune original. URLs des logos principaux versionnées pour rafraîchir les caches existants.
- Identité corrigée dans le header, le footer, l’accueil, les fiches, le checkout, les aides, l’administration et les métadonnées. Header et menu mobile restent noirs ; composition et fonctions de commerce inchangées.
- Les clés `car-care-*-v1` restent volontairement identiques. La correction ne réinitialise aucun produit, panier, favori ou commande. Seuls les anciens textes de marque sont actualisés ; les couvertures personnalisées restent conservées.
- `npm test` : 12 tests réussis ; `npm run build` sous Node.js 22 : export statique réussi.
- Firefox : logo et absence de débordement vérifiés à 320, 390 et 1440 px. Parcours catalogue, éditeur en direct, import, stocks, panier et trois commandes fictives Tarjeta/SPEI/OXXO réussis, sans erreur JavaScript.
