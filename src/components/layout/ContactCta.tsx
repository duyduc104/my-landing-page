import { site, tel } from '@/config/site';

interface FeatureItem {
  title: string;
  description: string;
}

const FEATURES: FeatureItem[] = [
  {
    title: 'Xây Mới Trọn Gói',
    description: 'Đồng hành từ khảo sát, thiết kế, xin phép xây dựng đến bàn giao hoàn thiện',
  },
  {
    title: 'Dự Toán Minh Bạch',
    description: 'Bóc tách khối lượng rõ ràng theo từng hạng mục, cân đối đúng ngân sách gia chủ',
  },
  {
    title: 'Đội Ngũ Thực Chiến',
    description: 'Kỹ sư giám sát trực tiếp công trình, thi công đúng bản vẽ và đúng tiến độ',
  },
  {
    title: 'Bảo Hành Rõ Ràng',
    description: 'Hợp đồng quy định cụ thể thời hạn bảo hành kết cấu và bảo trì sau bàn giao',
  },
];

export default function ContactCta() {
  return (
    <section className="cta">
      <div className="container cta__grid">
        {/* Contact Info Column */}
        <div className="cta__contact">
          <h3>Liên hệ tư vấn báo giá</h3>
          <a href={tel(site.hotline)}>{site.hotline}</a>
          <a href={tel(site.hotline2)}>{site.hotline2}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`mailto:${site.email2}`}>{site.email2}</a>
        </div>

        {/* Feature Highlights */}
        {FEATURES.map((feature) => (
          <div key={feature.title} className="cta__item">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
