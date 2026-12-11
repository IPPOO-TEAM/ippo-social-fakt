// Prépare dist/ pour la production Cloudflare. Lancé automatiquement par
// `wrangler deploy` (champ `build.command` de wrangler.jsonc), après `pnpm run build`.
//
// La configuration de site Figma Make (.figma/make/site.json, robots.index=false)
// marque volontairement le build « noindex » pour l'aperçu publié par Make. La
// production (socialfakt.ippoo-aptdc.com) doit au contraire être indexée : on y
// retire la balise noindex, on restaure public/robots.txt (avec le sitemap) et on
// ajoute les en-têtes HTTP Cloudflare (cloudflare/_headers).
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = `${root}dist`;
const indexHtml = `${dist}/index.html`;

if (!existsSync(indexHtml)) {
  console.error('dist/index.html introuvable : lancez d’abord `pnpm run build`.');
  process.exit(1);
}

const html = readFileSync(indexHtml, 'utf8');
writeFileSync(indexHtml, html.replace(/<meta\s+name="robots"\s+content="noindex[^"]*"\s*\/?>\s*/gi, ''));
copyFileSync(`${root}public/robots.txt`, `${dist}/robots.txt`);
copyFileSync(`${root}cloudflare/_headers`, `${dist}/_headers`);

console.log('dist/ prêt pour Cloudflare : indexable, robots.txt de production, en-têtes de cache.');
