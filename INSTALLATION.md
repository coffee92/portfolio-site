# Hướng dẫn cài đặt

## Yêu cầu

- **Node.js** ≥ 18.17 ([tải tại nodejs.org](https://nodejs.org))
- **npm** (đi kèm Node.js) — hoặc `pnpm` / `yarn` nếu bạn quen dùng hơn

Kiểm tra phiên bản:

```bash
node -v
npm -v
```

## Bước 1 — Giải nén project

Giải nén file `.zip` đã tải, mở terminal tại thư mục `portfolio-site`.

## Bước 2 — Cài dependencies

```bash
npm install
```

Quá trình này tải Next.js, React, Tailwind, Framer Motion, Lucide Icons... vào thư mục `node_modules`.

## Bước 3 — Chạy ở chế độ phát triển

```bash
npm run dev
```

Mở trình duyệt tại **http://localhost:3000**. Mọi thay đổi trong code sẽ tự động cập nhật (hot reload).

## Bước 4 — Build bản production (kiểm tra trước khi deploy)

```bash
npm run build
npm run start
```

Lệnh `build` sẽ tối ưu hoá toàn bộ trang (code splitting, nén ảnh, minify) và báo lỗi TypeScript/ESLint nếu có. `start` chạy bản đã build ở `http://localhost:3000`.

## Sự cố thường gặp

| Lỗi | Nguyên nhân & cách khắc phục |
|---|---|
| `Failed to fetch font` khi build | Máy không có kết nối Internet lúc build — Next.js cần tải Google Fonts (Space Grotesk, Inter, JetBrains Mono) một lần. Kiểm tra mạng rồi build lại. |
| `Module not found` | Chạy lại `npm install`, đảm bảo đang ở đúng thư mục `portfolio-site`. |
| Cổng 3000 đã được dùng | Chạy `npm run dev -- -p 3001` để đổi cổng khác. |
| Node version quá cũ | Next.js 14 yêu cầu Node ≥ 18.17. Cập nhật Node qua [nvm](https://github.com/nvm-sh/nvm) hoặc cài bản mới từ nodejs.org. |
