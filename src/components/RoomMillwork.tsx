import { LibraryNook } from './WillowLaneArt'
import { useId } from 'react'
import type { OutsideConditions } from '../game/weather'
import { WeatherWindow } from './OutsideArt'

export function WoodFloor({ width = 1520, top = 412, light = '#ead6bc', shade = '#d9bf9f', seam = '#bfa180' }: {
  width?: number; top?: number; light?: string; shade?: string; seam?: string
}) {
  const id = useId()
  const rows = [top + 21, top + 47, top + 78, 520]
  return <>
    <defs><linearGradient id={id} x2="0" y2="1">
      <stop stopColor={shade} /><stop offset=".22" stopColor={light} /><stop offset="1" stopColor={shade} />
    </linearGradient></defs>
    <rect y={top} width={width} height={520 - top} fill={`url(#${id})`} />
    <path d={`M0 ${top}h${width}`} stroke={seam} strokeWidth="3" />
    {rows.map((row, i) => {
      const prev = i ? rows[i - 1] : top
      return <g key={row} stroke={seam} fill="none" opacity=".68">
        <path d={`M0 ${row}h${width}`} strokeWidth="1.4" />
        {Array.from({ length: Math.ceil(width / 232) }, (_, j) => {
          const x = (i % 2) * 97 + j * 232 + 24
          return <path key={x} d={`M${x} ${prev}l${(x - 760) / 210} ${row - prev}m24 ${-(row - prev) * .46}q${28 + j % 3 * 7} -2 62 0`} strokeWidth="1.05" />
        })}
      </g>
    })}
  </>
}

export function WallPanels({ width = 1520, top, base = 412, panel = '#d2b89b', inset = '#dfc7a8', trim = '#ae8e78' }: {
  width?: number; top: number; base?: number; panel?: string; inset?: string; trim?: string
}) {
  const height = base - top
  return <>
    <rect y={top} width={width} height={height} fill={panel} />
    <path d={`M0 ${top}h${width}v10H0Z`} fill={inset} stroke={trim} strokeWidth="1.3" />
    <path d={`M0 ${top + 3}h${width}`} stroke="#fff2d6" strokeWidth="2.4" opacity=".55" />
    {Array.from({ length: Math.ceil(width / 111) }, (_, i) => <g key={i} transform={`translate(${i * 111 + 7} ${top + 20})`}>
      <rect width="94" height={height - 39} rx="5" fill={inset} stroke={trim} strokeWidth="1.4" />
      <path d={`M7 9h80m-79 4v${height - 60}`} stroke="#fff4db" strokeWidth="1.5" fill="none" opacity=".53" />
    </g>)}
    <path d={`M0 ${base - 16}h${width}v16H0Z`} fill={inset} stroke={trim} strokeWidth="1.6" />
    <path d={`M0 ${base - 11}h${width}`} stroke="#fff1d6" strokeWidth="1.8" opacity=".7" />
  </>
}

export function RoomWindow({ x, y, width, height, outside, arch = false, panes = 2, trim = '#c8a78d' }: {
  x: number; y: number; width: number; height: number; outside: OutsideConditions; arch?: boolean; panes?: number; trim?: string
}) {
  const id = useId()
  const radius = arch ? Math.min(width / 2, height * .45) : 8
  return <>
    <defs><clipPath id={id}><rect x={x} y={y} width={width} height={height} rx={radius} /></clipPath></defs>
    <rect x={x - 10} y={y - 9} width={width + 22} height={height + 23} rx={radius + 8} fill="#87715f" opacity=".16" />
    <rect x={x - 8} y={y - 8} width={width + 16} height={height + 17} rx={radius + 6} fill={trim} stroke="#ac8c73" strokeWidth="2.3" />
    <g clipPath={`url(#${id})`}>
      <WeatherWindow x={x} y={y} width={width} height={height} conditions={outside} />
      <path d={Array.from({ length: panes - 1 }, (_, i) => `M${x + width * (i + 1) / panes} ${y}v${height}`).join('') + `M${x} ${y + height * .54}h${width}`}
        stroke="#f0e2c9" strokeWidth="7" />
      <path d={`M${x + 14} ${y + height * .8}l${width * .36} ${-height * .63}m${width * -.2} ${height * .68}l${width * .4} ${-height * .69}`}
        stroke="#fff7df" strokeWidth="5" opacity=".31" fill="none" strokeLinecap="round" />
    </g>
    <rect x={x - 16} y={y + height - 1} width={width + 32} height="10" rx="3.5" fill={trim} stroke="#a38972" strokeWidth="1.8" />
    <path d={`M${x - 10} ${y + height + 1}h${width + 20}`} stroke="#f5d9b8" strokeWidth="2.3" />
  </>
}

const BOOKS = ['#cda0a6', '#a0b594', '#d6b384', '#a3bfc7', '#b3a3bf', '#c2aa90']

function ShelfBooks({ x, y, count, start }: { x: number; y: number; count: number; start: number }) {
  return <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: count }, (_, i) => {
      const height = 37 + (i * 13 + start * 7) % 22
      return <g key={i} transform={`translate(${i * 17} 0) rotate(${i % 5 === 4 ? -7 : 0})`}>
        <rect x="0" y={-height} width={12 + i % 3} height={height} rx="1.8" fill={BOOKS[(i + start) % BOOKS.length]} />
        <path d={`M2 ${-height + 8}h8M2 -8h8m-7 -14h7`} fill="none" stroke="#fff5dc" strokeWidth="1.6" opacity=".8" />
      </g>
    })}
  </g>
}

export function LibraryCase({ x, variant, emptyMiddle }: { x: number; variant: number; emptyMiddle?: boolean }) {
  const id = useId()
  return <g transform={`translate(${x} 0)`}>
    <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor="#dec09b" /><stop offset="1" stopColor="#bc9478" /></linearGradient></defs>
    <ellipse cx="152" cy="417" rx="151" ry="9" fill="#8b7764" opacity=".19" />
    <path d="M14 405V86Q23 36 151 36t141 50v319Z" fill={`url(#${id})`} stroke="#a9846b" strokeWidth="2.8" />
    <path d="M29 325V93Q38 55 151 55t126 38v232Z" fill="#b58c74" stroke="#a28370" strokeWidth="1.3" />
    <path d="M35 109Q38 76 151 70q92 5 119 31v212H35Z" fill="#dcc0a1" />
    {[147, 229, 313].map((cy, i) => <g key={cy}>
      <path d={`M37 ${cy - 53}h230v12H37Z`} fill="#997966" opacity=".12" />
      {(!emptyMiddle || i !== 1) && <ShelfBooks x={45 + i % 2 * 8} y={cy - 1} count={i % 2 ? 8 : 13} start={i + variant} />}
      {i === 1 && !emptyMiddle && <g transform="translate(202 180)">
        <path d="M3 31h44l-5 18H8Z" fill="#bba0a8" stroke="#a78c93" strokeWidth="1.5" />
        <path d="M23 32Q9 10 19 0q12 7 8 25 6-18 20-19-4 19-24 26Z" fill="#89a781" />
        <path d="M23 32 20 8m5 21 14-13" fill="none" stroke="#a8be8c" strokeWidth="1.9" />
      </g>}
      <rect x="29" y={cy} width="248" height="11" rx="2.6" fill={`url(#${id})`} stroke="#a88269" strokeWidth="1.6" />
      <path d={`M33 ${cy + 2}h240`} stroke="#f4d6b1" strokeWidth="1.6" opacity=".7" />
    </g>)}
    {[36, 155].map(z => <g key={z}>
      <rect x={z} y="332" width="111" height="55" rx="5" fill="#d3b195" stroke="#a78571" strokeWidth="1.9" />
      <rect x={z + 8} y="341" width="95" height="37" rx="3" fill="#dcc0a2" stroke="#b39178" strokeWidth="1.4" />
      <path d={`M${z + 43} 347h25`} stroke="#a98061" strokeWidth="4" strokeLinecap="round" />
    </g>)}
    <rect x="5" y="389" width="296" height="20" rx="5" fill={`url(#${id})`} stroke="#a9826c" strokeWidth="2.4" />
    <path d="M40 84Q58 55 151 47t113 33" fill="none" stroke="#f0cea7" strokeWidth="3.1" opacity=".8" />
  </g>
}

function ReadingChair({ x, y, tone, light }: { x: number; y: number; tone: string; light: string }) {
  return <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cx="92" cy="136" rx="105" ry="7" fill="#8b7764" opacity=".18" />
    <path d="M18 108h14l-3 24H17Zm135 0h14l2 24h-14Z" fill="#a48066" />
    <path d="M17 110V49Q17 3 89 6t75 44v60Z" fill={tone} stroke="#9a8282" strokeWidth="2.6" />
    <path d="M28 88V48Q28 18 88 18t63 31v39Z" fill={light} stroke="#a69293" strokeWidth="1.6" />
    <path d="M38 45q59-19 102 0m-93 11q40-14 85 0" stroke="#f2e3d1" strokeWidth="1.7" fill="none" opacity=".55" />
    <path d="M6 109V75q0-13 14-13 13 0 17 19h108q4-19 18-19 13 0 13 13v33q0 15-17 15H24q-18 0-18-14Z" fill={tone} stroke="#9a8282" strokeWidth="2.5" />
    <path d="M15 104q73 9 152 0m-128-9q38-7 103 0" fill="none" stroke="#f1dccc" strokeWidth="2.4" opacity=".58" />
    <rect x="57" y="61" width="49" height="29" rx="9" fill="#f0d7b3" stroke="#bca083" strokeWidth="1.7" transform="rotate(-9 82 75)" />
    <path d="M70 74q6-8 11 1 5-7 11 0-4 9-12 9-8-4-10-10Z" fill="#c79ba6" />
  </g>
}

function BookTable({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`} stroke="#a08870" strokeLinejoin="round">
    <ellipse cx="151" cy="463" rx="150" ry="8" fill="#8b7764" opacity=".17" stroke="none" />
    <path d="M21 421h13l-5 41H17Zm249 0h14l4 41h-14Z" fill="#b79375" strokeWidth="2.1" />
    <rect x="11" y="411" width="280" height="32" rx="7" fill="#c4a188" strokeWidth="2.1" />
    <path d="M25 421h251m-246 14h241" fill="none" stroke="#ddbca0" strokeWidth="2" />
    <path d="M5 398h291l8 15H-2Z" fill="#e1c19c" strokeWidth="2.3" />
    <path d="M2 409h300" stroke="#f2d7b3" strokeWidth="2.2" />
  </g>
}

export function LibraryRoomArt({ outside }: { outside: OutsideConditions }) {
  const id = useId()
  return <svg className="salon-room library-art" viewBox="0 0 1520 520" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-wall`} x2="0" y2="1"><stop stopColor="#f4e8d0" /><stop offset="1" stopColor="#ddd2b8" /></linearGradient>
      <pattern id={`${id}-paper`} width="54" height="47" patternUnits="userSpaceOnUse">
        <path d="M18 24q4-16 17-15-1 13-17 15Zm10 10q0-9 11-11-1 10-11 11Z" fill="#b1ba9b" opacity=".27" />
        <path d="m15 29 16-15m-5 24 11-11" stroke="#a7b093" strokeWidth="1.1" opacity=".42" />
      </pattern>
      <radialGradient id={`${id}-glow`}><stop stopColor="#fff0bc" stopOpacity=".72" /><stop offset="1" stopColor="#fff0bc" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="1520" height="420" fill={`url(#${id}-wall)`} />
    <rect width="1520" height="322" fill={`url(#${id}-paper)`} />
    <WallPanels top={310} panel="#c6baa4" inset="#ddccb1" trim="#b2a18b" />
    <WoodFloor />
    <path d="M0 7h1520v16H0Z" fill="#e4cbaa" stroke="#c5a88a" strokeWidth="1.7" />
    <RoomWindow x={509} y={44} width={503} height={273} outside={outside} arch panes={3} trim="#c4a187" />
    <path d="M533 414h413l127 106H619Z" fill="#fff2ca" opacity=".19" />
    <ellipse cx="762" cy="469" rx="260" ry="33" fill="#c4aaae" stroke="#b59b9e" strokeWidth="2" />
    <ellipse cx="762" cy="468" rx="236" ry="25" fill="none" stroke="#f2e5d4" strokeWidth="2.6" strokeDasharray="8 6" />
    <ellipse cx="762" cy="468" rx="177" ry="15" fill="none" stroke="#e4c7c4" strokeWidth="2" />
    <LibraryNook />
    <LibraryCase x={21} variant={0} />
    <ReadingChair x={343} y={272} tone="#abb69d" light="#c6cbb0" />
    <ReadingChair x={1000} y={272} tone="#bf9fad" light="#d9bac3" />
    {[418, 1102].map(x => <g key={x}>
      <ellipse cx={x} cy="149" rx="67" ry="60" fill={`url(#${id}-glow)`} />
      <path d={`M${x} 23v81m-9 0h18v13h-18Z`} stroke="#a88770" fill="#ad8b72" strokeWidth="2" />
      <path d={`M${x - 17} 115h34l12 22q-29 10-58 0Z`} stroke="#b18f73" fill="#ebc991" strokeWidth="2.1" />
      <ellipse cx={x} cy="136" rx="24" ry="5" fill="#f9e5af" />
    </g>)}
    <BookTable x={236} /><BookTable x={926} />
  </svg>
}
