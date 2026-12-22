import { useId } from 'react'

// The miniature, street and pastry cases share the same scalloped canvas trim.
export function BakeryAwning({ x, y, width, height, stripes, inset = 0 }: {
  x: number; y: number; width: number; height: number; stripes: number; inset?: number
}) {
  const hem = height * .64
  const step = width / stripes
  const top = (width - 2 * inset) / stripes
  return <g transform={`translate(${x} ${y})`} stroke="#49332F" strokeWidth={height * .065} strokeLinejoin="round">
    {Array.from({ length: stripes }, (_, i) => {
      const start = inset + i * top
      const left = step * i
      const edge = `M${left} ${hem}q0 ${height-hem} ${step/2} ${height-hem}t${step/2} ${hem-height}`
      return <g key={i}>
        <path d={edge} transform={`translate(0 ${height * .15})`} fill="#713343" stroke="none" opacity=".24" />
        <path d={`${edge} L${start+top} 0H${start}Z`} fill={i % 2 ? '#FFF1D6' : '#E85D78'} />
        <path d={edge} fill="#953043" stroke="none" opacity=".15" />
        <path d={`M${left+2} ${hem-2}h${step-4}`} stroke="#fffaf0" opacity=".48" />
      </g>
    })}
    <rect x={inset-2} y={-height*.13} width={top*stripes+4} height={height*.22} rx={height*.11} fill="#ffacaa" />
  </g>
}

export function DoughnutSign() {
  const id = useId()
  return <g stroke="#49332F" strokeWidth="3.2" fill="none">
    <defs>
      <linearGradient id={id} x1=".25" x2=".6" y2="1">
        <stop stopColor="#ffb8c3" /><stop offset=".59" stopColor="#E85D78" /><stop offset="1" stopColor="#c03961" />
      </linearGradient>
    </defs>
    <circle cy="5" r="51" fill="#682637" stroke="none" opacity=".25" />
    <circle r="51" fill="#f4a441" />
    <path d="M-46 0Q-45-45 1-47 44-46 46-2Q43 21 34 18T25 27Q25 45 12 36T-7 38Q-21 49-23 30T-36 15Q-48 19-46 0" fill={`url(#${id})`} strokeWidth="2.3" />
    <circle r="16" fill="#9e4937" /><path d="M-11 6Q0-8 11 6" stroke="#e59b49" strokeWidth="5" />
    <path d="M-36-8q4-21 29-30m9 0h3" stroke="#fff6df" strokeWidth="6" />
    <path d="m21-20 7 3m-41 36-6 3m39-16 4 6" stroke="#ffea72" strokeWidth="5" />
    <path d="m-29 0 5 4M7-24l5-4m22 26-4 4" stroke="#a7fff1" strokeWidth="5" />
    <path d="m-18-20 3 3M4 26l6 2" stroke="#fff8ed" strokeWidth="5" />
  </g>
}

export function BloomSign() {
  const id = useId()
  return <g stroke="#49332F" strokeWidth="3" fill="none">
    <defs>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#ffadb4" /><stop offset=".58" stopColor="#fb6487" /><stop offset="1" stopColor="#cb425e" />
      </linearGradient>
    </defs>
    <circle cy="6" r="58" fill="#214b44" opacity=".24" stroke="none" />
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i*45})`}>
      <path d="M0-10C-52-56-8-70 0-58 8-70 51-56 0-10" fill={i%2 ? `url(#${id})` : '#ff9e96'} />
      <path d="M-12-48q-6 7-2 16" stroke="#fff1d8" strokeWidth="4" />
      <path d="M0-25v-12" stroke="#ed5672" strokeWidth="4" />
    </g>)}
    <circle r="29" fill="#ffca46" />
    <path d="M-20-13q6-10 17-10" stroke="#ffefa7" strokeWidth="5" />
    <path d="M-16-4q5-7 10 0M6-4q5-7 10 0M-7 7q7 9 14 0" strokeWidth="4" />
    <path d="M-21 4h5m32 0h5" strokeWidth="5" stroke="#f87767" />
  </g>
}
