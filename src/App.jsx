import Navbar from './components/Navbar'
import Lines from './components/Lines'
import { heroLines } from './components/Hero'
import { aboutLines } from './components/About'
import { trackLines } from './components/Tracks'
import { scheduleLines } from './components/Schedule'
import { sponsorLines } from './components/Sponsors'
import { footerLines } from './components/Footer'

const groups = [heroLines, aboutLines, trackLines, scheduleLines, sponsorLines, footerLines]

function App() {
  let start = 1
  const rendered = groups.map((items, i) => {
    const block = <Lines key={i} items={items} start={start} />
    start += items.length
    return block
  })

  return (
    <div className="app">
      <Navbar />
      <main className="sheet">{rendered}</main>
    </div>
  )
}

export default App
