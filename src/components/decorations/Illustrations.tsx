import { Pearl, ThreadDefs } from './Ornaments'
import { useId } from 'react'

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

const ico = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export const PinIcon = () => (
  <svg viewBox="0 0 24 24" {...ico} aria-hidden><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
)
export const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" {...ico} aria-hidden><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>
)
export const SoundIcon = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 24 24" {...ico} aria-hidden><path d="M4 9v6h4l5 4V5L8 9H4Z" />{on ? <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /> : <path d="m17 9 5 6m0-6-5 6" />}</svg>
)
