"use client"

import { useRef, type Ref } from "react"
import { useFrame } from "@react-three/fiber"
import { MathUtils, type Group, type ShaderMaterial } from "three"
import type { MotionValue } from "framer-motion"
import Shell from "./Shell"

function Helmet({ visorRef, detail }: { visorRef: Ref<ShaderMaterial>; detail: number }) {
  return (
    <>
      <Shell scale={[1.16, 0.92, 0.91]} shape={0.81} detail={detail} />
      <Shell position={[0, -0.035, 0.38]} scale={[1.052, 0.742, 0.665]} shape={0.76} paint="silver" detail={detail} />
      <Shell position={[0, -0.035, 0.408]} scale={[1.036, 0.727, 0.668]} shape={0.76} paint="graphite" detail={detail} />
      <Shell position={[0, -0.035, 0.446]} scale={[1.012, 0.697, 0.672]} shape={0.77} visorRef={visorRef} detail={detail} />
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 1.088, -0.02, 0]} rotation={[0, 0, side * -0.08]}>
          <Shell scale={[0.18, 0.475, 0.46]} shape={0.9} paint="graphite" shadow={0.4} />
          <Shell position={[side * 0.078, 0, 0]} scale={[0.145, 0.43, 0.42]} shape={0.94} paint="blue" />
          <Shell position={[side * 0.11, 0, 0]} scale={[0.14, 0.385, 0.38]} shape={0.95} light="#49ebff" />
          <Shell position={[side * 0.165, 0, 0]} scale={[0.136, 0.37, 0.36]} shape={0.95} />
          <Shell position={[side * 0.235, 0, 0]} scale={[0.075, 0.265, 0.26]} shape={1} paint="blue" />
        </group>
      ))}
      <group position={[0.6, 0.75, -0.15]} rotation={[0, 0, -0.32]}>
        <Shell scale={[0.135, 0.12, 0.135]} paint="graphite" />
        <Shell position={[0, 0.23, 0]} scale={[0.035, 0.23, 0.035]} shape={0.5} paint="silver" />
        <Shell position={[0, 0.48, 0]} scale={0.127} shape={1} paint="blue" shine={0.8} />
        <Shell position={[0, 0.525, 0.045]} scale={0.084} shape={1} light="#6affff" />
      </group>
    </>
  )
}

function Suit() {
  return (
    <>
      <Shell position={[0, -0.5, -0.4]} scale={[0.76, 0.65, 0.33]} paint="graphite" shape={0.45} />
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.67, -0.54, -0.48]}>
          <Shell scale={[0.18, 0.51, 0.24]} paint="blue" shape={0.52} shadow={0.6} />
          <Shell position={[0, -0.34, 0]} scale={[0.184, 0.042, 0.245]} light="#6afaff" shape={0.45} />
        </group>
      ))}
      <Shell position={[0, -1.04, 0]} scale={[0.508, 0.32, 0.394]} paint="graphite" shadow={0.6} />
      <Shell position={[0, -0.96, 0]} scale={[0.54, 0.235, 0.413]} paint="blue" shadow={0.7} />
      <Shell position={[0, -0.56, 0]} scale={[0.636, 0.61, 0.5]} shape={0.72} shadow={0.93} />
      <Shell position={[0, -0.074, 0]} scale={[0.54, 0.184, 0.47]} shape={0.6} paint="rubber" />
      <Shell position={[0, -0.135, 0]} scale={[0.53, 0.08, 0.456]} light="#69eaff" />
      <group position={[0, -0.57, 0.49]}>
        <Shell scale={[0.303, 0.256, 0.063]} shape={0.47} paint="silver" />
        <Shell position={[0, 0, 0.022]} scale={[0.281, 0.239, 0.063]} shape={0.47} paint="rubber" shine={0.12} />
        {/* Illuminated number 7 on the chest plate. */}
        <Shell position={[0, 0.114, 0.084]} scale={[0.122, 0.033, 0.019]} shape={0.38} light="#60f6ff" />
        <Shell position={[0.017, -0.02, 0.084]} rotation={[0, 0, -0.49]} scale={[0.037, 0.142, 0.02]} shape={0.42} light="#60f6ff" />
      </group>
    </>
  )
}

function Boot({ side }: { side: number }) {
  return (
    <group position={[side * 0.33, -1.14, 0]} rotation={[side < 0 ? -0.86 : -0.23, side * 0.21, side * 0.26]}>
      <Shell position={[0, -0.106, 0]} scale={[0.19, 0.31, 0.19]} paint="rubber" />
      <Shell position={[0, -0.25, 0]} scale={[0.228, 0.185, 0.22]} shadow={0.65} />
      <Shell position={[0, -0.365, 0]} scale={[0.225, 0.068, 0.225]} paint="blue" />
      <Shell position={[0, -0.552, 0.063]} scale={[0.274, 0.246, 0.353]} shape={0.65} shadow={0.5} />
      <Shell position={[0, -0.683, 0.068]} scale={[0.275, 0.143, 0.355]} shape={0.58} paint="graphite" />
      <Shell position={[0, -0.735, 0.068]} scale={[0.233, 0.116, 0.292]} shape={0.62} paint="blue" />
      <Shell position={[0, -0.775, 0.068]} scale={[0.155, 0.086, 0.2]} shape={0.66} light="#5decff" />
    </group>
  )
}

function Glove({ waving }: { waving: boolean }) {
  return (
    <>
      <Shell position={[0, -0.21, 0]} scale={[0.181, 0.316, 0.185]} shadow={0.64} />
      <Shell position={[0, -0.393, 0]} scale={[0.18, 0.11, 0.183]} paint="blue" />
      <Shell position={[0, -0.47, 0]} scale={[0.15, 0.094, 0.154]} paint="rubber" />
      <group position={[0, -0.624, 0]} rotation={[0, waving ? -0.2 : -0.65, 0]} scale={waving ? 1 : 0.86}>
        <Shell scale={[0.225, 0.208, 0.16]} shape={0.83} />
        {[-1, 0, 1].map((i) => (
          <group key={i} position={[i * 0.138, -0.145, 0]} rotation={[waving ? 0 : -1, 0, i * 0.22]}>
            <Shell scale={0.075} paint="graphite" />
            <Shell position={[0, -0.11, 0]} scale={[0.073, i ? 0.147 : 0.18, 0.083]} shape={0.82} />
          </group>
        ))}
        <Shell position={[-0.201, -0.011, 0.071]} rotation={[0, -0.27, -0.85]} scale={[0.1, 0.184, 0.102]} />
      </group>
    </>
  )
}

export default function FloatingObject({
  x, y, interactive, compact, greetings,
}: {
  x: MotionValue<number>
  y: MotionValue<number>
  interactive: boolean
  compact: boolean
  greetings: number
}) {
  const body = useRef<Group>(null)
  const head = useRef<Group>(null)
  const arm = useRef<Group>(null)
  const hand = useRef<Group>(null)
  const time = useRef(0)
  const wave = useRef({ count: 0, start: -1 })
  const visor = useRef<ShaderMaterial>(null)

  useFrame((_, delta) => {
    if (!body.current || !head.current || !arm.current || !hand.current) return
    const step = Math.min(delta, 0.05)
    time.current += step
    const t = time.current
    if (wave.current.count !== greetings) wave.current = { count: greetings, start: t }
    const elapsed = (t - wave.current.start) % 8
    const hello = elapsed < 2 ? Math.sin(elapsed * Math.PI / 2) : 0
    const horizontal = interactive ? x.get() : 0
    const vertical = interactive ? y.get() : 0
    body.current.position.y = 0.03 + Math.sin(t * 1.7) * 0.078 + hello * 0.045
    body.current.rotation.y = -0.25 + horizontal * 0.23
    body.current.rotation.z = -0.13 + Math.sin(t * 0.98) * 0.043
    head.current.rotation.x = vertical * 0.38 + Math.sin(t * 1.6) * 0.045 - 0.045
    head.current.rotation.y = -0.055 + horizontal * 0.48 + Math.sin(t * 0.78) * 0.045
    head.current.rotation.z = 0.21 + hello * 0.085 + Math.sin(t * 1.26) * 0.035
    arm.current.rotation.z = 0.63 + Math.sin(t * 1.75) * 0.14
    hand.current.rotation.z = -2.74 + hello * Math.sin(elapsed * 9) * 0.24 + Math.sin(t * 1.5) * 0.07
    if (visor.current) {
      visor.current.uniforms.blink.value = MathUtils.smoothstep(Math.abs((t % 4.9) - 3.8), 0.015, 0.13)
    }
  })

  return (
    <group ref={body} rotation={[0, -0.25, -0.13]} position={[0, 0.09, 0]}>
      <group ref={head} position={[0, 0.851, 0]} rotation={[-0.045, -0.055, 0.21]}>
        <Helmet visorRef={visor} detail={compact ? 48 : 80} />
      </group>
      <Suit />
      <Boot side={-1} />
      <Boot side={1} />
      <group ref={arm} position={[0.61, -0.369, 0]} rotation={[-0.21, 0, 0.63]}>
        <Shell scale={0.2} paint="graphite" />
        <group position={[0, -0.125, 0]}>
          <Glove waving={false} />
        </group>
      </group>
      <group position={[-0.58, -0.39, 0]} rotation={[0, 0.41, 0]}>
        <Shell position={[-0.285, -0.118, 0]} rotation={[0, 0, -1.22]} scale={[0.171, 0.421, 0.181]} shadow={0.55} />
        <Shell position={[-0.62, -0.21, 0]} scale={0.18} paint="graphite" />
        <group ref={hand} position={[-0.62, -0.21, 0]} rotation={[0, 0, -2.74]}>
          <Glove waving />
        </group>
      </group>
    </group>
  )
}
