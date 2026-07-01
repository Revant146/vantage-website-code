const CALENDLY = 'https://calendly.com/vantageai0/30min'

function FlowIcon({ path }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d={path} stroke="rgba(255,255,255,0.6)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const ICON_INTAKE = 'M4 4h16v10H4z M4 14l4 6h8l4-6 M10 14v2h4v-2'
const ICON_PROCESS = 'M6 6h12v12H6z M10 10h4v4h-4z'
const ICON_OUTPUT = 'M12 15V4 M8 8l4-4 4 4 M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3'
const ICON_DONE = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M8.5 12.5l2.5 2.5 5-5'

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
            <span className="flow-icon"><FlowIcon path={ICON_INTAKE} /></span>
            <span className="flow-lbl">Intake</span>
          </div>
          <div className="flow-arr">→</div>
          <div className="flow-cell">
            <span className="flow-icon"><FlowIcon path={ICON_PROCESS} /></span>
            <span className="flow-lbl">AI processes</span>
          </div>
          <div className="flow-arr">→</div>
          <div className="flow-cell">
            <span className="flow-icon"><FlowIcon path={ICON_OUTPUT} /></span>
            <span className="flow-lbl">Output</span>
          </div>
          <div className="flow-arr">→</div>
          <div className="flow-cell">
            <span className="flow-icon"><FlowIcon path={ICON_DONE} /></span>
            <span className="flow-lbl">Done</span>
          </div>
        </div>
      </div>
    </div>
  )
}
