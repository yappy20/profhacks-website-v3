export const footerLines = [
  { content: <div className="eq" aria-hidden="true" /> },
  { blank: true },
  { content: <span className="lede">ProfHacks 2027</span> },
  { content: 'Game Hack' },
  {
    content: <a className="text-link" href="mailto:info@profhacks.org">info@profhacks.org</a>,
  },
  { blank: true },
  {
    content: (
      <nav className="footer-links" aria-label="Footer">
        <a href="#about">About</a>
        <span aria-hidden="true">·</span>
        <a href="#tracks">Tracks</a>
        <span aria-hidden="true">·</span>
        <a href="#schedule">Schedule</a>
        <span aria-hidden="true">·</span>
        <a href="#sponsors">Partners</a>
      </nav>
    ),
  },
  { blank: true },
  { content: '© 2027 ProfHacks' },
]
