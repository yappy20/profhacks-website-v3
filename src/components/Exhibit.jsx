import { useEffect, useRef, useState } from 'react'
import { drawKing } from './glyphs'

const SUITS = { S: '♠', H: '♥', D: '♦', C: '♣' }

const STEPS = [
  { action: 'Shuffle', pot: 0, house: ['back', 'back'], you: ['back', 'back'] },
  { action: 'Deal', pot: 10, house: ['AS', 'back'], you: ['KH', 'back'] },
  { action: 'Deal', pot: 10, house: ['AS', '7D'], you: ['KH', '9C'] },
  { action: 'You hit', pot: 20, house: ['AS', '7D'], you: ['KH', '9C', '4S'] },
  { action: 'House', pot: 20, house: ['AS', '7D', 'QC'], you: ['KH', '9C', '4S'] },
  { action: 'You win', pot: 40, house: ['AS', '7D', 'QC'], you: ['KH', '9C', '4S'], flash: true },
]

function hiLo(code) {
  if (!code || code === 'back') return null
  const rank = code.slice(0, -1)
  if ('23456'.includes(rank)) return 1
  if ('789'.includes(rank)) return 0
  return -1
}

function signed(n, digits = 0) {
  const value = Math.abs(n).toFixed(digits)
  if (n > 0) return `+${value}`
  if (n < 0) return `−${value}`
  return digits ? value : '0'
}

function Card({ code }) {
  if (code === 'back') return <span className="card back" />
  const rank = code.slice(0, -1)
  const suit = SUITS[code.slice(-1)] || ''
  return (
    <span className="card">
      <span className="card-corner">{rank}<span>{suit}</span></span>
      <span className="card-pip">{suit}</span>
    </span>
  )
}

function Deal() {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTick(STEPS.length - 1)
      return undefined
    }
    const id = window.setInterval(() => setTick((n) => n + 1), 1400)
    return () => window.clearInterval(id)
  }, [])

  const step = tick % STEPS.length
  const hands = Math.floor(tick / STEPS.length) + 1
  const frame = STEPS[step]

  return (
    <div className="table" aria-hidden="true">
      <div className="table-label">Casino hacks</div>
      <div className="table-row">
        <span>House</span>
        <span className="cards">
          {frame.house.map((code, i) => <Card code={code} key={`h-${step}-${i}-${code}`} />)}
        </span>
      </div>
      <div className="table-row">
        <span>You</span>
        <span className="cards">
          {frame.you.map((code, i) => <Card code={code} key={`y-${step}-${i}-${code}`} />)}
        </span>
      </div>
      <div className="table-meta">
        <span>Pot {String(frame.pot).padStart(3, '0')}</span>
        <span className={frame.flash ? 'flash' : ''}>{frame.action}</span>
        <span>Hands {String(hands).padStart(3, '0')}</span>
      </div>
      <Count frame={frame} step={step} />
      <Sample tick={tick} />
    </div>
  )
}

function countAt(index) {
  const frame = STEPS[index % STEPS.length]
  return [...frame.house, ...frame.you]
    .filter((code) => code !== 'back')
    .reduce((sum, code) => sum + hiLo(code), 0)
}

function Sample({ tick }) {
  const values = []
  const start = Math.max(0, tick - 15)
  for (let i = start; i <= tick; i += 1) values.push(countAt(i))
  const n = values.length
  const mean = values.reduce((sum, value) => sum + value, 0) / n
  const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / n
  const min = Math.min(-2, ...values)
  const max = Math.max(2, ...values)
  const span = max - min || 1
  const width = 220
  const height = 36
  const points = values.map((value, i) => {
    const x = n === 1 ? 0 : (i / (n - 1)) * width
    const y = height - 3 - ((value - min) / span) * (height - 8)
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')
  const zero = height - 3 - ((0 - min) / span) * (height - 8)
  const last = points.split(' ').pop().split(',')

  return (
    <div className="sample">
      <div className="sample-read">
        <span>n {String(n).padStart(2, '0')}</span>
        <span>Mean {signed(mean, 2)}</span>
        <span>SD {Math.sqrt(variance).toFixed(2)}</span>
      </div>
      <svg className="sample-plot" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        <line x1="0" x2={width} y1={zero} y2={zero} />
        <polyline points={points} />
        <circle cx={last[0]} cy={last[1]} r="2.2" />
      </svg>
    </div>
  )
}

function RetroScreen() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const COLS = 10
    const ROWS = 3
    const state = {
      ball: { x: 36, y: 48, vx: 2.15, vy: 1.55 },
      paddle: 40,
      bricks: [],
      score: 0,
      buckets: [0, 0, 0, 0, 0, 0],
      bucket: 0,
    }
    const drops = []

    const resetBricks = () => {
      state.bricks = []
      for (let r = 0; r < ROWS; r += 1) {
        for (let c = 0; c < COLS; c += 1) {
          if ((r + c) % 5 !== 0) state.bricks.push({ c, r, on: true })
        }
      }
    }
    const resetBall = () => {
      state.ball.x = 28
      state.ball.y = 56
      state.ball.vx = 2.15
      state.ball.vy = 1.55
      state.paddle = 40
    }
    const seedRain = (width, height) => {
      drops.length = 0
      const count = Math.max(8, Math.floor((width - 8) / 16))
      for (let i = 0; i < count; i += 1) {
        drops.push({
          x: 10 + i * ((width - 16) / count),
          y: Math.random() * height,
          speed: 0.65 + (i % 5) * 0.32,
          head: (i * 3) % 10,
          trail: 4 + (i % 4),
        })
      }
    }
    resetBricks()

    let raf = 0
    let last = 0
    let mode = 'play'

    const resize = () => {
      const width = canvas.clientWidth || 280
      const height = 150
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seedRain(width, height)
    }
    resize()

    const stepBreaker = (width, height, dt) => {
      const ball = state.ball
      if (dt > 0) {
        ball.x += ball.vx * dt
        ball.y += ball.vy * dt
        if (ball.x < 3 || ball.x > width - 3) ball.vx *= -1
        if (ball.y < 3) ball.vy = Math.abs(ball.vy)
        const target = ball.x - 18
        state.paddle += (target - state.paddle) * Math.min(1, 0.14 * dt)
        state.paddle = Math.max(2, Math.min(width - 38, state.paddle))
        if (ball.y > height - 16 && ball.vy > 0 && ball.x > state.paddle && ball.x < state.paddle + 36) {
          ball.vy = -Math.abs(ball.vy)
          ball.y = height - 16
        }
        if (ball.y > height + 8) {
          ball.x = 28
          ball.y = 56
          ball.vy = Math.abs(ball.vy) || 1.4
        }
        const bw = (width - 16) / COLS
        state.bricks.forEach((brick) => {
          if (!brick.on) return
          const bx = 8 + brick.c * bw
          const by = 10 + brick.r * 12
          if (ball.x > bx && ball.x < bx + bw - 2 && ball.y > by && ball.y < by + 7) {
            brick.on = false
            ball.vy *= -1
            state.score += 1
            state.buckets[state.buckets.length - 1] += 1
          }
        })
        const bucket = Math.floor(performance.now() / 800)
        if (state.bucket && bucket !== state.bucket) {
          const gap = Math.min(6, bucket - state.bucket)
          for (let i = 0; i < gap; i += 1) state.buckets.push(0)
          state.buckets = state.buckets.slice(-6)
        }
        state.bucket = bucket
        if (state.bricks.every((brick) => !brick.on)) {
          state.score += 5
          resetBricks()
        }
      }

      ctx.fillStyle = '#fff'
      const bw = (width - 16) / COLS
      state.bricks.forEach((brick) => {
        if (!brick.on) return
        ctx.fillRect(8 + brick.c * bw, 10 + brick.r * 12, Math.max(2, bw - 3), 7)
      })
      ctx.fillRect(state.paddle, height - 12, 36, 4)
      ctx.fillRect(ball.x - 2, ball.y - 2, 4, 4)
      ctx.font = '11px "IBM Plex Mono", ui-monospace, monospace'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'alphabetic'
      ctx.fillText(`SCORE ${String(state.score).padStart(2, '0')}`, 8, height - 20)
      const peak = Math.max(1, ...state.buckets)
      const rate = state.buckets.reduce((sum, value) => sum + value, 0) / 4.8
      state.buckets.forEach((value, i) => {
        const bar = (value / peak) * 18
        ctx.fillRect(width - 78 + i * 8, height - 16 - bar, 5, bar)
      })
      ctx.textAlign = 'right'
      ctx.fillText(`λ ${rate.toFixed(2)}`, width - 8, height - 22)
      ctx.textAlign = 'left'
    }

    const stepRain = (width, height, dt) => {
      ctx.font = '13px "IBM Plex Mono", ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      drops.forEach((drop) => {
        drop.y += drop.speed * dt
        if (drop.y - drop.trail * 14 > height) {
          drop.y = -16
          drop.head = (drop.head + 3) % 10
        }
        for (let i = 0; i < drop.trail; i += 1) {
          const y = drop.y - i * 14
          if (y < -10 || y > height + 10) continue
          ctx.fillStyle = i === 0 ? '#fff' : '#5c5c5c'
          ctx.fillText(String((drop.head + i) % 10), drop.x, y)
        }
      })
    }

    const paintBlack = (width, height) => {
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, width, height)
    }

    const BREAK = 7200
    const WIPE = 700
    const RAIN = 5200
    const BACK = 700
    const TOTAL = BREAK + WIPE + RAIN + BACK

    const frame = (t) => {
      const width = canvas.clientWidth || 280
      const height = 150
      const dt = last ? Math.min(2.2, (t - last) / 16.67) : 1
      last = t
      paintBlack(width, height)

      if (reduce) {
        stepBreaker(width, height, 0)
        return
      }

      const cycle = t % TOTAL
      let next = 'play'
      if (cycle >= BREAK + WIPE + RAIN) next = 'back'
      else if (cycle >= BREAK + WIPE) next = 'rain'
      else if (cycle >= BREAK) next = 'wipe'

      if (next === 'back' && mode !== 'back') {
        resetBricks()
        resetBall()
      }
      if (next === 'wipe' && mode !== 'wipe') seedRain(width, height)
      mode = next

      if (next === 'play') {
        stepBreaker(width, height, dt)
      } else if (next === 'wipe') {
        const p = (cycle - BREAK) / WIPE
        stepBreaker(width, height, dt)
        ctx.save()
        ctx.beginPath()
        ctx.rect(0, 0, width, height * p)
        ctx.clip()
        paintBlack(width, height)
        stepRain(width, height, dt)
        ctx.restore()
      } else if (next === 'rain') {
        stepRain(width, height, dt)
      } else {
        const p = (cycle - (BREAK + WIPE + RAIN)) / BACK
        stepRain(width, height, dt)
        ctx.save()
        ctx.beginPath()
        ctx.rect(0, height * (1 - p), width, height * p)
        ctx.clip()
        paintBlack(width, height)
        stepBreaker(width, height, dt)
        ctx.restore()
      }

      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="screen">
      <div className="table-label">Retro hack</div>
      <canvas ref={ref} className="retro-canvas" aria-hidden="true" />
    </div>
  )
}

function Count({ frame, step }) {
  const cards = [...frame.house, ...frame.you].filter((code) => code !== 'back')
  const tags = cards.map((code) => hiLo(code))
  const rc = tags.reduce((sum, tag) => sum + tag, 0)
  const decks = Math.max(0.25, (52 - cards.length) / 52)
  const tc = rc / decks
  const edge = tc * 0.5
  const mark = Math.max(8, Math.min(92, 50 + rc * 7))

  return (
    <div className="count">
      <div className="count-read">
        <span className="count-num" key={`rc-${step}`}>RC {signed(rc)}</span>
        <span className="count-num" key={`tc-${step}`}>TC {signed(tc, 2)}</span>
        <span className="count-num" key={`d-${step}`}>D {decks.toFixed(2)}</span>
        <span className="count-num" key={`e-${step}`}>Edge {signed(edge, 2)}%</span>
      </div>
      <div className="count-eq" key={`eq-${step}`}>
        {tags.length === 0 ? 'RC = 0' : (
          <>
            {tags.map((tag, i) => (
              <span className="eq-term" key={`${step}-${i}`} style={{ '--n': i }}>{signed(tag)}</span>
            ))}
            <span className="eq-sum" style={{ '--n': tags.length }}>= {signed(rc)}</span>
          </>
        )}
      </div>
      <div className="meter" aria-hidden="true">
        <span className="meter-line" />
        <span className="meter-zero" />
        <span className="meter-mark" style={{ left: `${mark}%` }} />
      </div>
    </div>
  )
}

function drawSearch(ctx, width, height, t, reduce) {
  const time = reduce ? 1600 : t
  const x0 = Math.max(168, width * 0.42)
  const x1 = width - 12
  const plotBase = height - 22
  if (x1 - x0 < 80) return

  const evalN = Math.sin(time / 860) * 0.9
  const sign = evalN >= 0 ? '+' : '−'
  const depth = 3 + Math.floor((time / 640) % 6)
  const nodes = 120 + Math.floor((time / 40) % 880)
  const evalLabel = `EVAL ${sign}${Math.abs(evalN).toFixed(2)}`
  const depthLabel = `DEPTH ${depth}`
  const nodeLabel = `N ${nodes}`

  ctx.fillStyle = '#fff'
  ctx.font = '12px "IBM Plex Mono", ui-monospace, monospace'
  ctx.textBaseline = 'top'
  ctx.fillText(evalLabel, x0, 6)
  const evalW = ctx.measureText(evalLabel).width
  const roomy = x0 + evalW + 18 + ctx.measureText(depthLabel).width + 18 + ctx.measureText(nodeLabel).width < x1
  if (roomy) {
    ctx.fillText(depthLabel, x0 + evalW + 18, 6)
    ctx.fillText(nodeLabel, x1 - ctx.measureText(nodeLabel).width, 6)
  } else {
    ctx.fillText(`${depthLabel}  ${nodeLabel}`, x0, 22)
  }
  const plotTop = roomy ? 36 : 48

  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(x0, plotBase)
  ctx.lineTo(x1, plotBase)
  ctx.moveTo(x0, plotTop)
  ctx.lineTo(x0, plotBase)
  ctx.stroke()

  const mean = 0.5 + Math.sin(time / 1500) * 0.14
  const sigma = 0.15 + (Math.cos(time / 2100) + 1) * 0.03
  const span = x1 - x0
  const rise = plotBase - plotTop

  ctx.beginPath()
  for (let i = 0; i <= 42; i += 1) {
    const u = i / 42
    const z = (u - mean) / sigma
    const pdf = Math.exp(-0.5 * z * z)
    const x = x0 + u * span
    const y = plotBase - pdf * rise * 0.9
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.stroke()

  const sample = (time / 2200) % 1
  const z = (sample - mean) / sigma
  const pdf = Math.exp(-0.5 * z * z)
  const sx = x0 + sample * span
  const sy = plotBase - pdf * rise * 0.9
  ctx.beginPath()
  ctx.moveTo(sx, plotBase)
  ctx.lineTo(sx, sy)
  ctx.stroke()
  ctx.fillRect(sx - 2, sy - 2, 4, 4)

  ctx.font = '11px "IBM Plex Mono", ui-monospace, monospace'
  ctx.fillText('μ', x0 + mean * span - 4, plotBase + 4)
}

function ChessHack() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    const resize = () => {
      const width = canvas.clientWidth || 320
      const height = 176
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const frame = (t) => {
      const width = canvas.clientWidth || 320
      const height = 176
      ctx.clearRect(0, 0, width, height)
      drawKing(ctx, Math.min(width * 0.2, 120), height - 14, 150, '#fff', reduce ? 0 : t, reduce)
      drawSearch(ctx, width, height, t, reduce)
      if (!reduce) raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="chess">
      <div className="table-label">Open</div>
      <canvas ref={ref} className="retro-canvas chess-canvas" aria-hidden="true" />
    </div>
  )
}

function Trace() {
  return (
    <div className="trace" aria-hidden="true">
      <div className="trace-row">
        <span>Casino</span>
        <span className="trace-track">
          <span className="trace-rule" />
          <span className="trace-bar" />
          <span className="trace-mark">Deal</span>
          <span className="trace-mark">Hit</span>
          <span className="trace-mark">Win</span>
        </span>
      </div>
      <div className="trace-row">
        <span>Retro</span>
        <span className="trace-track">
          <span className="trace-rule" />
          <span className="trace-bar" />
          <span className="trace-mark">Break</span>
          <span className="trace-mark">Break</span>
          <span className="trace-mark">Break</span>
        </span>
      </div>
    </div>
  )
}

function Floor() {
  return (
    <div className="floor">
      <Deal />
      <RetroScreen />
      <ChessHack />
      <Trace />
    </div>
  )
}

export const exhibitLines = [
  {
    content: (
      <div className="pair head">
        <span>Exhibit: live floor</span>
        <span className="right">Simulated play</span>
      </div>
    ),
  },
  { blank: true },
  { content: <Floor /> },
  { blank: true },
]
