import { Link } from 'react-router-dom';
import type { Entry } from '@/types';

interface PostCardProps {
  post: Entry;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <Link
        to={`/${post.slug}`}
        className="post-card__thumb"
        aria-label={post.title}
      >
        {post.image ? (
          <img src={post.image} alt={post.title} loading="lazy" />
        ) : (
          <span className="post-card__ph">HOME HANOI</span>
        )}
      </Link>

      <div className="post-card__body">
        {post.categories && post.categories.length > 0 && (
          <div className="post-card__cats">
            {post.categories.map((category, index) => (
              <span key={category.slug}>
                {index > 0 && <em className="dot" />}
                <Link to={`/category/${category.slug}`}>{category.name}</Link>
              </span>
            ))}
          </div>
        )}

        <h2>
          <Link to={`/${post.slug}`}>{post.title}</Link>
        </h2>

        <p>{post.excerpt}</p>
      </div>
    </article>
  );
}
