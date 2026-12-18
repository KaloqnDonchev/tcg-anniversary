import { useEffect, useRef } from 'react'

// Card backs (one per game + the Checkpoint dragon) tumbling down like snow,
// mixed with real snowflakes. Each back is pre-rendered once to an offscreen
// canvas, so a frame is only a few drawImage calls. Card backs are original
// geometric designs in each game's palette — not copies of the real backs.

const CW = 126
const CH = 176
const LOGO_SRC = '/logos/checkpoint-logo.webp'

function hexPath(g, r) {
  g.beginPath()
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2
    g.lineTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  g.closePath()
}

function starPath(g, points, outer, inner) {
  g.beginPath()
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : outer
    const a = (Math.PI / points) * i - Math.PI / 2
    g.lineTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  g.closePath()
}

const designs = {
  riftbound: {
    a: '#0f3346', b: '#061620', edge: '#c8aa6e', line: 'rgba(200,170,110,.45)',
    emblem(g) {
      hexPath(g, 32); g.lineWidth = 2.5; g.strokeStyle = '#c8aa6e'; g.stroke()
      hexPath(g, 22); g.lineWidth = 1; g.stroke()
      hexPath(g, 13); g.fillStyle = '#45d3d8'; g.shadowColor = '#45d3d8'; g.shadowBlur = 14; g.fill()
    },
  },
  mtg: {
    a: '#3d2c1b', b: '#1c140c', edge: '#a07a45', line: 'rgba(201,154,91,.45)',
    emblem(g) {
      g.beginPath(); g.ellipse(0, 0, 36, 50, 0, 0, Math.PI * 2)
      g.lineWidth = 3; g.strokeStyle = '#c99a5b'; g.stroke()
      g.beginPath(); g.ellipse(0, 0, 28, 41, 0, 0, Math.PI * 2)
      const rg = g.createRadialGradient(0, -8, 4, 0, 0, 40)
      rg.addColorStop(0, '#6b4a26'); rg.addColorStop(1, '#2a1d10')
      g.fillStyle = rg; g.fill()
      const mana = ['#f3ecc8', '#3f86c8', '#4a3f38', '#d4503d', '#3e9a5f']
      mana.forEach((c, i) => {
        const a = (Math.PI * 2 * i) / 5 - Math.PI / 2
        g.beginPath(); g.arc(Math.cos(a) * 15, Math.sin(a) * 21, 5, 0, Math.PI * 2)
        g.fillStyle = c; g.fill()
      })
    },
  },
  fab: {
    a: '#3a0d14', b: '#0d0b0b', edge: '#8b8b8f', line: 'rgba(212,32,47,.45)',
    emblem(g) {
      g.beginPath(); g.moveTo(0, -46); g.lineTo(24, 0); g.lineTo(0, 46); g.lineTo(-24, 0); g.closePath()
      const lg = g.createLinearGradient(0, -46, 0, 46)
      lg.addColorStop(0, '#f0505b'); lg.addColorStop(1, '#8e0f1a')
      g.fillStyle = lg; g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#f2e9e4'; g.stroke()
      ;['#d4202f', '#e8b400', '#1f5fbf'].forEach((c, i) => {
        g.fillStyle = c; g.fillRect(-19 + i * 14, 56, 9, 4)
      })
    },
  },
  onepiece: {
    a: '#14426b', b: '#0a1d30', edge: '#e8b23a', line: 'rgba(232,178,58,.45)',
    emblem(g) {
      g.beginPath(); g.arc(0, 0, 34, 0, Math.PI * 2)
      g.lineWidth = 2.5; g.strokeStyle = '#e8b23a'; g.stroke()
      g.beginPath(); g.arc(0, 0, 27, 0, Math.PI * 2)
      g.lineWidth = 1; g.strokeStyle = '#b0261c'; g.stroke()
      starPath(g, 8, 24, 7); g.fillStyle = '#ffd77a'; g.fill()
      g.beginPath(); g.arc(0, 0, 4, 0, Math.PI * 2); g.fillStyle = '#b0261c'; g.fill()
    },
  },
  lorcana: {
    a: '#30287a', b: '#12102e', edge: '#dcae4f', line: 'rgba(220,174,79,.5)',
    emblem(g) {
      hexPath(g, 34); g.lineWidth = 2; g.strokeStyle = '#dcae4f'; g.stroke()
      hexPath(g, 20)
      const rg = g.createRadialGradient(-4, -6, 2, 0, 0, 22)
      rg.addColorStop(0, '#fff4cf'); rg.addColorStop(0.6, '#dcae4f'); rg.addColorStop(1, '#8a651c')
      g.fillStyle = rg; g.fill()
      g.fillStyle = '#f6d98e'
      ;[[-30, -44, 4], [32, -38, 3], [28, 46, 4], [-34, 40, 3]].forEach(([x, y, r]) => {
        g.save(); g.translate(x, y); starPath(g, 4, r * 2, r * 0.5); g.fill(); g.restore()
      })
    },
  },
  checkpoint: {
    a: '#2a1c14', b: '#110b08', edge: '#e53a0c', line: 'rgba(229,58,12,.5)',
    emblem(g, logo) {
      if (logo) g.drawImage(logo, -44, -46, 88, 88)
      else { g.beginPath(); g.arc(0, 0, 26, 0, Math.PI * 2); g.fillStyle = '#e53a0c'; g.fill() }
    },
  },
}

// checkpoint appears more often: it's their night
const DECK = ['riftbound', 'mtg', 'fab', 'onepiece', 'lorcana', 'checkpoint', 'checkpoint']

function renderBack(design, logo) {
  const c = document.createElement('canvas')
  c.width = CW * 2
  c.height = CH * 2
  const g = c.getContext('2d')
  g.scale(2, 2)
  g.beginPath(); g.roundRect(1, 1, CW - 2, CH - 2, 9)
  const lg = g.createLinearGradient(0, 0, CW, CH)
  lg.addColorStop(0, design.a); lg.addColorStop(1, design.b)
  g.fillStyle = lg; g.fill()
  g.lineWidth = 2; g.strokeStyle = design.edge; g.stroke()
  g.beginPath(); g.roundRect(8, 8, CW - 16, CH - 16, 5)
  g.lineWidth = 1; g.strokeStyle = design.line; g.stroke()
  // corner pips
  g.fillStyle = design.edge
  ;[[14, 14], [CW - 14, 14], [14, CH - 14], [CW - 14, CH - 14]].forEach(([x, y]) => {
    g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-2.5, -2.5, 5, 5); g.restore()
  })
  g.save(); g.translate(CW / 2, CH / 2); design.emblem(g, logo); g.restore()
  return c
}

const rand = (a, b) => a + Math.random() * (b - a)

export default function CardFall() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let last = performance.now()

    const sprites = {}
    const build = (logo) => {
      for (const key of Object.keys(designs)) sprites[key] = renderBack(designs[key], logo)
    }
    build(null)
    const logo = new Image()
    logo.onload = () => {
      build(logo)
      if (still) draw()
    }
    logo.src = LOGO_SRC

    let cards = []
    let flakes = []

    const spawnCard = (anywhere) => {
      const z = rand(0.45, 1) // depth: far cards are smaller, slower, dimmer
      return {
        kind: DECK[Math.floor(Math.random() * DECK.length)],
        z,
        x: rand(-0.05, 1.05) * w,
        y: anywhere ? rand(-0.1, 1) * h : rand(-0.35, -0.12) * h,
        vy: rand(18, 30) * z, // px per second
        sway: rand(0, Math.PI * 2),
        swaySpeed: rand(0.3, 0.7),
        swayAmp: rand(10, 26) * z,
        rot: rand(-0.6, 0.6),
        vrot: rand(-0.25, 0.25),
        flip: rand(0, Math.PI * 2),
        vflip: rand(0.5, 1.2) * (Math.random() < 0.5 ? -1 : 1),
      }
    }

    const spawnFlake = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -4,
      r: rand(0.6, 2.2),
      vy: rand(14, 34),
      drift: rand(0, Math.PI * 2),
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const cardCount = Math.round(Math.min(26, Math.max(12, (w * h) / 26000)))
      cards = Array.from({ length: cardCount }, () => spawnCard(true)).sort((a, b) => a.z - b.z)
      flakes = Array.from({ length: Math.round(cardCount * 3) }, () => spawnFlake(true))
      if (still) draw()
    }

    const base = () => Math.min(78, Math.max(46, Math.min(w, h) * 0.15))

    function draw() {
      ctx.clearRect(0, 0, w, h)
      const size = base()

      for (const c of cards) {
        const cw = size * c.z
        const ch = cw * (CH / CW)
        const flipScale = Math.cos(c.flip)
        ctx.save()
        ctx.translate(c.x + Math.sin(c.sway) * c.swayAmp, c.y)
        ctx.rotate(c.rot)
        ctx.scale(Math.max(Math.abs(flipScale), 0.04), 1)
        const alpha = 0.22 + 0.48 * c.z
        ctx.globalAlpha = alpha
        ctx.drawImage(sprites[c.kind], -cw / 2, -ch / 2, cw, ch)
        // edge-on / turning away: darken so the spin reads as 3D
        const shade = (1 - Math.abs(flipScale)) * 0.55
        if (shade > 0.02) {
          ctx.globalAlpha = shade * alpha
          ctx.fillStyle = '#000'
          ctx.beginPath()
          ctx.roundRect(-cw / 2, -ch / 2, cw, ch, cw * 0.07)
          ctx.fill()
        }
        ctx.restore()
      }

      ctx.fillStyle = 'rgba(244, 236, 216, 0.8)'
      for (const f of flakes) {
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const size = base()

      for (let i = 0; i < cards.length; i++) {
        const c = cards[i]
        c.y += c.vy * dt
        c.sway += c.swaySpeed * dt
        c.rot += c.vrot * dt
        c.flip += c.vflip * dt
        if (c.y - size * 1.6 > h) cards[i] = spawnCard(false)
      }
      cards.sort((a, b) => a.z - b.z)

      for (const f of flakes) {
        f.y += f.vy * dt
        f.drift += dt * 0.8
        f.x += Math.sin(f.drift) * 0.3
        if (f.y > h + 4) Object.assign(f, spawnFlake(false))
      }

      draw()
      raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    if (!still) raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="cardfall" aria-hidden="true" />
}
