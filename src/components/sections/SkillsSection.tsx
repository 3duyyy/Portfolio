import ScrollReveal, { StaggerItem } from "@/components/animations/ScrollReveal"
import { skills } from "@/data/skills"
import SectionHeading from "@/components/ui/SectionHeading"

export default function SkillsSection() {
  return (
    <section id="skills" className="portfolio-section">
      <div className="page-width">
        <SectionHeading
          label="Tech stack"
          title="Công nghệ sử dụng"
          description="Từ giao diện web đến REST API với Java và Spring Boot."
        />
        <ScrollReveal className="skill-grid grid grid-cols-4 lg:grid-cols-8" stagger={0.018}>
          {skills.map(({ name, icon: Icon, color }) => (
            <StaggerItem key={name}>
              <div className="skill-card" style={{ color }}>
                <Icon className="skill-icon" aria-hidden />
                <span>{name}</span>
              </div>
            </StaggerItem>
          ))}
        </ScrollReveal>
      </div>
    </section>
  )
}
