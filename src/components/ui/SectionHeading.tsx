import FadeIn from "@/components/animations/FadeIn"

type Props = {
  label: string
  title: string
  description?: string
}

export default function SectionHeading({ label, title, description }: Props) {
  return (
    <FadeIn>
      <p className="section-label">{label}</p>
      <h2 className="section-title">{title}</h2>
      {description && <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">{description}</p>}
    </FadeIn>
  )
}
