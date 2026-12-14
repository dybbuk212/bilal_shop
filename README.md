# Bilal Shop

Boutique d’épicerie en ligne pour Bilal Shop à Tanger, avec catalogue en français, prix en MAD, livraison, retrait en magasin et paiement à la livraison.

## Déploiement Cloudflare

Le guide complet est disponible dans `DEPLOIEMENT-CLOUDFLARE.md`. Le storefront utilise Cloudflare Workers/OpenNext ; le backend Medusa, PostgreSQL et Redis sont déployés séparément.

## Applications

- `backend/` : API Medusa 2.24 et administration sur le port `9000`.
- `storefront/` : boutique Next.js sur le port `8000`.
- `database/` : PostgreSQL local autonome pour le développement.
- `brand/` : logos extraits du document OMPIC fourni et visuels de la boutique.

## Démarrage local

Prérequis : Node.js 22.22 ou supérieur. Les deux applications utilisent Yarn 4, fourni dans leurs répertoires `.yarn/`.

### 1. Base de données

```bash
cd database
npm install
npm start
```

PostgreSQL écoute sur `localhost:5432` avec la base `bilal_shop`. Ce serveur autonome est réservé au développement.

### 2. Backend Medusa

Dans un second terminal :

```bash
cd backend
cp .env.template .env
# Renseigner JWT_SECRET et COOKIE_SECRET avec des valeurs aléatoires.
yarn install
npx medusa db:migrate
yarn seed
npx medusa user -e admin@bilalshop.ma -p 'remplacer-par-un-mot-de-passe'
yarn dev
```

Le seed doit être exécuté sur une base vierge : il s’arrête si la région `Maroc` existe déjà. Il crée la région, le canal de vente, les stocks, les options de livraison et le catalogue.

L’administration est disponible sur `http://localhost:9000/app`. Pour l’aperçu déjà configuré, le compte est `admin@bilalshop.ma` et le mot de passe généré se trouve dans `backend/.admin-password.local`.

### 3. Storefront Next.js

Dans un troisième terminal :

```bash
cd storefront
cp .env.template .env
# Reporter la clé publique affichée à la fin du seed.
yarn install
yarn dev
```

La boutique est disponible sur `http://localhost:8000/ma`.

## Configuration importante

- `MEDUSA_BACKEND_URL` côté storefront est l’URL joignable par le serveur Next.js.
- `NEXT_PUBLIC_MEDUSA_BACKEND_URL` est l’URL publique utilisée par le navigateur et les images.
- Le proxy `storefront/src/app/api/media/route.ts` accepte uniquement les fichiers `/static/` du backend public configuré.
- Les prix sont formatés avec la locale `fr-MA`.
- Le fournisseur Medusa `pp_system_default` est présenté comme un paiement à la livraison.

## Catalogue de démonstration

Les 18 produits, leurs prix et leurs stocks sont des données de démonstration à faire valider par Bilal Shop. Neuf produits ont un visuel généré et neuf utilisent une carte `PHOTO À VENIR`. Remplacer ces visuels et vérifier les informations avant la mise en ligne.

Des commandes de test existent dans l’administration pour valider la livraison et le retrait. Elles utilisent des adresses e-mail de test et doivent être supprimées avant la mise en ligne.

## Avant la production

- Remplacer les secrets, le mot de passe administrateur et les données de démonstration.
- Utiliser un PostgreSQL et un Redis gérés ; configurer les modules Redis de production.
- Remplacer le stockage local des fichiers par un stockage objet durable, comme S3.
- Retirer `FRAME_ANCESTORS` et `COOKIE_SAMESITE=none`, sauf si une intégration précise les exige.
- Définir des CORS limités aux domaines réels de la boutique et de l’administration.
- Faire valider les textes légaux, les prix, les stocks, les zones et les délais de livraison.
- Configurer un prestataire de paiement en ligne si le paiement par carte est souhaité.
- Sauvegarder la base et tester une commande réelle de bout en bout.

## Vérifications

```bash
cd backend
npx medusa build

cd ../storefront
yarn build
```

Pour le backend compilé, suivre le processus de déploiement Medusa : les fichiers de production se trouvent dans `backend/.medusa/server/`.
