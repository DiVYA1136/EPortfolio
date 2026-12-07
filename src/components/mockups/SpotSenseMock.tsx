const font = 'Inter, system-ui, sans-serif'

export function SpotSenseMock() {
  // 2 rows x 6 slots; a = available, o = occupied (the two states SpotSense reports)
  const rows = ['oaooao', 'aooaoo']
  const col: Record<string, string> = { a: '#4ade80', o: '#f87171' }
  const total = rows.join('').length
  const avail = rows.join('').split('').filter((c) => c === 'a').length
  const occ = rows.join('').split('').filter((c) => c === 'o').length
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="SpotSense detecting free and occupied parking slots">
      <rect width="640" height="400" fill="#111418" />
      <rect x="24" y="24" width="440" height="352" rx="14" fill="#1a1e23" />
      <rect x="24" y="186" width="440" height="28" fill="#15181c" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
        <rect key={i} x={40 + i * 40} y={198} width="22" height="4" rx="2" fill="#f5f5f4" opacity=".35" />
      ))}
      {rows.map((r, ri) =>
        r.split('').map((c, i) => {
          const x = 40 + i * 70
          const y = ri === 0 ? 40 : 226
          return (
            <g key={`${ri}${i}`}>
              <rect x={x} y={y} width="60" height="130" fill="none" stroke="#f5f5f4" strokeOpacity=".25" strokeDasharray="5 5" />
              {c !== 'a' && (
                <g>
                  <rect x={x + 10} y={y + 18} width="40" height="94" rx="12" fill={'#d6dbe0'} />
                  <rect x={x + 15} y={y + 34} width="30" height="20" rx="4" fill={'#7a8794'} />
                  <rect x={x + 15} y={y + 80} width="30" height="16" rx="4" fill={'#7a8794'} />
                </g>
              )}
              <rect x={x + 4} y={y + 6} width="52" height="118" rx="4" fill={c === 'a' ? '#4ade80' : 'none'} fillOpacity=".12" stroke={col[c]} strokeWidth="3" />
              <rect x={x + 4} y={y + 6} width="34" height="16" rx="3" fill={col[c]} />
              <text x={x + 21} y={y + 18} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0b0b0b" fontFamily={font}>
                {c === 'a' ? 'FREE' : 'OCC'}
              </text>
            </g>
          )
        }),
      )}
      <g fontFamily={font}>
        <rect x="484" y="24" width="132" height="352" rx="14" fill="#171a1f" stroke="#ffffff" strokeOpacity=".08" />
        <text x="500" y="56" fontSize="13" fill="#a3a8b3">Live HUD</text>
        {[
          ['Total', total, '#f3f4f6'],
          ['Available', avail, '#4ade80'],
          ['Occupied', occ, '#f87171'],
        ].map(([l, v, c], i) => (
          <g key={l as string}>
            <text x="500" y={98 + i * 66} fontSize="12" fill="#6f7580">{l}</text>
            <text x="500" y={128 + i * 66} fontSize="28" fontWeight="700" fill={c as string}>{v}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}
