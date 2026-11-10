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
  { content: 'Run of show. Date coming soon.' },
  { blank: true },
  { content: <Row event="Event" time="Time" head /> },
  { content: <span className="strong">Day 1</span> },
  { content: <Row event="Check-in" time="5:00 PM – 6:30 PM" /> },
  { content: <Row event="Opening ceremony" time="7:00 PM – 7:30 PM" /> },
  { content: <Row event="Hacking begins" time="7:30 PM" /> },
  { blank: true },
  { content: <span className="strong">Day 2</span> },
  { content: <Row event="Hacking ends" time="7:30 AM" /> },
  { content: <Row event="Judging and demos" time="8:00 AM" /> },
  { content: <Row event="Awards" time="9:00 AM" /> },
  { blank: true },
  { blank: true },
]
