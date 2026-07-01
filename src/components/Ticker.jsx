const items = [
  'AI Consulting', 'Done With You', 'AI Strategy', 'Workflow Automation',
  'Implementation', 'Process Design', 'Team Training', 'Systems Thinking',
  'AI Consulting', 'Done With You', 'AI Strategy', 'Workflow Automation',
  'Implementation', 'Process Design', 'Team Training', 'Systems Thinking',
]

export default function Ticker() {
  return (
    <div className="ticker">
      <div className="tick-track">
        {items.map((item, i) => (
          <span key={i} className="tick-i"><b>✦</b> {item}</span>
        ))}
      </div>
    </div>
  )
}
