import Stipple from './Stipple'

const registerUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdumgUNuPOQbM0TsbCS0n6mQSwiDPvM8ZVfbzNFh5x118El0g/viewform'
const volunteerUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSf4Hq7LqJCgmp-SYuQfYS0gp60PtkUVEjKHQNWHBEXvrSzwwQ/viewform?usp=dialog'

export const heroLines = [
  { id: 'home', content: <span className="lede">ProfHacks</span> },
  { content: <span className="lede">Game Hack</span> },
  { content: <span className="lede">2027</span> },
  { blank: true },
  {
    content: <h1 className="banner">Announcing ProfHacks 2027: Game Hack</h1>,
  },
  { blank: true },
  { blank: true },
  { content: 'A 24-hour hackathon. Build something you can play.' },
  { blank: true },
  { content: <div className="track-name"><span>01</span><span>Casino Hacks</span></div> },
  { content: <div className="track-name"><span>02</span><span>Retro Hack</span></div> },
  { content: <div className="track-name"><span>03</span><span>To be announced</span></div> },
  { blank: true },
  { content: 'March 27–28, 2027. Rowan University.' },
  { blank: true },
  { content: <div className="eq" aria-hidden="true" /> },
  { blank: true },
  {
    content: (
      <div className="actions">
        <a className="btn" href={registerUrl} target="_blank" rel="noopener noreferrer">Register →</a>
        <a className="btn btn-line" href="#schedule">Schedule ↓</a>
      </div>
    ),
  },
  { blank: true },
  {
    content: (
      <>
        Not hacking?{' '}
        <a className="text-link" href={volunteerUrl} target="_blank" rel="noopener noreferrer">Volunteer →</a>
      </>
    ),
  },
  { blank: true },
  { figure: true, content: <Stipple /> },
  { blank: true },
]
