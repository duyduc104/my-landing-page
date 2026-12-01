import { useState } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '@/components/common/Breadcrumb';
import { site, tel } from '@/config/site';

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categorySlug: 'chung-cu' | 'nha-pho' | 'nha-tap-the' | 'showroom';
  location: string;
  time: string;
  scope: string;
  image: string;
  desc: string;
}

const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    id: '1',
    title: 'Cải Tạo Chung Cư Cũ Thành Căn Hộ Hiện Đại 85m2',
    category: 'Chung cư',
    categorySlug: 'chung-cu',
    location: 'Quận Hai Bà Trưng, Hà Nội',
    time: '25 ngày',
    scope: 'Đập thông phòng khách, làm lại trần thạch cao, sàn gỗ, tủ bếp acrylic',
    image: '/images/Screenshot_98.png',
    desc: 'Lột xác hoàn toàn căn hộ chung cư 15 năm tuổi với phong cách Bắc Âu hiện đại, tối ưu không gian bếp và đón sáng tự nhiên.',
  },
  {
    id: '2',
    title: 'Sửa Chữa Nhà Tập Thể Cũ 55m2 – Khu Tập Thể Kim Ngưu',
    category: 'Nhà tập thể',
    categorySlug: 'nha-tap-the',
    location: 'Kim Ngưu, Hai Bà Trưng, Hà Nội',
    time: '20 ngày',
    scope: 'Dóc tường trát lại, xử lý ẩm mốc dứt điểm, cơi nới ban công an toàn',
    image: '/images/24B10011-13.jpg',
    desc: 'Xử lý triệt để kết cấu vôi vữa xuống cấp, nâng cấp toàn bộ hệ thống điện nước ngầm và tạo không gian sống tiện nghi cho gia đình 4 người.',
  },
  {
    id: '3',
    title: 'Cải Tạo Trọn Gói Nhà Phố 4 Tầng Kinh Doanh Kết Hợp Ở',
    category: 'Nhà phố',
    categorySlug: 'nha-pho',
    location: 'Đội Cấn, Ba Đình, Hà Nội',
    time: '45 ngày',
    scope: 'Cải tạo mặt tiền alu kính, lắp thang máy mini, sơn bả toàn bộ 4 tầng',
    image: '/images/Screenshot_178.png',
    desc: 'Biến ngôi nhà phố cũ kỹ thành tòa nhà hiện đại: Tầng 1-2 cho thuê văn phòng kinh doanh, tầng 3-4 phục vụ sinh hoạt gia đình.',
  },
  {
    id: '4',
    title: 'Thiết Kế Thi Công Quán Cafe & Nhà Hàng Ăn 120m2',
    category: 'Showroom & Nhà hàng',
    categorySlug: 'showroom',
    location: 'Vĩnh Hưng, Hoàng Mai, Hà Nội',
    time: '30 ngày',
    scope: 'Thi công biển bảng, hệ thống ánh sáng, quầy bar gỗ tự nhiên, ốp lát gạch bông',
    image: '/images/Screenshot_226.png',
    desc: 'Tối ưu ngân sách cho chủ quán với phong cách công nghiệp (Industrial) cá tính, hoàn thiện và bàn giao đúng tiến độ khai trương.',
  },
  {
    id: '5',
    title: 'Cải Tạo Căn Hộ Chung Cư 3 Phòng Ngủ Phong Cách Minimalist',
    category: 'Chung cư',
    categorySlug: 'chung-cu',
    location: 'Hoàng Mai, Hà Nội',
    time: '22 ngày',
    scope: 'Thi công đồ gỗ nội thất MDF chống ẩm, cải tạo 2 phòng vệ sinh chống thấm',
    image: '/images/Screenshot_330.png',
    desc: 'Tông màu gỗ ấm kết hợp tường trắng trang nhã, hệ tủ thông minh tối ưu không gian lưu trữ đồ cho căn hộ chung cư cao cấp.',
  },
  {
    id: '6',
    title: 'Cải Tạo Mặt Tiền & Nội Thất Shop Thời Trang',
    category: 'Showroom & Nhà hàng',
    categorySlug: 'showroom',
    location: 'Phố Huế, Hoàn Kiếm, Hà Nội',
    time: '15 ngày',
    scope: 'Lắp biển led alu, cửa nhôm kính Xingfa, sàn nhựa hèm khóa cao cấp',
    image: '/images/Screenshot_291.png',
    desc: 'Thi công thần tốc trong 15 ngày để kịp ngày đẹp khai trương, tạo ấn tượng sang trọng và thu hút khách hàng ngay từ mặt phố.',
  },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>('all');

  const filteredProjects =
    filter === 'all'
      ? SAMPLE_PROJECTS
      : SAMPLE_PROJECTS.filter((p) => p.categorySlug === filter);

  return (
    <div className="projects-page">
      <Breadcrumb items={[{ label: 'Dự Án Tiêu Biểu' }]} />

      {/* Hero Header */}
      <section style={{ background: '#fdfaf3', borderLeft: '4px solid var(--c-primary)', padding: '26px 24px', borderRadius: '8px', marginBottom: '28px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px', color: '#111' }}>
          Dự Án Xây Mới Trọn Gói & Cải Tạo Thực Tế
        </h1>
        <p style={{ fontSize: '15px', color: '#555', margin: 0, lineHeight: 1.7 }}>
          Tham khảo các công trình xây mới nhà phố trọn gói, cải tạo nhà ở, chung cư và không gian kinh doanh do Nam Khôi trực tiếp khảo sát, thiết kế và thi công.
        </p>
      </section>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
        {[
          { label: 'Tất Cả Dự Án', value: 'all' },
          { label: 'Cải Tạo Chung Cư', value: 'chung-cu' },
          { label: 'Nhà Tập Thể Cũ', value: 'nha-tap-the' },
          { label: 'Nhà Phố Trọn Gói', value: 'nha-pho' },
          { label: 'Showroom & Cửa Hàng', value: 'showroom' },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            style={{
              padding: '9px 18px',
              borderRadius: '6px',
              border: '1px solid',
              borderColor: filter === tab.value ? 'var(--c-primary)' : '#ddd',
              background: filter === tab.value ? 'var(--c-primary)' : '#fff',
              color: filter === tab.value ? '#000' : '#444',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '26px', marginBottom: '40px' }}>
        {filteredProjects.map((item) => (
          <div
            key={item.id}
            style={{
              background: '#fff',
              border: '1px solid var(--c-border)',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.25s, box-shadow 0.25s',
            }}
          >
            {/* Project Image */}
            <div style={{ height: '220px', background: '#222', overflow: 'hidden' }}>
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                onError={(e) => {
                  e.currentTarget.src = '/images/Screenshot_98.png';
                }}
              />
            </div>

            {/* Project Body */}
            <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '12px',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  color: 'var(--c-primary)',
                  marginBottom: '8px',
                }}
              >
                {item.category} • {item.location}
              </span>

              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '10px', lineHeight: 1.4, color: '#111' }}>
                {item.title}
              </h3>

              <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.6, marginBottom: '14px', flex: 1 }}>
                {item.desc}
              </p>

              <div style={{ background: '#f9f9f9', padding: '10px 12px', borderRadius: '6px', fontSize: '13px', color: '#444', marginBottom: '16px' }}>
                <div><strong>Thời gian thi công:</strong> {item.time}</div>
                <div style={{ marginTop: '4px' }}><strong>Hạng mục:</strong> {item.scope}</div>
              </div>

              <Link className="btn" to="/lien-he" style={{ padding: '10px 16px', fontSize: '13px', textAlign: 'center' }}>
                Nhận Báo Giá Dự Án Tương Tự
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Box */}
      <section className="center" style={{ background: '#fafafa', padding: '30px 20px', borderRadius: '10px', border: '1px solid #eaeaea' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>
          Bạn muốn hiện thực hóa không gian sống mơ ước của mình?
        </h3>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          Đội ngũ kiến trúc sư và kỹ sư của Nam Khôi luôn sẵn sàng đồng hành từ khâu lên ý tưởng đến hoàn thiện chìa khóa trao tay.
        </p>
        <a className="btn" href={tel(site.hotline)}>
          Liên Hệ Khảo Sát: {site.hotline}
        </a>
      </section>
    </div>
  );
}

