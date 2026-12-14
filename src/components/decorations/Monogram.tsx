/** Gold hexagon monogram with a fleur-de-lis, built from the couple's initials. */
export function Monogram({ first, second }: { first: string; second: string }) {
  return (
    <svg viewBox="0 0 100 104" className="monogram" aria-hidden="true">
      <g fill="none" stroke="#b99a5f" strokeWidth=".9" strokeLinejoin="round">
        <path d="M50 24 83 43v38L50 100 17 81V43z" />
        <path d="M50 28.5 79 45.5v33L50 95.5 21 78.5v-33z" opacity=".45" />
        <path d="M37 86 63 38" />
      </g>
      <g fill="#b99a5f">
        <path d="M50 0c4 5 4.5 9 1.6 14h-3.2C45.500 9 46 5 50 0Z" />
        <path d="M47 14c-2-5-8-7-10-3-1.500 3 1 5.500 3.500 4.500-1.800-.400-2.200-3.400.200-4.200 2.800-.800 4.800 1 6.300 3.700ZM53 14c2-5 8-7 10-3 1.500 3-1 5.500-3.500 4.500 1.800-.400 2.200-3.400-.200-4.200-2.800-.800-4.800 1-6.300 3.700Z" />
        <rect x="43.500" y="14.500" width="13" height="2.200" rx="1" />
        <path d="M48.500 17.500h3L50 22Z" />
      </g>
      <g fill="#4b5852" fontFamily="'Cormorant Garamond', Garamond, serif" fontSize="25" textAnchor="middle">
        <text x="38" y="61">{first}</text>
        <text x="62" y="80">{second}</text>
      </g>
    </svg>
  )
}
