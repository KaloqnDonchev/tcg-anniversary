import { motion } from 'motion/react'
import Background from '../components/Background.jsx'
import Ornament from '../components/Ornament.jsx'
import GameTile from '../components/GameTile.jsx'
import { games } from '../data/games.js'
import { copy } from '../data/copy.js'
import { useGameTheme } from '../hooks/useGameTheme.js'

const CLUB_LOGO = '/logos/checkpoint-logo.webp'

const rise = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] },
})

export default function Home() {
  useGameTheme(null)
  const [thanks, community, rewardRule, prompt] = copy.intro

  return (
    <>
      <Background />
      <main className="page home">
        <header className="home-head">
          <motion.p className="club-lockup" {...rise(0)}>
            <img className="club-logo" src={CLUB_LOGO} alt="" width="424" height="424" />
            <span className="kicker">{copy.club}</span>
          </motion.p>
          <motion.h1 className="home-title" {...rise(0.08)}>
            <span className="home-title-tcg">TCG</span>
            <span className="home-title-ann">{copy.titleTop.replace(/^TCG\s*/, '')}</span>
          </motion.h1>
          <motion.p className="home-edition" {...rise(0.16)}>
            <Ornament flip />
            <span>{copy.titleBottom}</span>
            <Ornament />
          </motion.p>
        </header>

        <motion.section className="intro" {...rise(0.3)}>
          <p className="intro-lead">{thanks}</p>
          <p>{community}</p>
          <p className="intro-rule">
            <span className="intro-rule-mark" aria-hidden="true">
              ◆◆◆
            </span>
            {rewardRule}
          </p>
          <p className="intro-prompt">{prompt}</p>
        </motion.section>

        <nav className="game-list" aria-label="Избери игра">
          {games.map((g, i) => (
            <motion.div key={g.id} {...rise(0.42 + i * 0.06)}>
              <GameTile game={g} />
            </motion.div>
          ))}
        </nav>

        <footer className="home-foot">
          <Ornament flip />
          <img className="club-logo club-logo-sm" src={CLUB_LOGO} alt={copy.club} width="424" height="424" />
          <Ornament />
        </footer>
      </main>
    </>
  )
}
