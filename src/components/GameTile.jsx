import { Link } from 'react-router-dom'
import GameMark from './GameMark.jsx'
import Pips from './Pips.jsx'
import { useProgress } from '../hooks/useProgress.jsx'
import { MISSIONS_PER_GAME } from '../data/missions.js'

export default function GameTile({ game }) {
  const { get } = useProgress()
  const done = get(game.id).done.length

  return (
    <Link to={`/${game.id}`} className="game-tile" data-game={game.id}>
      <span className="game-tile-face">
        <GameMark game={game} />
        <span className="game-tile-meta">
          <Pips done={done} className="pips-mini" />
          <span className="game-tile-count">
            {done > 0 ? `${done}/${MISSIONS_PER_GAME}` : 'Започни'}
            <span className="game-tile-arrow" aria-hidden="true">
              ›
            </span>
          </span>
        </span>
      </span>
    </Link>
  )
}
