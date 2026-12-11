import { useId } from 'react'
import type { TimelineIcon } from '../../data/weddingData'
import { Leaf, Pearl, Rose, ThreadDefs, Wisteria } from './Ornaments'

/** Cream monogram plaque with gold scroll border (cover). */
export function Plaque({ first, second }: { first: string; second: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 240 300" className="plaque" role="img" aria-label={`${first} & ${second}`}>
      <ThreadDefs id={id} />
      <path
        d="M120 10 C150 10 160 28 190 24 C215 21 228 40 224 62 C222 80 238 88 238 110 L238 190 C238 212 222 220 224 238 C228 260 213 279 190 276 C160 272 150 290 120 290 C90 290 80 272 50 276 C27 279 12 260 16 238 C18 220 2 212 2 190 L2 110 C2 88 18 80 16 62 C12 40 25 21 50 24 C80 28 90 10 120 10Z"
        fill="#f7f1e4"
        stroke="#e4d9c4"
        strokeWidth="2"
      />
      <path
        d="M120 24 C145 24 156 40 184 37 C203 35 212 50 209 66 C207 84 222 92 222 112 L222 188 C222 208 207 216 209 234 C212 250 203 265 184 263 C156 260 145 276 120 276 C95 276 84 260 56 263 C37 265 28 250 31 234 C33 216 18 208 18 188 L18 112 C18 92 33 84 31 66 C28 50 37 35 56 37 C84 40 95 24 120 24Z"
        fill="none"
        stroke="#c9a15c"
        strokeWidth="1.6"
      />
      <g stroke="#c9a15c" strokeWidth="1.4" fill="none" strokeLinecap="round">
        <path d="M40 52 q-12 14 4 24 q14 8 14 -6 q-2 -10 -10 -4" />
        <path d="M200 52 q12 14 -4 24 q-14 8 -14 -6 q2 -10 10 -4" />
        <path d="M40 248 q-12 -14 4 -24 q14 -8 14 6 q-2 10 -10 4" />
        <path d="M200 248 q12 -14 -4 -24 q-14 -8 -14 6 q2 10 10 4" />
        <path d="M30 110 q-8 20 0 40 q8 20 0 40" />
        <path d="M210 110 q8 20 0 40 q-8 20 0 40" />
      </g>
      <Pearl id={id} x={30} y={22} r={7} />
      <Pearl id={id} x={210} y={278} r={7} />
      <text x="120" y="167" textAnchor="middle" fontFamily="'Bodoni Moda', serif" fontSize="62" fill="#b88a3e" letterSpacing="2">
        {first}
        <tspan fontSize="40" dx="3" dy="-2">&amp;</tspan>
        <tspan dx="3" dy="2">{second}</tspan>
      </text>
    </svg>
  )
}

/** Stylised Provençal villa (Recovery Day & footer) in embroidery-flat colours. */
export function Villa({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const win = (x: number, y: number, w = 14, h = 22) => (
    <g>
      <rect x={x - 2} y={y - 2} width={w + 4} height={h + 4} fill="#e9e1d0" />
      <rect x={x} y={y} width={w} height={h} fill="#3f4a45" />
      <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} stroke="#dcd2bd" strokeWidth=".8" />
      <rect x={x - 4} y={y} width="4" height={h} fill="#58695f" />
      <rect x={x + w} y={y} width="4" height={h} fill="#58695f" />
    </g>
  )
  return (
    <svg viewBox="0 0 300 170" className={className} role="presentation" aria-hidden>
      <ThreadDefs id={id} />
      <path d="M62 56 L150 30 L238 56 Z" fill="#c98a74" stroke="#a96b58" strokeWidth="1" />
      <rect x="62" y="56" width="176" height="70" fill="#efe8d8" stroke="#d6caae" />
      <rect x="62" y="56" width="176" height="5" fill="#d7c9aa" />
      <rect x="18" y="82" width="46" height="44" fill="#ece4d3" stroke="#d6caae" />
      <path d="M12 82 L41 70 L70 82 Z" fill="#c98a74" stroke="#a96b58" strokeWidth=".8" />
      <rect x="236" y="82" width="46" height="44" fill="#ece4d3" stroke="#d6caae" />
      <path d="M230 82 L259 70 L288 82 Z" fill="#c98a74" stroke="#a96b58" strokeWidth=".8" />
      {win(78, 66)}
      {win(101, 66)}
      {win(185, 66)}
      {win(208, 66)}
      {win(30, 92, 12, 22)}
      {win(252, 92, 12, 22)}
      <path d="M130 126 V92 a20 20 0 0 1 40 0 V126 Z" fill="#3f4a45" stroke="#d6caae" strokeWidth="2" />
      <path d="M118 80 h64" stroke="#8a8f84" strokeWidth="2" />
      <path d="M118 80 v-8 M130 80 v-8 M142 80 v-8 M154 80 v-8 M166 80 v-8 M178 80 v-8" stroke="#8a8f84" strokeWidth="1" />
      <Wisteria id={id} x={72} y={72} len={50} w={20} />
      <Wisteria id={id} x={90} y={80} len={40} w={16} />
      <Leaf x={64} y={96} rot={20} s={0.8} />
      <rect x="30" y="126" width="240" height="10" fill="#aebf9f" />
      <path d="M24 126 q8 -18 20 -4 q14 -16 30 0 h-50z" fill="#7a9873" />
      <path d="M226 126 q14 -16 30 0 q12 -14 20 4 h-50z" fill="#7a9873" />
      <ellipse cx="150" cy="150" rx="46" ry="9" fill="#cfd9d6" stroke="#aebdb8" />
      <ellipse cx="150" cy="148" rx="36" ry="6" fill="#a9c1c4" />
      <path d="M150 148 v-16 M138 134 q12 -14 24 0" stroke="#b9c7c8" strokeWidth="2" fill="none" />
      <rect x="14" y="96" width="9" height="46" rx="4" fill="#53704d" />
      <rect x="277" y="96" width="9" height="46" rx="4" fill="#53704d" />
      {[48, 80, 220, 252].map((x) => (
        <g key={x}>
          <circle cx={x} cy={132} r="3.4" fill="#fff" stroke="#d8d0bc" strokeWidth=".5" />
          <circle cx={x + 8} cy={134} r="3" fill="#fff" stroke="#d8d0bc" strokeWidth=".5" />
        </g>
      ))}
      {[60, 105, 150, 195, 240].map((x, i) => (
        <Rose key={x} id={id} x={x} y={163} s={0.5} cream={i % 2 === 0} />
      ))}
    </svg>
  )
}

/** Row of guests raising glasses (Dress Code). */
export function Guests() {
  const people = [
    { x: 14, suit: '#33433b', dress: false },
    { x: 66, suit: '#b9738a', dress: true },
    { x: 118, suit: '#2f3d36', dress: false },
    { x: 170, suit: '#ead8c5', dress: true },
    { x: 222, suit: '#33433b', dress: false },
    { x: 274, suit: '#a9bf9d', dress: true },
  ]
  return (
    <svg viewBox="0 0 330 150" className="guests" role="img" aria-label="Guests in formal attire">
      {people.map((p, i) => (
        <g key={i} transform={`translate(${p.x} 0)`}>
          <circle cx="22" cy="18" r="9" fill="#e7c9b0" />
          <path d="M13 14 q9 -12 18 0 q-3 -6 -9 -6 t-9 6Z" fill={i % 3 === 1 ? '#8a5a3c' : '#3b2c25'} />
          {p.dress ? (
            <>
              <path d="M12 30 h20 l12 92 h-44Z" fill={p.suit} stroke="rgba(0,0,0,.12)" />
              <path d="M16 30 q6 8 12 0" stroke="rgba(0,0,0,.2)" fill="none" />
            </>
          ) : (
            <>
              <path d="M10 30 h24 l4 56 h-32Z" fill={p.suit} />
              <path d="M12 86 h8 l-2 40 h-8Z M24 86 h8 l2 40 h-8Z" fill={p.suit} />
              <path d="M22 30 l-4 12 l4 4 l4 -4 l-4 -12Z" fill="#f3efe6" />
            </>
          )}
          <path d={`M${p.dress ? 36 : 34} 40 l${p.dress ? 8 : 6} -20`} stroke={p.suit} strokeWidth="6" strokeLinecap="round" />
          <path d={`M${p.dress ? 40 : 38} 18 l4 0 l-1 8 h-2Z`} fill="#e9dfc6" stroke="#b9a77b" strokeWidth=".6" />
          {p.dress ? <path d="M16 122 v14 M28 122 v14" stroke="#e7c9b0" strokeWidth="3" /> : <path d="M12 126 h10 M24 126 h10" stroke="#222" strokeWidth="3" />}
        </g>
      ))}
    </svg>
  )
}

const inkStroke = { stroke: '#5a5f50', strokeWidth: 1.2, strokeLinejoin: 'round' as const }

export function TimelineGlyph({ name }: { name: TimelineIcon }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 90 90" role="presentation" aria-hidden>
      <ThreadDefs id={id} />
      {name === 'chapel' && (
        <g>
          <path d="M44 6 v14 M39 11 h10" {...inkStroke} />
          <path d="M20 40 L44 22 L68 40 V76 H20Z" fill="#e9e1d0" {...inkStroke} />
          <path d="M20 40 L44 22 L68 40" fill="#c9b99d" {...inkStroke} />
          <path d="M34 76 V54 a10 10 0 0 1 20 0 V76Z" fill="#53704d" {...inkStroke} />
          <ellipse cx="8" cy="52" rx="6" ry="22" fill="#4f6e4a" />
          <ellipse cx="76" cy="72" rx="9" ry="8" fill="#c7d3c1" {...inkStroke} />
        </g>
      )}
      {name === 'rings' && (
        <g fill="none" strokeLinecap="round">
          <circle cx="36" cy="46" r="20" stroke="#c9953c" strokeWidth="7" />
          <circle cx="36" cy="46" r="20" stroke="#f0d596" strokeWidth="2" />
          <circle cx="56" cy="40" r="18" stroke="#b27c34" strokeWidth="7" />
          <circle cx="56" cy="40" r="18" stroke="#e7c27d" strokeWidth="2" />
          <path d="M14 70 q14 8 30 -2" stroke="#8fa58a" strokeWidth="2" />
          <circle cx="62" cy="64" r="6" fill="#c98b98" stroke="none" />
        </g>
      )}
      {name === 'cocktail' && (
        <g>
          <path d="M18 26 h40 q0 22 -20 24 q-20 -2 -20 -24Z" fill="#f3e3a8" {...inkStroke} />
          <path d="M20 31 h36" stroke="#fff6cf" strokeWidth="2" />
          <path d="M38 50 v22 M26 74 h24" {...inkStroke} />
          <Leaf x={58} y={62} rot={-30} s={0.9} />
          <Leaf x={58} y={70} rot={10} s={0.9} />
        </g>
      )}
      {name === 'disco' && (
        <g>
          <path d="M44 4 v10" {...inkStroke} />
          <circle cx="44" cy="46" r="28" fill="#f2ead9" {...inkStroke} />
          {Array.from({ length: 36 }).map((_, i) => {
            const a = (i / 36) * Math.PI * 2
            const r = 6 + (i % 4) * 6
            return <Pearl key={i} id={id} x={44 + Math.cos(a) * r} y={46 + Math.sin(a) * r} r={3.2} />
          })}
          <Leaf x={12} y={62} rot={-120} s={0.9} />
          <Leaf x={70} y={30} rot={-40} s={0.9} />
        </g>
      )}
      {name === 'farewell' && (
        <g>
          <path d="M26 64 a18 18 0 1 1 22 -26 a14 14 0 1 0 -22 26Z" fill="#f1e5c4" {...inkStroke} />
          <path d="M58 26 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3Z" fill="#c9a15c" />
          <Pearl id={id} x={64} y={64} r={5} />
        </g>
      )}
    </svg>
  )
}

/** Copper-bordered frame with ribbon bow and laurels (Gifts). */
export function GiftFrame() {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 360 400" role="presentation" aria-hidden>
      <ThreadDefs id={id} />
      <path
        d="M48 70 h264 q10 0 10 10 v250 q0 10 -10 10 H48 q-10 0 -10 -10 V80 q0 -10 10 -10Z"
        fill="#fbe9de"
        stroke="#d9a06b"
        strokeWidth="4"
      />
      <path d="M58 82 h244 v240 H58Z" fill="none" stroke="#e3b88f" strokeWidth="1.2" strokeDasharray="2 3" />
      <path d="M180 70 c-10 -22 -34 -22 -34 -4 c0 16 24 12 34 4 c10 8 34 12 34 -4 c0 -18 -24 -18 -34 4Z" fill="#f8e7ea" stroke="#d8aab5" strokeWidth="1.2" />
      <circle cx="180" cy="70" r="6" fill="#e9c6cf" stroke="#d8aab5" />
      <path d="M170 76 l-12 28 M190 76 l12 28" stroke="#d8aab5" strokeWidth="3" strokeLinecap="round" />
      {[0, 1].map((side) => {
        const dir = side ? -1 : 1
        const x0 = side ? 336 : 24
        return (
          <g key={side}>
            {Array.from({ length: 6 }).map((_, k) => (
              <Leaf key={k} x={x0 + dir * 4} y={330 - k * 34} rot={side ? -150 + (k % 2) * 40 : -30 - (k % 2) * 40} s={1.05} />
            ))}
            <path d={`M${x0} 352 q${dir * 8} -140 0 -270`} stroke="#9bb092" strokeWidth="1.6" fill="none" />
            <Rose id={id} x={x0 + dir * 4} y={338} s={0.8} />
            <Rose id={id} x={x0 + dir * 2} y={180} s={0.55} cream />
          </g>
        )
      })}
      <g transform="translate(180 372)">
        <path d="M-52 -4 q26 24 52 0 q26 24 52 0" stroke="#7d9477" strokeWidth="3" fill="none" />
        <Leaf x={-60} y={-4} rot={-170} />
        <Leaf x={60} y={-4} rot={-10} />
        <Rose id={id} x={0} y={-2} s={0.6} />
      </g>
    </svg>
  )
}

/** Cream envelope with wax seal (RSVP). */
export function Envelope() {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 150 110" className="envelope" role="presentation" aria-hidden>
      <ThreadDefs id={id} />
      <g transform="rotate(-14 75 55)">
        <rect x="14" y="22" width="122" height="78" fill="#efe6d4" stroke="#cdbd9d" strokeWidth="1.3" />
        <path d="M14 22 L75 66 L136 22" fill="#e6dac3" stroke="#cdbd9d" strokeWidth="1.3" />
        <path d="M14 100 L60 56 M136 100 L90 56" stroke="#d9ccb2" strokeWidth="1" />
        <path d="M14 70 q30 -6 60 4" stroke="#c9a15c" strokeWidth="1.4" fill="none" />
        <circle cx="75" cy="66" r="11" fill="#b9506a" stroke="#8c3047" strokeWidth="1.4" />
        <circle cx="75" cy="66" r="6.5" fill="none" stroke="#d68aa0" strokeWidth="1" />
        <Leaf x={20} y={92} rot={-40} s={0.8} />
        <Leaf x={26} y={80} rot={-80} s={0.8} />
      </g>
    </svg>
  )
}

/** Garden topiary urn + white blooms at the RSVP form's edge. */
export function Topiary() {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 110 190" role="presentation" aria-hidden>
      <ThreadDefs id={id} />
      <path d="M55 8 q22 30 14 62 q-6 22 -14 22 q-8 0 -14 -22 q-8 -32 14 -62Z" fill="#43613f" />
      {Array.from({ length: 16 }).map((_, i) => (
        <circle key={i} cx={42 + ((i * 29) % 26)} cy={26 + i * 4.2} r="3.4" fill="#f6f1e6" stroke="#d8d0bc" strokeWidth=".5" />
      ))}
      <path d="M38 92 h34 l-6 20 h-22Z" fill="#cfc7b6" />
      <rect x="30" y="112" width="50" height="8" fill="#d9d1c0" />
      <path d="M36 120 h38 l-6 40 h-26Z" fill="#c9c1ae" />
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx={20 + ((i * 17) % 80)} cy={150 + (i % 4) * 8} r="7.5" fill="#f9f6ee" stroke="#d8d0bc" strokeWidth=".6" />
      ))}
      <path d="M10 175 q20 -14 45 -4 t45 4 v14 h-90Z" fill="#8fa58a" opacity=".7" />
    </svg>
  )
}

/* ── tiny UI icons ── */
const ico = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
export const PinIcon = () => (
  <svg viewBox="0 0 24 24" {...ico} aria-hidden><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
)
export const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" {...ico} aria-hidden><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>
)
export const SendIcon = () => (
  <svg viewBox="0 0 24 24" {...ico} aria-hidden><path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" /></svg>
)
export const UsersIcon = () => (
  <svg viewBox="0 0 24 24" {...ico} aria-hidden><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3 3 0 0 1 0 6M18 14c2 .8 3 2.6 3 5" /></svg>
)
export const SoundIcon = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 24 24" {...ico} aria-hidden><path d="M4 9v6h4l5 4V5L8 9H4Z" />{on ? <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /> : <path d="m17 9 5 6m0-6-5 6" />}</svg>
)
