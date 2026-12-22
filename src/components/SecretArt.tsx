import { useId } from 'react'
import type { Collection, Doll } from '../game/roomSecrets'

export const theme = {
  library: { name: 'Owl storybook', color: '#8b577f', trim: '#593b64', light: '#ffd7b2' },
  pond: { name: 'Pearl shell', color: '#439799', trim: '#245c71', light: '#b9f1dc' },
  capy: { name: 'Acorn music box', color: '#be7044', trim: '#784333', light: '#ffe399' },
  willow: { name: 'Firefly lantern', color: '#718754', trim: '#38574e', light: '#fce5ad' },
} as const

function Spark({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${size})`} d="M0-11Q2-2 9 0 1 1 0 11-2 2-9 0-2-1 0-11Z" fill="#fff8c9" stroke="#d69444" strokeWidth="1.6" />
}

// Self-contained SVG so WorldItemTransfer can keep the fabric, face and
// accessories together when a doll is carried into another building.
export function PrizeDoll({ doll, collection }: { doll: Doll; collection: Collection }) {
  const {animal, coat} = doll
  const {color, trim, light} = theme[collection]
  const id = useId()
  const fur = `url(#${id})`
  const dark = '#58352f'
  const round = animal === 'bear'
  const ears = coat
  return <svg viewBox="0 0 150 170" aria-hidden="true" stroke={dark} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <defs><radialGradient id={id} cx=".38" cy=".24" r=".86"><stop stopColor="#fff4d9" /><stop offset=".44" stopColor={coat} /><stop offset="1" stopColor={coat} /></radialGradient></defs>
    {[-1,1].map(side => <g key={side} transform={`translate(75 0) scale(${side} 1)`}>
      {round && <><circle cx="34" cy="45" r="17" fill={ears}/><circle cx="34" cy="45" r="10" fill="#f59b92" strokeWidth="1.7"/></>}
      {animal === 'owl' && <>
        <path d="M10 40Q26 21 52 16L49 70Z" fill={coat} />
        <path d="M23 40 45 26 42 52" fill="#ffbdac" strokeWidth="1.7"/>
      </>}
      {animal==='moth' && <>
        <path d="M17 44q2-17 14-31" /><circle cx="32" cy="13" r="7" fill={light} />
        <path d="M19 102Q83 46 68 102L60 116Q73 150 25 139Z" fill={color} />
        <circle cx="57" cy="99" r="7" fill={light} />
      </>}
    </g>)}
    <ellipse cx="75" cy="123" rx="38" ry="36" fill={fur}/>
    <ellipse cx="75" cy="129" rx="23" ry="25" fill="#fff2cf" strokeWidth="1.7" />
    <path d="M75 115v38" strokeDasharray="3 5" strokeWidth="1.5" opacity=".56"/>
    {[-1,1].map(side => <g key={side} transform={`translate(75 0) scale(${side} 1)`}>
      <ellipse transform="rotate(29 37 117)" cx="37" cy="117" rx="12" ry="20" fill={ears} />
      <ellipse transform="rotate(27 25 146)" cx="25" cy="146" rx="18" ry="17" fill={ears} />
      <ellipse cx="26" cy="148" rx="10" ry="8" fill="#f6b08e" strokeWidth="1.4" />
      <path d="M20 140v-1m7-1v-1m7 3v-1" strokeWidth="3.5" />
    </g>)}
    <rect x="38" y="94" width="74" height="19" rx="10" fill={color} />
    <path d="M85 109q14-12 23-4l-6 31-9-6-7 3Z" fill={color}/>
    <path d="m89 120 13 4M43 106h36" stroke={light} strokeDasharray="4 5" strokeWidth="2" />
    <path d="M22 72Q22 32 75 32t53 40q0 34-53 34T22 72Z" fill={fur} />
    {animal==='frog' && <path d="M28 53Q30 14 67 41h16q37-26 39 12" fill={coat} />}
    <path d="M41 45q11-9 31-9" stroke="#fff5d8" strokeWidth="2.2" strokeDasharray="4 5" />
    {[51,99].map(x => <g key={x} transform={`translate(${x} ${animal==='frog'?51:66})`}>
      {animal==='owl' && <circle r="22" fill="#fff4cd" strokeWidth="2" />}
      <ellipse rx="6" ry="8" fill="#3b2630" stroke="none" /><circle cx="-2" cy="-3" r="2.5" fill="white" stroke="none" />
    </g>)}
    <path d="M35 79h11m57 0h11" stroke="#fa897d" strokeWidth="8" opacity=".79" />
    {animal==='owl'
      ? <path d="m65 76 10-7 10 7-10 12Z" fill="#fec148" /> : <>
        <ellipse cx="75" cy="83" rx="18" ry="13" fill="#ffefd2" stroke="none" />
        <path d="M69 77q6-6 12 0l-6 5Z" fill={dark} strokeWidth="2" />
        <path d="M75 82v4m-9 0q4 5 9 0 5 5 9 0" strokeWidth="2" />
      </>}
    <g transform="translate(99 37) rotate(18)" stroke={trim} strokeWidth="2.5">
      {collection==='library' && <><path d="M-19 3Q-23-15-1-16T17 2L5 6Z" fill={color}/><path d="M-16 2h34" stroke={light} strokeWidth="4" /><circle cy="-16" r="4" fill={light} /></>}
      {collection==='capy' && <><path d="M0 0Q-29-25-17 8q6 4 17-5 19 13 19 0Q22-18 0 0Z" fill="#f07868" /><circle r="6" fill={light} /></>}
      {collection==='pond' && <><path d="M-20-9Q-3-10 0-1q4-14 20-8-4 27-27 15Z" fill="#94c46c"/><path d="M0 5q-20-10-13-20L-4-10Q0-27 5-10l10-5Q18 0 0 5Z" fill="#f39ab7"/></>}
      {collection==='willow' && <><path d="M-15 4Q3-22 18-13 19 8-15 4Z" fill="#8ec976" /><Spark x={-5} y={-2}/></>}
    </g>
  </svg>
}
