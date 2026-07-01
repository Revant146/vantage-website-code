import { useState } from 'react'

const initialForm = { clientName: '', bizType: '', service: '', goal: '' }

export default function CaseStudies() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [output, setOutput] = useState('')
  const [copied, setCopied] = useState(false)

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  async function generateProposal() {
    setError('')
    setOutput('')

    if (!form.clientName || !form.bizType || !form.service || !form.goal) {
      setError('Please fill in all fields before generating.')
      return
    }

    setLoading(true)
    try {
      // Calls a backend route that holds the OpenAI key server-side.
      // Never call the OpenAI API directly from the browser with an embedded key.
      const response = await fetch('/api/generate-proposal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error('backend not wired up yet')
      const data = await response.json()
      setOutput(data.proposal)
    } catch {
      setError("This demo isn't connected to a live backend yet — check back soon.")
    } finally {
      setLoading(false)
    }
  }

  function copyOutput() {
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section className="sec case-sec" id="case-studies">
      <div className="co">
        <div className="eyebrow">Proof of work</div>
        <h2 className="sec-h2" style={{ marginBottom: '1rem' }}>See it work. Not just hear about it.</h2>
        <p style={{ fontSize: 15, color: 'var(--muted)', fontWeight: 300, maxWidth: 520, marginBottom: '3rem', lineHeight: 1.75 }}>
          This is a real tool we built for a freelance designer client — type in a client brief below and
          watch the AI generate a full proposal in seconds. This is the exact kind of system we build for
          businesses like yours.
        </p>

        <div className="case-demo-card">
          <div className="case-demo-label">✦ Live Demo — Client Proposal Generator</div>

          <div className="case-form-grid">
            <div className="case-field">
              <label htmlFor="case-client-name">Client Name</label>
              <input
                id="case-client-name"
                type="text"
                placeholder="e.g. Sarah Johnson"
                value={form.clientName}
                onChange={update('clientName')}
              />
            </div>
            <div className="case-field">
              <label htmlFor="case-business-type">Business Type</label>
              <select id="case-business-type" value={form.bizType} onChange={update('bizType')}>
                <option value="">Select one…</option>
                <option>Freelance designer</option>
                <option>Marketing agency</option>
                <option>E-commerce store</option>
                <option>SaaS startup</option>
                <option>Professional services firm</option>
                <option>Retail / hospitality</option>
                <option>Other</option>
              </select>
            </div>
            <div className="case-field">
              <label htmlFor="case-service">Service Needed</label>
              <input
                id="case-service"
                type="text"
                placeholder="e.g. Brand identity + website"
                value={form.service}
                onChange={update('service')}
              />
            </div>
            <div className="case-field" style={{ gridColumn: '1/-1' }}>
              <label htmlFor="case-goal">What does the client want? (1–2 sentences)</label>
              <textarea
                id="case-goal"
                rows={3}
                placeholder="e.g. Rebrand a sustainable clothing line targeting 25–35 year olds. Needs a modern, earthy look across logo, colours, and a 5-page site."
                value={form.goal}
                onChange={update('goal')}
              />
            </div>
          </div>

          <div className="case-btn-row">
            <button className="case-generate-btn" disabled={loading} onClick={generateProposal}>
              Generate proposal →
            </button>
            {loading && (
              <div className="case-loading active">
                <div className="case-pulse" />
                Generating…
              </div>
            )}
          </div>
          {error && <div className="case-error active">{error}</div>}

          {output && (
            <div className="case-output-wrap active">
              <div className="case-output-label">Generated Proposal</div>
              <div className="case-output">{output}</div>
              <button className="case-copy-btn" onClick={copyOutput}>
                {copied ? 'Copied ✓' : 'Copy proposal'}
              </button>
            </div>
          )}
        </div>

        <div className="case-grid">
          <div className="case-card">
            <div className="case-card-tag">Implementation project</div>
            <div className="case-card-t">Freelance designer — proposal generation</div>
            <div className="case-card-b">
              Cut proposal writing time from 60 minutes to under 2 minutes per client inquiry. Built as a
              standalone tool she uses for every new lead.
            </div>
          </div>
          <div className="case-card">
            <div className="case-card-tag muted">Coming soon</div>
            <div className="case-card-t">Next case study — in progress</div>
            <div className="case-card-b">
              We're currently working with our second client. Full results and documentation will be
              published here once the engagement is complete.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
