import { site, tel } from '@/config/site';

interface FeatureItem {
  title: string;
  description: string;
}

const FEATURES: FeatureItem[] = [
  {
    title: 'Phục Vụ 24/7',
    description: `Liên hệ với chúng tôi bất kỳ lúc nào qua hotline: ${site.hotline}`,
  },
  {
    title: 'Đội Ngũ Chuyên Nghiệp',
    description: 'Bạn chỉ cần đưa ra ý tưởng, chúng tôi sẽ thực hiện phần còn lại',
  },
  {
    title: 'Giá Thành Hợp Lý',
    description: 'Dịch vụ tốt nhất với mức chi phí tối ưu và cạnh tranh nhất',
  },
  {
    title: 'Bảo Hành Dài Hạn',
    description: 'Chế độ bảo hành và bảo trì chu đáo cho sự an tâm tuyệt đối',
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
