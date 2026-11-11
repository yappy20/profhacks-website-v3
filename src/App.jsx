import { useState } from 'react'
import Navbar from './components/Navbar'
import Cover from './components/Cover'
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
  const [entered, setEntered] = useState(false)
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
      {entered ? null : <Cover onDone={() => setEntered(true)} />}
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
