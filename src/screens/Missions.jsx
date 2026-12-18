import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import MissionCard from '../components/MissionCard.jsx'
import EnergyBar from '../components/EnergyBar.jsx'
import GameMark from '../components/GameMark.jsx'
import { gameById } from '../data/games.js'
import { missionsByGame, REWARD_TIERS } from '../data/missions.js'
import { copy } from '../data/copy.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { useGameTheme } from '../hooks/useGameTheme.js'

const buzz = (pattern) => navigator.vibrate?.(pattern)

export default function Missions() {
  const { gameId } = useParams()
  const game = gameById[gameId]
  useGameTheme(game ? gameId : null)
  const progress = useProgress()
  const [confirming, setConfirming] = useState(null)

  if (!game) return <Navigate to="/" replace />

  const { done, claimed } = progress.get(gameId)
  const missions = missionsByGame[gameId]

  const toggle = (missionId) => {
    if (done.includes(missionId)) {
      setConfirming(missionId)
      return
    }
    setConfirming(null)
    progress.toggle(gameId, missionId)
    const reachesTier = REWARD_TIERS.includes(done.length + 1)
    buzz(reachesTier ? [40, 60, 40, 60, 120] : 30)
  }

  const reset = () => {
    if (window.confirm(copy.resetConfirm)) progress.reset(gameId)
  }

  return (
    <div className="page game-screen">
      <header className="game-head">
        <Link to="/" className="back-link">
          <span aria-hidden="true">‹</span> {copy.backToGames}
        </Link>
        <motion.h1
          className="game-head-mark"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <GameMark game={game} />
        </motion.h1>
      </header>

      <ol className="mission-list">
        {missions.map((mission, i) => (
          <motion.li
            key={mission.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 * i, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <MissionCard
              index={i}
              mission={mission}
              done={done.includes(mission.id)}
              confirming={confirming === mission.id}
              onToggle={() => toggle(mission.id)}
              onConfirm={() => {
                progress.toggle(gameId, mission.id)
                setConfirming(null)
              }}
              onCancel={() => setConfirming(null)}
            />
          </motion.li>
        ))}
      </ol>

      {done.length > 0 && (
        <button type="button" className="reset-link" onClick={reset}>
          {copy.resetGame}
        </button>
      )}

      <EnergyBar gameId={gameId} done={done.length} claimed={claimed} />
    </div>
  )
}
