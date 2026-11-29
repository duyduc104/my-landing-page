import { FaPhoneVolume, FaFacebookMessenger } from 'react-icons/fa6';
import { site, tel } from '@/config/site';

export default function FloatingContact() {
  return (
    <div className="floating" aria-label="Liên hệ nhanh">
      {/* Hotline Button */}
      <a
        className="floating__phone"
        href={tel(site.hotline)}
        aria-label={`Gọi hotline ${site.hotline}`}
      >
        <FaPhoneVolume />
      </a>

      {/* Zalo Button */}
      <a
        className="floating__zalo"
        href={site.zalo}
        target="_blank"
        rel="noreferrer"
        aria-label="Nhắn tin qua Zalo"
      >
        Zalo
      </a>

      {/* Messenger Button */}
      <a
        className="floating__mess"
        href={site.messenger}
        target="_blank"
        rel="noreferrer"
        aria-label="Nhắn tin qua Facebook Messenger"
      >
        <FaFacebookMessenger />
      </a>
    </div>
  );
}
