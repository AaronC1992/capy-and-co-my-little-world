import { useId } from 'react'

// Local to the 313 × 339 living-curtains slot. The room owns the light and
// the open/closed transition, including after the curtains have been moved.
const panel = 'M12 14H87C85 57 67 115 58 138Q77 222 81 329Q69 340 57 331Q46 341 33 331Q21 339 10 329Q10 232 26 138Q8 67 12 14Z'
const lining = 'M30 13H284V211q-15 9-32 0-15 9-32 0-15 9-32 0-15 9-31 0-16 9-31 0-17 9-32 0-17 9-32 0-17 9-32 0Z'
const valance = 'M12 15Q12 10 18 10H296Q302 10 302 15V44Q284 60 259 44Q236 68 209 44Q181 72 157 44Q133 72 105 44Q78 68 55 44Q30 60 12 44Z'

export function ButterGinghamCurtains() {
  const id = useId()
  const fabric = `url(#${id}-check)`
  const side = <g className="living-window-curtain">
    <path d={panel} transform="translate(2 3)" fill="#75482c" opacity=".15" stroke="none" />
    <path d={panel} fill={fabric} />
    <path d="M17 28Q24 109 32 137Q17 252 20 325Q26 327 32 325Q32 227 38 137Q28 71 33 28M65 27Q58 96 49 137Q57 248 56 329L66 329Q65 225 54 137Q72 83 80 27" fill="#ba6526" opacity=".19" stroke="none" />
    <path d="M43 39Q43 90 46 124M43 152Q40 235 45 317M58 154Q68 221 74 315" stroke="#fff9d5" opacity=".77" strokeWidth="4" fill="none" />
    <path d="M11 318q12 9 22 2 13 10 24 0 13 8 23-2" stroke="#fff8db" strokeWidth="6" fill="none" />
    <path d="M12 312q11 9 21 2 13 10 24 0 13 8 22-2" stroke="#b57445" strokeDasharray="3 4" strokeWidth="1.4" fill="none" />
    <g transform="translate(42 137)" stroke="#526953" strokeWidth="1.6">
      <path d="M-17-6Q-2-1 17-7L19 5Q3 11-18 5Z" fill="#78a991" />
      <path d="M-4 2Q-6 18-15 29L-7 27L-3 33Q3 20 2 6Q5 23 14 27L15 20L22 19Q13 14 6 2Z" fill="#8cbda0" />
      <path d="M0 1Q-22-20-24-5T0 4Q23 17 24-1T0 1Z" fill="#9bccab" />
      <path d="M-18-3Q-10-2-5 2M7 2Q11-2 17-2" fill="none" />
      <circle cy="2" r="6" fill="#ffe9a9" stroke="#88563c" />
      <path d="M-2 2h.1M2 2h.1" stroke="#ae7040" strokeWidth="2" />
    </g>
  </g>

  return <g stroke="#95603e" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <pattern id={id + '-check'} patternUnits="userSpaceOnUse" width="20" height="20" stroke="none">
        <rect width="20" height="20" fill="#fff4cc" />
        <path d="M5 0v20M0 5h20" fill="none" stroke="#f4b83d" strokeOpacity=".43" strokeLinecap="butt" strokeWidth="10" />
        <rect width="10" height="10" fill="#efac3c" opacity=".32" />
      </pattern>
      <linearGradient id={id + '-pleat'}>
        <stop stopColor="#9e5227" stopOpacity=".32" />
        <stop offset=".26" stopColor="#fffceb" stopOpacity=".05" />
        <stop offset=".65" stopColor="#fffdeb" stopOpacity=".52" />
        <stop offset="1" stopColor="#ad5821" stopOpacity=".23" />
      </linearGradient>
    </defs>
    <rect x="5" y="5" width="303" height="8" rx="4" fill="#bb8151" />
    <path d="M7 7H307" stroke="#f4c985" />
    {[7,306].map(x => <g key={x}>
      <circle cx={x} cy="9" r="6" fill="#eba644" />
      <path d={`M${x-3} 8q1-3 4-2`} stroke="#fff1be" />
    </g>)}
    <g className="living-curtains-closed">
      <path d={lining} fill={fabric} />
      {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${30 + i * 31.75} 0)`}>
        <path d="M0 22H31.75V211Q16 220 0 211Z" fill={`url(#${id}-pleat)`} stroke="none" />
        <path d="M0 35V210" stroke="#b47741" opacity=".54" strokeWidth="1.4" />
        <path d="M1 203Q16 211 31 203" stroke="#fff9df" strokeWidth="5" fill="none" />
      </g>)}
      <path d="M157 33V211" stroke="#9f673e" strokeWidth="2.5" />
      <path d="M153 42V202M161 42V202" stroke="#fff3cc" strokeWidth="3" />
    </g>
    {side}
    <g transform="translate(314 0) scale(-1 1)">{side}</g>
    <path d={valance} transform="translate(0 4)" fill="#744121" stroke="none" opacity=".2" />
    <path d={valance} fill={fabric} />
    {[55,105,157,209,259].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <path d="M-6 11H6L0 44Z" fill="#ab6131" opacity=".28" stroke="none" />
      <path d="M-8 15l4 20" stroke="#fff9da" strokeWidth="3" />
      <circle cy="43" r="3.4" fill="#b8d1a4" stroke="#6d8257" strokeWidth="1.4" />
    </g>)}
    <path d="M15 38Q33 51 52 38M58 38Q80 59 102 38M108 38Q131 63 154 38M160 38Q183 63 206 38M212 38Q234 59 256 38M262 38Q281 51 299 38" fill="none" stroke="#fff9e6" strokeWidth="5" />
  </g>
}
