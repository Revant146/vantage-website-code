const stats = [
  { big: '8',   sup: 'h', lbl: 'lost per week to manual follow-ups on average' },
  { big: '30',  sup: 'x', lbl: 'faster proposal generation with AI vs by hand' },
  { big: '100', sup: '%', lbl: 'of IP and systems owned by you — not us' },
  { big: '20',  sup: 'm', lbl: 'discovery call — no pitch, no pressure' },
]

export default function Numbers() {
  return (
    <div className="nums">
      {stats.map((s, i) => (
        <div key={i} className="num-c">
          <div className="num-big">{s.big}<sup>{s.sup}</sup></div>
          <div className="num-lbl">{s.lbl}</div>
        </div>
      ))}
    </div>
  )
}
