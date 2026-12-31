import type { IconType } from "react-icons"

export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  stack: string[]
  model?: "pitch" | "chart" | "board"
  image?: string
  demo?: string
  github: string
  highlight?: boolean
}

export interface Experience {
  id: string
  role: string
  company: string
  period: string
  highlights: string[]
}

export interface Skill {
  name: string
  icon: IconType
  color: string
}
