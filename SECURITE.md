# Sécurité de Bilal Shop

## Résultat

Le 15 décembre 2026, la commande suivante se termine avec le code 0 et aucun avis :

```bash
yarn npm audit --recursive --all --no-deprecations
```

Le lockfile Yarn commun couvre le backend, le storefront et la base PostgreSQL locale.

## Corrections appliquées

- Versions minimales corrigées pour Lodash, qs, webpack, PostCSS, Babel, React, ESLint et Jest.
- Résolutions ciblées pour les dépendances transitives `ajv`, `postcss`, `tar`, `terser`, `glob` et `minimatch`.
- Suppression des outils inutilisés `rclone.js` et `yalc`, qui introduisaient des dépendances vulnérables.
- Suppression des valeurs de secours `supersecret` : Medusa exige maintenant `JWT_SECRET` et `COOKIE_SECRET`.
- Suppression du mot de passe PostgreSQL par défaut : `PGPASSWORD` est obligatoire et le mot de passe n’est plus écrit dans les logs.
- Les fichiers `.env` locaux, les mots de passe et les données PostgreSQL sont exclus du dépôt et du ZIP. Seul `storefront/.env.production` est inclus : il contient exclusivement les valeurs publiques de l’aperçu, sans clé Medusa ni secret.
- Suppression complète de la route `/api/media` signalée par CodeQL : le serveur ne construit plus de requête sortante à partir d’une URL fournie par le visiteur.
- Uploads `/api/images` protégés par un secret Bearer, limités à 5 Mio et aux signatures JPEG, PNG et WebP.
- Requêtes D1 paramétrées, validation UUID, en-tête `nosniff` et nettoyage R2/D1 après un échec d’indexation.
- Le mode `STOREFRONT_INFRASTRUCTURE_ONLY=true` permet un aperçu sans fabriquer de clé publishable Medusa.

## Alertes GitHub Dependabot

Les compteurs GitHub peuvent contenir plusieurs alertes pour une même dépendance et des avis déjà corrigés dans le nouveau lockfile. Après avoir remplacé le contenu du dépôt par cet export et poussé la branche, Dependabot doit analyser le nouveau `yarn.lock` racine. Les alertes corrigées se ferment normalement après cette analyse ; les anciens lockfiles `backend/yarn.lock` et `storefront/yarn.lock` ne doivent pas être restaurés.

Des avis de dépréciation npm peuvent subsister dans des dépendances Medusa ou OpenNext. Ils signalent des paquets non maintenus, pas nécessairement des vulnérabilités exploitables, et ne font pas échouer la commande de sécurité ci-dessus.

## Vérifications effectuées

- Build backend Medusa réussi.
- Build OpenNext Cloudflare réussi depuis la racine du monorepo en mode aperçu, sans clé Medusa.
- ESLint : aucune erreur.
- TypeScript strict ciblé sur le helper et les trois routes Cloudflare : aucune erreur.
- Audit npm récursif de sécurité : aucun avis.
