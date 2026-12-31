"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useEffect, useRef } from "react"
import type { MotionValue } from "framer-motion"
import FloatingObject from "./FloatingObject"

type Props = {
  active: boolean
  compact: boolean
  interactive: boolean
  greetings: number
  x: MotionValue<number>
  y: MotionValue<number>
  onReady: (ready: boolean) => void
  onUnavailable: () => void
}

function CanvasLifecycle({ onReady, onUnavailable }: Pick<Props, "onReady" | "onUnavailable">) {
  const canvas = useThree((state) => state.gl.domElement)
  const started = useRef(false)
  useFrame(() => {
    if (!started.current) {
      started.current = true
      onReady(true)
    }
  })
  useEffect(() => {
    const onLost = (event: Event) => {
      event.preventDefault()
      onUnavailable()
    }
    canvas.addEventListener("webglcontextlost", onLost)
    return () => {
      canvas.removeEventListener("webglcontextlost", onLost)
      started.current = false
      onReady(false)
    }
  }, [canvas, onReady, onUnavailable])
  return null
}

export default function HeroScene({ active, compact, interactive, x, y, greetings, onReady, onUnavailable }: Props) {
  return (
    <Canvas
      aria-hidden
      tabIndex={-1}
      dpr={compact ? [1, 1.4] : [1, 1.75]}
      camera={{ position: [0, 0, 13], fov: 24.5 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      frameloop={active ? "always" : "never"}
      fallback={null}
    >
      <FloatingObject x={x} y={y} compact={compact} interactive={interactive} greetings={greetings} />
      <CanvasLifecycle onReady={onReady} onUnavailable={onUnavailable} />
    </Canvas>
  )
}
