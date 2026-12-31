# Portfolio Frontend

Ứng dụng Next.js 16 (App Router) cho portfolio cá nhân của **Nguyễn Ba Duy**.

## Tech stack

- Next.js 16 + React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion (animation)
- react-icons
- Three.js + React Three Fiber (Hero 3D tải riêng)
- Playwright (kiểm thử trình duyệt)

## Scripts

```bash
npm install      # cài dependencies
npm run dev      # dev server → http://localhost:3000
npm run build    # build production
npm run start    # chạy bản production
npm run lint     # eslint
npm run typecheck # TypeScript
npm run test:motion # responsive, reduced motion, WebGL lifecycle
```

## Cấu trúc

```
src/
├── app/                 # App Router (layout, page, globals.css)
├── components/
│   ├── animations/      # MotionProvider, reveal, parallax, tilt, magnetic
│   ├── three/           # Robot WebGL, laptop và mô hình dự án CSS 3D
│   ├── sections/        # Hero, About, Experience, Skills, Projects, Contact
│   └── ui/              # Button, Card, Input, Navbar, Footer
├── data/                # Dữ liệu tĩnh: profile, experiences, skills, projects
├── hooks/               # Custom hooks (useTypingEffect)
├── lib/                 # Tiện ích chung (utils)
└── types/               # Type chung
```

## Cập nhật nội dung

Toàn bộ nội dung hiển thị (tên, role, kinh nghiệm, skill, project, link liên hệ) đều nằm trong `src/data/`. Sửa các file đó là trang sẽ tự cập nhật.

- `data/profile.ts` — thông tin cá nhân + link Gmail / Facebook / Zalo / Telegram.
- `data/experiences.ts` — danh sách kinh nghiệm làm việc.
- `data/skills.ts` — tech stack hiển thị ở section Skills.
- `data/projects.ts` — danh sách dự án nổi bật. Chọn mô hình bằng `model` (`pitch`, `chart`, `board`) hoặc cung cấp `image` để dùng ảnh riêng. Chỉ thêm `demo` khi có URL thật.

## Motion & 3D

Robot trên trang đầu nhìn theo con trỏ. Nhấn vào robot để robot vẫy tay. Nút ở góc dưới bên phải phần mở đầu tạm dừng hoặc bật lại chuyển động. Website cũng tự theo thiết lập giảm chuyển động của hệ điều hành.

Xem [cách dựng cảnh và kiểm thử](docs/motion-refactor.md).

## Deploy

Khuyến nghị deploy trên [Vercel](https://vercel.com/new). Repo này là pure Next.js app, không cần backend.
