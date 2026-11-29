import fs from 'node:fs';
import path from 'node:path';

const jsonPath = path.resolve('homehn-web/src/data/content.json');
const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

/**
 * Format chuỗi HTML thành mảng các dòng, xuống dòng sạch sẽ, tuân thủ HTML chuẩn
 */
function splitHtmlToLines(html) {
  if (!html) return [];

  let str = html.trim();
  str = str.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  str = str.replace(/\s+(fetchpriority|decoding|sizes)="[^"]*"/gi, '');

  // 1. Gom các thẻ tiêu đề h1..h6 đơn giản thành 1 dòng
  str = str.replace(/<(h[1-6])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (match, tag, attrs, inner) => {
    const cleanInner = inner.replace(/\s+/g, ' ').trim();
    return `\n<${tag}${attrs}>${cleanInner}</${tag}>\n`;
  });

  // 2. Gom các thẻ li, th, td đơn giản thành 1 dòng
  str = str.replace(/<(li|th|td)\b([^>]*)>([\s\S]*?)<\/\1>/gi, (match, tag, attrs, inner) => {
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

  // 4. Thẻ tự đóng hoặc đơn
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
    if (closeContainer.test(line) && !singleLineTag.test(line)) {
      indent = Math.max(0, indent - 1);
    }

    const pad = '  '.repeat(indent);
    result.push(pad + line);

    if (openContainer.test(line) && !singleLineTag.test(line)) {
      indent++;
    }
  }

  return result;
}

// Chuyển đổi content của từng entry thành mảng dòng
for (const entry of raw.entries) {
  if (entry.content) {
    entry.content = splitHtmlToLines(entry.content);
  } else {
    entry.content = [];
  }
}

// Ghi đè lại content.json với format 2 spaces
fs.writeFileSync(jsonPath, JSON.stringify(raw, null, 2), 'utf8');

console.log('Đã định dạng lại content.json thành công!');
console.log('Tổng số entries:', raw.entries.length);

