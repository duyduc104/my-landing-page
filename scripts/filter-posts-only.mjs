import fs from 'node:fs';
import path from 'node:path';

const jsonPath = path.resolve('homehn-web/src/data/content.json');
const tsPath = path.resolve('homehn-web/src/data/content.ts');

const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

// Chỉ giữ lại các bài viết 'post' (vì toàn bộ 'page' đã được tách thành các file .tsx độc lập)
const postsOnly = raw.entries.filter(e => e.type === 'post');

console.log(`Trước khi lọc: ${raw.entries.length} entries`);
console.log(`Sau khi lọc (chỉ giữ bài viết post): ${postsOnly.length} posts`);

// 1. Cập nhật content.json
raw.entries = postsOnly;
fs.writeFileSync(jsonPath, JSON.stringify(raw, null, 2), 'utf8');
console.log(`Đã cập nhật content.json: ${(fs.statSync(jsonPath).size / 1024).toFixed(1)} KB`);

// 2. Chạy lại convert-content để cập nhật content.ts
import { execSync } from 'node:child_process';
execSync('node homehn-web/scripts/convert-content.mjs', { stdio: 'inherit' });

