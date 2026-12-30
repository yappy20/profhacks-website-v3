import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Cover from './components/Cover'
import Admin, { isAdmin } from './components/Admin'
import Lines from './components/Lines'
import { heroLines } from './components/Hero'
import { aboutLines } from './components/About'
import { trackLines } from './components/Tracks'
import { scheduleLines } from './components/Schedule'
import { sponsorLines } from './components/Sponsors'
import { footerLines } from './components/Footer'
import { exhibitLines } from './components/Exhibit'

const rest = [aboutLines, trackLines, scheduleLines, sponsorLines, footerLines]

function App() {
  const [entered, setEntered] = useState(isAdmin)
  const [admin, setAdmin] = useState(() => window.location.hash === '#admin')

  useEffect(() => {
    const read = () => setAdmin(window.location.hash === '#admin')
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])

  function unlock() {
    window.history.replaceState(null, '', window.location.pathname)
    setEntered(true)
  }

  const afterHero = heroLines.length + 1
  const afterExhibit = afterHero + exhibitLines.length
  let start = afterExhibit
  const rendered = rest.map((items, i) => {
    const block = <Lines key={i} items={items} start={start} />
    start += items.length
    return block
  })

  return (
    <div className="app">
      {entered ? null : admin ? <Admin onDone={unlock} /> : <Cover onDone={() => setEntered(true)} />}
      <Navbar />
      <main className="sheet" key={entered ? 'live' : 'held'}>
        <Lines items={heroLines} start={1} print />
        <div className="ink-band">
          <Lines items={exhibitLines} start={afterHero} />
        </div>
        {rendered}
      </main>
    </div>
  )
}

export default App
