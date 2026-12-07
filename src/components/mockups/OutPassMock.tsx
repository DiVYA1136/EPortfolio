const font = 'Inter, system-ui, sans-serif'

export function OutPassMock() {
  const stats = [
    ['Total', '12', '#f3f4f6'],
    ['Pending', '2', '#fbbf24'],
    ['Approved', '9', '#4ade80'],
    ['Rejected', '1', '#f87171'],
  ]
  const reqs = [
    ['Home visit', 'APPROVED', '#4ade80'],
    ['Medical', 'PENDING', '#fbbf24'],
    ['Family event', 'CANCELLED', '#9ca3af'],
  ]
  // a simple QR-like pattern from a seeded generator
  let s = 7
  const cells: [number, number][] = []
  for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) { s = (s * 16807) % 2147483647; if (s % 3 === 0) cells.push([x, y]) }
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Hostel OutPass student dashboard with an approved pass and QR code">
      <rect width="640" height="400" fill="#101317" />
      <g fontFamily={font}>
        <rect x="0" y="0" width="120" height="400" fill="#0c0e11" />
        <rect x="20" y="24" width="80" height="12" rx="6" fill="#6ad5ff" opacity=".8" />
        {['Dashboard', 'New request', 'My passes', 'Profile'].map((t, i) => (
          <g key={t}>
            <rect x="14" y={66 + i * 38} width="92" height="28" rx="8" fill={i === 0 ? '#ffffff' : 'none'} fillOpacity=".08" />
            <text x="24" y={84 + i * 38} fontSize="11" fill={i === 0 ? '#f3f4f6' : '#6f7580'}>{t}</text>
          </g>
        ))}
        <text x="144" y="46" fontSize="18" fontWeight="700" fill="#f3f4f6">Student dashboard</text>
        {stats.map(([l, v, c], i) => (
          <g key={l}>
            <rect x={144 + i * 76} y="64" width="68" height="62" rx="10" fill="#ffffff" fillOpacity=".05" stroke="#ffffff" strokeOpacity=".08" />
            <text x={154 + i * 76} y="84" fontSize="10" fill="#6f7580">{l}</text>
            <text x={154 + i * 76} y="112" fontSize="22" fontWeight="700" fill={c}>{v}</text>
          </g>
        ))}
        {reqs.map(([t, st, c], i) => (
          <g key={t}>
            <rect x="144" y={146 + i * 52} width="296" height="42" rx="10" fill="#ffffff" fillOpacity=".04" />
            <text x="158" y={172 + i * 52} fontSize="12" fill="#e5e7eb">{t}</text>
            <rect x="346" y={156 + i * 52} width="82" height="22" rx="11" fill={c} fillOpacity=".15" />
            <text x="387" y={171 + i * 52} fontSize="9.5" fontWeight="700" textAnchor="middle" fill={c}>{st}</text>
          </g>
        ))}
        <g transform="rotate(4 540 210)">
          <rect x="462" y="70" width="156" height="272" rx="14" fill="#f8fafc" />
          <rect x="462" y="70" width="156" height="44" rx="14" fill="#4ade80" />
          <rect x="462" y="100" width="156" height="14" fill="#4ade80" />
          <text x="540" y="98" textAnchor="middle" fontSize="13" fontWeight="700" fill="#052e16">OUTPASS · APPROVED</text>
          {['Room B-214', 'Out 18 Dec · 9:00', 'In 20 Dec · 18:00'].map((t, i) => (
            <text key={t} x="478" y={140 + i * 20} fontSize="11" fill="#334155">{t}</text>
          ))}
          <g transform="translate(495 212)">
            <rect width="90" height="90" rx="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
            {[[6, 6], [60, 6], [6, 60]].map(([x, y]) => (
              <g key={`${x}${y}`}><rect x={x} y={y} width="24" height="24" fill="#0f172a" /><rect x={x + 5} y={y + 5} width="14" height="14" fill="#ffffff" /><rect x={x + 8} y={y + 8} width="8" height="8" fill="#0f172a" /></g>
            ))}
            {cells
              .filter(([x, y]) => !((x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5)))
              .map(([x, y]) => <rect key={`${x}-${y}`} x={6 + x * 8.7} y={6 + y * 8.7} width="8" height="8" fill="#0f172a" />)}
          </g>
        </g>
      </g>
    </svg>
  )
}
