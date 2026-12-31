import { FiGithub, FiLinkedin, FiFacebook, FiMail, FiArrowUp } from "react-icons/fi"
import { profile } from "@/data/profile"

const socials = [
  { name: "GitHub", url: profile.github, icon: FiGithub },
  { name: "LinkedIn", url: profile.linkedin, icon: FiLinkedin },
  { name: "Facebook", url: profile.facebook, icon: FiFacebook },
  { name: "Email", url: `mailto:${profile.email}`, icon: FiMail },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030715]">
      <div className="page-width flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
        <p className="text-center text-sm text-slate-400">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js & ❤
        </p>
        <div className="flex items-center gap-2 text-slate-300">
          {socials.map(({ name, url, icon: Icon }) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}
              className="social-link grid size-11 place-items-center transition-colors hover:text-sky-300">
              <Icon size={18} />
            </a>
          ))}
          <a href="#hero" aria-label="Về đầu trang" className="social-link ml-3 grid size-11 place-items-center rounded-full border border-white/15 hover:text-sky-300">
            <FiArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
