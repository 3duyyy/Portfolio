import ScrollReveal, { StaggerItem } from "@/components/animations/ScrollReveal"
import TiltCard from "@/components/animations/TiltCard"
import ProjectModel from "@/components/three/ProjectModel"
import SectionHeading from "@/components/ui/SectionHeading"
import Image from "next/image"
import { FiArrowUpRight, FiExternalLink, FiGithub, FiStar } from "react-icons/fi"
import { projects } from "@/data/projects"

export default function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section">
      <div className="page-width">
        <SectionHeading label="Selected work" title="Dự án nổi bật" />
        <ScrollReveal className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-6" stagger={0.1}>
          {projects.map((p) => (
            <StaggerItem key={p.id} className="h-full">
              <TiltCard className="surface flex h-full flex-col hover:border-sky-400/50">
                {p.image ? (
                  <div className="relative aspect-[1.83] overflow-hidden rounded-t-[21px]">
                    <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="project-image object-cover" />
                  </div>
                ) : p.model && <ProjectModel model={p.model} />}
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-2 text-xs font-medium tracking-widest text-sky-300 uppercase">
                    {p.highlight && <FiStar aria-label="Nổi bật" className="fill-sky-300" />}
                    {p.subtitle}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--muted)]">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((tech) => (
                      <span key={tech} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-5 border-t border-white/10 pt-3 text-sm font-medium text-slate-200">
                    <a href={p.github} target="_blank" rel="noreferrer" aria-label={`Mã nguồn ${p.title}`}
                      className="animated-link inline-flex min-h-11 items-center gap-2 hover:text-sky-300">
                      <FiGithub size={17} /> Mã nguồn <FiArrowUpRight />
                    </a>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer"
                        className="animated-link inline-flex min-h-11 items-center gap-2 hover:text-sky-300">
                        <FiExternalLink /> Demo
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </ScrollReveal>
      </div>
    </section>
  )
}
