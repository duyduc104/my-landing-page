import type { NavItem } from '@/types';

/**
 * Tiện ích tạo nhanh mục điều hướng theo slug bài viết / trang
 */
const createNavItem = (label: string, slug: string): NavItem => ({
  label,
  to: `/${slug}`,
});

/**
 * Danh sách menu chính trên thanh điều hướng Header
 */
export const mainNav: NavItem[] = [
  {
    label: 'Trang chủ',
    to: '/',
  },
  createNavItem('Về chúng tôi', 've-chung-toi'),
  {
    label: 'Xây mới trọn gói',
    to: '/category/xay-moi',
    children: [
      createNavItem(
        'Xây nhà mới trọn gói',
        'xay-nha-tron-goi-2025-giai-phap-tat-tay-trong-mot-an-tam-song-thanh-thoi'
      ),
      createNavItem(
        'Thiết kế & xây dựng nhà trọn gói',
        'thiet-ke-xay-dung-nha-tron-goi-tai-ha-noi-tu-van-tan-noi-gia-ca-canh-tranh'
      ),
    ],
  },
  {
    label: 'Thiết kế & Nội thất',
    to: '/category/thiet-ke-noi-that',
    children: [
      createNavItem(
        'Thiết kế nhà tại Hà Nội',
        'thiet-ke-xay-dung-nha-tron-goi-tai-ha-noi-tu-van-tan-noi-gia-ca-canh-tranh'
      ),
      createNavItem(
        'Thiết kế phòng ngủ',
        'thiet-ke-phong-ngu-dep-hop-tui-tien-tai-ha-noi'
      ),
      createNavItem(
        'Thiết kế phòng khách',
        'thiet-ke-phong-khach-dep-hop-tui-tien-tai-ha-noi'
      ),
      createNavItem(
        'Thiết kế phòng bếp',
        'thiet-ke-sua-chua-cai-tao-phong-bep-chuyen-nghiep-gia-re-homehn'
      ),
    ],
  },
  {
    label: 'Cải tạo',
    to: '/category/cai-tao',
    children: [
      createNavItem(
        'Cải tạo cửa hàng kinh doanh',
        'thiet-ke-cai-tao-cua-hang-showroom-chuyen-nghiep-thi-cong-nhanh-chi-phi-thap-bao-hanh-dai-han'
      ),
      createNavItem(
        'Cải tạo nhà hàng ăn/ cafe',
        'dich-vu-cai-tao-nha-hang-tron-goi-tai-ha-noi-thi-cong-nhanh-chi-phi-re-bao-hanh-dai-han-homehn'
      ),
      createNavItem(
        'Cải tạo văn phòng',
        'sua-chua-cai-tao-van-phong-tai-ha-noi-tron-goi-dich-vu-gia-re-thi-cong-nhanh-bao-hanh-lau-dai'
      ),
      createNavItem(
        'Cải tạo chung cư',
        'dich-vu-sua-chua-cai-tao-chung-cu-cu-thi-cong-nhanh-gia-re-bao-hanh-lau-dai'
      ),
      createNavItem(
        'Cải tạo nhà phố cũ',
        'dich-vu-cai-tao-nha-pho-tron-goi-tai-ha-noi-bao-hanh-5-10-nam'
      ),
      createNavItem(
        'Cải tạo nhà tập thể cũ',
        'sua-chua-cai-tao-nha-tap-the-cu-tai-ha-noi-thi-cong-tron-goi-uy-tin'
      ),
    ],
  },
  {
    label: 'Dịch vụ khác',
    to: '/category/dich-vu-khac',
    children: [
      createNavItem(
        'Lắp đặt biển quảng cáo/bảng hiệu',
        'dich-vu-lap-dat-bien-bang-gia-re-chi-tu-499k'
      ),
      createNavItem(
        'Thi công ốp lát',
        'homehn-op-lat-chuyen-nghiep-gia-thanh-hop-ly-bao-hanh-3-nam'
      ),
      createNavItem(
        'Thi công trần/vách thạch cao',
        'bao-gia-thi-cong-tran-vach-thach-cao-giai-dap-bao-nhieu-tien-1m2'
      ),
      createNavItem(
        'Sửa chữa/thi công điện nước',
        'dich-vu-sua-chua-thi-cong-dien-nuoc-gia-re-tai-ha-noi-uy-tin-bao-hanh-tan-tam'
      ),
      createNavItem(
        'Thi công cửa/vách nhôm kính',
        'dich-vu-thi-cong-lap-dat-cua-vach-nhom-kinh-uy-tin-nhat-tai-ha-noi-bao-hanh-2-nam'
      ),
      createNavItem(
        'Xử lý chống thấm',
        'dich-vu-chong-tham-tai-ha-noi-chong-tham-xu-ly-dut-diem-bao-hanh-10-20-nam'
      ),
      createNavItem(
        'Sàn nhựa – Sàn gỗ – Sàn gỗ công nghiệp',
        'lap-dat-san-go-san-nhua-gia-re-noi-that-dong-san'
      ),
      createNavItem(
        'Sơn nhà cũ / mới',
        'dich-vu-son-nha-chuyen-nghiep-re-nhat-tai-ha-noi-uy-tin-bao-hanh-5-nam'
      ),
      createNavItem('Đập phá & chuyển trạc', 'bao-gia-dap-pha-chuyen-trac-homehn'),
    ],
  },
  {
    label: 'Tin tức',
    to: '/category/tin-tuc',
  },
  createNavItem('Liên hệ', 'lien-he'),
];

/**
 * Tiêu đề hiển thị cho các danh mục bài viết
 */
export const categoryTitles: Record<string, string> = {
  'xay-moi': 'Xây Mới Trọn Gói',
  'cai-tao': 'Cải Tạo Nhà Cửa',
  'thiet-ke-noi-that': 'Thiết Kế & Nội Thất',
  'dich-vu-khac': 'Dịch Vụ Khác',
  'tin-tuc': 'Tin Tức & Kinh Nghiệm',
  'du-an-tieu-bieu': 'Dự Án Tiêu Biểu',
};
