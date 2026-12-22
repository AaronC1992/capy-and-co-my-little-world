import { useId } from 'react'
import type { OutsideConditions } from '../game/weather'
import { BakeryCafe } from './ShopScenes'
import { BakeryAwning } from './ShopTrim'
import { ShopPastry } from './CapyShopArt'
import { RoomWindow, WallPanels, WoodFloor } from './RoomMillwork'

export const TREATS = {
  croissant: 'Butter croissant', tart: 'Berry tart', honey: 'Honey biscuit', roll: 'Cinnamon swirl',
  strawberry: 'Strawberry doughnut', chocolate: 'Chocolate doughnut', muffin: 'Blueberry muffin',
  bun: 'Bunny bun', cake: 'Strawberry shortcake', pretzel: 'Soft pretzel', macaron: 'Pistachio macaron',
  sandwich: 'Cucumber sandwich', pie: 'Cherry hand pie', marshmallow: 'Toasted mochi',
  cloud: 'Blueberry cloud cake', paw: 'Paw-print cookie', honeycomb: 'Golden honeycomb cake',
} as const

export type Treat = keyof typeof TREATS
export type Mark = 'pear' | 'moon' | 'clover'

export function BakeryMark({ mark }: { mark: Mark }) {
  switch (mark) {
    case 'pear': return <>
      <path d="M-4-13q4-5 9 0C8-4 17-1 16 7q0 10-16 10-16 0-15-10c0-8 8-11 11-20Z" fill="#dbba71" stroke="#957945" />
      <path d="M0-14q1-8 8-10m-7 8q7-9 13-4-4 7-13 4Z" fill="#91a97b" stroke="#67815c" />
      <path d="M-7 2q-4 6 0 10" fill="none" stroke="#f9e5ad" />
    </>
    case 'moon': return <path d="M7-17Q-6-1 11 10q3 1 8 0-7 10-20 8-14-2-16-15-3-16 17-22Z" fill="#e3c98a" stroke="#ac8454" />
    case 'clover': return <>
      <path d="M-1 15q-14-5-15-11-3-6 5-8-4-8 2-11 5-3 10 3 5-6 10-3 6 3 2 11 8 2 5 8-1 6-19 11Z" fill="#97b78c" stroke="#6c8e65" />
      <path d="M-1 4v17m0-12 8-6m-8 5-7-5" fill="none" stroke="#6c8e65" />
    </>
  }
}

export function SymbolArt({ mark }: { mark: Mark }) {
  return <svg viewBox="-28 -28 56 56" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><BakeryMark mark={mark} /></svg>
}

export function TreatArt({ kind }: { kind: Treat }) {
  return <svg viewBox="-37 -36 74 64" aria-hidden="true" stroke="#49332F" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy="20" rx="29" ry="5" fill="#693528" opacity=".12" stroke="none" />
    <ellipse cy="20" rx="21" ry="3" fill="#693528" opacity=".18" stroke="none" />
    {kind === 'croissant' || kind === 'tart' || kind === 'honey' ? <g transform="translate(0 -3) scale(.93)">
      <ShopPastry kind={kind === 'croissant' ? 0 : kind === 'tart' ? 1 : 2} />
    </g> : null}
    {kind === 'roll' && <>
      <path d="M-29-3q-1 18 8 20 22 8 42 0 8-3 8-18Z" fill="#c4673b" />
      <ellipse cy="-5" rx="29" ry="18" fill="#ffba59" />
      <path d="M17-7C4-23-24-14-20-3c3 12 35 11 34 0-2-6-17-8-19-2-1 3 6 4 9 1" fill="none" stroke="#994b30" strokeWidth="3.4" />
      <path d="M-22 8q5-7 11 1t10 0 10 1 12-5" fill="none" stroke="#fff0d8" strokeWidth="3" />
    </>}
    {(kind === 'strawberry' || kind === 'chocolate') && <>
      <path d="M-30 2q0-24 30-27Q30-22 30 2T0 21-30 2ZM-10-2q0 7 10 7t10-7Q8-8 0-8t-10 6Z" fill="#ffb153" fillRule="evenodd" />
      <path d="M-29-4q2-20 29-21 26 1 29 21l-4 6-8-3-5 3-3-8Q0-13-9-6l-3 9-6-2-5 3Z" fill={kind === 'strawberry' ? '#E85D78' : '#75412d'} />
      <path d="M-22-12q6-8 16-9m16 1 6 3" fill="none" stroke="#fff5e4" opacity=".72" strokeWidth="2.8" />
      <path d="m-18-9 4-4m9-5 3 2m11 1 3-3m6 7 5 2m-40 5 3 2" fill="none" stroke={kind === 'strawberry' ? '#fff3a8' : '#ffc4e6'} strokeWidth="2.8" />
    </>}
    {kind === 'muffin' && <>
      <path d="m-25-1 7 20q18 7 36 0l7-20Z" fill="#9969c3" />
      <path d="m-15 4 4 14M-2 6v15m14-17-3 16" fill="none" stroke="#f1d6ff" />
      <path d="M-27 1q-6-10 5-14 1-12 11-10 10-10 21-2 10-3 15 9 11 5 5 17-28 9-57 0Z" fill="#ffb95d" />
      <path d="m-18-10 3-3m8 8h2m7-15 3 2m10 7 4 1m3 9h2" stroke="#534987" strokeWidth="4" />
    </>}
    {kind === 'bun' && <>
      <path d="M-17-7q-13-13-6-23 6-7 17 18m16 3q7-27 16-23 10 7-4 26" fill="#ffcd77" />
      <path d="M-28 4q0-17 28-17T28 4q0 17-28 17T-28 4Z" fill="#ffbb61" />
      <path d="m-19-24 6 10m34-11-5 10" stroke="#f48572" strokeWidth="4" />
      <path d="M-20-3q4-5 13-5" fill="none" stroke="#ffeab0" strokeWidth="3" />
      <path d="M-10 4v1m20-1v1M-3 10q3 4 6 0" fill="none" strokeWidth="2.8" />
      <path d="M-18 10h2m33 0h2" stroke="#f16c75" strokeWidth="3" />
    </>}
    {(kind === 'cake' || kind === 'cloud' || kind === 'honeycomb') && <>
      <path d="m-30 4 44-28 17 20v16Q2 28-30 16Z" fill={kind === 'honeycomb' ? '#ff9e32' : '#ffcc80'} />
      <path d="m-30 4 44-28 17 20Q4 15-30 4Z" fill={kind === 'cloud' ? '#c6a8ff' : kind === 'honeycomb' ? '#f2d58c' : '#fff0dd'} />
      <path d="M-29 10q29 11 59-8" fill="none" stroke={kind === 'cloud' ? '#9462bf' : kind === 'honeycomb' ? '#b97744' : '#E85D78'} strokeWidth="3.7" />
      {kind === 'cloud' ? <g fill="#7066ac"><circle cx="4" cy="-11" r="5" /><circle cx="13" cy="-8" r="5" /><circle cx="14" cy="-17" r="4" /></g>
        : kind === 'honeycomb' ? <path d="m10-20 6-3 6 3v7l-6 4-6-4Zm-11 7 6-4 6 4v7L5-2-1-6Z" fill="#d99d53" stroke="#a77843" />
          : <><path d="M5-10Q-3-21 6-22l4 2q9-4 11 4-1 7-12 11Z" fill="#f2455b" /><path d="M9-20q2-6 7-6m-9 12 1 2m6-3 1 2" fill="none" stroke="#f3d2a5" /></>}
    </>}
    {kind === 'pretzel' && <>
      <path d="M-18 13c-24-2-15-37 1-34 13 1 17 30 34 34 21 5 19-28 7-33-10-4-17 8-31 25-5 6-8 7-15 5" fill="none" stroke="#49332F" strokeWidth="12" />
      <path d="M-18 13c-24-2-15-37 1-34 13 1 17 30 34 34 21 5 19-28 7-33-10-4-17 8-31 25-5 6-8 7-15 5" fill="none" stroke="#e79142" strokeWidth="8" />
      <path d="m-25-11 2 2m10-5 2 1m17 22 2 2m16-23 2 2m-4 18 2-1" stroke="#fff0d5" strokeWidth="2.5" />
    </>}
    {kind === 'macaron' && <>
      <path d="M-29 2q0 20 30 19 28 0 29-19Z" fill="#6cb777" stroke="#49332F" />
      <path d="M-30-1q-1 5 3 8l7-1 6 4 8-2 7 3 6-3 8 1 6-4 7 1 3-4Z" fill="#fbebce" />
      <path d="M-30-1q0-21 30-21T30-1Q0 9-30-1Z" fill="#98d572" stroke="#49332F" />
      <path d="M-20-8q7-8 18-8m8 0h4" fill="none" stroke="#e2e5be" />
    </>}
    {kind === 'sandwich' && <>
      <path d="m-29 6 14-22 45 22v9L1 23-28 17Z" fill="#c48e69" />
      <path d="m-29 5 15-22L30 5 1 13Z" fill="#f6deac" />
      <path d="m-28 10 7 4 6-1 6 4 6-1 4 4 6-5 7 1 5-4 6 1 3-4" fill="none" stroke="#56b364" strokeWidth="3.2" />
      <path d="M-13-10h2m8 4h2m-10 9h2m20 1h2" stroke="#d5ae87" />
    </>}
    {kind === 'pie' && <>
      <path d="M-29 12q-4-22 10-30 18-12 39 1 10 7 9 29-25 13-58 0Z" fill="#ffad58" />
      <path d="M-27 11q26 13 54 0m-48 2 2-4m5 8 1-4m6 7v-5m8 6 1-5m6 4 1-5m7 3 1-4" fill="none" stroke="#a87556" />
      <path d="m-8-6 3 5m4-9 3 6m4-4 4 5" stroke="#993746" strokeWidth="2.6" />
    </>}
    {kind === 'marshmallow' && <>
      <path d="m-19 21 39-41" stroke="#a6886e" strokeWidth="4" />
      <rect x="-16" y="-23" width="35" height="41" rx="15" transform="rotate(28 2 0)" fill="#ffe1c4" />
      <path d="M-10-6q2-12 17-9m-10 24 6 2" fill="none" stroke="#c89670" strokeWidth="3.5" />
    </>}
    {kind === 'paw' && <>
      <path d="M-24 19q-10-6-5-17-6-8 2-17 6-5 11 1-2-12 8-14 8 0 9 9 4-12 11-10 8 2 6 13 8-5 13 4 3 7-2 15 4 10-6 16-25 5-47 0Z" fill="#ffc372" />
      <path d="M-14 12q-3-9 6-10 7-13 13 0 9 1 10 8-1 6-10 5-9-3-15 1Z" fill="#944932" />
      <path d="m-18-4 1-3m10-4 1-4m11 3 2-4m10 10 2-4" stroke="#944932" strokeWidth="4" />
    </>}
  </svg>
}

function BakeryShelf({ x }: { x: number }) {
  const id = useId()
  return <g transform={`translate(${x} 0)`} stroke="#49332F" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#e7af89" /><stop offset=".32" stopColor="#ffe2b1" /><stop offset="1" stopColor="#FFF1D6" />
      </linearGradient>
    </defs>
    <g fill="#623330" stroke="none">
      <ellipse cx="233" cy="563" rx="238" ry="18" opacity=".12" />
      <ellipse cx="233" cy="559" rx="214" ry="10" opacity=".18" />
      <rect x="23" y="171" width="442" height="391" rx="22" opacity=".13" />
    </g>
    <rect x="14" y="161" width="441" height="398" rx="21" fill="#E85D78" />
    <rect x="22" y="169" width="425" height="380" rx="14" fill="#FFF1D6" stroke="#ae4550" />
    {[269, 369, 469].map(y => <g key={y} transform={`translate(0 ${y})`}>
      <rect x="35" y="-76" width="399" height="87" rx="6" fill={`url(#${id})`} stroke="#b77059" strokeWidth="2" />
      <path d="M36-8h397l15 20H21Z" fill="#ffe6bd" stroke="#c28163" strokeWidth="2" />
      <path d="M37-6h395" stroke="#fff9e9" />
      <rect x="18" y="10" width="433" height="14" rx="7" fill="#FFF1D6" />
      <path d="M29 15h411" stroke="#fff" strokeWidth="4" />
      <path d="M32 21h404" stroke="#ff9a8d" strokeWidth="2" />
    </g>)}
    {[38,249].map(left => <g key={left} transform={`translate(${left} 501)`}>
      <rect y="4" width="182" height="38" rx="13" fill="#bc5358" stroke="none" />
      <rect width="182" height="38" rx="13" fill="#ff9ca2" />
      <path d="M9 12q1-5 7-5h145" fill="none" stroke="#ffd8c7" />
      <rect x="70" y="13" width="42" height="13" rx="6.5" fill="#ffcb5a" strokeWidth="2.5" />
      <path d="M77 17h25" stroke="#fff5bc" />
    </g>)}
    <BakeryAwning x={8} y={155} width={453} height={32} stripes={13} inset={8} />
  </g>
}

export function BakeryShopArt({ outside, unlocked }: { outside: OutsideConditions; unlocked: boolean }) {
  const id = useId()
  return <svg className="bakery-art" viewBox="0 0 2020 720" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-wall`} x2="0" y2="1"><stop stopColor="#fff3de" /><stop offset="1" stopColor="#ffa9a8" /></linearGradient>
      <linearGradient id={`${id}-nook`} x2="0" y2="1"><stop stopColor="#456c65" /><stop offset="1" stopColor="#203f42" /></linearGradient>
      <linearGradient id={`${id}-berry`} x2="0" y2="1"><stop stopColor="#ffabb2" /><stop offset="1" stopColor="#E85D78" /></linearGradient>
      <pattern id={`${id}-paper`} width="84" height="80" patternUnits="userSpaceOnUse">
        <path d="M18 14q-10-7-10 2 0 6 10 12 10-6 10-12 0-9-10-2ZM60 54q-10-7-10 2 0 6 10 12 10-6 10-12 0-9-10-2Z" fill="#E85D78" opacity=".15" />
      </pattern>
      <clipPath id={`${id}-opening`}><path d="M1108 523V268q0-122 155-122t157 122v255Z" /></clipPath>
    </defs>
    <rect width="2020" height="720" fill={`url(#${id}-wall)`} />
    <rect width="2020" height="522" fill={`url(#${id}-paper)`} />
    <path d="M0 62h2020v14H0Z" fill="#c64c66" /><path d="M0 65h2020" stroke="#ffcfb3" strokeWidth="4" />
    <g transform="scale(1 1.385)">
      <WallPanels width={2020} top={333} base={389} panel="#d96973" inset="#ffb59f" trim="#955053" />
      <WoodFloor width={2020} top={389} light="#efd5aa" shade="#c8a180" seam="#b4876e" />
      <RoomWindow x={215} y={58} width={635} height={107} outside={outside} arch panes={5} trim="#b45f51" />
    </g>
    <BakeryShelf x={51} /><BakeryShelf x={532} />
    <g data-world-item="bakery-lamps" data-world-label="Bakery pendant lamps" stroke="#49332F" strokeWidth="2.5">
      {[550, 972].map(x => <g key={x} transform={`translate(${x} 0)`}>
        <path d="M0 65v44" strokeWidth="4" /><path d="M-8 108H8l22 29h-60Z" fill="#E85D78" />
        <path d="M-17 124h34" stroke="#ffbb9c" /><ellipse cy="137" rx="29" ry="6" fill="#fff3b8" />
        <path d="M-23 143h46l19 43h-84Z" fill="#f6dcac" stroke="none" opacity=".19" />
      </g>)}
    </g>
    <path d="M1096 544V280q0-146 180-148 181 2 181 148v264Z" fill="#822b43" opacity=".14" />
    <g fill="#FFF1D6" stroke="#49332F" strokeWidth="3">
      <path d="M1084 555V268q0-146 180-148 181 2 181 148v287Z" />
      <path d="M1098 535V269q0-134 166-135 165 1 165 135v266Z" fill={`url(#${id}-berry)`} />
      <path d="M1108 528V268q0-122 155-122t157 122v260Z" fill={`url(#${id}-nook)`} />
    </g>
    <g clipPath={`url(#${id}-opening)`}>
      <path d="M1135 509V298q0-93 128-94 128 1 128 94v211Z" fill="#557b70" stroke="#8fa28a" strokeWidth="5" />
      <path d="M1185 515V330q0-65 79-66 79 1 79 66v185Z" fill="#314e51" stroke="#b3a787" strokeWidth="4" />
      <path d="M1136 525h253l-51-73h-150Zm12-17h229m-219-18h205m-191-19h179" fill="#bb9275" stroke="#789086" strokeWidth="2" />
      <path d="M1253 220h22v14h-22Z" fill="#f2cd91" /><ellipse cx="1264" cy="237" rx="45" ry="16" fill="#f4d376" opacity=".25" />
      <g className="bakery-sliding-wall" data-open={unlocked}>
        <path d="M1108 527V268q0-122 155-122t157 122v259Z" fill={`url(#${id}-berry)`} stroke="#49332F" strokeWidth="4" />
        <path d="M1124 510V276q0-109 139-108 139-1 139 108v234Z" fill="#ffb1ab" stroke="#b13a58" strokeWidth="3" />
        <rect x="1141" y="372" width="245" height="112" rx="23" fill="#E85D78" stroke="#a03550" strokeWidth="3" />
        <rect x="1151" y="382" width="225" height="92" rx="17" fill="none" stroke="#ffddba" strokeWidth="3" strokeDasharray="6 6" />
        <path d="M1181 426h41m85 0h41" stroke="#ffd5a8" strokeWidth="5" strokeLinecap="round" />
        <path d="M1264 408c-34-30-48 16 0 42 48-26 34-72 0-42Z" fill="#FFF1D6" stroke="#783840" strokeWidth="3" />
        <g transform="translate(1263 272)" stroke="#743d31" strokeWidth="2">
          <ellipse rx="89" ry="74" fill="#ffcf77" /><ellipse rx="80" ry="65" fill="#FFF1D6" />
          <path d="M-50 17q21-63 56-24 24-40 54 24Z" fill="#7cbe81" /><path d="M-60 23q64-14 120-3l-12 24h-94Z" fill="#cc864f" />
          <g transform="scale(1.55) translate(0 -7)"><BakeryMark mark="pear" /></g>
          <path d="m-65-28 2-5 3 5 5 2-5 2-3 5-2-5-5-2Zm107-7 2-6 3 6 5 2-5 3-3 5-2-5-5-3Z" fill="#fbad31" stroke="none" />
        </g>
      </g>
    </g>
    <path d="M1084 527h361l12 18h-386Z" fill="#e3bc96" stroke="#49332F" strokeWidth="3" />
    <BakeryCafe outside={outside} />
    <g transform="translate(1000 0)" data-world-item="bakery-counter" data-world-label="Sage bakery counter" stroke="#49332F" strokeWidth="3">
      <path d="M591 545 643 508h277l55 37-16 26H608Z" fill="#ffe5ad" />
      <path d="M629 609h18v18h-18Zm285 0h18v18h-18Z" fill="#b76445" />
      <path d="M609 557h346v57q-172 20-346 0Z" fill={`url(#${id}-berry)`} />
      <rect x="591" y="544" width="383" height="20" rx="8" fill="#FFF1D6" />
      <path d="M607 551h348" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <rect x="626" y="575" width="312" height="29" rx="14" fill="#a9d3ac" />
      <path d="M645 586h103m69 0h103" stroke="#FFF1D6" strokeWidth="4" strokeLinecap="round" />
      <path d="M782 581c-23-21-41 6 0 26 41-20 23-47 0-26Z" fill="#E85D78" strokeWidth="2.5" />
    </g>
    <g data-world-item="bakery-rug" data-world-label="Bakery floor runner">
      <path d="M520 643q267-26 506 0l23 45q-275 26-554 0Z" fill="#d45271" stroke="#762941" strokeWidth="2.5" />
      <path d="M528 651q261-23 490 0l16 30q-258 26-523-1Z" fill="none" stroke="#ffe7ca" strokeDasharray="4 6" strokeWidth="3" />
      <path d="m739 659 23 13 25-14 27 10 28-11m-270 9 45-1m300 7h44" fill="none" stroke="#ffc6af" strokeWidth="4" strokeLinecap="round" />
    </g>
  </svg>
}

export function PantryArt({ dark, dialOpen, honeyOpen }: { dark: boolean; dialOpen: boolean; honeyOpen: boolean }) {
  const id = useId()
  return <svg className="bakery-art" viewBox="0 0 1520 720" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-pantry`} x2="0" y2="1"><stop stopColor={dark ? '#52686d' : '#7eaba1'} /><stop offset="1" stopColor={dark ? '#4d6c69' : '#94b3a2'} /></linearGradient>
      <radialGradient id={`${id}-lamp`}><stop stopColor="#ffe7a9" stopOpacity=".75" /><stop offset="1" stopColor="#ffe7a9" stopOpacity="0" /></radialGradient>
      <pattern id={`${id}-stars`} width="90" height="75" patternUnits="userSpaceOnUse"><path d="M24 26v12m-6-6h12m35 16v8m-4-4h8" fill="none" stroke={dark ? '#efcc8e' : '#d2ddaf'} strokeWidth="2" opacity=".42" /></pattern>
    </defs>
    <rect width="1520" height="720" fill={`url(#${id}-pantry)`} />
    <rect x="0" y="57" width="1520" height="485" fill={`url(#${id}-stars)`} />
    <g transform="scale(1 1.385)">
      <WallPanels top={337} base={389} panel="#7d9183" inset="#96ad94" trim="#637e76" />
      <WoodFloor top={389} light={dark ? '#b89580' : '#dfbd97'} shade={dark ? '#86776f' : '#ba967a'} seam="#977968" />
    </g>
    <path d="M0 64h1520v13H0Z" fill="#6a8880" /><path d="M0 66h1520" stroke="#b4c2a5" strokeWidth="3" />
    <g stroke="#49332F" strokeWidth="3" strokeLinejoin="round">
      <g fill="#49332F" opacity=".18" stroke="none">
        <ellipse cx="266" cy="541" rx="227" ry="14" />
        <ellipse cx="783" cy="553" rx="248" ry="15" />
        <ellipse cx="1254" cy="562" rx="203" ry="13" />
      </g>
      <path d="M50 500V174q0-61 53-61h337q44 3 44 61v326Z" fill="#E85D78" />
      <path d="M73 471V182q0-42 37-42h317q35 0 35 41v290Z" fill={dark ? '#b48a85' : '#ffe1b4'} />
      {[281,384,469].map(y => <g key={y} transform={`translate(0 ${y})`}>
        <rect x="78" y="5" width="378" height="14" rx="7" fill="#713343" opacity=".22" stroke="none" />
        <path d="M87-18h360l8 23H79Z" fill="#ffce97" stroke="#c88969" strokeWidth="2" />
        <rect x="76" width="382" height="13" rx="6.5" fill="#FFF1D6" />
      </g>)}
      <rect x="74" y="488" width="387" height="53" rx="11" fill="#ffad9c" />
      <path d="M549 553V358q14-54 237-54 204 0 223 54v195Z" fill="#ba4b60" />
      <path d="M568 528V370q11-39 216-39 194 0 206 40v157Z" fill="#ffc6ad" />
      {[439,530].map(y => <rect key={y} x="565" y={y} width="430" height="16" rx="8" fill="#FFF1D6" />)}
      <path d="M1063 562V230q0-83 186-83 188 0 188 83v332Z" fill="#E85D78" />
      <path d="M1084 546V246q0-79 163-79 169 0 169 79v300Z" fill="#ffc6ad" />
      <path d="M1110 293q0-89 138-89 138 0 138 89v142h-276Z" fill="#39595e" />
      <path d="M1126 424V293q0-73 122-73t122 73v131" fill="none" stroke="#8bc8af" strokeDasharray="5 8" />
      <rect x="1102" y="435" width="292" height="14" rx="7" fill="#FFF1D6" />
      <rect x="1126" y="468" width="251" height="61" rx="15" fill={honeyOpen ? '#668374' : '#d15e69'} />
      <rect x="1136" y="479" width="231" height="39" rx="10" fill={honeyOpen ? '#edce97' : '#FFF1D6'} />
      {!honeyOpen && <rect x="1235" y="494" width="32" height="8" rx="4" fill="#ffbe45" />}
    </g>
    <g transform="translate(768 165)">
      <path d="M0-96v66" stroke="#6a6962" strokeWidth="5" />
      {!dark && <ellipse rx="210" ry="122" cy="32" fill={`url(#${id}-lamp)`} />}
      <path d="M-27-25h54l25 37H-53Z" fill={dark ? '#ad9180' : '#E85D78'} stroke="#49332F" strokeWidth="3" />
      <ellipse cy="12" rx="52" ry="10" fill={dark ? '#9f9587' : '#fce3ad'} stroke="#a9856d" strokeWidth="3" />
      <path d="M45-1 63 45" stroke="#e2c5a1" strokeWidth="2.5" /><circle cx="63" cy="46" r="5" fill="#d9a782" />
    </g>
    <g transform="translate(782 431)" stroke="#49332F" strokeWidth="2.8">
      <path d="M-127 3v-30q0-61 126-61 128 0 128 61V3Z" fill={dialOpen ? '#587868' : '#c05562'} />
      <path d="M-113-5v-22q0-49 112-49 114 0 114 49v22Z" fill={dialOpen ? '#769481' : '#e68478'} />
      {!dialOpen && <path d="M-90-31Q0-62 93-32M-98-14H98" fill="none" stroke="#e9c7a1" />}
    </g>
    <g data-world-item="pantry-rug" data-world-label="Pantry star rug">
      <path d="M533 617q250-27 477 1l29 56q-257 36-532 0Z" fill={dark ? '#85768b' : '#af617e'} stroke="#836a7e" strokeWidth="3" />
      <path d="M543 626q236-26 457 0l24 42q-250 31-497 0Z" fill="none" stroke="#e8bfa1" strokeDasharray="4 6" strokeWidth="2.7" />
      <path d="m776 629 9 17 20 2-15 13 4 17-18-9-19 10 4-18-15-13 20-2Z" fill="#e5be83" stroke="#977d81" strokeWidth="2.5" />
    </g>
  </svg>
}
