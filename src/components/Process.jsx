const steps = [
  {
    num: '1',
    title: 'Discovery call',
    body: '20 minutes. We listen to understand your business. No pitch, no pressure — just a real conversation.',
  },
  {
    num: '2',
    title: 'Operations deep-dive',
    body: 'We sit with your team, observe real workflows, and find where time is actually being lost.',
  },
  {
    num: '3',
    title: 'Audit report',
    body: 'A clear, jargon-free document: what we found, the opportunity, what we recommend and why.',
  },
  {
    num: '4',
    title: 'Proposal',
    body: 'One page. The problem, solution, timeline, cost, and outcome you can expect. No surprises.',
  },
  {
    num: '5',
    title: 'Build together',
    body: 'We build alongside your team explaining every decision. When done, your people understand it fully.',
  },
  {
    num: '6',
    title: 'Handover',
    body: 'Full documentation, team walkthrough, everything clean. You own the system, code, and knowledge.',
  },
]

export default function Process() {
  return (
    <section className="sec proc-sec" id="process">
      <div className="co">
        <div className="proc-top">
          <div>
            <div className="eyebrow">How it works</div>
            <h2 className="proc-h2">Six steps.<br /><em>No surprises.</em></h2>
          </div>
          <p className="proc-sub">
            We run every engagement the same way. You always know where things stand, what's being built, and why.
            Nothing happens in a black box.
          </p>
        </div>
        <div className="proc-grid">
          {steps.map((s, i) => (
            <div key={i} className="proc-cell">
              <div className="proc-num">{s.num}</div>
              <div className="proc-t">{s.title}</div>
              <div className="proc-b">{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
