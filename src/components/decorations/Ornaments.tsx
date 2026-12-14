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
