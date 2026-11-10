import { useEffect, useState } from 'react'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const follow = (event) => {
    const href = event.currentTarget.getAttribute('href') || ''
    if (!href.startsWith('#')) return
    event.preventDefault()
    setMenuOpen(false)
    const id = href.slice(1)
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      if (window.location.hash !== href) {
        history.pushState(null, '', href)
      }
    })
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo" onClick={follow}>ProfHacks</a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`nav-menu${menuOpen ? ' active' : ''}`}>
          <li><a href="#about" onClick={follow}>About</a></li>
          <li><a href="#tracks" onClick={follow}>Tracks</a></li>
          <li><a href="#schedule" onClick={follow}>Schedule</a></li>
          <li><a href="#sponsors" onClick={follow}>Partners</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
