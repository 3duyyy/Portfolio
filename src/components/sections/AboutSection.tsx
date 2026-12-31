import Counter from "@/components/animations/Counter"
import FadeIn from "@/components/animations/FadeIn"
import SectionHeading from "@/components/ui/SectionHeading"
import ProfileLaptop from "@/components/three/ProfileLaptop"
import { currentJob, profile } from "@/data/profile"

export default function AboutSection() {
  return (
    <section id="about" className="portfolio-section">
      <div className="page-width grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading label="About me" title="Hành trình của mình" />
          <FadeIn delay={0.1} className="about-copy mt-7 space-y-5">
            <p>
              Mình là <strong>{profile.name}</strong>. Mình tốt nghiệp loại giỏi ngành Công nghệ thông tin tại{" "}
              <strong>Đại học Công nghiệp Hà Nội (HaUI)</strong> với GPA <Counter value={3.25} decimals={2} />.
            </p>
            <p>
              Mình là <strong>{currentJob.role}</strong> tại <strong>{currentJob.company}</strong>. Mình phát triển
              giao diện bằng <strong>Vue 3</strong> theo kiến trúc micro-frontend và xây dựng REST API với{" "}
              <strong>Java</strong> và <strong>Spring Boot</strong>. Mình cũng có kinh nghiệm với Node.js, Express,
              MongoDB, MySQL và SQL Server.
            </p>
            <p>
              Mình thích lập trình trên Ubuntu với Docker. Ngoài giờ làm, mình thường tập gym, đá bóng
              và chơi cầu lông.
            </p>
          </FadeIn>
        </div>
        <FadeIn delay={0.14}><ProfileLaptop /></FadeIn>
      </div>
    </section>
  )
}
