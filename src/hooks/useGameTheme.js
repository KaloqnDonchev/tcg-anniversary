import { useEffect } from 'react'

// Puts data-game on <html> so the whole page (incl. overscroll area and the
// browser's theme-color) takes the game's theme. Null = neutral home theme.
export function useGameTheme(gameId) {
  useEffect(() => {
    const root = document.documentElement
    if (gameId) root.dataset.game = gameId
    else delete root.dataset.game

    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim() || '#120f0c'
  }, [gameId])
}
