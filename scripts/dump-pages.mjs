import fs from 'node:fs';

const raw = JSON.parse(fs.readFileSync('homehn-web/src/data/content.json', 'utf8'));

function dumpPage(slug) {
  const p = raw.entries.find(e => e.slug === slug);
  if (!p) return;
  const content = Array.isArray(p.content) ? p.content.join('\n') : p.content;
  console.log(`\n=================== ${slug.toUpperCase()} ===================`);
  
  // Extract headings and paragraphs
  const matches = content.match(/<(h[1-6]|p|li|th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi) || [];
  for (const m of matches.slice(0, 30)) {
    const clean = m.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (clean) console.log(clean);
  }
}

dumpPage('ve-chung-toi');
dumpPage('tuyen-dung');
dumpPage('dich-vu');

