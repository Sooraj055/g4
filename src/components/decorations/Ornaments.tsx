import { useId } from 'react'

/** Shared SVG gradients so pearls / thread read as raised embroidery. */
export function ThreadDefs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-pearl`} cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset=".55" stopColor="#f1e8d9" />
        <stop offset="1" stopColor="#cdbfa6" />
      </radialGradient>
      <radialGradient id={`${id}-rose`} cx="40%" cy="35%" r="70%">
        <stop offset="0" stopColor="#e6b3bd" />
        <stop offset="1" stopColor="#b9707f" />
      </radialGradient>
      <linearGradient id={`${id}-lilac`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#b79ad0" />
        <stop offset="1" stopColor="#8a67aa" />
      </linearGradient>
    </defs>
  )
}

export function Pearl({ id, x, y, r = 3.2 }: { id: string; x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={`url(#${id}-pearl)`} stroke="#bfae92" strokeWidth=".35" />
}

/** A drooping wisteria raceme: tapering rows of lilac florets. */
export function Wisteria({ id, x, y, len = 70, w = 16 }: { id: string; x: number; y: number; len?: number; w?: number }) {
  const rows = Math.floor(len / 6)
  return (
    <g>
      <path d={`M${x} ${y - 6} q ${w * 0.15} 3 0 8`} stroke="#7d9477" strokeWidth="1.4" fill="none" />
      {Array.from({ length: rows }).map((_, i) => {
        const t = i / rows
        const width = w * (1 - t * 0.85)
        const cy = y + i * 6
        const n = Math.max(1, Math.round(width / 5))
        return Array.from({ length: n }).map((__, k) => (
          <ellipse
            key={`${i}-${k}`}
            cx={x - width / 2 + (k + 0.5) * (width / n) + ((i % 2) * 1.2 - 0.6)}
            cy={cy}
            rx="3.1"
            ry="3.6"
            fill={`url(#${id}-lilac)`}
            opacity={0.95 - t * 0.25}
          />
        ))
      })}
    </g>
  )
}

export function Rose({ id, x, y, s = 1, cream = false }: { id: string; x: number; y: number; s?: number; cream?: boolean }) {
  const fill = cream ? '#f4ecde' : `url(#${id}-rose)`
  const line = cream ? '#c8b89b' : '#9a5666'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="9" fill={fill} stroke={line} strokeWidth=".6" />
      <path d="M-5 -1 q5 -7 10 0 M-4 3 q4 -5 8 0 M-2 -4 q3 -3 5 1" stroke={line} strokeWidth=".8" fill="none" strokeLinecap="round" />
      <circle r="2.2" fill={cream ? '#e6d9c0' : '#c98494'} stroke={line} strokeWidth=".4" />
    </g>
  )
}

export function Leaf({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C 5 -6 14 -6 20 0 C 14 6 5 6 0 0 Z" fill="#8fa58a" stroke="#6f8869" strokeWidth=".6" />
      <path d="M1 0 L18 0" stroke="#6f8869" strokeWidth=".5" />
    </g>
  )
}

/** Wisteria + pearl-swag garland that hangs from the top (Countdown). */
export function TopGarland() {
  const id = useId().replace(/:/g, '')
  const clusters = [14, 50, 92, 140, 195, 250, 300, 345, 378]
  return (
    <svg viewBox="0 0 390 170" className="garland" role="presentation" aria-hidden>
      <ThreadDefs id={id} />
      <path d="M0 14 C 60 30 90 8 160 22 S 300 34 390 12" stroke="#c4a86a" strokeWidth="1.5" fill="none" />
      {clusters.map((x, i) => (
        <g key={x}>
          <Leaf x={x - 14} y={10 + (i % 2) * 6} rot={-30} />
          <Leaf x={x + 4} y={12 + (i % 2) * 5} rot={25} />
          <Wisteria id={id} x={x} y={22 + (i % 3) * 8} len={70 + (i % 3) * 22} w={i % 2 ? 16 : 20} />
        </g>
      ))}
      {[40, 120, 215, 300].map((x, i) => (
        <Rose key={x} id={id} x={x} y={14 + (i % 2) * 5} s={0.8} />
      ))}
      <path d="M20 66 Q 100 118 190 82 T 370 66" stroke="#dcd0b8" strokeWidth=".8" fill="none" />
      {Array.from({ length: 30 }).map((_, i) => {
        const t = i / 29
        const x = 20 + t * 350
        const y = 66 + Math.sin(t * Math.PI * 2) * 22 + t * 4
        return <Pearl key={i} id={id} x={x} y={y} r={2.9} />
      })}
    </svg>
  )
}

/** Teal beaded necklace + roses band that closes the countdown. */
export function PearlBand() {
  const id = useId().replace(/:/g, '')
  const beads = Array.from({ length: 160 })
  return (
    <svg viewBox="0 0 390 150" className="pearl-band" role="presentation" aria-hidden>
      <ThreadDefs id={id} />
      <path d="M0 40 Q 195 120 390 40 L390 70 Q 195 150 0 70 Z" fill="#8fb3a8" />
      {beads.map((_, i) => {
        const t = i / 159
        const x = t * 390
        const y = 44 + Math.sin(t * Math.PI) * 52
        return <circle key={i} cx={x} cy={y + ((i % 3) - 1) * 4} r="3" fill="#6f9c92" opacity=".85" />
      })}
      {Array.from({ length: 21 }).map((_, i) => {
        const t = i / 20
        return <Pearl key={i} id={id} x={t * 390} y={52 + Math.sin(t * Math.PI) * 52} r={6.2} />
      })}
      {[60, 195, 330].map((x) => (
        <Rose key={x} id={id} x={x} y={x === 195 ? 104 : 72} s={1.15} />
      ))}
      {[28, 120, 270, 360].map((x, i) => (
        <Leaf key={x} x={x} y={i % 2 ? 78 : 70} rot={i % 2 ? 140 : 30} />
      ))}
    </svg>
  )
}

/** Pearl-ringed medallion holding a countdown number. */
export function Medallion({ value }: { value: string | number }) {
  const id = useId().replace(/:/g, '')
  const pearls = 28
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label={String(value)}>
      <ThreadDefs id={id} />
      <circle cx="60" cy="60" r="55" fill="#e6d3b8" />
      {Array.from({ length: pearls }).map((_, i) => {
        const a = (i / pearls) * Math.PI * 2
        return <Pearl key={i} id={id} x={60 + Math.cos(a) * 51} y={60 + Math.sin(a) * 51} r={4.6} />
      })}
      <circle cx="60" cy="60" r="43" fill="#f2e7da" stroke="#d9b9ac" strokeWidth="2.2" />
      <circle cx="60" cy="60" r="38" fill="none" stroke="#cdb4a0" strokeWidth=".8" strokeDasharray="1.5 2.5" />
      <text x="60" y="73" textAnchor="middle" fontFamily="'Bodoni Moda', serif" fontSize="38" fill="#4b5852" style={{ fontVariantNumeric: 'lining-nums' }}>
        {value}
      </text>
    </svg>
  )
}

/** Hanging wisteria/pearl strands (Dress Code). */
export function HangingStrands() {
  const id = useId().replace(/:/g, '')
  const xs = [10, 40, 68, 96, 126, 156, 186, 214, 242, 270, 298, 330, 360, 384]
  return (
    <svg viewBox="0 0 390 190" className="strands" preserveAspectRatio="xMidYMin slice" role="presentation" aria-hidden>
      <ThreadDefs id={id} />
      {xs.map((x, i) => {
        const len = 70 + ((i * 37) % 90)
        const type = i % 3
        return (
          <g key={x}>
            <line x1={x} y1="0" x2={x} y2={len} stroke="#c9b27c" strokeWidth="1" />
            {type === 0 && <Wisteria id={id} x={x} y={len - 52} len={52} w={14} />}
            {type === 1 &&
              Array.from({ length: Math.floor(len / 14) }).map((_, k) => <Pearl key={k} id={id} x={x} y={10 + k * 14} r={3} />)}
            {type === 2 && (
              <>
                <Leaf x={x} y={len * 0.4} rot={60} s={0.9} />
                <Leaf x={x} y={len * 0.65} rot={120} s={0.9} />
                <Rose id={id} x={x} y={len} s={0.55} />
              </>
            )}
          </g>
        )
      })}
    </svg>
  )
}

/** Small leafy rose-and-vine strip used as a section divider. */
export function VineStrip() {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 390 44" className="vine-strip" role="presentation" aria-hidden>
      <ThreadDefs id={id} />
      <line x1="0" y1="26" x2="390" y2="26" stroke="#c9a15c" strokeWidth="2" />
      {Array.from({ length: 13 }).map((_, i) => {
        const x = 15 + i * 30
        return (
          <g key={i}>
            <Leaf x={x - 12} y={22} rot={-35} s={0.9} />
            <Leaf x={x - 2} y={30} rot={35} s={0.9} />
            <circle cx={x + 8} cy={19} r="4.5" fill={`url(#${id}-rose)`} stroke="#9a5666" strokeWidth=".5" />
          </g>
        )
      })}
    </svg>
  )
}
