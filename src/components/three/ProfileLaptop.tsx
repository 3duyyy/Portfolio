"use client"

import { m, useInView, useTransform } from "framer-motion"
import { FiTerminal } from "react-icons/fi"
import { usePointerMotion } from "@/hooks/usePointerMotion"
import { useTypingEffect } from "@/hooks/useTypingEffect"
import { usePageVisible } from "@/hooks/useMediaQuery"
import { useMotionPreferences } from "@/components/animations/MotionProvider"
import { profile } from "@/data/profile"
import styles from "./ProfileLaptop.module.css"

export default function ProfileLaptop() {
  const { ref, x, y, events } = usePointerMotion<HTMLDivElement>()
  const { canAnimate } = useMotionPreferences()
  const visible = usePageVisible()
  const inView = useInView(ref)
  const typing = canAnimate && visible && inView
  const role = useTypingEffect(profile.roles, 65, 2200, typing)
  const rotateX = useTransform(y, [-0.5, 0.5], [-24, -12])
  const rotateY = useTransform(x, [-0.5, 0.5], [-26, -8])

  return (
    <div ref={ref} {...events} className={styles.stage} aria-hidden>
      <m.div className={styles.laptop} style={{ rotateX, rotateY }}>
        <div className={styles.screen}>
          <div className={styles.bar}>
            <i /><i /><i />
            <span>profile.ts</span>
          </div>
          <div className={styles.code}>
            <span>const</span> <b>developer</b> = {"{"}
            <div>name: <em>&quot;{profile.name}&quot;</em>,</div>
            <div>location: <em>&quot;{profile.location}&quot;</em>,</div>
            <div>luckyNumber: <strong>{profile.luckyNumber}</strong>,</div>
            <div>team: <em>&quot;Chelsea FC&quot;</em></div>
            {"}"}
            <p>{"// Keep The Blue Flag Flying High"}</p>
          </div>
          <div className={styles.prompt}>
            <FiTerminal /> {typing ? role : profile.roles[0]}<i className="typing-caret" />
          </div>
        </div>
        <div className={styles.base}>
          <div className={styles.keyboard} />
          <div className={styles.trackpad} />
        </div>
      </m.div>
    </div>
  )
}
