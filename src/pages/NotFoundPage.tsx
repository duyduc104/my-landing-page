import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="not-found-page center" style={{ padding: '60px 0' }}>
      <h1 className="category-title" style={{ fontSize: '72px', marginBottom: '10px' }}>
        404
      </h1>
      <h2 style={{ fontSize: '22px', marginBottom: '16px', color: '#444' }}>
        Không tìm thấy trang yêu cầu
      </h2>
      <p style={{ color: '#777', marginBottom: '28px' }}>
        Trang bạn đang tìm kiếm có thể đã bị xóa, đổi tên hoặc tạm thời không truy cập được.
      </p>
      <Link className="btn" to="/">
        Về trang chủ
      </Link>
    </div>
  );
}
