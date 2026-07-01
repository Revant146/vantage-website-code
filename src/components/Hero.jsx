const CALENDLY = 'https://calendly.com/vantageai0/30min'

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-l">
        <div className="hero-badge">
          <div className="live-dot"></div>
          Now accepting 2 clients this quarter
        </div>
        <div>
          <h1 className="hero-h1">
            Your business<br />runs on time.<br />
            <span className="hero-hl">Stop losing it.</span>
          </h1>
        </div>
        <div>
          <p className="hero-sub">
            We find where your operations are bleeding hours to manual work — then build AI systems to fix it.
            Built <em>with</em> your team, not just for them.
          </p>
          <div className="hero-btns">
            <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn-lime">
              Book a free discovery call →
            </a>
            <a href="#services" className="btn-ghost">See what we do</a>
          </div>
        </div>
      </div>

      <div className="hero-r">
        <div className="vis-lbl">Live automation metrics</div>

        <div className="mc">
          <div className="mc-top">
            <span className="mc-lbl">Time saved this week</span>
            <span className="mc-tag tag-green">↑ 340%</span>
          </div>
          <div className="mc-val">38<sub>hrs</sub></div>
          <div className="mc-note">Across client follow-ups, data entry &amp; reports</div>
          <div className="mc-bar">
            <div className="mc-fill" style={{ '--w': '78%' }}></div>
          </div>
        </div>

        <div className="mc">
          <div className="mc-top">
            <span className="mc-lbl">Proposal generation</span>
            <span className="mc-tag tag-lime">AI powered</span>
          </div>
          <div className="mc-val">2<sub>min</sub></div>
          <div className="mc-note">vs 60 minutes manually — same quality, zero effort</div>
          <div className="mc-bar">
            <div className="mc-fill" style={{ '--w': '95%', background: 'var(--lime)' }}></div>
          </div>
        </div>

        <div className="mc">
          <div className="mc-top">
            <span className="mc-lbl">Manual tasks automated</span>
            <span className="mc-tag tag-green">Active</span>
          </div>
          <div className="mc-val">12<sub>flows</sub></div>
          <div className="mc-note">Running 24/7 without human intervention</div>
          <div className="mc-bar">
            <div className="mc-fill" style={{ '--w': '62%' }}></div>
          </div>
        </div>

        <div className="flow-row">
          <div className="flow-cell">
            <span className="flow-icon">📥</span>
            <span className="flow-lbl">Intake</span>
          </div>
          <div className="flow-arr">→</div>
          <div className="flow-cell">
            <span className="flow-icon">🤖</span>
            <span className="flow-lbl">AI processes</span>
          </div>
          <div className="flow-arr">→</div>
          <div className="flow-cell">
            <span className="flow-icon">📤</span>
            <span className="flow-lbl">Output</span>
          </div>
          <div className="flow-arr">→</div>
          <div className="flow-cell">
            <span className="flow-icon">✅</span>
            <span className="flow-lbl">Done</span>
          </div>
        </div>
      </div>
    </div>
  )
}
