import { useEffect, useRef } from 'react'
import { drawAce, drawInvader, drawKing } from './glyphs'

function Stipple() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    const draw = (t) => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const scale = Math.min(1, width / 720)
      const frame = reduce ? 0 : Math.floor(t / 560) % 2
      drawAce(ctx, width * 0.18, height * 0.82, scale, reduce ? 0 : t, reduce)
      drawInvader(ctx, width * 0.54, height * 0.78, Math.min(86, height * 0.52), '#111', frame)
      drawKing(ctx, width * 0.86, height * 0.8, Math.min(112, height * 0.62), '#111', reduce ? 0 : t, reduce)
    }

    const loop = (t) => {
      draw(t)
      if (!reduce) raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onResize = () => draw(performance.now())
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <figure className="stipple">
      <canvas ref={ref} className="stipple-canvas" aria-hidden="true" />
      <figcaption className="stipple-keys">
        <span>Casino</span>
        <span>Retro</span>
        <span>Open</span>
      </figcaption>
    </figure>
  )
}

export default Stipple
