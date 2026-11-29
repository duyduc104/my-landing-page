import PostCard from '@/components/common/PostCard';
import { getLatest } from '@/data/entries';
import { site } from '@/config/site';

const LATEST_POSTS_LIMIT = 10;

export default function HomePage() {
  const latestPosts = getLatest(LATEST_POSTS_LIMIT);

  return (
    <div className="home-page">
      <h1 className="category-title">{site.name}</h1>
      <p className="home-intro" style={{ whiteSpace: 'pre-wrap' }}>{site.slogan}</p>

      <div className="post-grid">
        {latestPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
