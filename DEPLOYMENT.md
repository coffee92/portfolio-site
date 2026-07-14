# Hướng dẫn Deploy lên Vercel

Vercel là nền tảng do chính đội ngũ Next.js phát triển — deploy nhanh nhất, miễn phí cho project cá nhân.

## Cách 1 — Deploy qua giao diện web (không cần dòng lệnh)

1. Đưa project lên GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <link-repo-github-cua-ban>
   git push -u origin main
   ```
2. Vào [vercel.com](https://vercel.com) → đăng nhập bằng GitHub.
3. Chọn **New Project** → chọn repo vừa push.
4. Vercel tự nhận diện đây là project Next.js — giữ nguyên cấu hình mặc định.
5. Bấm **Deploy**. Sau ~1–2 phút, bạn có link dạng `https://ten-project.vercel.app`.

## Cách 2 — Deploy qua Vercel CLI

```bash
npm install -g vercel
vercel login
vercel        # deploy bản preview
vercel --prod # deploy bản chính thức (production)
```

## Sau khi deploy

1. **Domain riêng (tuỳ chọn):** vào project trên Vercel → *Settings → Domains* → thêm domain bạn đã mua (VD: `phuongn92.com`), trỏ DNS theo hướng dẫn Vercel hiển thị.
2. **Cập nhật `site.url`:** mở `src/lib/data.ts`, sửa `url: "https://phuongn92.example.com"` thành domain thật — giá trị này dùng cho SEO (Open Graph, sitemap, JSON-LD).
3. **Ảnh chia sẻ mạng xã hội:** thêm file `public/og-image.jpg` (khuyến nghị 1200×630px) để link hiện ảnh đẹp khi share lên Facebook/Zalo/Twitter.
4. Mỗi lần bạn `git push` lên nhánh `main`, Vercel tự động build & deploy lại (CI/CD có sẵn, không cần cấu hình thêm).

## Deploy lên nền tảng khác (tuỳ chọn)

Project chuẩn Next.js nên cũng chạy tốt trên:
- **Netlify** — dùng plugin `@netlify/plugin-nextjs`
- **Cloudflare Pages** — dùng adapter `@cloudflare/next-on-pages`
- **VPS riêng** — build (`npm run build`) rồi chạy `npm run start` phía sau Nginx/PM2

Vercel vẫn là lựa chọn đơn giản và ổn định nhất cho Next.js App Router.
