import { useEffect, useRef } from 'react'

// First and last filled column of each row, traced from New Jersey's county outlines.
const EDGES = [
  [11, 12],
  [10, 14],
  [10, 16],
  [10, 17],
  [9, 19],
  [8, 21],
  [7, 22],
  [7, 22],
  [7, 22],
  [7, 22],
  [6, 21],
  [5, 21],
  [5, 20],
  [6, 18],
  [7, 18],
  [7, 17],
  [7, 19],
  [8, 21],
  [9, 21],
  [10, 21],
  [11, 21],
  [12, 21],
  [11, 21],
  [9, 20],
  [8, 20],
  [7, 20],
  [6, 20],
  [3, 20],
  [2, 20],
  [2, 19],
  [1, 19],
  [1, 18],
  [1, 18],
  [1, 17],
  [1, 17],
  [2, 16],
  [3, 15],
  [5, 13],
  [6, 12],
  [9, 12],
  [10, 11],
  [9, 11],
  [9, 10],
  [9, 9],
]

const ROWAN = { x: 6, y: 29 }

function Jersey() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let started = 0

    const paint = (now) => {
      const width = canvas.clientWidth || 280
      const height = canvas.clientHeight || 240
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const rows = EDGES.length
      const cols = 24
      const labelW = 72
      const cell = Math.min(10, Math.floor((height - 4) / rows), Math.floor((width - labelW - 4) / cols))
      const size = Math.max(3, cell - 1)
      const mapW = cols * cell
      const mapH = rows * cell
      const left = Math.round(labelW + Math.max(0, (width - labelW - mapW) / 2))
      const top = Math.round(Math.max(0, (height - mapH) / 2))
      const elapsed = reduce ? 99999 : started ? now - started : 0
      const shown = Math.min(rows, Math.floor(elapsed / 30))
      const marked = elapsed > rows * 30 + 420

      ctx.fillStyle = '#111'
      for (let y = 0; y < shown; y += 1) {
        const [x0, x1] = EDGES[y]
        for (let x = x0; x <= x1; x += 1) {
          if (marked && x === ROWAN.x && y === ROWAN.y) continue
          ctx.fillRect(left + x * cell, top + y * cell, size, size)
        }
      }

      if (!marked) return
      const px = left + ROWAN.x * cell
      const py = top + ROWAN.y * cell
      const shore = left + EDGES[ROWAN.y][0] * cell
      const mid = Math.round(py + size / 2) + 0.5
      ctx.fillStyle = '#fff'
      ctx.fillRect(px, py, size, size)
      ctx.strokeStyle = '#111'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(shore - 8, mid)
      ctx.lineTo(shore - 3, mid)
      ctx.stroke()
      ctx.font = '12px "IBM Plex Mono", ui-monospace, monospace'
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'right'
      ctx.fillStyle = '#111'
      ctx.fillText('ROWAN', shore - 12, py + size / 2)
    }

    const frame = (now) => {
      paint(now)
      const elapsed = started ? now - started : 0
      const done = reduce || (started && elapsed > EDGES.length * 30 + 420)
      if (!done) raf = requestAnimationFrame(frame)
    }
    const begin = () => {
      if (!started) started = performance.now()
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) begin()
    }, { threshold: 0.4 })
    observer.observe(canvas)
    const onResize = () => paint(performance.now())
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} className="jersey-canvas" aria-hidden="true" />
}

export default Jersey
