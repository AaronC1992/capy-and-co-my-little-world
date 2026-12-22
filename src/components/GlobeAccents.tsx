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
      return <g transform="translate(398 356) rotate(7)" stroke="#49332F" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <ellipse rx="56" ry="10" fill="#556c42" opacity=".24" stroke="none" />
        <path d="M-29-74 27-80 48 0h-9L28-38-3-4Z" fill="#b07e56" />
        <path d="M-42 1-32-83h62L23 1h-9l1-10h-46l-2 10Z" fill="#E85D78" />
        <path d="M-26-74h49l-6 57h-49Z" fill="#59403d" strokeWidth="2" />
        <path d="M-21-47q-3-18 17-18t18 18l-5 7h-25Z" fill="#f6c47f" stroke="#fff0c7" />
        <path d="m-8-62-5 8m16-8-5 8" fill="none" stroke="#b97442" />
        <path d="M-18-30H6" stroke="#f9ebc9" />
      </g>
    case 'flower-shop':
      return <g transform="translate(396 352)" stroke="#49332F" strokeWidth="3.5" strokeLinejoin="round">
        <ellipse cy="5" rx="65" ry="11" fill="#4e754c" stroke="none" opacity=".25" />
        <path d="M-39-16V3m84-29 11-39h18" strokeLinecap="round" strokeWidth="6" fill="none" />
        <path d="M-41-40q-23-16-15-36l21 13q-3-34 15-30l18 26q7-39 22-32l4 28 25-13-7 43Z" fill="#679261" stroke="#517952" />
        <g transform="scale(1.55)">
          <Daisy x={-20} y={-43} color="#ff7798" /><Daisy x={-6} y={-52} color="#fff4ce" />
          <Daisy x={11} y={-44} color="#eb5687" /><Daisy x={26} y={-35} color="#ffcf42" />
          <Daisy x={-3} y={-36} color="#bb87fd" /><Daisy x={-26} y={-30} color="#fff2db" />
        </g>
        <path d="M-50-42h101l-9 31h-82Z" fill="#268D83" />
        <path d="M-45-33h90m-70 0 4 21m38-21-3 21" stroke="#13635b" />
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
