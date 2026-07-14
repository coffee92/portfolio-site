# pn1992 — Personal Portfolio & Resume Website

Website portfolio cá nhân dạng one-page, xây bằng **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion**. Trọng tâm nội dung: **Sad Template Creator (CapCut) & Content Creator**, kèm phần kinh nghiệm vận hành hệ thống.

## ✨ Tính năng

- Thiết kế tối giản, dark mode, hiệu ứng chuyển động mượt (Framer Motion)
- Hero với hiệu ứng gõ chữ (typing effect) + nền động (glow blobs)
- Thanh tiến trình cuộn (scroll progress bar) + nav sticky
- Section: Hero, About, Skills (progress bar), Experience (timeline), Projects, Stats (đếm số động), Education, Contact (form), Footer
- Form liên hệ (mở email client — dễ dàng nối thêm Formspree/Resend)
- SEO: metadata, Open Graph, Twitter Card, Schema.org (`Person`), `robots.txt` & `sitemap.xml` tự sinh
- Responsive hoàn chỉnh: mobile → ultra-wide
- Tôn trọng `prefers-reduced-motion`, focus-visible cho accessibility
- 100% nội dung nằm trong **một file duy nhất**: `src/lib/data.ts`

## 📂 Cấu trúc thư mục

```
portfolio-site/
├── public/                  # favicon, ảnh tĩnh, resume.pdf (bạn tự thêm)
├── src/
│   ├── app/
│   │   ├── layout.tsx        # font, metadata, SEO, JSON-LD
│   │   ├── page.tsx          # ghép các section lại
│   │   ├── loading.tsx       # màn hình loading
│   │   ├── robots.ts         # sinh /robots.txt
│   │   ├── sitemap.ts        # sinh /sitemap.xml
│   │   └── globals.css
│   ├── components/           # Nav, Hero, About, Skills, Experience,
│   │                          # Projects, Stats, Education, Contact, Footer...
│   └── lib/
│       └── data.ts           # ⭐ TOÀN BỘ NỘI DUNG WEBSITE — sửa ở đây
├── package.json
├── tailwind.config.ts        # bảng màu, font, animation
└── tsconfig.json
```

## 🚀 Bắt đầu nhanh

Xem chi tiết trong [`INSTALLATION.md`](./INSTALLATION.md) và [`DEPLOYMENT.md`](./DEPLOYMENT.md).

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## 🎨 Tuỳ biến

Xem chi tiết trong [`CUSTOMIZATION.md`](./CUSTOMIZATION.md) — hầu hết thay đổi (tên, liên kết, kinh nghiệm, số liệu...) chỉ cần sửa file `src/lib/data.ts`, không cần đụng vào component.

## ⚠️ Việc bạn cần tự hoàn thiện

Vì file CV gốc chưa cung cấp đủ, các phần sau đang là placeholder / nội dung mẫu — hãy cập nhật trước khi public:

| Vị trí | Việc cần làm |
|---|---|
| `src/lib/data.ts` → `site.name` | Điền họ tên đầy đủ (đang để `[Họ và Tên]`) |
| `public/resume.pdf` | Thêm file CV PDF thật (nút "Tải CV" đang trỏ tới `/resume.pdf`) |
| `src/components/Hero.tsx` | Thay khối chữ "pn" bằng ảnh đại diện thật (dùng `next/image`) |
| `public/og-image.jpg` | Thêm ảnh chia sẻ mạng xã hội (1200×630px) |
| `src/lib/data.ts` → `stats` | Số liệu (followers, lượt xem...) đang là ước lượng — cập nhật số thật |
| `src/lib/data.ts` → `site.url` | Đổi thành domain thật sau khi deploy |

> Lưu ý: mình **chủ động không tạo phần "Testimonials"** với các trích dẫn giả mạo — vì gán lời nhận xét cho người không có thật sẽ gây hiểu lầm. Nếu bạn có phản hồi thật từ người dùng CapCut/TikTok, gửi mình nội dung để thêm vào.
