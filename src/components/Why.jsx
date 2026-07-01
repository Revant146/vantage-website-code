const reasons = [
  {
    icon: '🧠',
    title: 'Business first, technology second',
    body: "We never touch any technology until we deeply understand your operations. The right solution comes from understanding the problem — not from having a favourite tool.",
  },
  {
    icon: '🤝',
    title: 'Done with you, not for you',
    body: "Your team learns alongside us. When we leave, you're more capable than when we arrived — not dependent on us to keep things running.",
  },
  {
    icon: '⚡',
    title: 'Current by design',
    body: "AI is moving fast. We're learning in real time and bring the latest thinking into every engagement — not a playbook from two years ago.",
  },
  {
    icon: '🔐',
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
              <div className="why-icon">{r.icon}</div>
              <div className="why-t">{r.title}</div>
              <div className="why-b">{r.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
