import { useId } from 'react'
import { BLOCK_SIZE } from '../game/toyFloor'

const BLOCK_PAINT = [
  { body: '#d5a2a9', light: '#f2cdca', trim: '#a87584', mark: 'heart' },
  { body: '#9bbdb2', light: '#c6ddd0', trim: '#719688', mark: 'leaf' },
  { body: '#e2b77d', light: '#f5d6a4', trim: '#af895c', mark: 'sun' },
  { body: '#b5a8cb', light: '#d9c9e4', trim: '#8f7da8', mark: 'moon' },
  { body: '#9ab6cb', light: '#c7dce3', trim: '#728ea9', mark: 'wave' },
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
      fill={paint.body} stroke={paint.trim} strokeWidth="2.3" />
    <path d="M-16-10v-3h32m-31 24h30l2-3" fill="none" stroke={paint.light} strokeWidth="2.2" opacity=".85" />
    <path d={stamps[paint.mark]} fill={paint.mark === 'wave' ? 'none' : paint.light}
      stroke={paint.trim} strokeWidth="1.2" transform="translate(0 -1)" />
  </g>
}

export function SpinTopArt() {
  const clip = useId()
  return <g className="toy-spinning-top" strokeLinecap="round" strokeLinejoin="round">
    <defs><clipPath id={clip}><path d="M-29-7q29-18 58 0-3 14-29 30-25-16-29-30Z" /></clipPath></defs>
    <path d="M-4-27h8l-1 17h-6Z" fill="#c49175" stroke="#9f746d" strokeWidth="2.2" />
    <path d="M-29-7q29-18 58 0-3 14-29 30-25-16-29-30Z" fill="#b99fc8" stroke="#987ca6" strokeWidth="2.4" />
    <g clipPath={`url(#${clip})`}>
      <path className="toy-spinning-bands" d="M-52-4q13 17 26 0t26 0t26 0t26 0m-88 14q18 13 36 2t36-2"
        fill="none" stroke="#efc18c" strokeWidth="4.4" />
    </g>
    <ellipse cy="-7" rx="26" ry="6.4" fill="#d5b5d1" stroke="#a084ad" strokeWidth="1.7" />
    <path d="M-16-9q16-4 32 0" fill="none" stroke="#f8e4da" strokeWidth="2.1" />
    <path d="M-3 22 0 26l4-4" fill="#b98770" stroke="#98746d" strokeWidth="1.5" />
  </g>
}

export function BlockBoxArt({ open }: { open: boolean }) {
  return <svg viewBox="0 0 166 124" aria-hidden="true" data-box-open={open}>
    <ellipse cx="85" cy="111" rx="72" ry="10" fill="#8c7166" opacity=".2" />
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M16 55 46 39h104l-17 20Z" fill="#886c68" stroke="#98716b" strokeWidth="2.7" />
      <path d="M32 52h99l9-8H46Z" fill="#af877c" />
      <g className="toy-block-box-lid">
        <path d="M11 55 37 37h117l-19 19Z" fill="#ecc7a6" stroke="#a9806f" strokeWidth="2.8" />
        <path d="m22 51 19-11h97l-11 11Zm37-10h32" fill="none" stroke="#fff0cc" strokeWidth="2.1" />
        <path d="M56 45q24-13 47 0" fill="none" stroke="#a78675" strokeWidth="2.8" />
      </g>
      <path d="M16 54h119v54H22Z" fill="#cfa287" stroke="#a57868" strokeWidth="2.9" />
      <path d="m135 54 15-15v54l-15 15Z" fill="#b6897c" stroke="#a57868" strokeWidth="2.9" />
      <path d="M25 61h101v35H28Z" fill="#e4bda1" stroke="#bd917a" strokeWidth="2.1" />
      <rect x="51" y="65" width="53" height="27" rx="7" fill="#f8e6c4" stroke="#a78670" strokeWidth="2" />
      <rect x="57" y="74" width="11" height="12" rx="2" fill="#a8beb0" stroke="#7c9b91" />
      <rect x="73" y="68" width="11" height="13" rx="2" fill="#d6a8b2" stroke="#a67c8b" transform="rotate(-10 78 74)" />
      <rect x="88" y="75" width="11" height="10" rx="2" fill="#dcb77f" stroke="#b38d60" transform="rotate(10 94 80)" />
      <path d="M31 101h30m33 0h29m18-37v25" fill="none" stroke="#edc9a6" strokeWidth="2" />
    </g>
  </svg>
}
