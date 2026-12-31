import type { Project } from "@/types"

export const projects: Project[] = [
  {
    id: "sport-booker",
    title: "Sport Booker",
    subtitle: "Đồ án tốt nghiệp",
    description:
      "Hệ thống đặt sân thể thao trực tuyến với chatbot AI tư vấn lịch, gợi ý sân phù hợp và hỗ trợ thanh toán online.",
    stack: ["Nuxt.js", "Node.js", "Express", "TypeScript", "Vuetify", "TailwindCSS", "Groq SDK", "PayOS", "MySQL", "Prisma"],
    model: "pitch",
    github: "https://github.com/3duyyy/Sport-Booker",
    highlight: true,
  },
  {
    id: "smart-sale",
    title: "Smart Sale",
    subtitle: "CRM Platform",
    description: "Hệ thống quản lý khách hàng (CRM) và hỗ trợ đội ngũ sale theo dõi pipeline, phân tích doanh số.",
    stack: ["React", "MUI", "TailwindCSS", "MongoDB", "Node.js", "Express"],
    model: "chart",
    github: "https://github.com/3duyyy/CRM-SmartSale",
  },
  {
    id: "mini-trello",
    title: "Mini Trello",
    subtitle: "Task Management App",
    description:
      "Ứng dụng quản lý công việc dạng board/list/card lấy cảm hứng từ Trello, hỗ trợ kéo thả và đồng bộ dữ liệu thời gian thực.",
    stack: ["React", "MUI", "TailwindCSS", "Node.js", "Express", "MongoDB"],
    model: "board",
    github: "https://github.com/3duyyy/Trello-Web",
  },
]
