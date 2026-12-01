import { Link } from 'react-router-dom';
import {
  FaCircleCheck,
  FaAward,
  FaUsers,
  FaShieldHalved,
  FaHandshakeAngle,
  FaClock,
} from 'react-icons/fa6';
import Breadcrumb from '@/components/common/Breadcrumb';
import { site, tel } from '@/config/site';

export default function AboutPage() {
  const coreValues = [
    {
      icon: <FaAward />,
      title: 'Kinh Nghiệm Thực Chiến 10+ Năm',
      desc: 'Hơn một thập kỷ gắn bó với các công trình tại Thủ đô, thấu hiểu sâu sắc kết cấu nhà phố, chung cư, tập thể cũ.',
    },
    {
      icon: <FaUsers />,
      title: 'Đội Ngũ Tận Tâm & Chuyên Nghiệp',
      desc: 'Đội ngũ kỹ sư, kiến trúc sư và thợ lành nghề 100% làm việc với tinh thần trách nhiệm, chuẩn mực và đạo đức nghề nghiệp.',
    },
    {
      icon: <FaShieldHalved />,
      title: 'Vật Liệu Chuẩn – Thi Công Chuẩn',
      desc: 'Cam kết minh bạch nguồn gốc vật tư, đúng chủng loại cam kết, thi công đúng kỹ thuật và an toàn lao động.',
    },
    {
      icon: <FaHandshakeAngle />,
      title: 'Báo Giá Trọn Gói – Không Phát Sinh',
      desc: 'Bóc tách khối lượng chi tiết, dự toán rõ ràng từng hạng mục, ký hợp đồng pháp lý minh bạch trước khi triển khai.',
    },
    {
      icon: <FaClock />,
      title: 'Tiến Độ Đúng Hẹn & Bảo Hành Lâu Dài',
      desc: 'Tập trung nhân lực bàn giao đúng thời hạn cam kết. Chế độ bảo hành bảo trì lên tới 5 – 10 năm cho mọi công trình.',
    },
    {
      icon: <FaCircleCheck />,
      title: 'Xây Dựng Bằng Cái Tâm',
      desc: 'Xem công trình của khách hàng như chính ngôi nhà của mình, tối ưu giải pháp tiết kiệm chi phí mà vẫn đảm bảo độ bền tối đa.',
    },
  ];

  const steps = [
    { step: '01', title: 'Khảo Sát Hiện Trường', desc: 'Tiếp nhận yêu cầu, kỹ sư đến tận nơi khảo sát đo đạc thực tế miễn phí trong 24h.' },
    { step: '02', title: 'Đề Xuất Giải Pháp & Thiết Kế', desc: 'Lên phương án cải tạo/xây dựng tối ưu công năng, thẩm mỹ và phong thủy.' },
    { step: '03', title: 'Báo Giá Chi Tiết', desc: 'Gửi bảng dự toán bóc tách từng vật tư, nhân công qua Zalo/Email cho khách hàng duyệt.' },
    { step: '04', title: 'Ký Hợp Đồng & Thi Công', desc: 'Ký hợp đồng rõ tiến độ, bảo hành và tiến hành thi công dưới sự giám sát chặt chẽ.' },
    { step: '05', title: 'Nghiệm Thu & Bàn Giao', desc: 'Kiểm tra chất lượng từng hạng mục, dọn dẹp vệ sinh sạch sẽ trước khi bàn giao.' },
  ];

  return (
    <div className="about-page">
      <Breadcrumb items={[{ label: 'Về Chúng Tôi' }]} />

      {/* Hero Banner */}
      <section className="about-hero" style={{ background: '#fdfaf3', borderLeft: '4px solid var(--c-primary)', padding: '28px 24px', borderRadius: '8px', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '10px', color: '#111' }}>
          CÔNG TY TNHH XÂY DỰNG VÀ CẢI TẠO NAM KHÔI
        </h1>
        <p style={{ fontSize: '18px', color: '#d32f2f', fontWeight: 600, margin: '0 0 10px' }}>
          Kiến Tạo Tổ Ấm – Vững Bền Tương Lai
        </p>
        <p style={{ fontSize: '15px', color: '#555', lineHeight: 1.7, margin: 0 }}>
          Trong hơn một thập kỷ qua, Công ty Xây dựng và Cải tạo Nam Khôi tập trung chuyên sâu vào lĩnh vực <strong>xây mới trọn gói chìa khóa trao tay</strong> cùng giải pháp thiết kế – cải tạo nhà ở tại Hà Nội, đồng hành cùng gia chủ từ khâu khảo sát, dự toán đến bàn giao hoàn thiện.
        </p>
      </section>

      {/* Mission Section */}
      <section className="about-mission" style={{ marginBottom: '36px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '16px', borderBottom: '2px solid var(--c-primary)', display: 'inline-block', paddingBottom: '6px' }}>
          Sứ Mệnh Của Chúng Tôi
        </h2>
        <p style={{ fontSize: '15px', lineHeight: 1.8, color: '#333', marginBottom: '14px' }}>
          Nam Khôi ra đời với mong muốn giúp gia chủ xây dựng tổ ấm mới trọn gói một cách rõ ràng, chủ động ngân sách và hạn chế rủi ro kỹ thuật. Chúng tôi lắng nghe nhu cầu sinh hoạt thực tế của từng gia đình để đưa ra giải pháp thiết kế và thi công phù hợp công năng, bền vững theo thời gian.
        </p>
        <p style={{ fontSize: '15px', lineHeight: 1.8, color: '#333' }}>
          Với phương châm <strong>“Xây dựng bằng cái tâm – Chứng minh bằng công trình thực tế”</strong>, đội ngũ kỹ sư Nam Khôi minh bạch từ hồ sơ thiết kế, chủng loại vật tư đến tiến độ thi công, giúp chủ nhà an tâm trong suốt hành trình dựng xây ngôi nhà mới.
        </p>
      </section>

      {/* Core Values Grid */}
      <section className="about-values" style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px', borderBottom: '2px solid var(--c-primary)', display: 'inline-block', paddingBottom: '6px' }}>
          Giá Trị Cốt Lõi & Cam Kết Dịch Vụ
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {coreValues.map((val) => (
            <div key={val.title} style={{ background: '#fff', border: '1px solid var(--c-border)', borderRadius: '8px', padding: '20px', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '8px', background: '#fef5d8', color: 'var(--c-primary-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
                {val.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px', color: '#111' }}>{val.title}</h3>
                <p style={{ fontSize: '14px', color: '#666', lineHeight: 1.6, margin: 0 }}>{val.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Working Workflow Steps */}
      <section className="about-steps" style={{ marginBottom: '40px', background: '#fafafa', padding: '28px 24px', borderRadius: '10px', border: '1px solid #eaeaea' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px', textAlign: 'center' }}>
          Quy Trình Làm Việc Chuyên Nghiệp 5 Bước
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {steps.map((s) => (
            <div key={s.step} style={{ background: '#fff', padding: '18px 16px', borderRadius: '8px', border: '1px solid #e0e0e0', position: 'relative' }}>
              <span style={{ fontSize: '24px', fontWeight: 800, color: 'var(--c-primary)', display: 'block', marginBottom: '8px' }}>{s.step}</span>
              <h4 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '8px', color: '#111' }}>{s.title}</h4>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="about-cta center" style={{ padding: '20px 0' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>
          Bạn đang lên kế hoạch xây mới trọn gói hoặc cải tạo tổ ấm?
        </h3>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          Liên hệ với kỹ sư trưởng của Nam Khôi để trao đổi nhu cầu, khảo sát thực tế và lập phương án dự toán phù hợp ngân sách gia đình.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a className="btn" href={tel(site.hotline)}>
            Gọi Hotline: {site.hotline}
          </a>
          <Link className="btn btn-secondary" to="/lien-he">
            Gửi Yêu Cầu Tư Vấn
          </Link>
        </div>
      </section>
    </div>
  );
}

