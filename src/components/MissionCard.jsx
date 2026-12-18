import { AnimatePresence, motion } from 'motion/react'
import { copy } from '../data/copy.js'

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']

export default function MissionCard({ index, mission, done, confirming, onToggle, onConfirm, onCancel }) {
  return (
    <div className={`mission${done ? ' is-done' : ''}`}>
      <button type="button" className="mission-hit" aria-pressed={done} onClick={onToggle}>
        <span className="mission-num">{NUMERALS[index]}</span>
        <span className="mission-body">
          <span className="mission-title">{mission.title}</span>
          <span className="mission-text">{mission.text}</span>
        </span>
        <span className="mission-check" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5 L10 17.5 L19 6.5" />
          </svg>
        </span>
      </button>

      <AnimatePresence>
        {done && (
          <motion.span
            className="mission-stamp"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.8, rotate: -22 }}
            animate={{ opacity: 1, scale: 1, rotate: -9 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 520, damping: 22 }}
          >
            {copy.missionDone}
          </motion.span>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confirming && (
          <motion.div
            className="mission-confirm"
            role="alertdialog"
            aria-label={copy.uncheckQuestion}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <span>{copy.uncheckQuestion}</span>
            <span className="mission-confirm-actions">
              <button type="button" className="btn btn-ghost" onClick={onCancel}>
                {copy.uncheckNo}
              </button>
              <button type="button" className="btn" onClick={onConfirm}>
                {copy.uncheckYes}
              </button>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
