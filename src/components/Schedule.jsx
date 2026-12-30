function Row({ event, time, head = false }) {
  return (
    <div className={`pair${head ? ' head' : ''}`}>
      <span>{event}</span>
      <span className="right">{time}</span>
    </div>
  )
}

export const scheduleLines = [
  { id: 'schedule', center: true, content: <h2>Schedule</h2> },
  { blank: true },
  { content: 'Run of show. March 27–28, 2027. Times to be announced.' },
  { blank: true },
  { content: <Row event="Event" time="Time" head /> },
  { content: <span className="strong">Saturday, March 27</span> },
  { content: <Row event="Check-in" time="TBA" /> },
  { content: <Row event="Opening ceremony" time="TBA" /> },
  { content: <Row event="Hacking begins" time="TBA" /> },
  { blank: true },
  { content: <span className="strong">Sunday, March 28</span> },
  { content: <Row event="Hacking ends" time="TBA" /> },
  { content: <Row event="Judging and demos" time="TBA" /> },
  { content: <Row event="Awards" time="TBA" /> },
  { blank: true },
  { blank: true },
]
