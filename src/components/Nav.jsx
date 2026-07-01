const CALENDLY = 'https://calendly.com/vantageai0/30min'

function LogoSVG() {
  return (
    <svg className="logo-svg" width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 1L8 15L11 9L14 15L21 1" stroke="#AAFF45" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 5L17 2" stroke="#AAFF45" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export default function Nav() {
  return (
    <nav>
      <a href="#" className="logo">
        <LogoSVG />
        <span className="logo-text">Vantage <span>AI</span></span>
      </a>
      <div className="nav-r">
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#process">Process</a></li>
          <li><a href="#case-studies">Case Studies</a></li>
          <li><a href="#about">About</a></li>
        </ul>
        <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn-book">Book a call</a>
      </div>
    </nav>
  )
}
