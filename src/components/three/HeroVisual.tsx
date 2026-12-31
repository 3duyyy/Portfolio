"use client"

import dynamic from "next/dynamic"
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { m, useInView, useTransform } from "framer-motion"
import { IoPause, IoPlay } from "react-icons/io5"
import { FaJava } from "react-icons/fa"
import { SiReact, SiVuedotjs, SiSpringboot } from "react-icons/si"
import styles from "./HeroVisual.module.css"
import { useMotionPreferences } from "@/components/animations/MotionProvider"
import { usePointerMotion } from "@/hooks/usePointerMotion"
import { useMediaQuery, usePageVisible } from "@/hooks/useMediaQuery"
import { profile } from "@/data/profile"

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false })

function supportsWebGL() {
  // Some browsers expose WebGL2RenderingContext but reject context creation.
  const probe = document.createElement("canvas").getContext("webgl2")
  probe?.getExtension("WEBGL_lose_context")?.loseContext()
  return Boolean(probe)
}

class SceneBoundary extends Component<{ children: ReactNode; onUnavailable: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onUnavailable()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function HeroVisual() {
  const { ref, x, y, events, canHover } = usePointerMotion<HTMLDivElement>()
  const sceneRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sceneRef, { margin: "80px" })
  const visible = usePageVisible()
  const compact = useMediaQuery("(max-width: 767px)", true)
  const { canAnimate, reducedMotion } = useMotionPreferences()
  const [greetings, setGreetings] = useState(0)
  const [eligible, setEligible] = useState(false)
  const [ready, setReady] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const onUnavailable = useCallback(() => {
    setUnavailable(true)
    setReady(false)
  }, [])
  const offsetX = useTransform(x, (value) => value * -28)
  const offsetY = useTransform(y, (value) => value * -20)

  useEffect(() => {
    if (!canAnimate || !inView || !visible || eligible || unavailable) return
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
    if (
      device.connection?.saveData ||
      (device.deviceMemory && device.deviceMemory < 4) ||
      (device.hardwareConcurrency && device.hardwareConcurrency < 4)
    )
      return
    // Let text paint before downloading the isolated WebGL chunk.
    const prepare = () => {
      if (supportsWebGL()) setEligible(true)
      else onUnavailable()
    }
    if ("requestIdleCallback" in window) {
      const idle = window.requestIdleCallback(prepare, { timeout: 1800 })
      return () => window.cancelIdleCallback(idle)
    }
    const timer = setTimeout(prepare, 700)
    return () => clearTimeout(timer)
  }, [canAnimate, inView, visible, eligible, unavailable, onUnavailable])

  // A paused WebGL canvas loses its pixels when the viewport is resized.
  const live = ready && canAnimate
  return (
    <div ref={ref} {...events} className={styles.visual} data-active={inView && visible && canAnimate}>
      <div aria-hidden className={styles.platform}>
        <div className={styles.rings}><i /><i /><i /></div>
      </div>
      <m.div aria-hidden className={styles.orbits} style={{ x: offsetX, y: offsetY }}>
        <div className={styles.path}><i /><i /></div>
        <div className={styles.path}><i /><i /></div>
        <div className={styles.path}><i /><i /></div>
        <div className={styles.react}><span><SiReact /></span></div>
        <div className={styles.vue}><span><SiVuedotjs /></span></div>
        <div className={styles.java}><span><FaJava /></span></div>
        <div className={styles.spring}><span><SiSpringboot /></span></div>
      </m.div>
      <div ref={sceneRef} className={styles.robot}>
        <span className="sr-only">Robot phi hành gia mang số <span className="hero-number">{profile.luckyNumber}</span></span>
        <div className={`orb-fallback ${styles.poster}`} data-scene-ready={live} />
        {eligible && !unavailable && !reducedMotion && (
          <SceneBoundary onUnavailable={onUnavailable}>
            <HeroScene
              active={canAnimate && visible && inView}
              compact={compact}
              interactive={canHover}
              greetings={greetings}
              x={x}
              y={y}
              onReady={setReady}
              onUnavailable={onUnavailable}
            />
          </SceneBoundary>
        )}
        {live && (
          <button type="button" title="Chào robot" aria-label="Chào robot" className={styles.wave}
            onClick={() => setGreetings((count) => count + 1)} />
        )}
      </div>
    </div>
  )
}

export function MotionToggle() {
  const { paused, reducedMotion, togglePaused } = useMotionPreferences()
  if (reducedMotion) return null
  const label = paused ? "Bật chuyển động" : "Tạm dừng chuyển động"
  return (
    <button type="button" onClick={togglePaused} aria-label={label} aria-pressed={paused}
      title={label} className={styles.pause}>
      {paused ? <IoPlay /> : <IoPause />}
    </button>
  )
}
