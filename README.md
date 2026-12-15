# Bilal Shop

Monorepo Yarn pour la boutique d’épicerie Bilal Shop à Tanger : catalogue en français, prix en MAD, livraison, retrait en magasin et paiement à la livraison.

## Structure

- `backend/` : API Medusa 2.24 et administration sur le port `9000`.
- `storefront/` : boutique Next.js sur le port `8000`, API images D1/R2/Vectorize et configuration Workers.
- `database/` : PostgreSQL local autonome pour le développement.
- `brand/` : logos et visuels de la boutique.
- `package.json` : workspaces et commandes communes.
- `yarn.lock` : lockfile unique pour les trois applications.

## Installation

Prérequis : Node.js 22.22 ou supérieur et Corepack.

```bash
corepack enable
yarn install --immutable
```

Ne lancez pas d’installation npm ou Yarn séparée dans les workspaces.

## Démarrage local

### 1. Base de données

```bash
cp database/.env.example database/.env
# Remplacer PGPASSWORD par un secret local d’au moins 16 caractères.
yarn dev:database
```

Le mot de passe n’a pas de valeur par défaut et n’est jamais affiché dans les logs. Conservez le même `database/.env` entre les redémarrages.

### 2. Backend Medusa

Dans un second terminal :

```bash
cp backend/.env.template backend/.env
# Renseigner DATABASE_URL avec le même mot de passe, JWT_SECRET et COOKIE_SECRET.
yarn workspace @bilal-shop/backend exec medusa db:migrate
yarn seed
yarn workspace @bilal-shop/backend exec medusa user -e admin@bilalshop.ma -p 'remplacer-par-un-mot-de-passe'
yarn dev:backend
```

Le seed doit être exécuté sur une base vierge : il s’arrête si la région `Maroc` existe déjà. Il crée la région, le canal de vente, les stocks, les options de livraison et le catalogue.

L’administration est disponible sur `http://localhost:9000/app`.

### 3. Storefront Next.js

Dans un troisième terminal :

```bash
cp storefront/.env.template storefront/.env
# Reporter la clé publique affichée à la fin du seed.
yarn dev:storefront
```

La boutique est disponible sur `http://localhost:8000/ma`.

## Cloudflare Workers

Le guide complet est disponible dans `DEPLOIEMENT-CLOUDFLARE.md`. Le storefront utilise Cloudflare Workers/OpenNext ; Medusa, PostgreSQL et Redis sont déployés séparément.

Deux modes sont disponibles :

- `STOREFRONT_INFRASTRUCTURE_ONLY=true` : aperçu sur `https://bilal-shop-storefront.jkharchafi.workers.dev`, sans clé ni backend Medusa, avec page de statut et API images. Les valeurs publiques sont déjà dans `storefront/.env.production`, donc le build fonctionne sans variable de build dans le dashboard.
- `STOREFRONT_INFRASTRUCTURE_ONLY=false` : boutique complète avec le backend Medusa HTTPS et sa vraie clé publishable.

Les bindings `DB`, `IMAGE_BUCKET`, `VECTORIZE` et `AI` permettent de téléverser une image, stocker ses métadonnées dans D1, ses octets dans R2 et son embedding dans Vectorize. L’upload exige le secret Bearer `IMAGES_UPLOAD_TOKEN`.

Pour **Workers Builds avec GitHub**, laisser **Root directory** vide et utiliser :

```text
Project name: bilal-shop-storefront
Build command: yarn cloudflare:build
Deploy command: yarn cloudflare:deploy:only
Preview command: yarn workspace @bilal-shop/storefront exec wrangler preview
```

Ces commandes exécutent OpenNext dans `storefront/`, où se trouvent `open-next.config.ts` et `wrangler.jsonc`. La base D1 `bilal-shop-storefront` est liée avec `NEXT_TAG_CACHE_D1` pour le cache Next.js ; `bilal-shop-db` contient uniquement les métadonnées des images. Aucune de ces bases ne remplace le PostgreSQL de Medusa.

## Configuration importante

- `MEDUSA_BACKEND_URL` côté storefront est l’URL joignable par le serveur Next.js.
- `NEXT_PUBLIC_MEDUSA_BACKEND_URL` est l’URL publique utilisée par le navigateur et les images en mode boutique complète.
- `IMAGES_UPLOAD_TOKEN` est obligatoire pour `POST /api/images` ; les lectures et recherches sont publiques.
- `storefront/schema.sql` s’applique à `bilal-shop-db` avec Wrangler, comme indiqué dans le guide Cloudflare.
- Les images Medusa sont chargées directement depuis leur URL publique ; aucun proxy serveur ne relaie une URL fournie par le visiteur.
- Les prix sont formatés avec la locale `fr-MA`.
- Le fournisseur Medusa `pp_system_default` est présenté comme un paiement à la livraison.

## Catalogue de démonstration

Les 18 produits, leurs prix et leurs stocks sont des données de démonstration à faire valider par Bilal Shop. Neuf produits ont un visuel généré et neuf utilisent une carte `PHOTO À VENIR`. Remplacer ces visuels et vérifier les informations avant la mise en ligne.

Des commandes de test existent dans l’administration pour valider la livraison et le retrait. Elles utilisent des adresses e-mail de test et doivent être supprimées avant la mise en ligne.

## Sécurité

```bash
yarn audit
```

L’audit récursif npm ne remonte aucune vulnérabilité connue après installation du lockfile. Voir `SECURITE.md` pour les corrections et la resynchronisation des alertes Dependabot.

## Avant la production

- Remplacer les secrets, le mot de passe administrateur et les données de démonstration.
- Créer `IMAGES_UPLOAD_TOKEN` et `REVALIDATE_SECRET` comme secrets Cloudflare distincts.
- Utiliser un PostgreSQL et un Redis gérés ; configurer les modules Redis de production.
- Remplacer le stockage local des fichiers par un stockage objet durable, comme S3 ou Cloudflare R2.
- Retirer `FRAME_ANCESTORS` et `COOKIE_SAMESITE=none`, sauf si une intégration précise les exige.
- Définir des CORS limités aux domaines réels de la boutique et de l’administration.
- Faire valider les textes légaux, les prix, les stocks, les zones et les délais de livraison.
- Configurer un prestataire de paiement en ligne si le paiement par carte est souhaité.
- Sauvegarder la base et tester une commande réelle de bout en bout.

## Vérifications

```bash
yarn build:backend
yarn build:storefront
yarn cloudflare:build
yarn workspace @bilal-shop/storefront lint
yarn audit
```
