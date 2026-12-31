import type { Experience } from "@/types"
import { currentJob } from "./profile"

export const experiences: Experience[] = [
  {
    id: "vnpt",
    ...currentJob,
    period: "01/2026 — Hiện tại",
    description:
      "Mình bắt đầu với việc phát triển giao diện ứng dụng nội bộ bằng Vue 3 theo kiến trúc micro-frontend. Hiện mình phụ trách thêm phần backend, xây dựng REST API bằng Java với Spring Boot.",
  },
  {
    id: "xpro",
    role: "Fullstack Developer",
    company: "XPro Group",
    period: "06/2025 — 01/2026",
    description:
      "Xây dựng web app & API cho các sản phẩm của công ty với stack Next.js, Node.js, Express, MySQL. Tham gia thiết kế DB, viết REST API và phát triển UI.",
  },
  {
    id: "haui",
    role: "Sinh viên Công nghệ Thông tin",
    company: "Đại học Công nghiệp Hà Nội (HaUI)",
    period: "2021 — 2026",
    description:
      "Chuyên ngành Công nghệ thông tin - Tốt nghiệp bằng giỏi với GPA: 3.25. Đồ án tốt nghiệp: Sport Booker — hệ thống đặt sân tích hợp AI Chatbot.",
  },
]
