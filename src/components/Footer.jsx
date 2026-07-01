const CALENDLY = 'https://calendly.com/vantageai0/30min'

function LogoSVG() {
  return (
    <svg width="20" height="16" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 1L8 15L11 9L14 15L21 1" stroke="#AAFF45" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 5L17 2" stroke="#AAFF45" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer>
      <div className="foot-in">
        <a href="#" className="foot-logo">
          <LogoSVG />
          <span className="foot-name">Vantage <span>AI</span></span>
        </a>
        <div className="foot-copy">© 2025 Vantage AI Consulting</div>
        <div className="foot-links">
          <a href="mailto:vantageai0@gmail.com">vantageai0@gmail.com</a>
          <span className="sep">|</span>
          <a href={CALENDLY} target="_blank" rel="noreferrer">Book a call</a>
        </div>
      </div>
    </footer>
  )
}
