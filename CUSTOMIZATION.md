# Hướng dẫn tuỳ biến

Toàn bộ nội dung tách riêng khỏi giao diện, nên bạn có thể chỉnh sửa gần như mọi thứ **chỉ trong một file**: `src/lib/data.ts`.

## 1. Thông tin cá nhân

```ts
export const site = {
  name: "[Họ và Tên]",       // → đổi tên thật
  role: "Content & Template Creator",
  tagline: "...",             // câu giới thiệu ngắn ở Hero
  email: "phuongnguyen.tk92@gmail.com",
  phone: "0987 164 845",
  resumeUrl: "/resume.pdf",   // đặt file CV PDF vào thư mục public/
  url: "https://...",         // domain thật sau khi deploy
};
```

## 2. Mạng xã hội

Thêm/bớt/sửa trong mảng `socials` — mỗi item cần `label`, `url`, và `icon` (`tiktok` | `youtube` | `facebook` | `capcut`, xem `SocialIcon.tsx`).

## 3. Kinh nghiệm làm việc

Sửa mảng `experience`, mỗi mục có `role`, `org`, `period`, và danh sách `points` (bullet). Thêm object mới vào mảng để thêm một mốc kinh nghiệm — timeline ở `Experience.tsx` tự render, không cần sửa component.

## 4. Dự án / nội dung nổi bật

Sửa mảng `projects`. Mỗi thẻ (card) có `title`, `tag` (nhãn nhỏ), `description`, `stack` (danh sách công nghệ/công cụ), và `links` (nút bấm dẫn ra ngoài).

## 5. Số liệu thống kê (Stats)

Sửa mảng `stats` — `value` là con số cuối cùng animation sẽ đếm tới, `suffix` là ký tự thêm sau (VD: `"+"`).

## 6. Kỹ năng

- `skills.creative` / `skills.technical`: mỗi mục có `name` và `level` (0–100, quyết định độ dài thanh progress bar).
- `skills.soft`: mảng chuỗi đơn giản, hiển thị dạng pill/tag.

## 7. Đổi màu sắc thương hiệu

Toàn bộ bảng màu nằm trong `tailwind.config.ts` → `theme.extend.colors`:

```ts
colors: {
  bg: "#0B0B0B",        // nền tổng
  primary: "#111111",
  secondary: "#1A1A1A",
  card: "#181818",       // nền các thẻ/card
  accent: { DEFAULT: "#3B82F6", ... },  // màu nhấn chính
  ink: { DEFAULT: "#FFFFFF", muted: "#B0B0B0" }, // màu chữ
}
```

Đổi `accent.DEFAULT` là cách nhanh nhất để đổi toàn bộ "màu thương hiệu" của trang (nút, link, số liệu, glow...).

## 8. Đổi font chữ

Font khai báo trong `src/app/layout.tsx` qua `next/font/google`. Muốn đổi, import font khác từ danh sách [Google Fonts](https://fonts.google.com), ví dụ đổi font tiêu đề sang Manrope:

```ts
import { Manrope } from "next/font/google";
const display = Manrope({ subsets: ["latin", "vietnamese"], weight: ["600", "700"], variable: "--font-display" });
```

## 9. Thêm/bớt cả một section

Các section được ghép trong `src/app/page.tsx`:

```tsx
<Hero />
<About />
<Skills />
<Experience />
<Projects />
<Stats />
<Education />
<Contact />
```

Muốn bỏ một section: xoá dòng tương ứng (và import ở đầu file). Muốn thêm section mới: tạo file component trong `src/components/`, dùng `<Reveal>` để có hiệu ứng fade-in đồng bộ với các section khác, rồi import vào `page.tsx`.

## 10. Kết nối form liên hệ tới backend thật

Hiện `Contact.tsx` mở email client (`mailto:`) khi submit — không cần server. Muốn gửi trực tiếp (không mở app email), có 2 lựa chọn phổ biến, miễn phí cho project nhỏ:

- **[Formspree](https://formspree.io):** đổi `<form onSubmit={handleSubmit}>` thành `<form action="https://formspree.io/f/xxxxx" method="POST">`.
- **[Resend](https://resend.com) + Next.js Route Handler:** tạo `src/app/api/contact/route.ts` gọi Resend API, rồi `fetch("/api/contact", { method: "POST", body: JSON.stringify(form) })` trong `handleSubmit`.
