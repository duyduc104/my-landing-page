// Clone nội dung từ website WordPress nguồn -> src/data/content.json  +  toàn bộ ảnh vào public/images (1 thư mục phẳng)
// Chạy:  npm run sync        (Node 18+, cần internet)     Đổi nguồn: SOURCE_URL=https://... npm run sync
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const BASE = (process.env.SOURCE_URL || 'https://xaydungcaitaohomehn.com').replace(/\/$/, '');
const HOST = new URL(BASE).hostname.replace(/^www\./, '');
const IMG_DIR = path.join('public', 'images');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', 'Accept-Language': 'vi,en;q=0.8' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const get = async (url, tries = 3) => {
  for (let i = 1; i <= tries; i++) {
    try { const r = await fetch(url, { headers: UA, redirect: 'follow' }); if (r.ok || r.status === 404 || r.status === 400) return r; } catch { /* retry */ }
    await sleep(500 * i);
  }
  return null;
};
const pool = async (items, fn, n = 6) => { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; await fn(items[k]); } })); };
const decode = s => (s || '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&hellip;/g, '…').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const strip = h => decode((h || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// ---------- Ảnh: tải về 1 thư mục phẳng public/images ----------
const imgMap = new Map(), used = new Map(), failed = [];
async function localize(url) {
  if (!url) return url;
  let u; try { u = new URL(url, BASE); } catch { return url; }
  if (!/\/wp-content\/uploads\//.test(u.pathname) || u.hostname.replace(/^www\./, '') !== HOST) return url;
  const key = u.href; if (imgMap.has(key)) return imgMap.get(key);
  const full = key.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, '$1'); // ưu tiên ảnh gốc, không phải bản thu nhỏ
  let src = full, res = full !== key ? await get(full) : null;
  if (!res || !res.ok) { src = key; res = await get(key); }
  if (!res || !res.ok) { failed.push(key); imgMap.set(key, url); return url; }
  let name = decodeURIComponent(path.basename(new URL(src).pathname)).replace(/[^\w.\-]+/g, '_');
  if (used.has(name) && used.get(name) !== src) name = `${used.size}-${name}`;
  used.set(name, src);
  await mkdir(IMG_DIR, { recursive: true });
  await writeFile(path.join(IMG_DIR, name), Buffer.from(await res.arrayBuffer()));
  imgMap.set(key, '/images/' + name); return '/images/' + name;
}
async function cleanHtml(html = '') {
  html = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\ssrc="data:image[^"]*"/g, '').replace(/\sdata-(?:lazy-)?src="([^"]*)"/g, ' src="$1"')
    .replace(/\s(?:srcset|sizes|data-srcset|data-lazy-srcset|loading)="[^"]*"/g, '')
    .split(`href="${BASE}/`).join('href="/').split(`href="https://www.${HOST}/`).join('href="/');
  const urls = [...new Set(html.match(/https?:\/\/[^"'\s),]+\/wp-content\/uploads\/[^"'\s),]+/g) || [])].sort((a, b) => b.length - a.length);
  await pool(urls, localize);
  for (const u of urls) html = html.split(u).join(imgMap.get(new URL(u).href) ?? u);
  return html;
}

// ---------- Cách 1: WordPress REST API ----------
async function getAll(type) {
  const out = [];
  for (let p = 1; ; p++) {
    const r = await get(`${BASE}/wp-json/wp/v2/${type}?per_page=100&page=${p}&_embed`);
    if (!r || !r.ok) { if (p === 1) return null; break; }
    const d = await r.json(); out.push(...d); if (d.length < 100) break;
  }
  return out;
}
async function viaRest() {
  const cats = await getAll('categories'); const posts = await getAll('posts'); const pages = await getAll('pages');
  if (!posts) return null;
  const catMap = new Map((cats || []).map(c => [c.id, { slug: c.slug, name: decode(c.name) }]));
  const out = [];
  for (const [type, list] of [['post', posts], ['page', pages || []]]) {
    for (const it of list) {
      out.push({ type, slug: it.slug, title: strip(it.title?.rendered), excerpt: strip(it.excerpt?.rendered).slice(0, 300),
        content: await cleanHtml(it.content?.rendered), date: it.date,
        image: await localize(it._embedded?.['wp:featuredmedia']?.[0]?.source_url),
        categories: (it.categories || []).map(id => catMap.get(id)).filter(Boolean) });
      process.stdout.write('.');
    }
  }
  return out;
}

// ---------- Cách 2 (dự phòng): đọc sitemap + bóc HTML từng trang ----------
async function sitemapUrls() {
  const seen = new Set(), out = [], q = [`${BASE}/sitemap_index.xml`, `${BASE}/wp-sitemap.xml`, `${BASE}/sitemap.xml`];
  while (q.length) {
    const u = q.shift(); if (seen.has(u)) continue; seen.add(u);
    const r = await get(u, 2); if (!r || !r.ok) continue;
    for (const m of (await r.text()).matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) { const l = decode(m[1]); (/\.xml(\?|$)/.test(l) ? q : out).push(l); }
  }
  return [...new Set(out)];
}
function extractBlock(html) {
  const m = /<(div|article|section)[^>]*class="[^"]*(?:entry-content|post-content|td-post-content|the-content|single-content|elementor-widget-theme-post-content)[^"]*"[^>]*>/i.exec(html);
  if (!m) return '';
  const start = m.index + m[0].length, rx = new RegExp(`<(/?)${m[1]}\\b`, 'gi'); rx.lastIndex = start;
  let depth = 1, x; while ((x = rx.exec(html))) { depth += x[1] ? -1 : 1; if (depth === 0) return html.slice(start, x.index); }
  return html.slice(start);
}
const meta = (html, prop) => decode((new RegExp(`<meta[^>]+(?:property|name)="${prop}"[^>]+content="([^"]*)"`, 'i').exec(html) || [])[1] || '');
async function viaScrape() {
  const out = [];
  for (const url of await sitemapUrls()) {
    const pth = new URL(url).pathname.replace(/\/$/, '');
    if (!pth || /^\/(category|tag|author|page|wp-)/.test(pth) || /\.(jpe?g|png|webp|gif)$/i.test(pth)) continue;
    const r = await get(url); if (!r || !r.ok) continue; const html = await r.text();
    const body = extractBlock(html); if (!body) continue;
    const cats = [...html.matchAll(/<a\b[^>]*rel="[^"]*category[^"]*"[^>]*>[^<]*<\/a>/g)].map(m => ({ slug: (/\/category\/([^/"]+)/.exec(m[0]) || [])[1], name: strip(m[0]) })).filter(c => c.slug);
    out.push({ type: cats.length ? 'post' : 'page', slug: pth.split('/').pop(),
      title: meta(html, 'og:title').replace(/\s[-|–].*$/, '') || strip((/<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html) || [])[1]),
      excerpt: meta(html, 'og:description') || meta(html, 'description'), content: await cleanHtml(body), date: meta(html, 'article:published_time') || undefined,
      image: await localize(meta(html, 'og:image')), categories: cats });
    process.stdout.write('.');
  }
  return out;
}

console.log(`Nguồn: ${BASE}`);
let entries = await viaRest(), mode = 'WordPress REST API';
if (!entries?.length) { console.log('REST API không dùng được -> chuyển sang đọc sitemap/HTML'); entries = await viaScrape(); mode = 'sitemap + HTML'; }
if (!entries?.length) { console.error('\nKHÔNG lấy được nội dung. Kiểm tra mạng/VPN, thử mở site bằng trình duyệt, rồi gửi lại log này.'); process.exit(1); }
await localize(`${BASE}/wp-content/uploads/2024/10/Logo-web.png`);
await writeFile('src/data/content.json', JSON.stringify({ syncedAt: new Date().toISOString(), entries }, null, 1));

// Tự động chuyển đổi sang src/data/content.ts với HTML xuống dòng đẹp mắt
try {
  const { execSync } = await import('node:child_process');
  execSync('node scripts/convert-content.mjs', { stdio: 'inherit' });
} catch (err) {
  console.warn('Lưu ý: Không thể chạy convert-content.mjs:', err.message);
}

console.log(`\nXong (${mode}): ${entries.filter(e => e.type === 'post').length} bài viết, ${entries.filter(e => e.type === 'page').length} trang, ${used.size} ảnh -> public/images`);
if (failed.length) console.log(`Không tải được ${failed.length} ảnh (giữ link gốc):\n` + failed.slice(0, 10).join('\n'));
