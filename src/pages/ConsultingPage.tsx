import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  FaComments,
  FaFileInvoiceDollar,
  FaCompassDrafting,
  FaHandshake,
  FaShieldHalved,
  FaPhoneVolume,
} from 'react-icons/fa6';
import Breadcrumb from '@/components/common/Breadcrumb';
import { site, tel } from '@/config/site';

export default function ConsultingPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [demand, setDemand] = useState('xay-moi');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setPhone('');
      setNote('');
    }, 1000);
  };

  const adviceTopics = [
    {
      icon: <FaComments />,
      title: 'Tư Vấn Khảo Sát Tận Nơi Miễn Phí',
      desc: 'Kỹ sư chuyên môn cao đến tận công trình kiểm tra hiện trạng kết cấu, độ ẩm, đường điện nước và lắng nghe nhu cầu của gia chủ.',
    },
    {
      icon: <FaCompassDrafting />,
      title: 'Tối Ưu Giải Pháp Kiến Trúc & Công Năng',
      desc: 'Đưa ra phương án bố trí không gian hợp lý, giải pháp lấy sáng, thông gió tự nhiên, khắc phục triệt để nhược điểm của căn nhà cũ.',
    },
    {
      icon: <FaFileInvoiceDollar />,
      title: 'Dự Toán Báo Giá Minh Bạch, Chi Tiết',
      desc: 'Bóc tách khối lượng từng m2, chủng loại vật liệu rõ ràng, đảm bảo không có chi phí ẩn, không phát sinh trong suốt quá trình thi công.',
    },
    {
      icon: <FaShieldHalved />,
      title: 'Tư Vấn Giấy Phép & Thủ Tục Xây Dựng',
      desc: 'Hỗ trợ tư vấn hồ sơ xin phép cải tạo, sửa chữa với ban quản lý tòa nhà chung cư hoặc cơ quan chức năng địa phương nhanh gọn.',
    },
    {
      icon: <FaHandshake />,
      title: 'Lựa Chọn Vật Liệu Phù Hợp Ngân Sách',
      desc: 'Tư vấn so sánh các dòng vật liệu (thép, xi măng, sơn, gạch, nhôm kính, sàn gỗ...) giúp chủ nhà cân đối độ bền và mức đầu tư hợp lý.',
    },
    {
      icon: <FaPhoneVolume />,
      title: 'Đồng Hành & Hỗ Trợ Kỹ Thuật 24/7',
      desc: 'Kênh liên lạc trực tiếp với kỹ sư phụ trách công trình qua Zalo nhóm, cập nhật tiến độ bằng hình ảnh, video hàng ngày.',
    },
  ];

  const faqList = [
    {
      q: 'Chi phí khảo sát và lên báo giá có mất tiền không?',
      a: 'Hoàn toàn MIỄN PHÍ. Kỹ sư của Nam Khôi sẽ đến khảo sát thực tế, đo đạc và gửi bảng dự toán chi tiết cho bạn mà không thu bất kỳ khoản phí nào.',
    },
    {
      q: 'Thời gian thi công cải tạo nhà thường mất bao lâu?',
      a: 'Tùy vào quy mô công trình: Cải tạo căn hộ chung cư hoặc nhà tập thể thường từ 15 – 30 ngày; sửa chữa nhà phố từ 30 – 60 ngày. Tiến độ được cam kết cụ thể bằng hợp đồng.',
    },
    {
      q: 'Trong quá trình thi công có phát sinh chi phí ngoài hợp đồng không?',
      a: 'Nam Khôi cam kết KHÔNG PHÁT SINH chi phí nếu không có sự thay đổi thiết kế hoặc yêu cầu bổ sung hạng mục từ phía chủ nhà.',
    },
    {
      q: 'Chế độ bảo hành sau khi hoàn thiện công trình như thế nào?',
      a: 'Mọi công trình đều được bảo hành từ 1 – 10 năm tùy hạng mục (chống thấm 10-20 năm, sơn bả 5 năm, kết cấu 5-10 năm). Hỗ trợ xử lý trong vòng 24h kể từ khi tiếp nhận.',
    },
  ];

  return (
    <div className="consulting-page">
      <Breadcrumb items={[{ label: 'Tư Vấn' }]} />

      {/* Hero Header */}
      <section style={{ background: '#fdfaf3', borderLeft: '4px solid var(--c-primary)', padding: '26px 24px', borderRadius: '8px', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px', color: '#111' }}>
          Tư Vấn Chuyên Nghiệp Về Xây Mới Trọn Gói & Cải Tạo Nhà
        </h1>
        <p style={{ fontSize: '15px', color: '#555', margin: 0, lineHeight: 1.7 }}>
          Đội ngũ kiến trúc sư và kỹ sư của Nam Khôi đồng hành cùng gia chủ từ bước lập kế hoạch xây mới trọn gói, dự toán vật tư đến tối ưu công năng và tiến độ thi công.
        </p>
      </section>

      {/* 2-Column: Form & Services */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginBottom: '40px' }}>
        {/* Left Column: Form */}
        <div style={{ background: '#fff', border: '1px solid var(--c-border)', borderRadius: '10px', padding: '26px 22px', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px', color: '#111' }}>
            Đăng Ký Tư Vấn & Khảo Sát Miễn Phí
          </h3>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>
            Để lại thông tin, kỹ sư trưởng của chúng tôi sẽ gọi lại tư vấn chi tiết trong 15 phút!
          </p>

          {submitted && (
            <div style={{ padding: '12px 16px', background: '#e8f5e9', border: '1px solid #c8e6c9', color: '#2e7d32', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' }}>
              ✓ Đã gửi yêu cầu thành công! Nam Khôi sẽ liên hệ với bạn trong thời gian sớm nhất.
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
                Họ và tên <span style={{ color: '#d32f2f' }}>*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Nhập họ và tên"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', padding: '11px 13px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
                Số điện thoại liên hệ <span style={{ color: '#d32f2f' }}>*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="Nhập số điện thoại"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ width: '100%', padding: '11px 13px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
                Hạng mục bạn quan tâm
              </label>
              <select
                value={demand}
                onChange={(e) => setDemand(e.target.value)}
                style={{ width: '100%', padding: '11px 13px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', background: '#fff' }}
              >
                <option value="xay-moi">Xây nhà mới trọn gói (Chìa khóa trao tay)</option>
                <option value="cai-tao">Cải tạo / Sửa chữa nhà ở, chung cư</option>
                <option value="noi-that">Thiết kế & thi công nội thất</option>
                <option value="chong-tham">Xử lý chống thấm dứt điểm</option>
                <option value="dien-nuoc">Sửa chữa điện nước</option>
                <option value="khac">Hạng mục dịch vụ khác</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
                Ghi chú thêm về công trình (nếu có)
              </label>
              <textarea
                rows={3}
                placeholder="Diện tích, địa điểm hoặc thời gian mong muốn khảo sát..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                style={{ width: '100%', padding: '11px 13px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', resize: 'vertical' }}
              />
            </div>

            <button type="submit" className="btn" style={{ padding: '12px', fontSize: '14px' }}>
              Gửi Yêu Cầu Tư Vấn Ngay
            </button>
          </form>
        </div>

        {/* Right Column: Direct Contact Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ background: '#fdfaf3', border: '1px solid #fae8bc', borderRadius: '10px', padding: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '12px', color: '#111' }}>
              Tư Vấn Trực Tiếp Qua Hotline / Zalo
            </h3>
            <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.6, marginBottom: '16px' }}>
              Nếu cần hỗ trợ khẩn cấp hoặc muốn trao đổi trực tiếp với kỹ sư trưởng:
            </p>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#d32f2f', marginBottom: '8px' }}>
              <a href={tel(site.hotline)} style={{ color: 'inherit' }}>{site.hotline}</a>
            </div>
            <div style={{ fontSize: '18px', fontWeight: 600, color: '#444', marginBottom: '16px' }}>
              <a href={tel(site.hotline2)} style={{ color: 'inherit' }}>{site.hotline2}</a>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <a className="btn" href={site.zalo} target="_blank" rel="noreferrer" style={{ padding: '8px 16px', fontSize: '13px', background: '#0068ff', color: '#fff' }}>
                Chat Zalo Kỹ Sư
              </a>
              <Link className="btn btn-secondary" to="/lien-he" style={{ padding: '8px 16px', fontSize: '13px' }}>
                Xem Vị Trí Bản Đồ
              </Link>
            </div>
          </div>

          <div style={{ background: '#fff', border: '1px solid var(--c-border)', borderRadius: '10px', padding: '22px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '10px' }}>Cam Kết Khi Tư Vấn:</h4>
            <ul style={{ paddingLeft: '18px', fontSize: '14px', color: '#555', lineHeight: 1.8 }}>
              <li>Khảo sát hiện trường tận nơi không thu phí.</li>
              <li>Tư vấn phương án tiết kiệm 15 – 25% chi phí cho gia chủ.</li>
              <li>Bảng báo giá minh bạch, bóc tách cụ thể từng mét vuông.</li>
              <li>Bảo mật thông tin và hồ sơ công trình của khách hàng.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Advisory Topics Grid */}
      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '22px', color: '#111' }}>
          Các Hạng Mục Chúng Tôi Hỗ Trợ Tư Vấn Toàn Diện
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {adviceTopics.map((topic) => (
            <div key={topic.title} style={{ background: '#fff', border: '1px solid var(--c-border)', borderRadius: '8px', padding: '20px', display: 'flex', gap: '14px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '8px', background: '#fef5d8', color: 'var(--c-primary-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
                {topic.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px', color: '#111' }}>{topic.title}</h3>
                <p style={{ fontSize: '14px', color: '#666', lineHeight: 1.6, margin: 0 }}>{topic.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ background: '#fafafa', padding: '30px 24px', borderRadius: '10px', border: '1px solid #eaeaea', marginBottom: '30px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px', textAlign: 'center' }}>
          Câu Hỏi Thường Gặp Khi Sửa Nhà & Xây Dựng
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {faqList.map((faq, idx) => (
            <div key={idx} style={{ background: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px', padding: '18px 20px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--c-dark)', marginBottom: '8px' }}>
                Q: {faq.q}
              </h4>
              <p style={{ fontSize: '14px', color: '#555', margin: 0, lineHeight: 1.7 }}>
                <strong>A:</strong> {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

