import { useId } from 'react'
import { GardenFlower } from './BackyardRoom'

export const SALON_DOOR_X = 93

function StylingStation({ x, seat }: { x: number; seat: string }) {
  return <g transform={`translate(${x} 219)`}>
    <path d="M27-13V-2" stroke="#9d7869" strokeWidth="2.4" />
    <path d="M17 4q2-11 10-11t10 11Z" fill="#d3ad81" stroke="#a9846f" strokeWidth="1.6" />
    <ellipse cx="27" cy="6" rx="9" ry="2.4" fill="#ffeab2" />
    <ellipse cx="27" cy="32" rx="22" ry="27" fill="#e6c79f" stroke="#aa866f" strokeWidth="3" />
    <ellipse cx="27" cy="32" rx="16" ry="21" fill="#bdd1cb" />
    <path d="m15 37 24-22m-18 29 18-16" fill="none" stroke="#f6ecd9" strokeWidth="3.1" />
    <path d="M-2 65h57v8H-2Z" fill="#c6a07d" stroke="#aa816b" strokeWidth="1.7" />
    <path d="M3 72v17m47-17v17" stroke="#ab8a70" strokeWidth="2.5" />
    <path d="M2 64V53h8v11m32 1V49h8v16" fill="#93b4a6" stroke="#779c8e" strokeWidth="1.4" />
    <path d="M4 49h4m36-3h3m-44 15h6m34-3h7" stroke="#f7ead0" strokeWidth="1.8" />
    <path d="M12 82V69q0-9 13-9h4q13 0 13 9v13Z" fill={seat} stroke="#916c82" strokeWidth="2" />
    <path d="M7 80h40l-3 8H10Zm20 8v12m-12 1h24" fill={seat} stroke="#916c82" strokeWidth="2.8" />
    <path d="M16 74h22m-25 8h29" stroke="#e9bbc7" strokeWidth="1.6" opacity=".82" />
  </g>
}

function ScissorsCrest() {
  return <g transform="translate(186 82)">
    <path d="M-52 4q0-21 18-30v-9q13-10 34-10t34 10v9Q52-17 52 4T35 31v10q-15 10-35 10t-35-10V31Q-52 25-52 4Z"
      fill="#f2ddb7" stroke="#a47878" strokeWidth="3.1" />
    <path d="M-46 4q0-21 20-28l1-9q25-10 50 0l1 9q20 7 20 28T27 27l-1 9q-26 11-52 0l-1-9Q-46 24-46 4Z"
      fill="none" stroke="#d7ab89" strokeWidth="1.7" />
    <g transform="translate(0 -1) rotate(-13)" strokeLinejoin="round">
      <path d="M-5 8-21-31q7 0 14 9l16 23 9 7-3 9Z" fill="#acc2bc" stroke="#7f9999" strokeWidth="1.8" />
      <path d="M5 8 21-31q-7 0-14 9L-9 1l-9 7 3 9Z" fill="#d0d8c5" stroke="#819a98" strokeWidth="1.8" />
      <path d="M-1 5 13 25m-12-20-14 20" fill="none" stroke="#a36983" strokeWidth="5.6" />
      <circle cx="-16" cy="24" r="9" fill="#f2d8b4" stroke="#a36983" strokeWidth="5" />
      <circle cx="16" cy="24" r="9" fill="#f2d8b4" stroke="#a36983" strokeWidth="5" />
      <circle r="3.6" fill="#a18070" />
    </g>
    <path d="M-36-8v10m-5-5h10m67 12v10m-5-5h10" stroke="#c79c76" strokeWidth="2" />
  </g>
}

export function SalonStorefront({ x, y, scale }: { x: number; y: number; scale: number }) {
  const id = useId()
  return <g data-storefront="salon" transform={`translate(${x} ${y}) scale(${scale})`} strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id={`${id}-glass`} x2="0" y2="1"><stop stopColor="#f6e7c7" /><stop offset="1" stopColor="#d2b092" /></linearGradient>
      <linearGradient id={`${id}-front`} x2="0" y2="1"><stop stopColor="#efd4ca" /><stop offset="1" stopColor="#d8a7ad" /></linearGradient>
      <clipPath id={`${id}-display`}><rect x="162" y="207" width="160" height="113" rx="10" /></clipPath>
      <clipPath id={`${id}-pole`}><rect x="23" y="233" width="23" height="68" rx="9" /></clipPath>
    </defs>
    <ellipse cx="179" cy="361" rx="190" ry="14" fill="#68745d" opacity=".23" />
    <path d="M315 151 383 132v196l-67 26Z" fill="#bc879a" stroke="#9b7184" strokeWidth="2.6" />
    <path d="m319 205 63-20v-20l-63 22zm3 133 59-21v11l-59 24Z" fill="#ac788e" />
    <path d="m330 229 35-13v71l-35 13Z" fill="#bad0c4" stroke="#a27b89" strokeWidth="3" />
    <path d="M346 223v71m-11-25 22-23" fill="none" stroke="#ecdcca" strokeWidth="2.4" />
    <path d="M14 352V159q0-17 19-17h288v210Z" fill={`url(#${id}-front)`} stroke="#a17887" strokeWidth="2.8" />
    <path d="M25 350v-23m288 23v-20M26 338h276" stroke="#b78393" strokeWidth="3.8" opacity=".64" />
    <path d="M20 154 32 128h101q4-26 24-35h59q18 10 25 35h86l33-13 29 14-56 34Z" fill="#ae7a92" stroke="#8f627f" strokeWidth="2.8" />
    <path d="M16 157q3-21 21-23h101q7-32 48-32t50 32h80q18 0 20 22v22H16Z" fill="#c18ba1" stroke="#956780" strokeWidth="3" />
    <path d="M24 155q5-15 17-15h103m86 0h92" fill="none" stroke="#edd0c2" strokeWidth="2.2" opacity=".8" />
    <ScissorsCrest />
    <rect x="22" y="153" width="312" height="43" rx="10" fill="#8f5e79" stroke="#7e546d" strokeWidth="2.8" />
    <rect x="29" y="159" width="298" height="31" rx="6" fill="none" stroke="#cfab9b" strokeWidth="1.5" />
    <text x="180" y="183" textAnchor="middle" fontSize="25" fontFamily="Georgia, serif" fontWeight="bold"
      letterSpacing="3.4" fill="#fff0d1">HAIR SALON</text>
    <path d="M41 173h32m212 0h28" stroke="#e7c19f" strokeWidth="1.5" />
    <circle cx="76" cy="173" r="2.3" fill="#efd1a5" /><circle cx="282" cy="173" r="2.3" fill="#efd1a5" />
    <path d="M59 348V218q0-14 15-14h40q15 0 15 14v130Z" fill="#9c6885" stroke="#886079" strokeWidth="3" />
    <rect x="67" y="214" width="54" height="97" rx="8" fill="#bdd1c5" stroke="#ab8191" strokeWidth="2.5" />
    <path d="M74 265l36-44m-32 58 36-42M94 216v92m-25-46h49" fill="none" stroke="#f4e4ca" strokeWidth="2.1" opacity=".83" />
    <path d="M69 322h48v19H69Z" fill="#b17e97" stroke="#865b78" strokeWidth="1.6" />
    <path d="M110 270v17" stroke="#e9c28b" strokeWidth="4.3" />
    <path d="M54 346h79l10 11H44Z" fill="#c8a38a" stroke="#a88475" strokeWidth="2" />
    <path d="M46 245h10m-10 50h10" stroke="#aa7c87" strokeWidth="3" />
    <rect x="23" y="233" width="23" height="68" rx="9" fill="#f3debf" stroke="#ad7c84" strokeWidth="2.4" />
    <path d="m18 248 33-18m-33 40 33-18m-33 40 33-18m-33 40 33-18" clipPath={`url(#${id}-pole)`}
      fill="none" stroke="#c58299" strokeWidth="8" />
    <ellipse cx="34" cy="233" rx="13" ry="4" fill="#e1b598" stroke="#a57680" strokeWidth="1.7" />
    <ellipse cx="34" cy="300" rx="13" ry="4" fill="#e1b598" stroke="#a57680" strokeWidth="1.7" />
    <rect x="154" y="199" width="176" height="130" rx="15" fill="#a06f88" stroke="#895b78" strokeWidth="2.8" />
    <g clipPath={`url(#${id}-display)`}>
      <rect x="162" y="207" width="160" height="113" fill={`url(#${id}-glass)`} />
      <path d="M162 284h160v36H162Z" fill="#d1a99b" />
      <path d="M162 304h160m-153 7h145" stroke="#b88781" strokeWidth="2" opacity=".67" />
      <StylingStation x={175} seat="#b5829c" />
      <StylingStation x={250} seat="#b9879f" />
      <path d="m173 257 37-43m69 58 35-43m-11 46 13-14" fill="none" stroke="#fff5df" strokeWidth="3.4" opacity=".33" />
    </g>
    <path d="M241 205v118" stroke="#a5758b" strokeWidth="4" />
    <path d="M151 321h182v11H151Z" fill="#deb2a4" stroke="#a47788" strokeWidth="2.5" />
    <path d="M157 326h170" stroke="#f5d8bf" strokeWidth="2" />
    <g transform="translate(310 345)">
      <path d="M-17 2q-7-15 3-25 7 5 11 13 2-17 11-19 12 8 8 26 9-7 15-2 0 12-23 15Z" fill="#92aa84" />
      <path d="M-18 2h43l-5 17h-33Z" fill="#c79680" stroke="#9f796e" strokeWidth="1.8" />
      <g transform="translate(5 -21) scale(.64)"><GardenFlower petal="#e6adbc" /></g>
    </g>
  </g>
}
