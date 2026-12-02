# Terra Pickleball — Frontend

Frontend cho hệ thống đặt sân pickleball Terra Pickleball. Xem tổng quan toàn dự án (bao gồm backend) tại [../README.md](../README.md), và chi tiết từng tính năng tại [../FEATURE.md](../FEATURE.md).

## Tech stack

- **React 19** + **Vite** — build tool, HMR
- **Tailwind CSS v4** — theme màu/font tuỳ chỉnh riêng (xem `src/app/styles/theme.css`, khối `@theme`), không dùng file `tailwind.config.js` (Tailwind v4 cấu hình thẳng trong CSS)
- **React Router v7** — điều hướng, bảo vệ route theo trạng thái đăng nhập/role
- **Zustand** — quản lý state đăng nhập (`useAuthStore`), có middleware `persist` lưu vào `localStorage`
- **Axios** — gọi API
- **React Toastify** — thông báo
- **Recharts** — biểu đồ ở trang Dashboard admin

## Cài đặt & chạy

```bash
npm install
npm run dev       # chạy dev server tại http://localhost:5173
npm run build     # build production
npm run lint      # kiểm tra ESLint
```

**Yêu cầu:** backend phải đang chạy ở `http://localhost:5050` (xem `../README.md`) — đặt địa chỉ backend qua `VITE_API_URL`. Khi biến này để trống, trình duyệt gửi request đến `/api` trên cùng origin.

## Cấu trúc thư mục

```
src/
├── app/             Điểm vào, router, layout, styles và màn hình ghép nhiều feature
├── features/
│   ├── auth/        api/, components/, hooks/, pages/, types.ts, index.ts
│   ├── courts/      Danh sách sân và khung giờ
│   ├── bookings/    Chọn lịch, lịch sử đặt sân, checkout và VNPay
│   ├── admin/       Tổng quan, quản lý sân, quản lý đơn và lịch sân
│   └── rewards/     Điểm thưởng và quà đổi điểm
├── components/      UI dùng chung
├── hooks/           Hook dùng chung
├── lib/             Axios client và cấu hình thư viện
├── utils/           Hàm dùng chung, ví dụ ngày theo múi giờ của sân
├── types/           Kiểu dữ liệu dùng chung
└── assets/          Ảnh tĩnh
```

Mỗi feature công khai các entry point mà feature khác hoặc router cần qua `index.ts`. Màn hình đang dùng React JSX. Các file `types.ts` mô tả kiểu dữ liệu API và được tham chiếu bằng JSDoc.

State giao diện ở component hoặc hook của feature. Các bộ lọc cần giữ khi chia sẻ URL ở query string. Phiên đăng nhập dùng chung đặt trong Zustand.

## Thiết kế (Terra Design System)

Bảng màu/font định nghĩa tại `src/app/styles/theme.css`:

| Token | Ý nghĩa |
|---|---|
| `bg-primary`, `text-primary` | Xanh lá thương hiệu (`#4a7c59`) |
| `bg-background` | Nền kem ấm (`#faf6f0`) |
| `text-tertiary` | Vàng hổ phách (nhấn/badge) |
| `neutral-50` → `neutral-900` | Thang xám ấm |
| `bg-success-bg`/`text-success`, tương tự cho `warning`/`error` | Màu trạng thái |
| `font-headline` | Literata (tiêu đề) |
| `font-body` | Nunito Sans (nội dung) |

Chi tiết đầy đủ về nguyên tắc thiết kế: xem mục 12 trong [FEATURE.md](../FEATURE.md).
