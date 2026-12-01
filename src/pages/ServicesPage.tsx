import { Link } from 'react-router-dom';
import {
  FaHammer,
  FaHouseChimney,
  FaCouch,
  FaPaintRoller,
  FaDropletSlash,
  FaWrench,
  FaDoorOpen,
  FaRectangleAd,
  FaTruckPickup,
} from 'react-icons/fa6';
import Breadcrumb from '@/components/common/Breadcrumb';
import { site, tel } from '@/config/site';

export default function ServicesPage() {
  const serviceList = [
    {
      icon: <FaHouseChimney />,
      title: 'Xây Mới Trọn Gói (Chìa Khóa Trao Tay)',
      desc: 'Dịch vụ trọng tâm của Nam Khôi: đồng hành từ khảo sát địa chất, thiết kế kiến trúc – kết cấu, xin phép xây dựng đến thi công phần thô và hoàn thiện bàn giao.',
      link: '/category/xay-moi',
      highlights: ['Thiết kế kiến trúc & kết cấu chuẩn', 'Dự toán vật tư bóc tách rõ ràng', 'Kiểm soát chi phí, hạn chế phát sinh', 'Bảo hành kết cấu & hoàn thiện theo hợp đồng'],
    },
    {
      icon: <FaHammer />,
      title: 'Cải Tạo & Sửa Chữa Nhà Trọn Gói',
      desc: 'Cải tạo chung cư cũ, nhà tập thể, nhà phố, cửa hàng, showroom kinh doanh, nhà hàng/cafe với phương án kết cấu an toàn và bảo hành rõ ràng.',
      link: '/category/cai-tao',
      highlights: ['Cải tạo nhà phố, chung cư cũ', 'Cải tạo nhà tập thể', 'Nâng tầng, xử lý kết cấu', 'Cải tạo showroom, văn phòng'],
    },
    {
      icon: <FaCouch />,
      title: 'Thiết Kế & Thi Công Nội Thất',
      desc: 'Thiết kế phòng khách, phòng ngủ, phòng bếp tiện nghi hiện đại. Xưởng gỗ đóng sẵn & đóng theo thiết kế giao hàng nhanh chóng.',
      link: '/category/thiet-ke-noi-that',
      highlights: ['Đồ gỗ nội thất đóng sẵn', 'Tủ bếp, tủ quần áo, giường', 'Vách ngăn trang trí', 'Nội thất gỗ công nghiệp MDF'],
    },
    {
      icon: <FaPaintRoller />,
      title: 'Sơn Nhà Cũ & Mới Chuyên Nghiệp',
      desc: 'Thợ sơn tay nghề cao, sơn bả tường mịn đẹp, xử lý bong tróc ố mốc triệt để, sử dụng sơn chính hãng Dulux, Jotun, Kova.',
      link: '/dich-vu-son-nha-chuyen-nghiep-re-nhat-tai-ha-noi-uy-tin-bao-hanh-5-nam',
      highlights: ['Bảo hành sơn 5 năm', 'Độ bám dính cao, chống rêu', 'Che phủ đồ đạc cẩn thận', 'Dọn dẹp sạch sẽ sau sơn'],
    },
    {
      icon: <FaDropletSlash />,
      title: 'Xử Lý Chống Thấm Triệt Để',
      desc: 'Chống thấm sàn mái, ban công, nhà vệ sinh, tầng hầm, khe giáp ranh hai nhà với vật liệu màng khò và sơn chống thấm chuyên dụng.',
      link: '/dich-vu-chong-tham-tai-ha-noi-chong-tham-xu-ly-dut-diem-bao-hanh-10-20-nam',
      highlights: ['Xử lý dứt điểm 100%', 'Bảo hành 10 – 20 năm', 'Công nghệ chống thấm hiện đại', 'Kiểm tra ngâm nước nghiệm thu'],
    },
    {
      icon: <FaWrench />,
      title: 'Sửa Chữa & Thi Công Điện Nước',
      desc: 'Thiết kế, lắp đặt và xử lý sự cố chập cháy điện, rò rỉ đường ống nước, nâng cấp hệ thống cấp thoát nước an toàn tiêu chuẩn.',
      link: '/dich-vu-sua-chua-thi-cong-dien-nuoc-gia-re-tai-ha-noi-uy-tin-bao-hanh-tan-tam',
      highlights: ['Khắc phục sự cố 24/7', 'Dây điện, ống nước chính hãng', 'Thẩm mỹ cao, giấu dây âm tường', 'Bảo hành tận tâm'],
    },
    {
      icon: <FaDoorOpen />,
      title: 'Cửa & Vách Nhôm Kính – Trần Thạch Cao',
      desc: 'Thi công cửa nhôm Xingfa, vách kính cường lực văn phòng, trần thạch cao giật cấp, trần phẳng đẹp sang trọng.',
      link: '/dich-vu-thi-cong-lap-dat-cua-vach-nhom-kinh-uy-tin-nhat-tai-ha-noi-bao-hanh-2-nam',
      highlights: ['Nhôm Xingfa nhập khẩu', 'Kính cường lực an toàn', 'Trần vách thạch cao Vĩnh Tường', 'Giá gốc tại xưởng'],
    },
    {
      icon: <FaRectangleAd />,
      title: 'Lắp Đặt Biển Bảng Quảng Cáo',
      desc: 'Thi công biển hiệu alu, chữ nổi led, hộp đèn, biển bạt cho cửa hàng, công ty với báo giá minh bạch theo kích thước và vật liệu.',
      link: '/dich-vu-lap-dat-bien-bang-gia-re-chi-tu-499k',
      highlights: ['Thi công đúng tiến độ', 'Vật liệu rõ nguồn gốc', 'Bền đẹp ngoài trời', 'Bảo hành led và nguồn'],
    },
    {
      icon: <FaTruckPickup />,
      title: 'Đập Phá & Vận Chuyển Trạc Thải',
      desc: 'Đội thợ đập phá chuyên nghiệp, máy móc phù hợp mặt bằng, thu dọn phế thải xây dựng gọn gàng và tuân thủ an toàn cho nhà liền kề.',
      link: '/bao-gia-dap-pha-chuyen-trac-homehn',
      highlights: ['Khảo sát & báo giá rõ ràng', 'Xe chở trạc chuyên dụng', 'Biện pháp che chắn an toàn', 'Hạn chế ảnh hưởng nhà liền kề'],
    },
  ];

  return (
    <div className="services-page">
      <Breadcrumb items={[{ label: 'Dịch Vụ' }]} />

      {/* Hero Banner */}
      <section style={{ background: '#fdfaf3', borderLeft: '4px solid var(--c-primary)', padding: '26px 24px', borderRadius: '8px', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px', color: '#111' }}>
          Dịch Vụ Xây Mới Trọn Gói & Cải Tạo Tại Nam Khôi
        </h1>
        <p style={{ fontSize: '15px', color: '#555', margin: 0, lineHeight: 1.7 }}>
          Giải pháp xây mới trọn gói chìa khóa trao tay cùng hệ thống hạng mục thiết kế, hoàn thiện và cải tạo nhà ở bài bản, minh bạch dự toán cho gia chủ.
        </p>
      </section>

      {/* Services Grid */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        {serviceList.map((srv) => (
          <div key={srv.title} style={{ background: '#fff', border: '1px solid var(--c-border)', borderRadius: '10px', padding: '24px', display: 'flex', flexDirection: 'column', transition: 'transform 0.25s, box-shadow 0.25s', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: '#fef5d8', color: 'var(--c-primary-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>
                {srv.icon}
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#111', margin: 0 }}>
                <Link to={srv.link} style={{ color: 'inherit' }}>{srv.title}</Link>
              </h3>
            </div>

            <p style={{ fontSize: '14px', color: '#666', lineHeight: 1.6, marginBottom: '16px', flex: 1 }}>
              {srv.desc}
            </p>

            <ul style={{ marginBottom: '18px', borderTop: '1px dashed #eee', paddingTop: '12px' }}>
              {srv.highlights.map((h, i) => (
                <li key={i} style={{ fontSize: '13px', color: '#444', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--c-primary)', fontWeight: 'bold' }}>✓</span> {h}
                </li>
              ))}
            </ul>

            <Link className="btn" to={srv.link} style={{ padding: '10px 18px', fontSize: '13px', textAlign: 'center', alignSelf: 'flex-start' }}>
              Xem Chi Tiết & Báo Giá
            </Link>
          </div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="center" style={{ background: '#fafafa', padding: '32px 20px', borderRadius: '10px', border: '1px solid #eaeaea' }}>
        <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '10px' }}>
          Bạn Đang Cần Khảo Sát & Báo Giá Nhanh?
        </h3>
        <p style={{ color: '#666', marginBottom: '22px', maxWidth: '600px', margin: '0 auto 22px' }}>
          Đội ngũ kỹ sư của Nam Khôi luôn sẵn sàng có mặt tại hiện trường để tư vấn phương án thi công tối ưu và gửi báo giá trong ngày.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a className="btn" href={tel(site.hotline)}>
            Hotline: {site.hotline}
          </a>
          <Link className="btn btn-secondary" to="/lien-he">
            Đặt Lịch Khảo Sát Tận Nơi
          </Link>
        </div>
      </section>
    </div>
  );
}

