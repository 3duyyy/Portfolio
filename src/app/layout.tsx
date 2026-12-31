import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/ui/Navbar"
import Footer from "@/components/ui/Footer"
import MotionProvider from "@/components/animations/MotionProvider"
import AmbientEffects from "@/components/animations/AmbientEffects"
import { currentJob, profile } from "@/data/profile"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
})

const title = `${profile.name} — ${currentJob.role} tại ${currentJob.company}`
const description = `Portfolio của ${profile.name}, ${currentJob.role} tại ${currentJob.company}. Phát triển ứng dụng web với Vue 3, React, Next.js, Java, Spring Boot và Node.js.`

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    profile.name, "Portfolio", currentJob.role, currentJob.company, "Java", "Spring Boot", "REST API",
    "Vue 3", "React", "Next.js", "Node.js", "Express", "HaUI",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "vi_VN",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${inter.variable} h-full`}>
      <body className="relative flex min-h-full flex-col antialiased">
        <MotionProvider>
          <AmbientEffects />
          <a href="#main-content" className="skip-link">
            Bỏ qua điều hướng
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <noscript>
          <style>{".motion-reveal{opacity:1!important;transform:none!important} #hero button,header button{display:none}"}</style>
        </noscript>
      </body>
    </html>
  )
}
