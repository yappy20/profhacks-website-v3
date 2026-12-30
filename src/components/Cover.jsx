import { Fragment, useEffect, useState } from 'react'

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

function easternMidnight(year, month, day) {
  const timeZone = 'America/New_York'
  let utc = Date.UTC(year, month - 1, day, 5, 0, 0)
  const format = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  for (let i = 0; i < 3; i += 1) {
    const parts = Object.fromEntries(format.formatToParts(new Date(utc)).map((part) => [part.type, part.value]))
    const shown = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second)
    utc += Date.UTC(year, month - 1, day) - shown
  }
  return utc
}

const OPENING = easternMidnight(2027, 2, 13)

function remaining(now) {
  const total = Math.max(0, Math.floor((OPENING - now) / 1000))
  return [
    [Math.floor(total / 86400), 1, 'Days'],
    [Math.floor((total % 86400) / 3600), 2, 'Hrs'],
    [Math.floor((total % 3600) / 60), 2, 'Min'],
    [total % 60, 2, 'Sec'],
  ]
}

function Countdown({ now }) {
  return (
    <div className="cover-count" role="timer" aria-label="Countdown to 12:00 AM Eastern on February 13, 2027">
      {remaining(now).map(([value, pad, label], i) => (
        <Fragment key={label}>
          {i > 0 ? <span className="cover-colon" aria-hidden="true">:</span> : null}
          <span className="cover-unit">
            <span className="cover-num">{String(value).padStart(pad, '0')}</span>
            <span className="cover-unit-label">{label}</span>
          </span>
        </Fragment>
      ))}
    </div>
  )
}

function Cover({ onDone }) {
  const [leaving, setLeaving] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  const open = now >= OPENING

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    if (open) return undefined
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [open])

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
      <a className="admin-link" href="#admin">Admin</a>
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
        {open ? (
          <button className="btn cover-enter" type="button" onClick={enter} autoFocus>
            Enter →
          </button>
        ) : (
          <Countdown now={now} />
        )}
      </div>
    </div>
  )
}

export default Cover
