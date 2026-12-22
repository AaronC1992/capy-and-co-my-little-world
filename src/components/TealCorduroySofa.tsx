import { useId } from 'react'

// The three loose cushions rest along y=86. The throw drapes over the
// right roll at x=292..343. Both remain part of the movable sofa-cushions.
const back = 'M24 100Q14 60 31 34Q47 7 94 9Q117 10 127 16Q145 2 172 2T217 16Q227 10 250 9Q297 7 313 34Q330 60 320 100Z'
const seat = 'M40 93Q42 80 64 79Q172 75 280 79Q302 80 304 93L305 105Q305 116 289 117Q172 121 55 117Q39 116 39 105Z'
const arm = 'M13 122Q15 94 6 80C-6 60 8 41 28 41Q53 42 54 67L53 119Q53 132 37 133H26Q14 133 13 122Z'

export function TealCorduroySofa() {
  const id = useId()
  const fabric = `url(#${id}-fabric)`
  const rib = `url(#${id}-rib)`
  const wood = `url(#${id}-wood)`
  const end = <>
    <path d="M30 131H59L54 148Q53 152 48 152H32Q27 152 28 147Z" fill={wood} />
    <path d="M31 141H56L55 144H30Z" fill="#97603f" stroke="none" opacity=".46" />
    <path d="M35 145l-1 4" stroke="#f5ce93" strokeWidth="3" />
    <path d="M31 132Q20 107 8 80Q1 49 28 41Q56 31 65 77L61 115Q60 132 42 133Z" fill="#285f5c" stroke="none" opacity=".45" />
    <path d={arm} fill={fabric} />
    <path d={arm} fill={rib} stroke="none" />
    <path d="M14 82Q29 94 48 80L48 116Q47 126 34 126H25" fill="none" stroke="#2b6767" strokeWidth="3" opacity=".55" />
    <path d="M17 86Q21 102 19 118Q19 123 24 125" fill="none" stroke="#b0e6ce" strokeWidth="2.5" opacity=".75" />
    <path d="M50 69C51 46 23 38 11 55C-1 72 18 92 35 82Q48 75 42 63Q37 53 26 57C14 61 20 77 29 71" fill={fabric} stroke="#336c66" />
    <path d="M10 64C11 50 29 44 40 54M39 71Q40 61 31 61" stroke="#b7e9d4" strokeWidth="3" fill="none" />
    <path d="M15 76Q22 83 32 79" stroke="#ecdfb0" strokeWidth="1.6" strokeDasharray="2 4" fill="none" />
    <circle cx="29" cy="67" r="4.2" fill="#eab471" stroke="#865a41" strokeWidth="1.5" />
    <path d="M27 66l2-1" stroke="#fff2bf" />
  </>

  return <g stroke="#455453" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <linearGradient id={id + '-fabric'} x2="0" y2="1">
        <stop stopColor="#95d7bc" /><stop offset=".32" stopColor="#64b4a8" />
        <stop offset=".8" stopColor="#3e918c" /><stop offset="1" stopColor="#357779" />
      </linearGradient>
      <linearGradient id={id + '-wood'} x2="0" y2="1">
        <stop stopColor="#e9b87e" /><stop offset=".7" stopColor="#c88a59" /><stop offset="1" stopColor="#ac6945" />
      </linearGradient>
      <pattern id={id + '-rib'} width="6" height="6" patternUnits="userSpaceOnUse">
        <path d="M1 0v6" stroke="#275e60" opacity=".18" strokeLinecap="butt" strokeWidth="1.5" />
        <path d="M3 0v6" stroke="#d0f6ce" opacity=".3" strokeLinecap="butt" strokeWidth="1.5" />
      </pattern>
    </defs>
    <ellipse cx="172" cy="148" rx="167" ry="7" fill="#795447" opacity=".19" stroke="none" />
    <path d={back} fill={fabric} />
    <path d={back} fill={rib} stroke="none" />
    <path d="M31 51Q47 5 124 22Q172-6 220 22Q297 5 313 51" fill="none" stroke="#c5ead0" strokeWidth="3" />
    <path d="M39 48Q56 11 123 27Q172 1 221 27Q288 11 305 48" fill="none" stroke="#fff3bf" strokeWidth="1.6" strokeDasharray="3 5" />
    {[127,217].map(x => <g key={x} transform={x === 127 ? undefined : 'translate(344 0) scale(-1 1)'}>
      <path d="M127 17Q146 57 150 85" fill="none" stroke="#2c7875" strokeWidth="4" opacity=".66" />
      <path d="M132 23Q148 57 154 85" fill="none" stroke="#c1eacf" strokeWidth="2" opacity=".64" />
    </g>)}
    <path d="M172 19V79" stroke="#327d78" opacity=".6" />
    <path d="M175 18V75" stroke="#caebc9" opacity=".56" />
    {[105,172,239].map(x => <g key={x} transform={`translate(${x} 47)`}>
      <path d="M-7-6L7 6M-7 6L7-6" stroke="#337772" opacity=".66" />
      <circle r="5" fill="#448881" stroke="#306c67" strokeWidth="1.4" />
      <path d="M-2 0Q-2-3 1-2" stroke="#a7dbb6" />
    </g>)}
    <rect x="22" y="99" width="300" height="35" rx="12" fill="#337674" />
    <rect x="21" y="128" width="302" height="11" rx="5" fill={wood} stroke="#80553d" />
    <path d="M48 131H296M65 135q16-3 35 0m116 0q23-3 48 0" stroke="#f8d297" strokeWidth="1.6" opacity=".8" fill="none" />
    <path d={seat} fill={fabric} />
    <path d={seat} fill={rib} stroke="none" />
    <path d="M51 91Q172 96 293 91" fill="none" stroke="#346e70" strokeWidth="3" />
    <path d="M51 89Q172 94 293 89" fill="none" stroke="#bde6ca" strokeWidth="2.6" />
    <path d="M57 110Q172 115 287 110" fill="none" stroke="#f6e8b9" strokeDasharray="3 5" strokeWidth="1.7" />
    {end}
    <g transform="translate(344 0) scale(-1 1)">{end}</g>
  </g>
}
