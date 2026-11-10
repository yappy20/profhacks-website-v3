function Row({ tier, name, head = false }) {
  return (
    <div className={`pair${head ? ' head' : ''}`}>
      <span>{tier}</span>
      <span className="right">{name}</span>
    </div>
  )
}

export const sponsorLines = [
  { id: 'sponsors', center: true, content: <h2>Partners</h2> },
  { blank: true },
  { content: <Row tier="Tier" name="Name" head /> },
  { content: <Row tier="Platinum" name="Rowan IEEE" /> },
  { content: <Row tier="Gold" name="Red Bull" /> },
  { content: <Row tier="Silver" name="ECE Department" /> },
  { blank: true },
  { blank: true },
]
