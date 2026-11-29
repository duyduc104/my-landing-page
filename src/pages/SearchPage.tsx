import { useSearchParams } from 'react-router-dom';
import Breadcrumb from '@/components/common/Breadcrumb';
import PostCard from '@/components/common/PostCard';
import { searchEntries } from '@/data/entries';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('s') ?? '';
  const searchResults = searchEntries(query);

  return (
    <div className="search-page">
      <Breadcrumb items={[{ label: 'Tìm kiếm' }]} />

      <h1 className="category-title">
        {query ? `Kết quả tìm kiếm: “${query}”` : 'Tìm kiếm bài viết'}
      </h1>

      {searchResults.length === 0 ? (
        <p className="empty">
          {query
            ? `Không tìm thấy bài viết nào phù hợp với từ khóa “${query}”.`
            : 'Vui lòng nhập từ khóa để tìm kiếm.'}
        </p>
      ) : (
        <div className="post-grid">
          {searchResults.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
