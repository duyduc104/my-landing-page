import fs from 'node:fs';

const raw = JSON.parse(fs.readFileSync('homehn-web/src/data/content.json', 'utf8'));
const pages = raw.entries.filter(e => e.type === 'page');

for (const p of pages) {
  const contentStr = Array.isArray(p.content) ? p.content.join('\n') : (p.content || '');
  console.log(`\n========================================`);
  console.log(`SLUG: ${p.slug} | TITLE: ${p.title}`);
  console.log(`EXCERPT: ${p.excerpt}`);
  const text = contentStr.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  console.log(`TEXT: ${text.slice(0, 400)}...`);
  const imgs = [...new Set(contentStr.match(/\/images\/[^\s"'<>]+\.(?:jpg|png|webp|jpeg)/gi) || [])];
  console.log(`IMAGES (${imgs.length}):`, imgs.slice(0, 6));
}

