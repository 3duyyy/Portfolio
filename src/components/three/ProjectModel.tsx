import { FaFutbol } from "react-icons/fa"
import { FiTrendingUp, FiMousePointer } from "react-icons/fi"
import styles from "./ProjectModel.module.css"

function Pitch() {
  return (
    <>
      <div className={styles.pitch}>
        <i /><i />
      </div>
      <div className={styles.ball}><FaFutbol /></div>
    </>
  )
}

function Chart() {
  return (
    <div className={styles.chart}>
      <FiTrendingUp />
      <i /><i /><i /><i />
    </div>
  )
}

function Board() {
  return (
    <div className={styles.board}>
      <div><i /><i /></div>
      <div><i /><i /></div>
      <div><i /></div>
      <FiMousePointer />
    </div>
  )
}

const models = { pitch: Pitch, chart: Chart, board: Board }

export default function ProjectModel({ model }: { model: keyof typeof models }) {
  const Model = models[model]
  return (
    <div className={styles.stage} data-model={model} aria-hidden>
      <div className="project-image"><Model /></div>
    </div>
  )
}
