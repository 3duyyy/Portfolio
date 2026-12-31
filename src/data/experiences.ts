import type { Experience } from "@/types"
import { currentJob } from "./profile"

export const experiences: Experience[] = [
  {
    id: "vnpt-it",
    ...currentJob,
    period: "01/2026 — Hiện tại",
    highlights: [
      "Developed and maintained internal enterprise web applications using Vue 3 and React.js.",
      "Expanded into backend development, building REST APIs with Java and Spring Boot.",
      "Built reusable UI components and integrated RESTful APIs with backend services.",
      "Contributed to a Micro Frontend architecture using Single-SPA, supporting independent development and deployment of frontend modules.",
      "Developed complex business interfaces including data tables, filters, forms, and management screens for internal enterprise applications.",
      "Participated in code reviews, testing, bug fixing, and production deployments to maintain application quality and stability.",
    ],
  },
  {
    id: "amazinpro",
    role: "Frontend Developer",
    company: "AmazinPro",
    period: "03/2025 — 12/2025",
    highlights: [
      "Developed and enhanced production web applications using React.js, Next.js, and TypeScript.",
      "Implemented responsive interfaces from UI designs and optimized frontend behavior across different screen sizes and browsers.",
      "Managed application state and frontend business logic using Redux/Redux Toolkit, integrating RESTful APIs with backend services.",
      "Maintained existing codebases, investigated production issues, fixed bugs, and improved frontend performance and maintainability.",
    ],
  },
  {
    id: "metasol",
    role: "Frontend Developer",
    company: "Metasol",
    period: "12/2024 — 03/2025",
    highlights: [
      "Developed and maintained React.js web applications for multiple outsourcing projects based on client requirements.",
      "Built responsive, reusable UI components and integrated RESTful APIs with backend services.",
      "Contributed to the company's internal HRM system, implementing business features and improving existing modules.",
      "Collaborated with backend developers, designers, and team members to ensure code quality and timely delivery.",
    ],
  },
]
