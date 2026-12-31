import ScrollReveal, { StaggerItem } from "@/components/animations/ScrollReveal"
import TextReveal from "@/components/animations/TextReveal"
import MagneticLink from "@/components/animations/MagneticLink"
import { FiMail, FiFacebook, FiSend, FiArrowUpRight, FiMapPin } from "react-icons/fi"
import { SiTelegram, SiZalo } from "react-icons/si"
import FadeIn from "@/components/animations/FadeIn"
import { profile } from "@/data/profile"

const channels = [
  { label: "Gmail", value: profile.email, href: `mailto:${profile.email}`, icon: FiMail, color: "#ff929d" },
  { label: "Facebook", value: "Messenger / Profile", href: profile.facebook, icon: FiFacebook, color: "#68aaff" },
  { label: "Zalo", value: "Chat trực tiếp", href: profile.zalo, icon: SiZalo, color: "#7e98ff" },
  { label: "Telegram", value: "Nhắn tin nhanh", href: profile.telegram, icon: SiTelegram, color: "#5ce1ff" },
]

export default function ContactSection() {
  return (
    <section id="contact" className="portfolio-section overflow-hidden">
      <div className="page-width grid items-center gap-12 lg:grid-cols-[.75fr_1fr]">
        <FadeIn>
          <p className="section-label">Get in touch</p>
          <h2 className="section-title">
            <TextReveal text="Cùng kết nối nhé!" />
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-[var(--muted)]">
            Muốn hợp tác, trao đổi công nghệ hay chỉ đơn giản là chào hỏi? Chọn kênh bạn thấy thuận tiện nhé.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-slate-300">
            <FiMapPin className="text-sky-400" /> {profile.location}
          </p>
          <MagneticLink href={`mailto:${profile.email}`} className="button-primary group mt-8">
            <FiSend className="action-icon" /> Gửi email ngay
          </MagneticLink>
        </FadeIn>
        <ScrollReveal className="grid gap-5 sm:grid-cols-2" stagger={0.08}>
          {channels.map(({ label, value, href, color, icon: Icon }) => (
            <StaggerItem key={label}>
              <a href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="surface channel group flex items-center gap-4 p-5 sm:flex-col sm:items-start sm:p-6"
                style={{ color }}>
                <span className="contact-icon"><Icon size={26} /></span>
                <div className="min-w-0 flex-1 sm:max-w-full">
                  <p className="text-lg font-semibold tracking-tight text-white">{label}</p>
                  <p className="mt-0.5 break-words text-sm text-[var(--muted)]">{value}</p>
                </div>
                <FiArrowUpRight className="action-icon shrink-0 sm:absolute sm:top-6 sm:right-6" size={20} />
              </a>
            </StaggerItem>
          ))}
        </ScrollReveal>
      </div>
    </section>
  )
}
