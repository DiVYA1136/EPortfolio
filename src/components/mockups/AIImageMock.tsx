const font = 'Inter, system-ui, sans-serif'

export function AIImageMock() {
  const tiles = [0, 1, 2, 3, 4, 5]
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Images flowing through an automated AI processing pipeline">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6ad5ff" /><stop offset="1" stopColor="#2563eb" /></linearGradient>
        <linearGradient id="sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc3a8" /><stop offset="1" stopColor="#ff8a5c" /></linearGradient>
      </defs>
      <rect width="640" height="400" fill="#0f1115" />
      <g fontFamily={font}>
        {tiles.map((i) => {
          const x = 30 + (i % 2) * 74
          const y = 56 + Math.floor(i / 2) * 104
          return (
            <g key={i} opacity={0.55 + (i % 3) * 0.15}>
              <rect x={x} y={y} width="64" height="88" rx="8" fill="url(#sky)" />
              <circle cx={x + 44} cy={y + 24} r="9" fill="url(#sun)" />
              <path d={`M${x} ${y + 88} L${x + 22} ${y + 50} L${x + 38} ${y + 70} L${x + 50} ${y + 58} L${x + 64} ${y + 88}Z`} fill="#0b3b2e" />
            </g>
          )
        })}
        <text x="30" y="40" fontSize="12" fill="#6f7580">Image samples</text>
        <path d="M190 200 C230 200 230 200 262 200" stroke="#ff8a5c" strokeWidth="3" fill="none" strokeDasharray="6 8" />
        <rect x="262" y="104" width="160" height="192" rx="18" fill="#ffffff" fillOpacity=".05" stroke="#ffffff" strokeOpacity=".12" />
        <text x="342" y="136" textAnchor="middle" fontSize="13" fontWeight="700" fill="#f3f4f6">AI pipeline</text>
        {['Ingest', 'Process', 'Evaluate', 'Automate'].map((t, i) => (
          <g key={t}>
            <rect x="282" y={150 + i * 34} width="120" height="26" rx="8" fill={i === 3 ? '#ff8a5c' : '#ffffff'} fillOpacity={i === 3 ? 0.9 : 0.06} />
            <text x="342" y={167 + i * 34} textAnchor="middle" fontSize="11" fontWeight="600" fill={i === 3 ? '#1a0a03' : '#d1d5db'}>{t}</text>
          </g>
        ))}
        <path d="M422 200 C452 200 452 200 482 200" stroke="#6ad5ff" strokeWidth="3" fill="none" strokeDasharray="6 8" />
        <text x="482" y="40" fontSize="12" fill="#6f7580">Processed output</text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="482" y={56 + i * 104} width="128" height="88" rx="8" fill="url(#sky)" />
            <circle cx={582} cy={80 + i * 104} r="10" fill="url(#sun)" />
            <path d={`M482 ${144 + i * 104} L522 ${100 + i * 104} L548 ${124 + i * 104} L566 ${110 + i * 104} L610 ${144 + i * 104}Z`} fill="#0b3b2e" />
            <rect x="490" y={64 + i * 104} width="60" height="70" rx="3" fill="none" stroke="#4ade80" strokeWidth="2" />
            <circle cx="598" cy={66 + i * 104} r="8" fill="#4ade80" />
            <path d={`M594 ${66 + i * 104} l3 3 l5 -6`} stroke="#052e16" strokeWidth="2" fill="none" />
          </g>
        ))}
      </g>
    </svg>
  )
}
