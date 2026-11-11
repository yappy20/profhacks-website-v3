import { useEffect, useState } from 'react'

const LINES = ['ProfHacks', 'Game Hack', '2027']
const DIGITS = '0123456789'

function digit() {
  return DIGITS[Math.floor(Math.random() * DIGITS.length)]
}

function Flap({ char, lockAt, reduce }) {
  const final = char.toUpperCase()
  const blank = final === ' '
  const [glyph, setGlyph] = useState(reduce || blank ? final : digit)
  const [phase, setPhase] = useState(reduce || blank ? 'locked' : 'shuffle')

  useEffect(() => {
    if (reduce || blank) return undefined
    const shuffle = window.setInterval(() => {
      setGlyph((current) => {
        let next = digit()
        if (next === current) next = DIGITS[(DIGITS.indexOf(next) + 3) % 10]
        return next
      })
    }, 36)
    let clearCatch = 0
    const lock = window.setTimeout(() => {
      window.clearInterval(shuffle)
      setGlyph(final)
      setPhase('catch')
      clearCatch = window.setTimeout(() => setPhase('locked'), 70)
    }, lockAt)
    return () => {
      window.clearInterval(shuffle)
      window.clearTimeout(lock)
      window.clearTimeout(clearCatch)
    }
  }, [blank, final, lockAt, reduce])

  if (blank) return <span className="flap gap" />

  return (
    <span className={`flap ${phase}`} aria-hidden="true">
      <span className="flap-settled">{glyph}</span>
    </span>
  )
}

function Cover({ onDone }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  const enter = () => {
    if (leaving) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      onDone()
      return
    }
    setLeaving(true)
    window.setTimeout(onDone, 620)
  }

  return (
    <div className={`cover${leaving ? ' leave' : ''}`}>
      <div className="cover-sheet">
        <h1>
          <span className="cover-read">ProfHacks Game Hack 2027</span>
          {LINES.map((line, lineIndex) => (
            <span className="flap-line" key={line}>
              {line.split('').map((char, i) => {
                const before = LINES.slice(0, lineIndex).join('').replace(/ /g, '').length
                const order = before + line.slice(0, i).replace(/ /g, '').length
                return (
                  <Flap
                    key={`${line}-${i}`}
                    char={char}
                    lockAt={480 + order * 52}
                    reduce={window.matchMedia('(prefers-reduced-motion: reduce)').matches}
                  />
                )
              })}
            </span>
          ))}
        </h1>
        <button className="btn cover-enter" type="button" onClick={enter} autoFocus>
          Enter →
        </button>
      </div>
    </div>
  )
}

export default Cover
