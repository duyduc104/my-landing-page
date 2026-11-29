import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import DOMPurify from 'dompurify';
import { FaRegHeart, FaHeart } from 'react-icons/fa6';
import Breadcrumb from '@/components/common/Breadcrumb';
import ShareBar from '@/components/common/ShareBar';
import NotFoundPage from './NotFoundPage';
import { getEntry } from '@/data/entries';
import { site } from '@/config/site';

export default function EntryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const entry = getEntry(slug);
  const [liked, setLiked] = useState<boolean>(false);

  // Cập nhật tiêu đề tab trình duyệt
  useEffect(() => {
    if (entry) {
      document.title = `${entry.title} - ${site.shortName}`;
    }
    setLiked(false);
  }, [entry]);

  // Xử lý gửi biểu mẫu nếu bài viết/trang có nhúng form Elementor
  useEffect(() => {
    const handleFormSubmit = (e: Event) => {
      const target = e.target as HTMLElement;
      const form = target?.matches?.('.pencif-contact-form')
        ? target
        : target?.closest?.('.pencif-contact-form');

      if (form) {
        e.preventDefault();
        const wrapper =
          form.closest('.pencif-contact-form-wrapper') || form.parentElement;

        const existingAlert = wrapper?.querySelector('.contact-form-alert');
        if (existingAlert) existingAlert.remove();

        const alertBox = document.createElement('div');
        alertBox.className = 'contact-form-alert';
        alertBox.innerHTML =
          '<strong>✓ Gửi thành công!</strong> Cảm ơn bạn đã liên hệ. HOMEHANOI sẽ liên hệ lại với bạn trong thời gian sớm nhất.';

        wrapper?.insertBefore(alertBox, wrapper.firstChild);
        (form as HTMLFormElement).reset();
      }
    };

    document.addEventListener('submit', handleFormSubmit);
    return () => document.removeEventListener('submit', handleFormSubmit);
  }, [entry]);

  if (!entry) {
    return <NotFoundPage />;
  }

  const primaryCategory = entry.categories[0];
  const breadcrumbItems = [
    ...(primaryCategory
      ? [{ label: primaryCategory.name, to: `/category/${primaryCategory.slug}` }]
      : []),
    { label: entry.title },
  ];

  // Làm sạch HTML và cho phép nhúng bản đồ Google Maps (iframe)
  const rawHtml = Array.isArray(entry.content)
    ? entry.content.join('\n')
    : entry.content || '';
  const sanitizedContent = DOMPurify.sanitize(rawHtml, {
    ADD_TAGS: ['iframe'],
    ADD_ATTR: [
      'allow',
      'allowfullscreen',
      'frameborder',
      'scrolling',
      'src',
      'width',
      'height',
      'loading',
    ],
  });

  const isPost = entry.type === 'post';

  return (
    <article className="entry">
      <Breadcrumb items={breadcrumbItems} />

      {/* Categories Tags */}
      {entry.categories.length > 0 && (
        <div className="post-card__cats entry__cats">
          {entry.categories.map((cat, index) => (
            <span key={cat.slug}>
              {index > 0 && <em className="dot" />}
              <Link to={`/category/${cat.slug}`}>{cat.name}</Link>
            </span>
          ))}
        </div>
      )}

      {/* Main Title */}
      <h1 className="entry__title">{entry.title}</h1>

      {/* Excerpt Lead */}
      {isPost && entry.excerpt && <p className="entry__lead">{entry.excerpt}</p>}

      {/* Like and Share Bar for Posts */}
      {isPost && (
        <div className="entry__share">
          <b>Chia sẻ</b>
          <button
            className={`like ${liked ? 'is-on' : ''}`}
            onClick={() => setLiked(!liked)}
            aria-label={liked ? 'Bỏ thích' : 'Thích bài viết'}
          >
            {liked ? 1 : 0} {liked ? <FaHeart /> : <FaRegHeart />}
          </button>
          <ShareBar title={entry.title} />
        </div>
      )}

      {/* Floating Share Rail on Desktop */}
      {isPost && <ShareBar title={entry.title} className="share--rail" />}

      {/* Cover Image */}
      {entry.image && (
        <img className="entry__cover" src={entry.image} alt={entry.title} />
      )}

      {/* Article Content */}
      {entry.content ? (
        <div
          className="entry__content"
          dangerouslySetInnerHTML={{ __html: sanitizedContent }}
        />
      ) : (
        <p className="empty">
          Nội dung đầy đủ chưa được tải. Chạy <code>npm run sync</code> trong thư
          mục dự án để lấy toàn bộ bài viết và hình ảnh.
        </p>
      )}
    </article>
  );
}
