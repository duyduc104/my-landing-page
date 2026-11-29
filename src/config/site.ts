import type { SiteConfig } from '@/types';

/**
 * Thông tin doanh nghiệp — dễ dàng cập nhật thông tin khi bàn giao
 */
export const site: SiteConfig = {
  name: 'Công ty TNHH Xây Dựng và Cải Tạo HOMEHANOI',
  shortName: 'HomeHN',
  slogan: `Tư vấn, thiết kế, thi công xây mới, sửa chữa cải tạo nhà ở, văn phòng... trọn gói\n
    Nguyên tắc Khách hàng cảm nhận qua nội dung
    - Bán giải pháp, không bán sản phẩm Nam Khôi Home tìm hiểu vấn đề của ngôi nhà trước khi đề xuất dịch vụ.
    - Cung cấp giá trị, không chỉ cạnh tranh giá Giúp khách hàng cân đối ngân sách, công năng và giá trị lâu dài.
    - Bằng chứng thay cho quảng cáo Cần chứng minh bằng khảo sát, dự toán, hồ sơ và công trình thực tế.
    - Kết quả thay cho lời hứa Tập trung vào chất lượng, tiến độ và sự an tâm trong quá trình thi công.
    - Thấu hiểu thay vì tâng bốc Bắt đầu bằng những băn khoăn thực tế của gia chủ.
    - Để khách hàng tự lựa chọn Không thúc ép ký hợp đồng; cho phép khách hàng bắt đầu từ việc trao đổi và lên kế hoạch.`,
  address: '12, ngõ 54 Kim Ngưu, Hà Nội',
  addressFull: '12, ngõ 54 Kim Ngưu, Hai Bà Trưng, Hà Nội',
  hotline: '0763.550.999',
  hotline2: '0368.273.587',
  email: 'xaydungcaitaohomehn@gmail.com',
  email2: 'info@xaydungcaitaohomehn.com',
  zalo: 'https://zalo.me/0763550999',
  messenger: 'https://m.me/XayDungCaiTaoHomeHaNoi',
  socials: {
    facebook: 'https://facebook.com/XayDungCaiTaoHomeHaNoi',
    youtube: 'https://www.youtube.com/@XâyDựngCảiTạoHomeHN',
    tiktok: 'https://www.tiktok.com/@xaydungcaitaohomehn',
  },
  logo: '/images/Logo-web.png', // Tải về qua lệnh sync
  logoRemote:
    'https://xaydungcaitaohomehn.com/wp-content/uploads/2024/10/Logo-web.png',
};

/**
 * Tiện ích chuyển chuỗi số điện thoại thành link tel:
 */
export function tel(phoneNumber: string): string {
  return `tel:${phoneNumber.replace(/\D/g, '')}`;
}
