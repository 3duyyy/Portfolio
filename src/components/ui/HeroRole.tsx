import { profile } from "@/data/profile"

export default function HeroRole() {
  return (
    <p className="hero-role">
      {profile.roles[0]}<span className="typing-caret" aria-hidden />
    </p>
  )
}
