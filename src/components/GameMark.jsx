// The game's official logo if provided in data/games.js, otherwise its name set in type.
export default function GameMark({ game, className = '' }) {
  if (game.logo) {
    return <img className={`game-mark game-mark-img ${className}`} src={game.logo} alt={game.name} />
  }
  return <span className={`game-mark game-mark-type ${className}`}>{game.name}</span>
}
