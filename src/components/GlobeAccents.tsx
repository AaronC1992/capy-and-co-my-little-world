import { memo } from 'react'
import { WILLOW_LANE } from '../game/globe'
import type { Place } from '../game/globe'

function Daisy({ x, y, color }: { x: number; y: number; color: string }) {
  return <g transform={`translate(${x} ${y})`} stroke="none">
    <path d="M-3-3C-6-12 6-12 3-3C11-8 13 4 5 3C11 10 1 13 0 6C-2 13-11 10-5 3C-13 4-11-8-3-3Z" fill={color} />
    <circle r="3.6" fill="#eea34d" />
  </g>
}

// These props belong to the map only. Coordinates follow the storefront view box.
export function ShopAccents({ place }: { place: Place }) {
  switch (place) {
    case 'bakery':
      return <g transform="translate(398 356) rotate(7)" stroke="#94694e" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <ellipse rx="56" ry="10" fill="#556c42" opacity=".24" stroke="none" />
        <path d="M-29-74 27-80 48 0h-9L28-38-3-4Z" fill="#b07e56" />
        <path d="M-42 1-32-83h62L23 1h-9l1-10h-46l-2 10Z" fill="#edbc7d" />
        <path d="M-26-74h49l-6 57h-49Z" fill="#48685c" strokeWidth="2" />
        <path d="M-21-47q-3-18 17-18t18 18l-5 7h-25Z" fill="#f6c47f" stroke="#fff0c7" />
        <path d="m-8-62-5 8m16-8-5 8" fill="none" stroke="#b97442" />
        <path d="M-18-30H6" stroke="#f9ebc9" />
      </g>
    case 'flower-shop':
      return <g transform="translate(396 352)" stroke="#906f58" strokeWidth="3.5" strokeLinejoin="round">
        <ellipse cy="5" rx="65" ry="11" fill="#4e754c" stroke="none" opacity=".25" />
        <path d="M-39-16V3m84-29 11-39h18" strokeLinecap="round" strokeWidth="6" fill="none" />
        <path d="M-41-40q-23-16-15-36l21 13q-3-34 15-30l18 26q7-39 22-32l4 28 25-13-7 43Z" fill="#679261" stroke="#517952" />
        <g transform="scale(1.55)">
          <Daisy x={-20} y={-43} color="#ffbbad" /><Daisy x={-6} y={-52} color="#fff4ce" />
          <Daisy x={11} y={-44} color="#ec8b97" /><Daisy x={26} y={-35} color="#ffe8b2" />
          <Daisy x={-3} y={-36} color="#efa9b0" /><Daisy x={-26} y={-30} color="#fff2db" />
        </g>
        <path d="M-50-42h101l-9 31h-82Z" fill="#e8b07c" />
        <path d="M-45-33h90m-70 0 4 21m38-21-3 21" stroke="#bd855d" />
        <path d="M-51-42h102" stroke="#ffe3b1" strokeWidth="5" />
        <circle cx="15" cy="-10" r="17" fill="#a07861" />
        <circle cx="15" cy="-10" r="11" fill="#f6d795" /><circle cx="15" cy="-10" r="4" fill="#94674f" />
      </g>
    case 'toy-shop':
      return <g transform="translate(251 163) scale(.83)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 0q-2-25-40-66M0 0q-12-30 8-96M0 0q39-32 41-62" fill="none" stroke="#957c79" />
        {['#ef9f77', '#f7ce70', '#82c1c2'].map((color, i) => <g key={color}
          transform={['translate(-44 -89) rotate(-21)', 'translate(8 -123) rotate(6)', 'translate(43 -82) rotate(20)'][i]}>
          <path d="M-6 34 0 24l6 10ZM0 26c-21-3-37-54 0-54s21 51 0 54Z"
            fill={color} stroke={['#bc775c', '#c79755', '#5d9796'][i]} />
          <path d="M-12-7q0-8 8-11" fill="none" stroke="#fff4d9" strokeWidth="5" />
        </g>)}
        <path d="M0 0q-21-18-21-1t21 1q23 15 22-1T0 0" fill="#e89b91" stroke="#ae736a" />
      </g>
    case 'post-office':
      return <g transform="translate(-4 348) rotate(-6)" strokeWidth="3" strokeLinejoin="round" stroke="#a57657">
        <ellipse cy="7" rx="54" ry="9" stroke="none" fill="#536c47" opacity=".23" />
        <path d="M-37-37h68l13 10V6h-81Z" fill="#d59c68" />
        <path d="M-37-37h69v43h-69Z" fill="#f1c389" />
        <path d="M-37-19h69M-9-37V6" stroke="#b66652" strokeWidth="6" />
        <g transform="translate(-5 -48) rotate(14)">
          <rect x="-32" y="-22" width="64" height="44" rx="5" fill="#fff3cf" />
          <path d="M-30-18 0 5 30-18" stroke="#bd8c6d" fill="none" />
          <circle cy="4" r="7" fill="#d96861" stroke="#b9534e" />
        </g>
      </g>
    case 'music-shop':
      return <g transform="translate(72 155) rotate(-13) scale(.88)" fill="#815d83" stroke="#fff2cb" strokeWidth="3.5" strokeLinejoin="round">
        <path d="M-19-41 27-52V0c0 17-33 19-31 2q2-12 20-11v-27l-24 6V9c0 17-32 20-31 4q0-12 20-12Z" />
        <path d="M44-84q18 1 21 22l-13-4v19c1 15-26 17-25 4q1-10 17-10Z" fill="#cc845f" />
      </g>
    case 'salon':
      return <g fill="#ffefae" stroke="#cb9a60" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M121 50q2 20 19 23-17 3-19 23-3-20-19-23 16-3 19-23Z" />
        <path d="M262 33q2 20 19 23-17 3-19 23-3-20-19-23 16-3 19-23Z" />
        <circle cx="289" cy="80" r="6" fill="#ffe1cd" />
      </g>
    default: return null
  }
}

export const TownBadge = memo(function TownBadge({ town }: { town: string }) {
  return <svg className="town-badge" viewBox="0 0 90 84" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="45" cy="43" r="38" fill="#fff8dd" />
    {town === WILLOW_LANE.id ? <>
      <circle cx="45" cy="43" r="35" fill="#badfe0" />
      <path d="M11 51q38-14 68-1a35 35 0 0 1-68 1Z" fill="#94b972" />
      <path d="M15 60q28-8 61-3a35 35 0 0 1-61 3Z" fill="#69b9bc" />
      <path d="M32 71h8m4-5h17m-36-3h6" stroke="#ccf4db" strokeWidth="2.4" />
      <path d="M26 56Q41 43 21 29l7-4 10 11 8-14 7 5q-18 17-10 29Z" fill="#b78152" stroke="#825839" strokeWidth="2.4" />
      <path d="M6 40Q5 17 24 16q4-11 17-11 11-1 16 10 15 3 12 29-1 6-6 2l-4-9q-1 10-6 9-4 0-6-14-7 7-16-3-4 11-10 5-1 23-8 13l-1-8q-5 10-6 1Z"
        fill="#7ab16d" stroke="#497d55" strokeWidth="2.4" />
      <path d="M14 31q2-11 13-11 7-15 20-10-9 4-9 11l-5-2-6 8q-8-3-13 4Z" fill="#b5d677" />
      <path d="M45 19q6 2 8 11m4-8q5 3 6 10M23 26l-1 3" fill="none" stroke="#acd682" strokeWidth="3.2" />
      <path d="M55 51c-6-12 13-18 14-5q1 6-4 7 0 10-13 9-12-1-12-13 7 6 15 2Z" fill="#fff9e0" stroke="#86664c" strokeWidth="2" />
      <path d="m68 46 8 3-8 3Z" fill="#f6a53f" stroke="#c87d39" strokeWidth="1.5" />
      <circle cx="63" cy="45" r="1.9" fill="#513929" />
      <path d="M49 55q3 4 8 1" fill="none" stroke="#d1b489" strokeWidth="2" />
      <g transform="translate(17 56) scale(.72)"><Daisy x={0} y={0} color="#ffced2" /></g>
    </> : <>
      <circle cx="45" cy="43" r="35" fill="#ffda89" />
      <path d="M11 50q30-11 68-2a35 35 0 0 1-68 2Z" fill="#a2c674" />
      <g stroke="#834e33" strokeWidth="2.6">
        <path d="M20 36C6 20 29 11 32 26q11-6 24-2 12-15 18-3 3 8-5 13c19 29-3 38-24 38C9 72 10 54 20 36Z" fill="#cd864c" />
        <path d="M22 30q-4-6 3-5m38 3q5-8 6-3" strokeWidth="4" fill="none" />
        <path d="M19 46q9-24 37-18-20 3-37 18Z" fill="#eaa464" stroke="none" />
        <path d="M37 53c1-17 29-16 32 0 3 18-33 21-32 0Z" fill="#aa643c" strokeWidth="2" />
      </g>
      <path d="M29 43q3-6 7-1m26-5q4-4 7 1m-19 8 1 8-4 4m4-4 5 2" fill="none" stroke="#543522" strokeWidth="3" />
      <path d="M45 46q4-4 11-2-3 8-11 2Z" fill="#543522" />
      <ellipse cx="27" cy="51" rx="6.4" ry="4.1" fill="#ed9169" />
      <path d="M33 23C23 7 51 1 52 20Z" fill="#f89539" stroke="#bb642a" strokeWidth="2" />
      <path d="M41 12Q42 1 56 4q-4 10-15 8Z" fill="#83b550" stroke="#548248" strokeWidth="2" />
      <Daisy x={18} y={65} color="#fff7dd" />
    </>}
  </svg>
})
