import { Link } from 'react-router-dom'
import Pips from './Pips.jsx'
import { copy } from '../data/copy.js'
import { MISSIONS_PER_GAME, REWARD_TIERS } from '../data/missions.js'

export default function EnergyBar({ gameId, done, claimed }) {
  const ready = REWARD_TIERS.filter((t) => done >= t && !claimed.includes(t))
  const nextTier = REWARD_TIERS.find((t) => done < t)

  let status
  if (ready.length) status = copy.bar.ready
  else if (nextTier) status = copy.bar.toNext(nextTier - done)
  else status = copy.bar.allClaimed

  return (
    <footer className="energy" aria-label="Прогрес">
      <div className="energy-status">
        <span className="energy-count">{copy.bar.progress(done, MISSIONS_PER_GAME)}</span>
        <span className={`energy-hint${ready.length ? ' is-ready' : ''}`} aria-live="polite">
          {status}
        </span>
      </div>

      <div className="energy-segments">
        {REWARD_TIERS.map((tier, i) => {
          const from = i * 3
          const state = done < tier ? 'locked' : claimed.includes(tier) ? 'claimed' : 'ready'
          const inner = (
            <>
              <span className="segment-face">
                <Pips done={done} from={from} to={from + 3} />
              </span>
              <span className="segment-label">
                {copy.bar.tierLabel(i)}
                {state === 'claimed' && <span className="segment-tick"> ✓</span>}
              </span>
            </>
          )

          return state === 'locked' ? (
            <div key={tier} className="segment is-locked">
              {inner}
            </div>
          ) : (
            <Link key={tier} to={`/${gameId}/reward/${tier}`} className={`segment is-${state}`}>
              {inner}
            </Link>
          )
        })}
      </div>
    </footer>
  )
}
