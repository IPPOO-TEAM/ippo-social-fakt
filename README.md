# IPPOO Social-Fact

Média communautaire panafricain, ancré au Bénin : actualités, podcasts, vidéos,
radio en direct, opportunités, prix des marchés et services. Application web
mobile-first (PWA) développée dans Figma Make.

- Production : https://socialfakt.ippoo-aptdc.com
- Projet Figma : https://www.figma.com/design/KQG7aAZHwxhxF5ZrruC1Dh/SOCIAL-FAKT

## Stack

React 18 · Vite 6 · Tailwind CSS 4 · react-router 7 · motion · Supabase
auto-hébergé (Postgres + RLS + Realtime, Edge Function `make-server-506b7b3b`) ·
CinetPay (Mobile Money).

## Développement

Prérequis : Node 22 et pnpm 10 (versions fixées dans `.mise.toml`).

```bash
pnpm install
pnpm dev          # http://localhost:8443
pnpm test         # tests Vitest
pnpm run build    # build de production dans dist/
```

Le dossier `.figma/` est lu par le build (`vite.figma.config.ts`) : il doit rester versionné.

## Déploiement — Cloudflare Workers

Le site est un Worker Cloudflare en assets statiques (`wrangler.jsonc`), déployé
par **Workers Builds** à chaque push sur `main`.

| Réglage (Cloudflare → Workers → `ippo-social-fakt` → Settings → Build) | Valeur |
| --- | --- |
| Commande de build | `pnpm run build` |
| Commande de déploiement | `npx wrangler deploy` |
| Répertoire racine | `/` |

`wrangler deploy` exécute `cloudflare/postbuild.mjs`. Ce script rend la production
indexable : il retire le `noindex` destiné à l'aperçu Make et restaure
`public/robots.txt`. Il ajoute aussi les en-têtes de cache de `cloudflare/_headers`.
Les routes inconnues renvoient `index.html` (application monopage).

Déploiement manuel : `npx wrangler login`, puis `pnpm run build && npx wrangler deploy`.

## Backend Supabase

Le front n'embarque que l'URL publique et la clé `anon`, protégée par RLS. Les
secrets serveur sont définis **uniquement** dans l'environnement de l'Edge
Function (`supabase secrets set` ou conteneur `functions`), jamais dans le dépôt.
Le modèle se trouve dans `.env.example`.

| Usage | Variables |
| --- | --- |
| Base et médias | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_PUBLIC_URL` (`https://socialfaktdatabase.ippoo-aptdc.com`, pour des URLs de médias joignables par les navigateurs) |
| Back-office `/admin` | `ADMIN_EMAILS`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` |
| Paiements | `CINETPAY_API_KEY`, `CINETPAY_SITE_ID`, `CINETPAY_SECRET_KEY` |
| Notifications push | `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` |
| Divers | `APP_URL`, `ALLOWED_ORIGINS`, `CRON_SECRET`, `SENTRY_DSN` |

Les migrations SQL se trouvent dans `supabase/migrations/`.

## Sécurité

Ce dépôt est **public**. Ne versionnez jamais de secret : fichiers `.env`, dumps
d'environnement, jetons d'accès, sorties `docker ps`. Le `.gitignore` les exclut ;
vérifiez `git status` avant chaque commit.
