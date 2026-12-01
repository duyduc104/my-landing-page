import { useState, useEffect, type FormEvent, type ChangeEvent } from 'react';
import {
  FaLocationDot,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
  FaFacebookMessenger,
  FaGoogle,
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6';
import Breadcrumb from '@/components/common/Breadcrumb';
import { site, tel } from '@/config/site';
import type { ContactFormData } from '@/types';

const INITIAL_FORM: ContactFormData = {
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [loading, setLoading] = useState<boolean>(false);
  const [lastMailUrls, setLastMailUrls] = useState<{
    gmailUrl: string;
    mailtoUrl: string;
  } | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Cập nhật tiêu đề tab trình duyệt khi vào trang Liên hệ
  useEffect(() => {
    document.title = `Liên hệ - ${site.shortName}`;
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /**
   * Tạo link Gmail và chuyển hướng mượt mà không bị chặn popup
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Vui lòng nhập họ tên và số điện thoại liên hệ.',
      });
      return;
    }

    setLoading(true);
    setStatusMessage(null);

    // Chuẩn bị tiêu đề và nội dung thư gửi tới Gmail công ty
    const targetEmail = site.email; // xaydungcaitaohomehn@gmail.com
    const emailSubject = `[Liên hệ tư vấn] - ${
      formData.subject.trim() || 'Yêu cầu tư vấn dịch vụ'
    } - ${formData.name.trim()}`;

    const emailBody = [
      `Kính gửi Công ty TNHH Xây Dựng và Cải Tạo Nam Khôi,`,
      ``,
      `Tôi gửi thông tin liên hệ và yêu cầu tư vấn với nội dung như sau:`,
      `--------------------------------------------------`,
      `• Họ và tên: ${formData.name.trim()}`,
      `• Số điện thoại: ${formData.phone.trim()}`,
      `• Email liên hệ: ${formData.email.trim() || 'Chưa cung cấp'}`,
      `• Hạng mục quan tâm: ${
        formData.subject.trim() || 'Tư vấn xây dựng / cải tạo'
      }`,
      `• Nội dung chi tiết:`,
      `${
        formData.message.trim() ||
        'Kính nhờ quý công ty liên hệ tư vấn khảo sát và báo giá trực tiếp.'
      }`,
      `--------------------------------------------------`,
      `Rất mong nhận được phản hồi sớm từ quý công ty!`,
      `Trân trọng.`,
    ].join('\n');

    // Link mở trực tiếp trình soạn thư của Gmail trên Web
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      targetEmail
    )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(
      emailBody
    )}`;

    // Link mailto dự phòng
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    setLastMailUrls({ gmailUrl, mailtoUrl });

    // Mở Gmail trên tab mới
    try {
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // Bỏ qua lỗi nếu trình duyệt chặn
    }

    setLoading(false);
    setStatusMessage({
      type: 'success',
      text: '✓ Đã tạo thư thành công! Vui lòng bấm nút đỏ bên dưới nếu trình duyệt chưa tự mở tab Gmail.',
    });

    // Reset form
    setFormData(INITIAL_FORM);
  };

  return (
    <div className="contact-page">
      <Breadcrumb items={[{ label: 'Liên hệ' }]} />

      {/* Hero Banner */}
      <div className="contact-hero">
        <h1 className="contact-hero__title">Liên hệ với Công ty Nam Khôi</h1>
        <p className="contact-hero__lead">
          Tư vấn, thiết kế và thi công xây mới trọn gói chìa khóa trao tay, cải tạo nhà ở bài bản. Hotline hỗ trợ:{' '}
          <a className="contact-hero__hotline" href={tel(site.hotline)}>
            {site.hotline}
          </a>{' '}
          -{' '}
          <a className="contact-hero__hotline" href={tel(site.hotline2)}>
            {site.hotline2}
          </a>
        </p>
      </div>

      {/* Main 2-Column Section */}
      <div className="contact-layout">
        {/* Left Column: Direct Info */}
        <div className="contact-info">
          {/* Address */}
          <div className="contact-card">
            <div className="contact-card__icon">
              <FaLocationDot />
            </div>
            <div className="contact-card__body">
              <h4>Địa chỉ văn phòng</h4>
              <p>{site.addressFull}</p>
            </div>
          </div>

          {/* Hotline */}
          <div className="contact-card">
            <div className="contact-card__icon">
              <FaPhone />
            </div>
            <div className="contact-card__body">
              <h4>Hotline hỗ trợ & Báo giá</h4>
              <p>
                <a href={tel(site.hotline)}>{site.hotline}</a>
                <a href={tel(site.hotline2)}>{site.hotline2}</a>
              </p>
              <p style={{ fontSize: '13px', color: '#888' }}>
                Hỗ trợ tư vấn khảo sát tận nơi miễn phí.
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="contact-card">
            <div className="contact-card__icon">
              <FaEnvelope />
            </div>
            <div className="contact-card__body">
              <h4>Hòm thư điện tử (Gmail)</h4>
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <p>
                <a href={`mailto:${site.email2}`}>{site.email2}</a>
              </p>
            </div>
          </div>

          {/* Working Hours */}
          <div className="contact-card">
            <div className="contact-card__icon">
              <FaClock />
            </div>
            <div className="contact-card__body">
              <h4>Thời gian làm việc</h4>
              <p>Thứ 2 – Chủ Nhật: 08:00 – 18:30</p>
              <p style={{ fontSize: '13px', color: '#888' }}>
                Tiếp nhận yêu cầu khẩn cấp 24/7 qua Hotline / Zalo.
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="contact-quick-actions">
            <a
              className="contact-action-btn contact-action-btn--phone"
              href={tel(site.hotline)}
            >
              <FaPhone /> Gọi Hotline
            </a>
            <a
              className="contact-action-btn contact-action-btn--zalo"
              href={site.zalo}
              target="_blank"
              rel="noreferrer"
            >
              Nhắn tin Zalo
            </a>
            <a
              className="contact-action-btn contact-action-btn--messenger"
              href={site.messenger}
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebookMessenger /> Messenger
            </a>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="contact-form-card">
          <h3>Gửi yêu cầu tư vấn qua Gmail</h3>
          <p>
            Điền thông tin bên dưới và bấm nút <strong>Gửi qua Gmail</strong>.
            Hệ thống sẽ tự động điền sẵn toàn bộ nội dung vào hòm thư Gmail để bạn gửi tới chúng tôi ngay lập tức!
          </p>

          {statusMessage && (
            <div
              className={`form-alert ${
                statusMessage.type === 'success'
                  ? 'form-alert--success'
                  : 'form-alert--error'
              }`}
            >
              <div>{statusMessage.text}</div>
              {statusMessage.type === 'success' && lastMailUrls && (
                <div
                  style={{
                    marginTop: '12px',
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  <a
                    href={lastMailUrls.gmailUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#d93025',
                      color: '#ffffff',
                      padding: '8px 16px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: 700,
                      boxShadow: '0 2px 6px rgba(217, 48, 37, 0.3)',
                    }}
                  >
                    <FaGoogle /> Bấm vào đây để mở Gmail{' '}
                    <FaArrowUpRightFromSquare style={{ fontSize: '11px' }} />
                  </a>
                  <a
                    href={lastMailUrls.mailtoUrl}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#1976d2',
                      color: '#ffffff',
                      padding: '8px 16px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: 600,
                    }}
                  >
                    <FaEnvelope /> Mở ứng dụng Mail khác
                  </a>
                </div>
              )}
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">
                Họ và tên của bạn <span className="required">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-input"
                placeholder="Ví dụ: Nguyễn Văn A"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="phone">
                Số điện thoại liên hệ <span className="required">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className="form-input"
                placeholder="Ví dụ: 0912 345 678"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Địa chỉ Email của bạn
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                placeholder="email@example.com (để chúng tôi gửi báo giá chi tiết)"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="subject">
                Hạng mục / Dịch vụ quan tâm
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                className="form-input"
                placeholder="Ví dụ: Xây nhà mới trọn gói 4 tầng, Thiết kế thi công nhà phố..."
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="message">
                Nội dung yêu cầu / Địa điểm công trình
              </label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                rows={4}
                placeholder="Mô tả sơ lược về diện tích, hiện trạng ngôi nhà và thời gian bạn muốn khảo sát..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="form-submit-btn"
              disabled={loading}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
              }}
            >
              <FaPaperPlane /> {loading ? 'Đang xử lý...' : 'Gửi Yêu Cầu Qua Gmail'}


            </button>
          </form>
        </div>
      </div>

      {/* Google Maps Section */}
      <div className="contact-map-card">
        <h3>Bản đồ vị trí văn phòng</h3>
        <iframe
          title="Bản đồ vị trí văn phòng Công ty Nam Khôi"
          src="https://maps.google.com/maps?q=332a%20P.%20V%C4%A9nh%20H%C6%B0ng%2C%20V%C4%A9nh%20H%C6%B0ng%2C%20Hai%20B%C3%A0%20Tr%C6%B0ng%2C%20H%C3%A0%20N%E1%BB%99i%2C%20Vi%E1%BB%87t%20Nam&t=m&z=16&output=embed&iwloc=near&maptype=road"
          loading="lazy"
        />
      </div>
    </div>
  );
}
