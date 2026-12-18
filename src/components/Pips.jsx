import { MISSIONS_PER_GAME } from '../data/missions.js'

// A row of pips styled per game (mana, pitch, DON!!, lore, runes) via themes.css.
// `from`/`to` render a slice of the 9 so the energy bar can split them into segments.
export default function Pips({ done, from = 0, to = MISSIONS_PER_GAME, className = '' }) {
  const pips = []
  for (let i = from; i < to; i++) {
    pips.push(<span key={i} className={`pip c${i}${i < done ? ' on' : ''}`} />)
  }
  return (
    <span className={`pips ${className}`} aria-hidden="true">
      {pips}
    </span>
  )
}
