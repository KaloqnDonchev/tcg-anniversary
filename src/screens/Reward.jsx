import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import Ornament from '../components/Ornament.jsx'
import GameMark from '../components/GameMark.jsx'
import Snow from '../components/Snow.jsx'
import { gameById } from '../data/games.js'
import { REWARD_TIERS } from '../data/missions.js'
import { copy } from '../data/copy.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { useGameTheme } from '../hooks/useGameTheme.js'

const line = (i) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.25 + i * 0.22, ease: [0.2, 0.7, 0.2, 1] },
})

export default function Reward() {
  const { gameId, tier: tierParam } = useParams()
  const game = gameById[gameId]
  const tier = Number(tierParam)
  useGameTheme(game ? gameId : null)
  const progress = useProgress()
  const navigate = useNavigate()

  if (!game) return <Navigate to="/" replace />
  const { done, claimed } = progress.get(gameId)
  const tierIndex = REWARD_TIERS.indexOf(tier)
  if (tierIndex === -1 || done.length < tier) return <Navigate to={`/${gameId}`} replace />

  const isFinal = tier === REWARD_TIERS.at(-1)
  const isClaimed = claimed.includes(tier)

  const claim = () => {
    progress.claim(gameId, tier)
    navigate(`/${gameId}`)
  }

  return (
    <main className={`page reward${isFinal ? ' is-final' : ''}`}>
      {isFinal && <Snow count={40} />}

      <motion.article
        className="reward-card"
        initial={{ opacity: 0, scale: 0.94, rotateX: 12 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ type: 'spring', stiffness: 140, damping: 18 }}
      >
        <GameMark game={game} className="reward-mark" />
        <p className="reward-eyebrow">{copy.reward.eyebrow(tierIndex)}</p>

        {isFinal ? (
          <>
            <motion.h1 className="reward-title foil" {...line(0)}>
              {copy.final.title}
            </motion.h1>
            <Ornament className="reward-orn" />
            {copy.final.text.map((t, i) => (
              <motion.p
                key={i}
                className={i === copy.final.text.length - 1 ? 'reward-call' : 'reward-text'}
                {...line(i + 1)}
              >
                {t}
              </motion.p>
            ))}
          </>
        ) : (
          <>
            <motion.p className="reward-numeral" aria-hidden="true" {...line(0)}>
              {tier}
            </motion.p>
            <motion.h1 className="reward-title" {...line(1)}>
              {copy.reward.smallTitle(tier)}
            </motion.h1>
            <Ornament className="reward-orn" />
            <motion.p className="reward-text" {...line(2)}>
              {copy.reward.smallText}
            </motion.p>
          </>
        )}
      </motion.article>

      <div className="reward-actions">
        {isClaimed ? (
          <>
            <p className="reward-claimed">{copy.reward.claimed}</p>
            <Link to={`/${gameId}`} className="btn btn-ghost">
              {copy.reward.back}
            </Link>
          </>
        ) : (
          <>
            <button type="button" className="btn btn-big" onClick={claim}>
              {copy.reward.claim}
            </button>
            <Link to={`/${gameId}`} className="back-link">
              <span aria-hidden="true">‹</span> {copy.reward.back}
            </Link>
          </>
        )}
      </div>
    </main>
  )
}
