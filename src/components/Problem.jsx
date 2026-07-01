const problems = [
  {
    tag: '01',
    title: 'Manual work no one questions',
    body: 'Follow-ups, data entry, document sorting — done by hand daily by people who should be doing higher-value work.',
  },
  {
    tag: '02',
    title: "Tools that don't talk to each other",
    body: 'Your CRM, inbox, and spreadsheets are islands. Information falls through gaps and a human bridges them manually every time.',
  },
  {
    tag: '03',
    title: 'AI curiosity, zero implementation',
    body: "You know AI is changing everything. You just don't know where to start or who to trust to set it up in a way that actually works.",
  },
  {
    tag: '04',
    title: 'Consultants who disappear',
    body: 'Agencies build a system, hand it over, and vanish. Three months later something breaks and nobody knows how to fix it.',
  },
]

export default function Problem() {
  return (
    <section className="sec prob-sec">
      <div className="co">
        <div className="two-top">
          <div>
            <div className="eyebrow">The problem</div>
            <h2 className="sec-h2">Every growing business has the same four blind spots.</h2>
          </div>
          <p className="sec-desc">
            The hours your team spends on manual work aren't visible on a balance sheet — but they cost more than you think.
          </p>
        </div>
        <div className="prob-grid">
          {problems.map((p, i) => (
            <div key={i} className="prob-card">
              <div className="prob-tag">{p.tag}</div>
              <div className="prob-t">{p.title}</div>
              <div className="prob-b">{p.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
