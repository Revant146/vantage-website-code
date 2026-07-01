const CALENDLY = 'https://calendly.com/vantageai0/30min'

export default function About() {
  return (
    <section className="sec about-sec" id="about">
      <div className="co">
        <div className="about-grid">
          <div>
            <div className="eyebrow">About</div>
            <h2 className="sec-h2" style={{ marginBottom: '1.5rem' }}>
              Built for the AI era by someone in it.
            </h2>
            <p className="about-p">
              Vantage AI is a student-led AI consulting practice founded on one belief: the biggest advantage a
              business can have today is actually implementing AI — not just talking about it.
            </p>
            <p className="about-p">
              We work with small and mid-sized businesses to identify where they're losing time, then build AI systems
              to fix it — and make sure their teams understand and own those systems long-term.
            </p>
            <p className="about-p">
              We don't disappear after delivery. We work with you, not just for you. And we're currently taking on two
              new clients this quarter at significantly reduced rates in exchange for a documented case study.
            </p>
            <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn-ink">
              Book a free 20-minute call →
            </a>
          </div>
          <div className="f-card">
            <div className="f-top">
              <div className="f-av">R</div>
              <div>
                <div className="f-name">Revant</div>
                <div className="f-role">Founder · Vantage AI</div>
              </div>
            </div>
            <ul className="v-list">
              <li className="v-item">
                <div className="v-ck">✓</div>
                Operations mapped before any tech is touched
              </li>
              <li className="v-item">
                <div className="v-ck">✓</div>
                Built alongside your team, not handed over cold
              </li>
              <li className="v-item">
                <div className="v-ck">✓</div>
                You own everything — system, code, and IP
              </li>
              <li className="v-item">
                <div className="v-ck">✓</div>
                2 new clients per quarter at reduced rates
              </li>
              <li className="v-item">
                <div className="v-ck">✓</div>
                Currently accepting applications
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
