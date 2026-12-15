# Déploiement de Bilal Shop avec Cloudflare

## Architecture

- `storefront/` : Next.js 15.5 déployé sur **Cloudflare Workers** avec OpenNext.
- `backend/` : Medusa 2.24 déployé séparément sur Medusa Cloud, Railway, Render ou un VPS Node.js.
- PostgreSQL et Redis : services managés, hors Cloudflare Workers.
- Domaines proposés : `bilalshop.ma` pour la boutique et `api.bilalshop.ma` pour Medusa.

Medusa et PostgreSQL ne doivent pas être déployés dans le Worker du storefront. Cloudflare sert le frontend et peut aussi proxyfier l’API, mais le serveur Medusa reste une application Node.js distincte. La base D1 sert uniquement au cache de tags OpenNext ; elle ne stocke pas les produits, clients ou commandes de Medusa.

## 1. Préparer le backend Medusa

1. Créer une base PostgreSQL et une instance Redis de production.
2. Copier `backend/.env.production.example` vers `backend/.env.production` sur le serveur, puis remplacer tous les champs.
3. Utiliser des secrets longs et différents pour `JWT_SECRET` et `COOKIE_SECRET`.
4. Vérifier les origines CORS, sans espace ni slash final :

```env
STORE_CORS=https://bilalshop.ma,https://www.bilalshop.ma
ADMIN_CORS=https://api.bilalshop.ma
AUTH_CORS=https://api.bilalshop.ma,https://bilalshop.ma,https://www.bilalshop.ma
```

Pour un staging, ajouter uniquement son origine exacte, par exemple `https://staging.bilalshop.ma`. Ne pas utiliser `https://pages.dev` ou un wildcard : cela ne couvre pas les sous-domaines de preview et élargit inutilement les origines.

5. Installer, compiler et migrer :

```bash
corepack enable
yarn install --immutable
yarn build:backend
yarn workspace @bilal-shop/backend predeploy
```

6. Démarrer depuis le build standalone :

```bash
cd backend/.medusa/server
npm install
npm run start
```

Le fournisseur doit exécuter aussi le worker Medusa si des jobs ou subscribers sont ajoutés. L’administration sera disponible sur `https://api.bilalshop.ma/app`.

### Catalogue et clé publishable

Sur une base vierge uniquement :

```bash
yarn seed
yarn workspace @bilal-shop/backend exec medusa user -e admin@bilalshop.ma -p 'remplacer-par-un-mot-de-passe-fort'
```

Le seed crée le canal de vente, la région Maroc et une clé `pk_...` déjà liée au canal. Sur une base existante, vérifier dans **Settings → Publishable API Keys** que la clé de production est associée au canal **Bilal Shop Maroc**. Ne jamais relancer le seed sur une base déjà initialisée.

Les images locales ne sont pas un stockage de production durable. Utiliser un disque persistant ou configurer un provider S3 compatible, notamment Cloudflare R2, avant la mise en ligne.

## 2. Préparer Cloudflare Workers

Prérequis : Node.js 22.22 ou supérieur et un compte Cloudflare.

```bash
corepack enable
yarn install --immutable
yarn workspace @bilal-shop/storefront exec wrangler login
yarn workspace @bilal-shop/storefront exec wrangler r2 bucket create bilal-shop-next-cache
yarn workspace @bilal-shop/storefront exec wrangler d1 create bilal-shop-storefront
```

La commande D1 affiche un `database_id`. Le reporter dans `storefront/wrangler.jsonc`. Pour le compte actuel, la base `bilal-shop-storefront` et son identifiant sont déjà configurés avec le binding `NEXT_TAG_CACHE_D1`. Ne créez pas de binding `DB` ni de `schema.sql` : OpenNext initialise lui-même les tables nécessaires pendant `deploy` ou `preview`.

Les bindings suivants sont déjà configurés :

- R2 `NEXT_INC_CACHE_R2_BUCKET` : cache ISR et données Next.js.
- D1 `NEXT_TAG_CACHE_D1` : invalidation avec `revalidateTag`.
- Durable Object `NEXT_CACHE_DO_QUEUE` : file de revalidation.
- `WORKER_SELF_REFERENCE` : appels internes du Worker.

OpenNext initialise la table D1 et remplit les caches pendant `deploy` ou `preview`.

## 3. Variables du storefront

Utiliser `storefront/.env.cloudflare.example` comme référence. Si **Build variables** affiche **None**, le build échouera notamment sur `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`. Dans Cloudflare, configurer les variables à deux endroits :

- **Build variables and secrets** : nécessaires au build et à l’inlining des variables `NEXT_PUBLIC_...`.
- **Runtime environment variables** : nécessaires à l’exécution du Worker.

```env
MEDUSA_BACKEND_URL=https://api.bilalshop.ma
NEXT_PUBLIC_MEDUSA_BACKEND_URL=https://api.bilalshop.ma
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=pk_cle_de_production
NEXT_PUBLIC_BASE_URL=https://bilalshop.ma
NEXT_PUBLIC_DEFAULT_REGION=ma
NEXT_PUBLIC_IMAGE_UNOPTIMIZED=true
REVALIDATE_SECRET=secret_long_et_aleatoire
```

`REVALIDATE_SECRET` doit être créé comme secret. La clé publishable `pk_...` est publique par nature, mais doit être limitée au bon Sales Channel. Les clés Stripe éventuelles restent vides tant que le paiement en ligne n’est pas configuré.

Pour un build local de production, copier le template vers `.env.production`, renseigner les valeurs, puis ne pas committer ce fichier.

## 4. Tester et déployer

Build Next.js classique :

```bash
yarn build:storefront
```

Build du bundle Cloudflare :

```bash
yarn cloudflare:build
```

### Correctif Sharp inclus

Le patch `.yarn/patches/@opennextjs-cloudflare-npm-1.21.0-d526b642fd.patch` ajoute `sharp` aux dépendances externes du serveur OpenNext. Il évite l’échec de résolution de Sharp pendant le bundling du Worker. Il est déjà référencé dans `storefront/package.json` et le `yarn.lock` racine, puis appliqué automatiquement par `yarn install --immutable`.

Conserver les dossiers `.yarn/releases/` et `.yarn/patches/` lors de l’import du ZIP ou du dépôt. Le `.gitignore` racine contient les exceptions nécessaires.

Preview locale dans le runtime Workers :

```bash
cp storefront/.dev.vars.example storefront/.dev.vars
yarn cloudflare:preview
```

Déploiement :

```bash
yarn cloudflare:deploy
```

Le script utilise `--keep-vars` pour conserver les variables configurées dans le dashboard. Associer ensuite le domaine `bilalshop.ma` au Worker dans Cloudflare. Ajouter `www.bilalshop.ma` avec une redirection vers le domaine principal.

### Workers Builds avec GitHub

Pour l’écran **Set up your application**, laisser **Root directory** vide afin que Cloudflare installe le lockfile Yarn racine. Utiliser exactement :

```text
Project name: bilal-shop-storefront
Build command: yarn cloudflare:build
Deploy command: yarn cloudflare:deploy:only
Preview command: yarn workspace @bilal-shop/storefront exec wrangler preview
```

Le script de déploiement `cloudflare:deploy:only` ne relance pas le build déjà exécuté par Cloudflare. Les commandes de workspace démarrent dans `storefront/` : le fichier `open-next.config.ts` y est donc correctement détecté. Ne pas utiliser `npx @opennextjs/cloudflare build` à la racine du monorepo.

Les **Build variables and secrets** sont nécessaires au build. Ajouter aussi les variables d’exécution dans **Settings → Variables & Secrets** après la création du Worker.

## 5. Règles réseau et cache

### API Medusa derrière le proxy Cloudflare

- Transmettre `x-publishable-api-key`, `authorization`, `content-type` et les cookies sans modification.
- Laisser Medusa répondre aux requêtes `OPTIONS` de preflight CORS.
- Exiger HTTPS sur la boutique et l’API.
- Ne pas activer de règle **Cache Everything** sur l’API.

Créer une règle **Bypass cache** pour les chemins suivants de `api.bilalshop.ma` :

```text
/store/carts*
/store/customers*
/store/orders*
/store/payment*
/auth/*
/admin/*
/app/*
```

Les autres réponses `/store/*` doivent conserver le comportement dynamique par défaut, sauf règle de cache explicitement testée. Les fichiers `/static/*` peuvent être mis en cache s’ils sont servis par un stockage persistant.

### Storefront

Ne pas forcer la mise en cache CDN du HTML de ces parcours :

```text
/ma/cart*
/ma/checkout*
/ma/account*
/ma/order*
/api/*
```

Le fichier `public/_headers` met uniquement en cache les assets statiques et les images publiques du frontend.

## 6. Tests avant ouverture

Remplacer `PK_PRODUCTION` par la clé réelle :

```bash
curl -i -X OPTIONS 'https://api.bilalshop.ma/store/products' \
  -H 'Origin: https://bilalshop.ma' \
  -H 'Access-Control-Request-Method: GET' \
  -H 'Access-Control-Request-Headers: x-publishable-api-key'

curl -i 'https://api.bilalshop.ma/store/products?region_id=REGION_MAROC' \
  -H 'Origin: https://bilalshop.ma' \
  -H 'x-publishable-api-key: PK_PRODUCTION'
```

Vérifier :

- `access-control-allow-origin: https://bilalshop.ma` ;
- `access-control-allow-headers` contient `x-publishable-api-key` ;
- la réponse catalogue est HTTP 200 et non vide ;
- les réponses panier/compte ne présentent jamais `CF-Cache-Status: HIT` ;
- les cookies de session sont `Secure` et conservés après connexion ;
- une commande de test fonctionne en livraison et en retrait.

## 7. TVA, B2B et factures

Le seed actuel active les prix TTC pour la région Maroc. Les taux de TVA 7 %, 10 % et 20 %, les grilles B2B et la génération de factures PDF ne sont pas activés automatiquement par ce package. Ils demandent le catalogue réel, les règles fiscales validées et les identifiants légaux de Bilal Shop (ICE, IF, RC, TP). Ne pas utiliser les valeurs `000000...` des exemples en production.

## Références officielles

- OpenNext Cloudflare : https://opennext.js.org/cloudflare/get-started
- Cache OpenNext : https://opennext.js.org/cloudflare/caching
- Variables OpenNext : https://opennext.js.org/cloudflare/howtos/env-vars
- Déploiement Medusa : https://docs.medusajs.com/learn/deployment/general
- Règles de cache Cloudflare : https://developers.cloudflare.com/cache/how-to/cache-rules/
