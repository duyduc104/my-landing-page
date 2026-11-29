import { entries as tsEntries } from './content';
import jsonContent from './content.json';
import { seed } from './seed';
import type { Entry } from '@/types';

/**
 * Chuẩn hóa nội dung bài viết: nếu content là mảng các dòng (từ content.json)
 * thì tự động nối lại thành chuỗi HTML hoàn chỉnh bằng dấu xuống dòng '\n'
 */
function normalizeEntry(entry: Entry): Entry {
  return {
    ...entry,
    content: Array.isArray(entry.content)
      ? entry.content.join('\n')
      : entry.content || '',
  };
}

// Ưu tiên nạp từ content.ts (TypeScript thuần), fallback sang content.json, rồi đến seed
const rawSource: Entry[] =
  (tsEntries && tsEntries.length > 0)
    ? tsEntries
    : ((jsonContent as { entries?: Entry[] })?.entries || seed);

const allEntries: Entry[] = rawSource.map(normalizeEntry);

/**
 * Lấy chi tiết bài viết hoặc trang theo slug
 */
export function getEntry(slug: string): Entry | undefined {
  return allEntries.find((entry) => entry.slug === slug);
}

/**
 * Lấy danh sách bài viết theo danh mục (category slug)
 */
export function getByCategory(categorySlug: string): Entry[] {
  return allEntries.filter(
    (entry) =>
      entry.type === 'post' &&
      entry.categories.some((category) => category.slug === categorySlug)
  );
}

/**
 * Lấy danh sách N bài viết mới nhất
 */
export function getLatest(limit: number): Entry[] {
  return allEntries.filter((entry) => entry.type === 'post').slice(0, limit);
}

/**
 * Tìm kiếm bài viết theo từ khóa
 */
export function searchEntries(query: string): Entry[] {
  const keyword = query.trim().toLowerCase();
  if (!keyword) return [];

  return allEntries.filter((entry) =>
    entry.title.toLowerCase().includes(keyword)
  );
}

/**
 * Lấy tất cả bài viết/trang
 */
export function getAllEntries(): Entry[] {
  return allEntries;
}
