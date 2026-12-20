import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const IMAGES_DIR = path.join(ROOT, 'public', 'images');

// Build a clean, single-file self-contained preview.html with embedded CSS, JS, and optimized Base64 images
const indexHtmlPath = path.join(DIST, 'index.html');
if (!fs.existsSync(indexHtmlPath)) {
  throw new Error('dist/index.html not found. Run npm run build first.');
}

const indexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

// Locate built CSS and JS files from dist/assets
const assetsDir = path.join(DIST, 'assets');
const assetFiles = fs.readdirSync(assetsDir);
const cssFile = assetFiles.find((f) => f.endsWith('.css'));
const jsFile = assetFiles.find((f) => f.endsWith('.js'));

if (!cssFile || !jsFile) {
  throw new Error('Could not locate compiled CSS/JS bundles in dist/assets');
}

const cssContent = fs.readFileSync(path.join(assetsDir, cssFile), 'utf-8');
let jsContent = fs.readFileSync(path.join(assetsDir, jsFile), 'utf-8');

// Optimize images in-memory via Python PIL so preview.html stays crisp & lightweight (~2.5 MB)
const imgMapJson = execSync(
  `python3 - "${IMAGES_DIR}" <<'PY'
import os, sys, io, json, base64
from PIL import Image

img_dir = sys.argv[1]
out = {}
for name in sorted(os.listdir(img_dir)):
    if not name.lower().endswith(('.jpg', '.jpeg', '.png')):
        continue
    p = os.path.join(img_dir, name)
    im = Image.open(p).convert('RGB')
    max_w = 1280 if ('hero' in name or 'lab' in name) else 720
    w, h = im.size
    if w > max_w:
        im = im.resize((max_w, int(h * max_w / w)), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, format='JPEG', quality=74, optimize=True)
    b64 = base64.b64encode(buf.getvalue()).decode('ascii')
    out[f'/images/{name}'] = f'data:image/jpeg;base64,{b64}'
print(json.dumps(out))
PY`,
  { maxBuffer: 50 * 1024 * 1024, encoding: 'utf-8' }
);

const imgMap = JSON.parse(imgMapJson);

// Replace every "/images/<file>" string in the JS bundle with its inline data URI
let replacedCount = 0;
for (const [webPath, dataUri] of Object.entries(imgMap)) {
  if (jsContent.includes(webPath)) {
    jsContent = jsContent.split(webPath).join(dataUri);
    replacedCount++;
  }
}

// Safely escape closing script tags inside JS bundle
const safeJs = jsContent.replace(/<\/script>/gi, '<\\/script>');

// Assemble self-contained preview.html (use replacer functions so $& in minified JS is never expanded)
let previewHtml = indexHtml
  .replace(/<link[^>]+href="\/assets\/[^"]+\.css"[^>]*>/g, () => `<style>\n${cssContent}\n</style>`)
  .replace(
    /<script[^>]+src="\/assets\/[^"]+\.js"[^>]*><\/script>/g,
    () => `<script type="module">\n${safeJs}\n</script>`
  );

const outPath = path.join(ROOT, 'preview.html');
fs.writeFileSync(outPath, previewHtml, 'utf-8');

const sizeMb = (fs.statSync(outPath).size / (1024 * 1024)).toFixed(2);
console.log(`Built standalone preview.html (${sizeMb} MB, ${replacedCount} embedded images)`);
