import { FaMobileScreenButton, FaEnvelope } from 'react-icons/fa6';
import { site, tel } from '@/config/site';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="widget">
        <h3 className="widget__title">
          <span>Liên hệ tư vấn báo giá</span>
        </h3>

        {/* Hotline Box */}
        <div className="contact-box">
          <FaMobileScreenButton />
          <div>
            <a href={tel(site.hotline)}>{site.hotline}</a>
            <a href={tel(site.hotline2)}>{site.hotline2}</a>
          </div>
        </div>

        {/* Email Box */}
        <div className="contact-box">
          <FaEnvelope />
          <div>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`mailto:${site.email2}`}>{site.email2}</a>
          </div>
        </div>
      </div>
    </aside>
  );
}
