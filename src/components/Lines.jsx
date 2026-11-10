function Lines({ items, start = 1 }) {
  return items.map((line, i) => (
    <div
      className="line"
      id={line.id}
      key={line.id || `${start + i}`}
    >
      <span className="ln" aria-hidden="true">{start + i}</span>
      <div className={`lt${line.center ? ' center' : ''}`}>
        {line.blank ? null : line.content}
      </div>
    </div>
  ))
}

export default Lines
