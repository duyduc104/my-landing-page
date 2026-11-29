# HomeHN Web (React + TypeScript + Vite)

Website công ty Xây Dựng & Cải Tạo HOMEHANOI, được xây dựng bằng React 18, TypeScript và Vite với cấu trúc module hóa rõ ràng, dễ đọc và dễ bảo trì.

---

## 🚀 Khởi chạy dự án

```bash
# 1. Cài đặt dependencies (nếu chưa cài)
npm install

# 2. Khởi chạy dev server (mở http://localhost:5173)
npm run dev

# 3. Kiểm tra kiểu dữ liệu TypeScript
npm run lint

# 4. Đóng gói cho môi trường production -> dist/
npm run build
```

---

## 🔄 Đồng bộ nội dung từ website WordPress nguồn

```bash
npm run sync
```
- Dữ liệu bài viết/trang được đồng bộ và lưu vào: `src/data/content.json`.
- Toàn bộ hình ảnh được tải về thư mục: `public/images/` (được tham chiếu qua `/images/<tên_ảnh>`).

---

## 📁 Cấu trúc thư mục mã nguồn (`src/`)

```
src/
├── config/              # Cấu hình website
│   ├── site.ts          # Thông tin doanh nghiệp (Tên, Hotline, Địa chỉ, Email, Mạng XH)
│   └── navigation.ts    # Danh sách menu chính và danh mục dịch vụ
├── types/               # Định nghĩa TypeScript interfaces dùng chung
│   └── index.ts         # NavItem, Category, Entry, ContactFormData, SiteConfig...
├── data/                # Nguồn dữ liệu
│   ├── content.json     # Dữ liệu cào từ website nguồn
│   ├── seed.ts          # Dữ liệu dự phòng mẫu
│   └── entries.ts       # Các hàm helper truy vấn bài viết & tìm kiếm
├── components/          # Các React Component tái sử dụng
│   ├── common/          # PostCard, Breadcrumb, ShareBar...
│   └── layout/          # Header, Footer, Sidebar, ContactCta, FloatingContact, Layout
├── pages/               # Các trang giao diện chính (Routes độc lập)
│   ├── HomePage.tsx     # Trang chủ (/)
│   ├── AboutPage.tsx    # Trang Về Chúng Tôi (/ve-chung-toi)
│   ├── ServicesPage.tsx # Trang Dịch Vụ (/dich-vu)
│   ├── ProjectsPage.tsx # Trang Dự Án Tiêu Biểu (/du-an)
│   ├── RecruitmentPage.tsx # Trang Tuyển Dụng (/tuyen-dung)
│   ├── ConsultingPage.tsx  # Trang Tư Vấn (/tu-van)
│   ├── ContactPage.tsx  # Trang Liên Hệ (/lien-he)
│   ├── CategoryPage.tsx # Trang danh mục bài viết (/category/:slug)
│   ├── EntryPage.tsx    # Trang chi tiết bài viết blog (/:slug)
│   ├── SearchPage.tsx   # Trang kết quả tìm kiếm (/tim-kiem)
│   └── NotFoundPage.tsx # Trang 404
├── styles/              # Hệ thống Stylesheets CSS chuẩn mực
│   ├── variables.css    # Khai báo biến màu sắc, font, layout, shadows
│   ├── global.css       # Reset CSS, Typography, Utility classes, Buttons
│   ├── layout.css       # Header, Navigation, Footer, Sidebar, Floating Actions
│   ├── components.css   # PostCard, Grid, ShareBar, Article Content
│   ├── elementor.css    # Styling cho các trang HTML WordPress Elementor
│   └── contact.css      # Styling riêng cho trang Liên hệ
├── App.tsx              # Cấu hình Router React-Router-DOM v6
└── main.tsx             # Entrypoint khởi tạo React DOM
```

---

## 🛠️ Hướng dẫn tùy biến khi bàn giao

1. **Thông tin công ty (Tên, Hotline, Địa chỉ, Email)**: Sửa trực tiếp tại [`src/config/site.ts`](file:///c:/Users/Adminstrator/Downloads/homehn-web/homehn-web/src/config/site.ts).
2. **Menu thanh điều hướng**: Sửa tại [`src/config/navigation.ts`](file:///c:/Users/Adminstrator/Downloads/homehn-web/homehn-web/src/config/navigation.ts).
3. **Màu sắc thương hiệu & Font chữ**: Thay đổi mã màu `--c-primary` tại [`src/styles/variables.css`](file:///c:/Users/Adminstrator/Downloads/homehn-web/homehn-web/src/styles/variables.css).
4. **Form & Trang Liên hệ**: Quản lý tại [`src/pages/ContactPage.tsx`](file:///c:/Users/Adminstrator/Downloads/homehn-web/homehn-web/src/pages/ContactPage.tsx).
