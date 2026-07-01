function WhyIcon({ path }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d={path} stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const ICON_FOCUS = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M12 12h.01'
const ICON_PARTNER = 'M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M16 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M3 20c0-3 2.5-5 5-5s5 2 5 5 M11 20c0-3 2.5-5 5-5s5 2 5 5'
const ICON_BOLT = 'M13 2 4 14h6l-1 8 9-12h-6l1-8Z'
const ICON_LOCK = 'M6 11V8a6 6 0 1 1 12 0v3 M5 11h14v9H5z M12 15v2'

const reasons = [
  {
    icon: ICON_FOCUS,
    title: 'Business first, technology second',
    body: "We never touch any technology until we deeply understand your operations. The right solution comes from understanding the problem — not from having a favourite tool.",
  },
  {
    icon: ICON_PARTNER,
    title: 'Done with you, not for you',
    body: "Your team learns alongside us. When we leave, you're more capable than when we arrived — not dependent on us to keep things running.",
  },
  {
    icon: ICON_BOLT,
    title: 'Current by design',
    body: "AI is moving fast. We're learning in real time and bring the latest thinking into every engagement — not a playbook from two years ago.",
  },
  {
    icon: ICON_LOCK,
    title: 'You own everything',
    body: 'The system, the code, the documentation, the IP. All yours. No vendor lock-in, no monthly dependency, no hostage situation.',
  },
]

export default function Why() {
  return (
    <section className="sec why-sec">
      <div className="co">
        <div className="two-top">
          <div>
            <div className="eyebrow">Why Vantage AI</div>
            <h2 className="sec-h2">What makes us different from every other AI agency.</h2>
          </div>
          <p className="sec-desc">
            Most agencies come in with a solution looking for a problem. We do the opposite — and that changes everything.
          </p>
        </div>
        <div className="why-grid">
          {reasons.map((r, i) => (
            <div key={i} className="why-cell">
              <div className="why-icon"><WhyIcon path={r.icon} /></div>
              <div className="why-t">{r.title}</div>
              <div className="why-b">{r.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
