# Déploiement de Bilal Shop avec Cloudflare

## Architecture

- `storefront/` : Next.js 15.5 déployé sur **Cloudflare Workers** avec OpenNext.
- `backend/` : Medusa 2.24 déployé séparément sur Medusa Cloud, Railway, Render ou un VPS Node.js.
- PostgreSQL et Redis : services managés pour Medusa, hors Cloudflare Workers.
- D1 `bilal-shop-storefront` : cache de tags OpenNext.
- D1 `bilal-shop-db` : métadonnées des images téléversées.
- R2 `bilal-shop-next-cache` : cache incrémental OpenNext.
- R2 `bilal-shop-images` : fichiers JPEG, PNG et WebP.
- Vectorize et Workers AI : recherche sémantique des images.

Medusa et PostgreSQL ne doivent pas être déployés dans le Worker du storefront. D1 ne remplace pas PostgreSQL pour les produits, clients ou commandes. Le mode aperçu permet néanmoins de tester Workers, D1, R2, Vectorize et Workers AI sans backend Medusa.

## 1. Choisir le mode de déploiement

### Aperçu infrastructure sur `workers.dev`

Utiliser `STOREFRONT_INFRASTRUCTURE_ONLY=true`. Cette configuration :

- ne demande pas `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` ;
- affiche une page de statut sur `/ma` ;
- redirige les pages publiques vers `/ma` ;
- laisse `/api/images`, `/api/images/[id]` et `/api/search` accessibles ;
- ne contacte pas Medusa pendant le build ou sur la page d’aperçu.

Le domaine de test configuré est `https://bilal-shop-storefront.jkharchafi.workers.dev`.

### Boutique complète

Utiliser `STOREFRONT_INFRASTRUCTURE_ONLY=false` et configurer un backend Medusa HTTPS ainsi qu’une vraie clé publishable `pk_...`. Ne jamais inventer cette clé : elle est créée par Medusa et liée à un canal de vente.

## 2. Préparer le backend Medusa (boutique complète uniquement)

1. Créer une base PostgreSQL et une instance Redis de production.
2. Copier `backend/.env.production.example` vers `backend/.env.production` sur le serveur, puis remplacer tous les champs.
3. Utiliser des secrets longs et différents pour `JWT_SECRET` et `COOKIE_SECRET`.
4. Vérifier les origines CORS, sans espace ni slash final :

```env
STORE_CORS=https://bilalshop.ma,https://www.bilalshop.ma
ADMIN_CORS=https://api.bilalshop.ma
AUTH_CORS=https://api.bilalshop.ma,https://bilalshop.ma,https://www.bilalshop.ma
```

Pour un staging, ajouter uniquement son origine exacte. Ne pas utiliser de wildcard.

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

L’administration sera disponible sur `https://api.bilalshop.ma/app`.

### Catalogue et clé publishable

Sur une base vierge uniquement :

```bash
yarn seed
yarn workspace @bilal-shop/backend exec medusa user -e admin@bilalshop.ma -p 'remplacer-par-un-mot-de-passe-fort'
```

Le seed crée le canal de vente, la région Maroc et une clé `pk_...` déjà liée au canal. Sur une base existante, utiliser **Settings → Publishable API Keys** et vérifier l’association au canal **Bilal Shop Maroc**. Ne jamais relancer le seed sur une base déjà initialisée.

## 3. Créer et lier les ressources Cloudflare

Prérequis : Node.js 22.22 ou supérieur, Corepack et un compte Cloudflare.

```bash
corepack enable
yarn install --immutable
yarn workspace @bilal-shop/storefront exec wrangler login
```

Les deux bases D1 et leurs identifiants sont déjà renseignés dans `storefront/wrangler.jsonc`. Créer uniquement les ressources absentes du compte :

```bash
yarn workspace @bilal-shop/storefront exec wrangler r2 bucket create bilal-shop-next-cache
yarn workspace @bilal-shop/storefront exec wrangler r2 bucket create bilal-shop-images
yarn workspace @bilal-shop/storefront exec wrangler vectorize create bilal-shop-images-index --dimensions=768 --metric=cosine
```

L’index doit utiliser **768 dimensions** et la métrique **cosine**, correspondant au modèle `@cf/baai/bge-base-en-v1.5`.

Appliquer le schéma des métadonnées, qui est idempotent :

```bash
yarn workspace @bilal-shop/storefront exec wrangler d1 execute bilal-shop-db --remote --file=./schema.sql
```

Les bindings suivants sont déjà configurés :

- `NEXT_INC_CACHE_R2_BUCKET` et `NEXT_TAG_CACHE_D1` : caches OpenNext ;
- `NEXT_CACHE_DO_QUEUE` et `WORKER_SELF_REFERENCE` : revalidation OpenNext ;
- `DB` : table `images` dans `bilal-shop-db` ;
- `IMAGE_BUCKET` : objets dans `bilal-shop-images` ;
- `VECTORIZE` : index `bilal-shop-images-index` ;
- `AI` : génération des embeddings.

OpenNext initialise sa propre table `revalidations` pendant `deploy` ou `preview`. Le schéma `storefront/schema.sql` concerne uniquement la base `bilal-shop-db`.

## 4. Configurer les variables Cloudflare

Les **Build variables and secrets** et les **Variables and Secrets** du Worker sont deux configurations distinctes. Les valeurs `NEXT_PUBLIC_*` doivent être présentes au build pour être inlinées, puis à l’exécution si le serveur les lit aussi.

### Variables pour l’aperçu sans Medusa

Le fichier public `storefront/.env.production` contient déjà ces valeurs et permet le build même lorsque **Build variables** affiche **None**. Vous pouvez les surcharger dans **Settings → Builds → Build variables and secrets** :

```env
STOREFRONT_INFRASTRUCTURE_ONLY=true
NEXT_PUBLIC_BASE_URL=https://bilal-shop-storefront.jkharchafi.workers.dev
NEXT_PUBLIC_DEFAULT_REGION=ma
NEXT_PUBLIC_IMAGE_UNOPTIMIZED=true
```

Dans **Settings → Variables and Secrets**, reprendre ces quatre variables et ajouter les deux secrets :

```env
IMAGES_UPLOAD_TOKEN=secret_long_et_aleatoire
REVALIDATE_SECRET=autre_secret_long_et_aleatoire
```

`IMAGES_UPLOAD_TOKEN` protège les uploads. Le générer localement, par exemple avec `openssl rand -hex 32`, puis le créer comme secret. Aucune clé Medusa n’est nécessaire dans ce mode.

### Variables pour la boutique complète

Passer `STOREFRONT_INFRASTRUCTURE_ONLY=false` et configurer au build et à l’exécution :

```env
MEDUSA_BACKEND_URL=https://api.bilalshop.ma
NEXT_PUBLIC_MEDUSA_BACKEND_URL=https://api.bilalshop.ma
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=pk_cle_de_production
NEXT_PUBLIC_BASE_URL=https://bilalshop.ma
NEXT_PUBLIC_DEFAULT_REGION=ma
NEXT_PUBLIC_IMAGE_UNOPTIMIZED=true
```

Conserver `IMAGES_UPLOAD_TOKEN` et `REVALIDATE_SECRET` comme secrets d’exécution. La clé publishable `pk_...` est publique par nature, mais doit être limitée au bon canal de vente.

`storefront/.env.production` est commité uniquement pour les valeurs publiques de l’aperçu. Ne jamais y ajouter `IMAGES_UPLOAD_TOKEN`, `REVALIDATE_SECRET`, des mots de passe ou des secrets Medusa. Pour la boutique complète, les variables du dashboard peuvent remplacer ces valeurs, notamment `STOREFRONT_INFRASTRUCTURE_ONLY=false`.

## 5. Tester et déployer

Build Next.js classique :

```bash
yarn build:storefront
```

Build du bundle Cloudflare depuis la racine :

```bash
yarn cloudflare:build
```

Le build n’a pas besoin d’une session Cloudflare distante. `next.config.js` désactive les bindings distants par défaut pendant l’initialisation OpenNext. Pour le développement Next.js avec les ressources distantes, après `wrangler login` :

```bash
CLOUDFLARE_REMOTE_BINDINGS=true yarn dev:storefront
```

AI et Vectorize peuvent consommer des ressources facturables. Les Durable Objects internes et Vectorize ne sont pas entièrement simulés par `next dev` ; utiliser la preview Workers pour les tests d’intégration.

### Correctif Sharp inclus

Le patch `.yarn/patches/@opennextjs-cloudflare-npm-1.21.0-d526b642fd.patch` ajoute `sharp` aux dépendances externes du serveur OpenNext. Il est référencé dans `storefront/package.json` et le `yarn.lock` racine, puis appliqué automatiquement par `yarn install --immutable`.

Conserver `.yarn/releases/` et `.yarn/patches/` lors de l’import du ZIP ou du dépôt.

### Preview et déploiement avec Wrangler

```bash
cp storefront/.dev.vars.example storefront/.dev.vars
# Renseigner les secrets locaux sans committer .dev.vars.
yarn cloudflare:preview
yarn cloudflare:deploy
```

Le script de déploiement utilise `--keep-vars` pour conserver les variables du dashboard. Les bindings ne sont actifs qu’après un déploiement qui les contient.

### Workers Builds avec GitHub

Laisser **Root directory** vide ou `/` et utiliser exactement :

```text
Project name: bilal-shop-storefront
Build command: yarn cloudflare:build
Deploy command: yarn cloudflare:deploy:only
Preview command: yarn workspace @bilal-shop/storefront exec wrangler preview
```

Le script `cloudflare:deploy:only` ne relance pas le build déjà exécuté par Cloudflare. Les commandes de workspace démarrent dans `storefront/`, où se trouvent `open-next.config.ts` et `wrangler.jsonc`. Ne pas utiliser `npx @opennextjs/cloudflare build` à la racine.

## 6. Tester les API D1, R2 et Vectorize

Après un déploiement réussi, remplacer `TOKEN` par la valeur secrète locale et fournir une image de test :

```bash
curl -i -X POST 'https://bilal-shop-storefront.jkharchafi.workers.dev/api/images' \
  -H 'Authorization: Bearer TOKEN' \
  -F 'file=@test.jpg' \
  -F 'title=T-shirt bleu' \
  -F 'description=T-shirt en coton' \
  -F 'category=vêtements'

curl -i 'https://bilal-shop-storefront.jkharchafi.workers.dev/api/search?q=t-shirt%20bleu'
```

La réponse d’upload contient `id`, `r2Key` et `url`. Tester ensuite l’image :

```bash
curl -i 'https://bilal-shop-storefront.jkharchafi.workers.dev/api/images/UUID_RETOURNE'
```

Règles appliquées par l’API :

- upload authentifié par `Authorization: Bearer ...` ;
- taille maximale de 5 Mio ;
- JPEG, PNG et WebP vérifiés par signature binaire ;
- requêtes D1 paramétrées et identifiants UUID validés ;
- nettoyage R2/D1 si l’indexation échoue.

## 7. Domaine, réseau et cache

Le domaine `workers.dev` suffit pour l’aperçu. Pour la production, associer `bilalshop.ma` au Worker et rediriger `www.bilalshop.ma` vers le domaine principal. Le domaine personnalisé n’est pas nécessaire pour tester les API.

Pour l’API Medusa derrière Cloudflare :

- exiger HTTPS et transmettre les en-têtes Medusa sans modification ;
- ne pas activer **Cache Everything** sur l’API ;
- contourner le cache sur `/store/carts*`, `/store/customers*`, `/store/orders*`, `/store/payment*`, `/auth/*`, `/admin/*` et `/app/*` ;
- ne pas forcer le cache CDN du HTML sur `/ma/cart*`, `/ma/checkout*`, `/ma/account*`, `/ma/order*` et `/api/*`.

## 8. Vérifications avant ouverture

- Le build Workers est vert et le Worker possède tous les bindings.
- `/ma` répond en aperçu sans Medusa, ou le catalogue répond en mode complet.
- Les uploads sans token reçoivent HTTP 401.
- Une image valide peut être téléversée, recherchée et relue.
- Les réponses panier/compte ne présentent jamais `CF-Cache-Status: HIT`.
- Une commande de test fonctionne en livraison et en retrait en mode complet.
- Les données de démonstration et les secrets faibles ont été remplacés.

## Références officielles

- OpenNext Cloudflare : https://opennext.js.org/cloudflare/get-started
- Cache OpenNext : https://opennext.js.org/cloudflare/caching
- Variables OpenNext : https://opennext.js.org/cloudflare/howtos/env-vars
- D1 : https://developers.cloudflare.com/d1/
- R2 : https://developers.cloudflare.com/r2/
- Vectorize : https://developers.cloudflare.com/vectorize/
- Déploiement Medusa : https://docs.medusajs.com/learn/deployment/general
