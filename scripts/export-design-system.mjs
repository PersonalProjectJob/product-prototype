// Builds ONE standalone file, design-system.html, at the repo root.
// Entry: design-system.entry.html -> src/design-system-main.jsx -> StorefrontDesignSystem.
// The storefront bundle (index.html / dist) is not touched: Vite output goes to a cache folder.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { build } from 'vite';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const entryName = 'design-system.entry.html';
const outDir = path.join(rootDir, 'node_modules', '.cache', 'design-system-build');
// Embed the storefront's web fonts once. A cached build can be repeated offline.
const fontCache = path.join(rootDir, 'node_modules/.cache/storefront-type-v1.css');
async function loadFonts() {
  if (fs.existsSync(fontCache)) return fs.readFileSync(fontCache, 'utf8');
  const sources = [
    'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400..700&family=JetBrains+Mono:wght@400..600&display=swap',
    'https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap'
  ];
  const sheets = await Promise.all(sources.map(async url => {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36' }
    });
    if (!response.ok) throw new Error('Failed to load ' + url);
    const faces = (await response.text()).match(/@font-face\s*\{[^}]*\}/g);
    if (!faces) throw new Error('Missing font faces for ' + url);
    const rules = await Promise.all(faces.map(async face => {
      const source = face.match(/url\(['"]?([^'")]+\.woff2)/)?.[1];
      if (!source) throw new Error('No WOFF2 for ' + url);
      const file = await fetch(new URL(source, url));
      const data = Buffer.from(await file.arrayBuffer());
      if (!file.ok || data.toString('ascii', 0, 4) !== 'wOF2') throw new Error('Invalid font ' + source);
      return face.replace(/src:[^;]+;/, 'src:url(data:font/woff2;base64,' + data.toString('base64') + ') format("woff2");');
    }));
    return rules.join('\n');
  }));
  const css = sheets.join('\n');
  fs.mkdirSync(path.dirname(fontCache), { recursive: true });
  fs.writeFileSync(fontCache, css);
  return css;
}
const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

await build({
  root: rootDir,
  mode: 'production',
  publicDir: false,
  logLevel: 'warn',
  build: {
    outDir,
    emptyOutDir: true,
    chunkSizeWarningLimit: 16000,
    rollupOptions: { input: path.join(rootDir, entryName) }
  }
});

const assetsDir = path.join(outDir, 'assets');
const files = fs.readdirSync(assetsDir);
const cssFile = files.find(file => file.endsWith('.css'));
const jsFile = files.find(file => file.endsWith('.js'));
if (!cssFile || !jsFile) throw new Error(`Build assets (CSS or JS) not found in ${assetsDir}`);

const css = await loadFonts() + '\n' + fs.readFileSync(path.join(assetsDir, cssFile), 'utf8');
let js = fs.readFileSync(path.join(assetsDir, jsFile), 'utf8');
let html = fs.readFileSync(path.join(outDir, entryName), 'utf8');

// Sample content references local watch images; inline only those so file:// works without a server.
const sampleSource = fs.readFileSync(path.join(rootDir, 'src/components/common/StorefrontDesignSystem.jsx'), 'utf8');
const referenced = new Set([...sampleSource.matchAll(/watch-(\d+)\.png/g)].map(match => Number(match[1])));
const watchUris = [];
for (const index of referenced) {
  const file = path.join(rootDir, `public/figma-assets/watches/watch-${index}.png`);
  watchUris[index] = 'data:image/png;base64,' + fs.readFileSync(file).toString('base64');
}
js = js.replace(/(["'])\/figma-assets\/watches\/watch-(\d+)\.png\1/g, (match, _quote, index) =>
  watchUris[Number(index)] ? `window.__FIGMA_WATCH_IMAGES__[${index}]` : match
);

js = js.replace(/(["'])(\/figma-assets\/brands\/[\w-]+\.png)\1/g, (_, _quote, src) => {
  const file = path.join(rootDir, 'public', src);
  return JSON.stringify('data:image/png;base64,' + fs.readFileSync(file).toString('base64'));
});

// Replacer functions: minified code contains $1, $&, $' which String.replace would expand.
html = html.replace(
  new RegExp(`<link[^>]*href="[^"]*${escapeRegExp(cssFile)}"[^>]*>`, 'i'),
  () => `<style>\n${css}\n</style>`
);
html = html.replace(new RegExp(`[ \\t]*<script[^>]*src="[^"]*${escapeRegExp(jsFile)}"[^>]*></script>`, 'i'), '');
html = html.replace('</head>', () => `<script>window.__FIGMA_WATCH_IMAGES__ = ${JSON.stringify(watchUris)};</script>\n</head>`);
html = html.replace('</body>', () => `<script type="module">\n${js.replace(/<\/script/gi, '<\\/script')}\n</script>\n</body>`);

const target = path.join(rootDir, 'design-system.html');
fs.writeFileSync(target, html, 'utf8');
const sizeMb = (fs.statSync(target).size / 1024 / 1024).toFixed(2);
process.stdout.write(`Exported ${target} (${sizeMb} MB)\n`);
