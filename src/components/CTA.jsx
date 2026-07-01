const CALENDLY = 'https://calendly.com/vantageai0/30min'

export default function CTA() {
  return (
    <section className="cta-sec">
      <h2 className="cta-h2">Let's find your advantage.</h2>
      <p className="cta-p">
        A 20-minute call. No pitch. We listen, understand your business, and tell you honestly whether we can help.
      </p>
      <a
        href={CALENDLY}
        target="_blank"
        rel="noreferrer"
        className="btn-ink"
        style={{ fontSize: '15px', padding: '15px 34px' }}
      >
        Book a free discovery call →
      </a>
      <p className="cta-note">2 clients per quarter · Currently accepting applications</p>
    </section>
  )
}
