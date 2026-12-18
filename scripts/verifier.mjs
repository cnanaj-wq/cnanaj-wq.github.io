// Contrôle du site avant publication. Usage : node scripts/verifier.mjs
// 1. Les pages générées sont à jour avec src/data.mjs (relancer node src/build.mjs sinon).
// 2. Chaque lien et image interne pointe vers un fichier qui existe.
// 3. Aucune ressource externe chargée (scripts, styles, polices, images).
// 4. Chaque page a un titre, une description et des images avec un attribut alt.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pages = ['index.html', ...readdirSync(join(root, 'projets')).filter((f) => f.endsWith('.html')).map((f) => `projets/${f}`)];
const errors = [];

const before = Object.fromEntries(pages.map((p) => [p, readFileSync(join(root, p), 'utf8')]));
execFileSync(process.execPath, [join(root, 'src', 'build.mjs')], { stdio: 'ignore' });
for (const p of pages) {
  if (readFileSync(join(root, p), 'utf8') !== before[p]) errors.push(`${p} : page pas à jour, lancer node src/build.mjs`);
}

for (const p of pages) {
  const html = before[p];
  const dir = dirname(join(root, p));
  for (const [, attr, url] of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|#|data:)/.test(url)) {
      if (attr === 'src' && /^https?:/.test(url)) errors.push(`${p} : ressource externe ${url}`);
      continue;
    }
    const file = join(dir, url.split('#')[0].split('?')[0]);
    if (!existsSync(file)) errors.push(`${p} : lien cassé ${url}`);
  }
  for (const link of html.match(/<link [^>]*>/g) || []) {
    if (/rel="(stylesheet|preload|icon)"/.test(link) && /href="https?:/.test(link)) errors.push(`${p} : ressource externe ${link}`);
  }
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${p} : titre absent`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) errors.push(`${p} : description absente`);
  for (const img of html.match(/<img [^>]*>/g) || []) if (!/ alt="/.test(img)) errors.push(`${p} : image sans alt`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK : ${pages.length} pages contrôlées, liens internes valides, aucune ressource externe.`);
