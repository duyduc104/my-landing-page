import fs from 'node:fs';
import path from 'node:path';

// Đọc dữ liệu gốc từ content.json
const jsonPath = path.resolve('homehn-web/src/data/content.json');
const outputPath = path.resolve('homehn-web/src/data/content.ts');

const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const entries = raw.entries || [];

/**
 * Format chuỗi HTML để xuống dòng sạch sẽ, dễ đọc, tuân thủ HTML chuẩn
 */
function prettyHtml(html) {
  if (!html) return '';
  let str = Array.isArray(html) ? html.join('\n').trim() : String(html).trim();

  // Chuẩn hóa ngắt dòng và khoảng trắng
  str = str.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // Làm sạch các thuộc tính thừa của WordPress
  str = str.replace(/\s+(fetchpriority|decoding|sizes)="[^"]*"/gi, '');

  // 1. Gom các thẻ tiêu đề h1..h6 đơn giản thành 1 dòng (nếu bên trong không có thẻ block)
  str = str.replace(/<(h[1-6])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (match, tag, attrs, inner) => {
    const cleanInner = inner.replace(/\s+/g, ' ').trim();
    return `\n<${tag}${attrs}>${cleanInner}</${tag}>\n`;
  });

  // 2. Gom các thẻ li, th, td đơn giản thành 1 dòng
  str = str.replace(/<(li|th|td)\b([^>]*)>([\s\S]*?)<\/\1>/gi, (match, tag, attrs, inner) => {
    // Nếu bên trong không có div, p, table, ul, ol thì gom lại 1 dòng
    if (!/<(div|p|table|ul|ol)\b/i.test(inner)) {
      const cleanInner = inner.replace(/\s+/g, ' ').trim();
      return `\n<${tag}${attrs}>${cleanInner}</${tag}>\n`;
    }
    return match;
  });

  // 3. Tách các thẻ khối lớn thành dòng riêng
  const blockElements = [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'p', 'ul', 'ol', 'blockquote',
    'table', 'thead', 'tbody', 'tr',
    'section', 'article', 'figure', 'figcaption',
    'form', 'iframe', 'header', 'footer', 'div'
  ];

  for (const tag of blockElements) {
    const openTagRegex = new RegExp(`(<${tag}\\b[^>]*>)`, 'gi');
    const closeTagRegex = new RegExp(`(</${tag}>)`, 'gi');
    str = str.replace(openTagRegex, '\n$1\n');
    str = str.replace(closeTagRegex, '\n$1\n');
  }

  // 4. Thẻ tự đóng hoặc đơn (br, hr, img)
  str = str.replace(/(<(?:br|hr|img)\b[^>]*\/?>)/gi, '\n$1\n');

  // 5. Tách dòng và xử lý thụt lề
  const rawLines = str.split('\n');
  const cleanLines = [];

  for (let line of rawLines) {
    line = line.trim();
    if (!line) continue;
    cleanLines.push(line);
  }

  // 6. Tính toán thụt lề tự động theo cấp bậc thẻ HTML
  let indent = 0;
  const result = [];

  const openContainer = /^<(table|thead|tbody|tr|ul|ol|div|section|article|blockquote|figure|form)\b[^>]*[^\/]>/i;
  const closeContainer = /^<\/(table|thead|tbody|tr|ul|ol|div|section|article|blockquote|figure|form)>/i;
  const singleLineTag = /^<([a-z0-9]+)\b[^>]*>.*<\/\1>$/i;

  for (const line of cleanLines) {
    // Nếu là thẻ đóng container thì giảm thụt lề trước khi in
    if (closeContainer.test(line) && !singleLineTag.test(line)) {
      indent = Math.max(0, indent - 1);
    }

    const pad = '  '.repeat(indent + 2); // Thụt lề cơ bản bên trong template literal (4 spaces)
    result.push(pad + line);

    // Nếu là thẻ mở container (và không phải thẻ đóng cùng dòng) thì tăng thụt lề cho dòng sau
    if (openContainer.test(line) && !singleLineTag.test(line)) {
      indent++;
    }
  }

  return result.join('\n');
}

/**
 * Escape chuỗi dùng trong template string TypeScript
 */
function escapeTemplateLiteral(str) {
  if (!str) return '';
  return str
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\${/g, '\\${');
}

// Bắt đầu tạo mã nguồn TypeScript
let tsOutput = `import type { Entry } from '@/types';\n\n`;
tsOutput += `/**\n * Danh sách toàn bộ bài viết và trang nội dung của HOMEHANOI\n * Được định dạng TypeScript thuần với nội dung HTML xuống dòng rõ ràng, dễ bảo trì.\n */\n`;
tsOutput += `export const entries: Entry[] = [\n`;

for (let i = 0; i < entries.length; i++) {
  const e = entries[i];
  const formattedHtml = prettyHtml(e.content || '');
  const escapedHtml = escapeTemplateLiteral(formattedHtml);

  tsOutput += `  {\n`;
  tsOutput += `    type: ${JSON.stringify(e.type)},\n`;
  tsOutput += `    slug: ${JSON.stringify(e.slug)},\n`;
  tsOutput += `    title: ${JSON.stringify(e.title)},\n`;
  tsOutput += `    excerpt: ${JSON.stringify(e.excerpt || '')},\n`;

  if (e.date) {
    tsOutput += `    date: ${JSON.stringify(e.date)},\n`;
  }

  if (e.image) {
    tsOutput += `    image: ${JSON.stringify(e.image)},\n`;
  }

  tsOutput += `    categories: [\n`;
  for (const cat of (e.categories || [])) {
    tsOutput += `      { slug: ${JSON.stringify(cat.slug)}, name: ${JSON.stringify(cat.name)} },\n`;
  }
  tsOutput += `    ],\n`;

  // Nội dung HTML với template literal xuống dòng
  if (escapedHtml) {
    tsOutput += `    content: \`\n${escapedHtml}\n    \`,\n`;
  } else {
    tsOutput += `    content: '',\n`;
  }

  tsOutput += `  },\n`;
}

tsOutput += `];\n\n`;
tsOutput += `export default entries;\n`;

fs.writeFileSync(outputPath, tsOutput, 'utf8');

console.log(`Đã xuất thành công ${entries.length} bài viết/trang ra file: ${outputPath}`);
console.log(`Dung lượng file: ${(fs.statSync(outputPath).size / 1024).toFixed(1)} KB`);
