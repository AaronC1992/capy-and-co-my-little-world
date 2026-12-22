import { useId } from 'react'

// Local coordinates match the catalog boxes, including the space for mounting hardware.
export function DaisyMirror() {
  const id = useId()
  const petals = 'M44 14C48 0 72 0 76 14Q99 5 101 29Q124 33 112 56Q125 70 111 84Q119 105 98 109Q96 131 75 122Q60 137 45 122Q24 131 22 109Q1 105 9 84Q-5 70 8 56Q-4 33 19 29Q21 5 44 14Z'
  return <g strokeLinejoin="round" strokeLinecap="round" stroke="#643e38" strokeWidth="2.2">
    <defs>
      <linearGradient id={id + '-paint'} x2=".25" y2="1">
        <stop stopColor="#ffc6ae" /><stop offset=".5" stopColor="#f18b88" /><stop offset="1" stopColor="#cf5e72" />
      </linearGradient>
      <linearGradient id={id + '-glass'} x2=".68" y2="1">
        <stop stopColor="#74adb8" /><stop offset=".48" stopColor="#bbe4e3" /><stop offset="1" stopColor="#ecfaf3" />
      </linearGradient>
    </defs>
    <path d={petals} fill="#713b39" stroke="none" transform="translate(1 3)" opacity=".2" />
    <path d={petals} fill={`url(#${id}-paint)`} />
    <path d="M11 47q-1-11 12-13 1-17 18-15M49 14q5-9 17-6M81 19q11-2 14 9" fill="none" stroke="#ffe4c9" strokeWidth="3.8" />
    <path d="M15 92q2 11 12 11 1 19 19 13 14 14 28 0 16 7 19-12 10 0 12-12" stroke="#b34b5f" strokeWidth="2.4" fill="none" />
    <ellipse cx="60" cy="68" rx="44" ry="49" fill="#fcd384" />
    <ellipse cx="60" cy="68" rx="39.5" ry="44.5" fill={`url(#${id}-glass)`} stroke="#a65e49" strokeWidth="1.6" />
    <path d="M27 75 55 31M30 88 66 32M67 105 93 65" stroke="white" strokeWidth="5" opacity=".65" />
    <path d="M84 45q1 7 7 8-6 1-7 8-1-7-7-8 6-1 7-8Z" fill="white" stroke="none" />
    <g transform="translate(60 19)" strokeWidth="1.4">
      <path d="M-6 3Q-20 7-23-4q13-2 17 7M6 3Q20 7 23-4Q10-6 6 3" fill="#80b989" />
      {[0,72,144,216,288].map(angle => <ellipse key={angle} cy="-6" rx="4.8" ry="6" transform={`rotate(${angle})`} fill="#fff6da" />)}
      <circle r="4.5" fill="#ffb641" />
    </g>
  </g>
}

function PottedHerb({ x, y, color, tall }: { x: number; y: number; color: string; tall?: boolean }) {
  return <g transform={`translate(${x} ${y})`} strokeWidth="1.6">
    <g stroke="#416751" fill="none" transform={tall ? 'scale(1.1 1.65)' : undefined}>
      {[-1,1].map(side => <g key={side} transform={`scale(${side} 1)`}>
        <path d="M0 2Q2-6 10-10M0 0Q-1-9 4-16" />
        <path d="M6-6Q5-17 17-14Q18-4 6-6" fill={tall ? '#6dae75' : '#9cc06f'} />
        <path d="M4-11Q-2-17 6-22Q13-17 4-11" fill={tall ? '#93c56e' : '#6ba685'} />
      </g>)}
    </g>
    <path d="M-15 2h30l-4 17Q0 22-11 19Z" fill={color} />
    <path d="M-13 6h25M-9 17h18" stroke="#763935" opacity=".3" />
    <rect x="-17" y="-2" width="34" height="7" rx="3" fill={color} />
    <path d="M-13 1h16" stroke="#fff6e6" opacity=".8" />
    <path d="M-7 9q4 4 7 0 3 4 7 0M0 13v1" stroke="#fff2cc" strokeWidth="2" fill="none" />
  </g>
}

export function HerbGarden() {
  const id = useId()
  return <g stroke="#604339" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#ffdc99" /><stop offset="1" stopColor="#cd8657" />
      </linearGradient>
    </defs>
    <path d="M26 102V79Q26 59 74 55C72-7 185-7 183 55Q231 59 231 79V102" fill="none" stroke="#704738" strokeWidth="10" />
    <path d="M26 102V79Q26 59 74 55C72-7 185-7 183 55Q231 59 231 79V102" fill="none" stroke="#7cb5a3" strokeWidth="6" />
    {[74,183].map(x => <g key={x}>
      <rect x={x-5} y="46" width="10" height="63" rx="4" fill="#478a7c" />
      <circle cx={x} cy="68" r="2.3" fill="#ffcf68" strokeWidth="1.2" />
    </g>)}
    <PottedHerb x={105} y={31} color="#ef9776" />
    <PottedHerb x={151} y={31} color="#e4b1d2" />
    <PottedHerb x={45} y={74} color="#f0ad55" tall />
    <PottedHerb x={105} y={74} color="#70bdbc" />
    <PottedHerb x={151} y={74} color="#f2be64" />
    <PottedHerb x={212} y={74} color="#e88473" tall />
    {[[63,50,131],[6,93,245]].map(([x,y,w]) => <g key={y} transform={`translate(${x} ${y})`}>
      <rect x="2" y="4" width={w} height="12" rx="5" fill="#684233" opacity=".17" stroke="none" />
      <rect width={w} height="12" rx="5" fill={`url(#${id})`} />
      <path d={`M6 3h${w-13}`} stroke="#fff0c4" />
      <path d={`M17 8h20m${w-71} 0h14`} stroke="#ac6c4b" strokeWidth="1.4" />
    </g>)}
  </g>
}
