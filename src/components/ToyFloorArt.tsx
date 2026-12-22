import { useId } from 'react'
import { BLOCK_SIZE } from '../game/toyFloor'

const BLOCK_PAINT = [
  { body: '#f36862', light: '#ffe8c8', trim: '#833c3a', mark: 'heart' },
  { body: '#37b6a1', light: '#e4f9cd', trim: '#235553', mark: 'leaf' },
  { body: '#ffb638', light: '#fff4b0', trim: '#894629', mark: 'sun' },
  { body: '#ab7dda', light: '#fff1df', trim: '#5c386e', mark: 'moon' },
  { body: '#57b4ee', light: '#e3ffff', trim: '#354663', mark: 'wave' },
] as const

export function BlockArt({ index }: { index: number }) {
  const { width, height } = BLOCK_SIZE
  const paint = BLOCK_PAINT[(index + Math.floor(index / 4)) % BLOCK_PAINT.length]
  const stamps = {
    heart: 'M0 9Q-12 1-8-5Q-5-8 0-3Q5-8 8-5Q12 1 0 9Z',
    leaf: 'M-8 6Q-8-6 9-7Q8 9-8 6ZM-7 6 4-3',
    sun: 'M-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M0-11v2m0 18v2m-11-11h2m18 0h2',
    moon: 'M4-9A9 9 0 1 0 9 5Q-3 8 4-9Z',
    wave: 'M-10-4q5-5 10 0t10 0M-10 3q5-5 10 0t10 0',
  }
  return <g strokeLinejoin="round" strokeLinecap="round">
    <rect x={-width / 2 + .8} y={-height / 2 + .8} width={width - 1.6} height={height - 1.6} rx="4"
      fill={paint.body} stroke="#49332f" strokeWidth="2.3" />
    <path d="M-16-10v-3h32m-31 24h30l2-3" fill="none" stroke={paint.light} strokeWidth="2.2" opacity=".85" />
    <path d="M-12 13h24q6 0 6-5" fill="none" stroke={paint.trim} strokeWidth="2" opacity=".64"/>
    <path d={stamps[paint.mark]} fill={paint.mark === 'wave' ? 'none' : paint.light}
      stroke={paint.trim} strokeWidth="1.2" transform="translate(0 -1)" />
  </g>
}

export function ToyBallArt() {
  return <g>
    <circle r="13.5" fill="#ffbf31" stroke="#49332f" strokeWidth="1.5" />
    <path d="M-12 5Q-1-5 10-8l2 4Q0 0-9 10Z" fill="#f75d54" stroke="#ffebac" strokeWidth=".7" />
    <path d="M-8-8q4-4 8-3" stroke="#fff8d8" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M-5 10q10 4 16-6" stroke="#dc7325" strokeWidth="1.7" fill="none" />
  </g>
}

export function SpinTopArt() {
  const clip = useId()
  return <g className="toy-spinning-top" strokeLinecap="round" strokeLinejoin="round">
    <defs><clipPath id={clip}><path d="M-29-7q29-18 58 0-3 14-29 30-25-16-29-30Z" /></clipPath></defs>
    <path d="M-29-7q29-18 58 0-3 14-29 30-25-16-29-30Z" fill="#8b57c2" stroke="#49332f" strokeWidth="2.4" />
    <g clipPath={`url(#${clip})`}>
      <path className="toy-spinning-bands" d="M-52-4q13 17 26 0t26 0t26 0t26 0m-88 14q18 13 36 2t36-2"
        fill="none" stroke="#ffce47" strokeWidth="4.4" />
    </g>
    <ellipse cy="-7" rx="26" ry="6.4" fill="#d29aeb" stroke="#49332f" strokeWidth="1.7" />
    <path d="M-4-24h8v15h-8Z" fill="#ffad3a" stroke="#49332f" strokeWidth="1.6"/>
    <rect x="-7" y="-28" width="14" height="7" rx="3.5" fill="#ec5c60" stroke="#49332f" strokeWidth="2"/>
    <path d="M-18-9l7-1m20 0 7 1" fill="none" stroke="#f8e4da" strokeWidth="2.1" />
    <path d="M-3 22 0 26l4-4" fill="#ee8242" stroke="#49332f" strokeWidth="1.5" />
  </g>
}

export function BlockBoxArt({ open }: { open: boolean }) {
  return <svg viewBox="0 0 166 124" aria-hidden="true" data-box-open={open}>
    <ellipse cx="85" cy="111" rx="72" ry="10" fill="#8c7166" opacity=".2" />
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M16 55 46 39h104l-17 20Z" fill="#86513b" stroke="#49332f" strokeWidth="2.7" />
      <path d="M32 52h99l9-8H46Z" fill="#b16b37" />
      <g className="toy-block-box-lid">
        <path d="M11 55 37 37h117l-19 19Z" fill="#ffd88b" stroke="#49332f" strokeWidth="2.8" />
        <path d="m22 51 19-11h97l-11 11Zm37-10h32" fill="none" stroke="#fff0cc" strokeWidth="2.1" />
        <path d="M56 45q24-13 47 0" fill="none" stroke="#49332f" strokeWidth="2.8" />
      </g>
      <path d="M16 54h119v54H22Z" fill="#ed9250" stroke="#49332f" strokeWidth="2.9" />
      <path d="m135 54 15-15v54l-15 15Z" fill="#b76531" stroke="#49332f" strokeWidth="2.9" />
      <path d="M25 61h101v35H28Z" fill="#299589" stroke="#784526" strokeWidth="2.1" />
      {[36,116].map(x => <g key={x}>
        <path d={`M${x-5} 55h10v52h-10Z`} fill="#873f30" stroke="#49332f" strokeWidth="1.7"/>
        {[65,94].map(y => <circle key={y} cx={x} cy={y} r="3" fill="#ffce57" stroke="#593927"/>)}
      </g>)}
      <rect x="51" y="65" width="53" height="27" rx="7" fill="#fff1d6" stroke="#49332f" strokeWidth="2" />
      <rect x="57" y="74" width="11" height="12" rx="2" fill="#4db795" stroke="#51372d" />
      <rect x="73" y="68" width="11" height="13" rx="2" fill="#f45e6c" stroke="#51372d" transform="rotate(-10 78 74)" />
      <rect x="88" y="75" width="11" height="10" rx="2" fill="#ffbe33" stroke="#51372d" transform="rotate(10 94 80)" />
      <path d="M46 101h18m27 0h15m35-37v25" fill="none" stroke="#ffdd83" strokeWidth="2" />
    </g>
  </svg>
}
