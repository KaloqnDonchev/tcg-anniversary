import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// Shape: { [gameId]: { done: string[] (mission ids), claimed: number[] (tiers: 3, 6, 9) } }
// Bump the version in the key if the shape ever changes.
const STORAGE_KEY = 'tcg-anniv:v1'

const empty = { done: [], claimed: [] }

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Private mode / storage full: progress just won't survive a reload.
    }
  }, [state])

  const update = useCallback((gameId, fn) => {
    setState((s) => ({ ...s, [gameId]: fn(s[gameId] ?? empty) }))
  }, [])

  const value = useMemo(
    () => ({
      get: (gameId) => state[gameId] ?? empty,
      toggle: (gameId, missionId) =>
        update(gameId, (g) => ({
          ...g,
          done: g.done.includes(missionId) ? g.done.filter((id) => id !== missionId) : [...g.done, missionId],
        })),
      claim: (gameId, tier) =>
        update(gameId, (g) => ({ ...g, claimed: g.claimed.includes(tier) ? g.claimed : [...g.claimed, tier] })),
      reset: (gameId) => update(gameId, () => empty),
    }),
    [state, update],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>')
  return ctx
}
