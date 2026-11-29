import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaYoutube,
  FaTiktok,
  FaEnvelope,
} from 'react-icons/fa6';
import { site } from '@/config/site';
import { mainNav } from '@/config/navigation';

export default function Footer() {
  // Lấy các menu con theo tên nhóm dịch vụ
  const getSubNav = (label: string) => {
    return mainNav.find((item) => item.label === label)?.children ?? [];
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Column 1: Company Profile & Social */}
        <div>
          <h4>{site.name}</h4>
          <p>Tư vấn, thiết kế, thi công xây mới, sửa chữa cải tạo nhà ở, văn phòng... trọn gói</p>
          <div className="footer__social">
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href={site.socials.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="Youtube"
            >
              <FaYoutube />
            </a>
            <a
              href={site.socials.tiktok}
              target="_blank"
              rel="noreferrer"
              aria-label="Tiktok"
            >
              <FaTiktok />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Column 2: Contact Details */}
        <div>
          <h4>Thông tin liên hệ</h4>
          <ul>
            <li>
              <b>Địa chỉ VP:</b> {site.addressFull}
            </li>
            <li>
              <b>Hotline:</b> {site.hotline} - {site.hotline2}
            </li>
            <li>
              <b>Email:</b> {site.email}
            </li>
          </ul>
        </div>

        {/* Column 3: Renovation & Build Services */}
        <div>
          <h4>Dịch vụ xây mới & Cải tạo</h4>
          <ul>
            {getSubNav('Cải tạo').map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Other Services */}
        <div>
          <h4>Dịch vụ khác</h4>
          <ul>
            {getSubNav('Dịch vụ khác').map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer__copy">
        Copyright © {currentYear} – {site.shortName}. All Rights Reserved.
      </div>
    </footer>
  );
}
