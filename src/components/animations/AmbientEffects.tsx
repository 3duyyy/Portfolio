"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import { usePageVisible } from "@/hooks/useMediaQuery"
import { useMotionPreferences } from "./MotionProvider"

type EffectStyle = CSSProperties & Record<`--${string}`, string>

const SNOWFLAKE_COUNT = 48
const TRAIL_COUNT = 18

function createSnowflakes(): Array<{ id: number; style: EffectStyle }> {
  return Array.from({ length: SNOWFLAKE_COUNT }, (_, index) => ({
    id: index,
    style: {
      "--snow-x": `${(index * 37 + 11) % 100}vw`,
      "--snow-size": `${2 + (index % 5) * 0.8}px`,
      "--snow-opacity": `${0.18 + (index % 6) * 0.08}`,
      "--snow-duration": `${11 + (index % 8) * 1.7}s`,
      "--snow-delay": `${-((index * 1.9) % 18)}s`,
      "--snow-drift": `${-42 + ((index * 29) % 84)}px`,
      "--snow-blur": `${index % 4 === 0 ? 1 : 0}px`,
    } as EffectStyle,
  }))
}

const SNOWFLAKES = createSnowflakes()

export default function AmbientEffects() {
  const { canAnimate, canHover } = useMotionPreferences()
  const pageVisible = usePageVisible()

  if (!canAnimate || !pageVisible) return null

  return (
    <>
      <div aria-hidden className="snow-field">
        {SNOWFLAKES.map((flake) => (
          <span key={flake.id} className="snowflake" style={flake.style} />
        ))}
      </div>
      {canHover ? <CursorEffects /> : null}
    </>
  )
}

function CursorEffects() {
  const glowRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<Array<HTMLSpanElement | null>>([])

  useEffect(() => {
    const glow = glowRef.current
    const ring = ringRef.current
    if (!glow || !ring) return

    let frame = 0
    let particleIndex = 0
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let glowX = targetX
    let glowY = targetY
    let ringX = targetX
    let ringY = targetY
    let lastTrailX = targetX
    let lastTrailY = targetY
    let visible = false

    const place = (element: HTMLElement, x: number, y: number) => {
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const render = () => {
      glowX += (targetX - glowX) * 0.12
      glowY += (targetY - glowY) * 0.12
      ringX += (targetX - ringX) * 0.28
      ringY += (targetY - ringY) * 0.28
      place(glow, glowX, glowY)
      place(ring, ringX, ringY)
      frame = window.requestAnimationFrame(render)
    }

    const animateParticle = (x: number, y: number, burst = false, burstIndex = 0) => {
      const particle = particlesRef.current[particleIndex % TRAIL_COUNT]
      particleIndex += 1
      if (!particle) return

      const angle = burst ? (Math.PI * 2 * burstIndex) / 8 : Math.PI / 2 + (particleIndex % 3) * 0.35
      const distance = burst ? 26 + (burstIndex % 3) * 8 : 10 + (particleIndex % 4) * 3
      const endX = Math.cos(angle) * distance
      const endY = Math.sin(angle) * distance
      const scale = 0.55 + (particleIndex % 4) * 0.18

      particle.getAnimations().forEach((animation) => animation.cancel())
      particle.style.left = `${x}px`
      particle.style.top = `${y}px`
      particle.animate(
        [
          { opacity: 0.9, transform: `translate3d(0, 0, 0) scale(${scale})` },
          { opacity: 0, transform: `translate3d(${endX}px, ${endY}px, 0) scale(0)` },
        ],
        { duration: burst ? 650 : 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      )
    }

    const show = () => {
      if (visible) return
      visible = true
      glow.dataset.visible = "true"
      ring.dataset.visible = "true"
    }

    const hide = () => {
      visible = false
      glow.dataset.visible = "false"
      ring.dataset.visible = "false"
    }

    const onPointerMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return
      targetX = event.clientX
      targetY = event.clientY
      show()

      const distance = Math.hypot(targetX - lastTrailX, targetY - lastTrailY)
      if (distance >= 10) {
        animateParticle(targetX, targetY)
        lastTrailX = targetX
        lastTrailY = targetY
      }
    }

    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return
      ring.animate(
        [
          { transform: `translate3d(${ringX}px, ${ringY}px, 0) scale(1)` },
          { transform: `translate3d(${ringX}px, ${ringY}px, 0) scale(0.72)` },
          { transform: `translate3d(${ringX}px, ${ringY}px, 0) scale(1.15)` },
          { transform: `translate3d(${ringX}px, ${ringY}px, 0) scale(1)` },
        ],
        { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      )
      for (let index = 0; index < 8; index += 1) animateParticle(event.clientX, event.clientY, true, index)
    }

    const onPointerOut = (event: globalThis.PointerEvent) => {
      if (!event.relatedTarget) hide()
    }

    frame = window.requestAnimationFrame(render)
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("pointerout", onPointerOut)
    window.addEventListener("blur", hide)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("pointerout", onPointerOut)
      window.removeEventListener("blur", hide)
    }
  }, [])

  return (
    <div aria-hidden className="cursor-effects">
      <div ref={glowRef} className="cursor-glow" data-visible="false" />
      <div ref={ringRef} className="cursor-ring" data-visible="false">
        <span />
      </div>
      {Array.from({ length: TRAIL_COUNT }, (_, index) => (
        <span
          key={index}
          ref={(element) => {
            particlesRef.current[index] = element
          }}
          className="cursor-particle"
        />
      ))}
    </div>
  )
}
