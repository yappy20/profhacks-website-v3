function Lines({ items, start = 1, print = false }) {
  return items.map((line, i) => (
    <div
      className={['line', line.figure ? 'figure' : '', print ? 'print' : ''].filter(Boolean).join(' ')}
      id={line.id}
      key={line.id || `${start + i}`}
      style={print ? { '--d': i } : undefined}
    >
      <span className="ln" aria-hidden="true">{start + i}</span>
      <div className={`lt${line.center ? ' center' : ''}`}>
        {line.blank ? null : line.content}
      </div>
    </div>
  ))
}

export default Lines
