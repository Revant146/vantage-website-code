const services = [
  {
    idx: '01',
    name: 'Discovery audit',
    desc: 'We sit inside your operations, map how work actually gets done — not how you think it does — and deliver a clear report on where AI can save you time and money. Deliverable: operations map + AI opportunity report.',
  },
  {
    idx: '02',
    name: 'Implementation project',
    desc: 'We build one focused AI or automation solution to one specific problem. Scoped tightly, built alongside your team so they own it from day one — not dependent on us. Deliverable: working solution + full documentation + team walkthrough.',
  },
  {
    idx: '03',
    name: 'Ongoing retainer',
    desc: 'We stay embedded as your fractional AI resource. Systems maintained, evolved as your business grows, with a thinking partner who knows your operations deeply. Deliverable: monthly check-ins + maintenance + continuous improvement.',
  },
]

export default function Services() {
  return (
    <section className="sec svc-sec" id="services">
      <div className="co">
        <div className="two-top">
          <div>
            <div className="eyebrow">Services</div>
            <h2 className="sec-h2">Three ways we work with you.</h2>
          </div>
          <p className="sec-desc">Every engagement starts with understanding your business first. Technology always comes second.</p>
        </div>
        <div className="svc-rows">
          {services.map((s, i) => (
            <div key={i} className="svc-row">
              <span className="svc-idx">{s.idx}</span>
              <div>
                <div className="svc-name">{s.name}</div>
                <div className="svc-desc">{s.desc}</div>
              </div>
              <span className="svc-arr">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
