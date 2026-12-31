"use client"

import { m, useInView, useScroll } from "framer-motion"
import { useRef } from "react"
import { experiences } from "@/data/experiences"
import type { Experience } from "@/types"
import FadeIn from "@/components/animations/FadeIn"
import SectionHeading from "@/components/ui/SectionHeading"
import { useMotionPreferences } from "@/components/animations/MotionProvider"

export default function ExperienceSection() {
  const timeline = useRef<HTMLDivElement>(null)
  const { canAnimate } = useMotionPreferences()
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 75%", "end 55%"] })
  return (
    <section id="experience" className="portfolio-section">
      <div className="page-width grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-36">
          <SectionHeading label="Timeline" title="Kinh nghiệm làm việc" />
          <div className="planet-scene" aria-hidden>
            <div className="planet"><i /></div>
          </div>
        </div>
        <div ref={timeline} className="relative ml-3 border-l border-white/15 pl-6 sm:ml-6 sm:pl-12">
          <m.div
            aria-hidden
            className="timeline-progress absolute -left-px top-0 bottom-0 w-px origin-top bg-gradient-to-b from-sky-400 via-cyan-300 to-sky-400/20"
            style={{ scaleY: canAnimate ? scrollYProgress : 1 }}
          />
          {experiences.map((experience) => (
            <ExperienceItem key={experience.id} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceItem({ experience }: { experience: Experience }) {
  const ref = useRef<HTMLDivElement>(null)
  const active = useInView(ref, { margin: "-15% 0px -35% 0px" })
  return (
    <div ref={ref} data-active={active} className="timeline-item relative mb-7 last:mb-0">
      <span
        aria-hidden
        className="absolute -left-[33px] top-7 flex h-4 w-4 items-center justify-center sm:-left-[57px]"
      >
        <span className="timeline-dot relative h-3.5 w-3.5 rounded-full bg-slate-500" />
      </span>
      <FadeIn y={16} className="surface p-5 sm:p-7">
        <p className="text-xs font-medium tracking-widest text-sky-300 uppercase">{experience.period}</p>
        <h3 className="mt-2 text-lg font-semibold sm:text-xl">{experience.role}</h3>
        <p className="timeline-company mt-1 text-sm font-medium text-slate-300">{experience.company}</p>
        <ul className="mt-4 list-disc space-y-2 pl-4 text-[15px] leading-relaxed text-[var(--muted)] marker:text-sky-400">
          {experience.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </FadeIn>
    </div>
  )
}
