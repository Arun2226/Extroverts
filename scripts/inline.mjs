/**
 * Bundles `dist/` into one self-contained HTML file.
 *
 * Vite already produces a static build; this squashes the JS, the Tailwind CSS
 * and the latin font subsets into a single document so the demo can be opened
 * by double-clicking, with no server and no network.
 *
 *   npm run build && npm run bundle
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';
const OUT = 'extroverts-signup-demo.html';

let html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

/* ---------- CSS: keep latin fonts only, inline them as data URIs ---------- */

const cssHref = html.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/);
const cssPath = path.join(DIST, cssHref[1].replace(/^\.?\//, ''));
const cssDir = path.dirname(cssPath); // font urls are relative to the stylesheet
let css = fs.readFileSync(cssPath, 'utf8');

const DROP_SUBSETS = /devanagari|cyrillic|latin-ext/;
let dropped = 0;

css = css.replace(/@font-face\{[^}]*\}/g, (block) => {
  if (DROP_SUBSETS.test(block)) {
    dropped += 1;
    return '';
  }
  // prefer woff2, discard the legacy woff source
  return block.replace(/,\s*url\([^)]*\.woff\)\s*format\("woff"\)/g, '');
});

let inlined = 0;
css = css.replace(/url\(([^)]*\.woff2)\)/g, (_, url) => {
  const file = path.resolve(cssDir, url.replace(/["']/g, ''));
  if (!fs.existsSync(file)) return `url(${url})`;
  inlined += 1;
  return `url(data:font/woff2;base64,${fs.readFileSync(file).toString('base64')})`;
});

/* ---------- JS ---------- */

const jsSrc = html.match(/<script[^>]+src="([^"]+\.js)"[^>]*><\/script>/);
const js = fs.readFileSync(path.join(DIST, jsSrc[1].replace(/^\.?\//, '')), 'utf8');

/* ---------- stitch ---------- */

// Replacement values are passed as functions: minified bundles are full of `$`,
// which String.replace would otherwise treat as $&, $` and $' patterns.
html = html
  .replace(cssHref[0], () => `<style>${css}</style>`)
  // an unescaped </script> inside a string literal would close the tag early
  .replace(jsSrc[0], () => `<script type="module">${js.replace(/<\/script>/gi, '<\\/script>')}</script>`)
  // the preload points at a file that no longer ships alongside the html
  .replace(/<link[^>]+rel="modulepreload"[^>]*>/g, '');

fs.writeFileSync(OUT, html);

const kb = (n) => `${(n / 1024).toFixed(0)} kB`;
console.log(`${OUT} — ${kb(Buffer.byteLength(html))}`);
console.log(`  ${inlined} font files inlined, ${dropped} non-latin @font-face blocks dropped`);
