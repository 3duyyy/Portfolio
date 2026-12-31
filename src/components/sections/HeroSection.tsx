import { FiArrowDown, FiArrowDownRight, FiGithub, FiMapPin } from "react-icons/fi"
import { currentJob, profile } from "@/data/profile"
import FadeIn from "@/components/animations/FadeIn"
import MagneticLink from "@/components/animations/MagneticLink"
import Parallax from "@/components/animations/Parallax"
import HeroVisual, { MotionToggle } from "@/components/three/HeroVisual"
import HeroRole from "@/components/ui/HeroRole"
import styles from "./HeroSection.module.css"

export default function HeroSection() {
  return (
    <section id="hero" className={styles.hero}>
      <div aria-hidden className={styles.sky} />
      <div aria-hidden className={styles.floor} />
      <div className={`page-width ${styles.intro}`}>
        <div className={styles.copy}>
          <FadeIn y={12}>
            <span className={styles.available}>Sẵn sàng hợp tác</span>
          </FadeIn>
          <FadeIn delay={0.06} y={14}>
            <p className={styles.greeting}>Xin chào, mình là</p>
            <h1>{profile.name}<span>.</span></h1>
            <HeroRole />
          </FadeIn>
          <FadeIn delay={0.14} y={14}>
            <p className={styles.bio}>
              Tại <strong>{currentJob.company}</strong>, {profile.tagline}{" "}
              <span className="max-[601px]:hidden">Mình cũng làm việc với React, Next.js và Node.js.</span>
            </p>
          </FadeIn>
          <FadeIn delay={0.21} y={14} className={styles.actions}>
            <MagneticLink href="#projects" className="button-primary group">
              Xem dự án <FiArrowDownRight className="action-icon" size={20} />
            </MagneticLink>
            <MagneticLink href={profile.github} target="_blank" rel="noreferrer" className="button-secondary group">
              <FiGithub className="action-icon" size={19} /> GitHub
            </MagneticLink>
          </FadeIn>
        </div>
        <Parallax className={styles.art} distance={54}>
          <HeroVisual />
        </Parallax>
      </div>
      <div className={`page-width ${styles.bottom}`}>
        <span className={styles.location}><FiMapPin /> {profile.location}</span>
        <a href="#about" className={styles.scroll}>
          <span className={styles.mouse} />
          Cuộn để khám phá <FiArrowDown />
        </a>
        <MotionToggle />
      </div>
    </section>
  )
}
