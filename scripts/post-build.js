/**
 * Runs after `next build`, on the finished site in out/:
 *  1. copies .htaccess (redirects, caching) next to index.html
 *  2. removes the spare /404/ page
 *  3. makes smaller WebP copies of the photos and points the pages at them,
 *     so phones download a small picture and large screens a sharp one.
 * The original photos in public/ are never changed, so replacing a photo there is enough.
 */
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'out');
if (!fs.existsSync(outDir)) {
  console.error('Error: out directory does not exist.');
  process.exit(1);
}

const htaccess = path.join(__dirname, '..', 'public', '.htaccess');
if (fs.existsSync(htaccess)) fs.copyFileSync(htaccess, path.join(outDir, '.htaccess'));

// The host answers missing pages with 404.html; a second copy at /404/ would look like a real page
fs.rmSync(path.join(outDir, '404'), { recursive: true, force: true });

const WIDTHS = [480, 800, 1200, 1600];
const QUALITY = 74;

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === '_next' ? [] : htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

async function makeWebp(sharp, src) {
  const file = path.join(outDir, src);
  if (!fs.existsSync(file)) return null;
  const { width } = await sharp(file).metadata();
  const widths = [...WIDTHS.filter((w) => w < width), Math.min(width, 1920)];
  const base = src.replace(/^\/images\//, '/images/webp/').replace(/\.\w+$/, '');
  fs.mkdirSync(path.dirname(path.join(outDir, base)), { recursive: true });
  const set = [];
  for (const w of [...new Set(widths)]) {
    const url = `${base}-${w}.webp`;
    await sharp(file).resize({ width: w }).webp({ quality: QUALITY }).toFile(path.join(outDir, url));
    set.push(`${url} ${w}w`);
  }
  return set.join(', ');
}

async function optimiseImages() {
  let sharp;
  try {
    sharp = require('sharp');
  } catch {
    console.warn('sharp is not installed: pages keep the original photos. Run "npm install" to fix this.');
    return;
  }
  const files = htmlFiles(outDir);
  const pages = new Map(files.map((file) => [file, fs.readFileSync(file, 'utf8')]));
  // <img> tags that show a photo from /images/ and do not have their own srcset
  const IMG = /<img\b(?![^>]*\bsrcset=)[^>]*?\bsrc="(\/images\/(?:sbm|approvals)\/[^"?]+\.(?:jpe?g|png))(?:\?[^"]*)?"[^>]*>/gi;

  // <source> tags (the phone photo in the home hero)
  const SOURCE = /(<source\b[^>]*?\bsrcset=")(\/images\/[^"?\s]+\.(?:jpe?g|png))"/gi;

  // Next.js asks the browser to fetch the main photo early; that request must be for the same small file
  const PRELOAD = /(<link rel="preload" as="image" href="(\/images\/[^"?]+\.(?:jpe?g|png))(?:\?[^"]*)?")/gi;

  const sources = new Set();
  for (const html of pages.values()) for (const match of html.matchAll(IMG)) sources.add(match[1]);
  for (const html of pages.values()) for (const match of html.matchAll(SOURCE)) sources.add(match[2]);

  const sets = new Map();
  for (const src of sources) sets.set(src, await makeWebp(sharp, src));

  for (const [file, html] of pages) {
    let next = html.replace(IMG, (tag, src) => {
      const set = sets.get(src);
      if (!set) return tag;
      // "auto" lets the browser use the size the photo is really shown at; it only works on lazy photos
      const sizes = /loading="lazy"/.test(tag) ? 'auto, (max-width: 800px) 100vw, 50vw' : '100vw';
      return tag.replace(/<img\b/, `<img srcset="${set}" sizes="${sizes}"`);
    });
    next = next.replace(SOURCE, (tag, start, src) =>
      sets.get(src) ? `${start}${sets.get(src)}" sizes="100vw"` : tag,
    );
    next = next.replace(PRELOAD, (tag, _start, src) =>
      sets.get(src) ? `${tag} imagesrcset="${sets.get(src)}" imagesizes="100vw"` : tag,
    );
    if (next !== html) fs.writeFileSync(file, next);
  }
  console.log(`WebP photos ready: ${sets.size} photos on ${files.length} pages.`);
}

optimiseImages().catch((error) => {
  console.error(error);
  process.exit(1);
});
