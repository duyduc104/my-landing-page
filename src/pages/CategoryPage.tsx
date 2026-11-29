import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Breadcrumb from '@/components/common/Breadcrumb';
import PostCard from '@/components/common/PostCard';
import { categoryTitles } from '@/config/navigation';
import { getByCategory } from '@/data/entries';
import { site } from '@/config/site';

const PAGE_SIZE = 10;

export default function CategoryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const posts = getByCategory(slug);
  const categoryTitle =
    categoryTitles[slug] ??
    posts[0]?.categories.find((c) => c.slug === slug)?.name ??
    'Danh mục bài viết';

  // Cập nhật tiêu đề trang khi thay đổi danh mục
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
    document.title = `${categoryTitle} - ${site.shortName}`;
  }, [slug, categoryTitle]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  const displayedPosts = posts.slice(0, visibleCount);
  const hasMore = visibleCount < posts.length;

  return (
    <div className="category-page">
      <Breadcrumb items={[{ label: categoryTitle }]} />

      <h1 className="category-title">{categoryTitle}</h1>

      {posts.length === 0 ? (
        <p className="empty">
          Chưa có bài viết trong danh mục này. Vui lòng chạy <code>npm run sync</code> để tải nội dung.
        </p>
      ) : (
        <div className="post-grid">
          {displayedPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="center">
          <button className="btn" onClick={handleLoadMore}>
            Tải Thêm Bài Viết
          </button>
        </div>
      )}
    </div>
  );
}
