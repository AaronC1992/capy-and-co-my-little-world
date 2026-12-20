import { useId } from 'react'
import type { OutsideConditions } from '../game/weather'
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
  return <svg viewBox="-37 -36 74 64" aria-hidden="true" stroke="#9b7160" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy="20" rx="26" ry="4" fill="#67504c" opacity=".18" stroke="none" />
    {kind === 'croissant' || kind === 'tart' || kind === 'honey' ? <g transform="translate(0 -3) scale(.93)">
      <ShopPastry kind={kind === 'croissant' ? 0 : kind === 'tart' ? 1 : 2} />
    </g> : null}
    {kind === 'roll' && <>
      <path d="M-29-3q-1 18 8 20 22 8 42 0 8-3 8-18Z" fill="#bf8a63" />
      <ellipse cy="-5" rx="29" ry="18" fill="#e4b17d" />
      <path d="M17-7C4-23-24-14-20-3c3 12 35 11 34 0-2-6-17-8-19-2-1 3 6 4 9 1" fill="none" stroke="#ad7157" strokeWidth="3.4" />
      <path d="M-22 8q5-7 11 1t10 0 10 1 12-5" fill="none" stroke="#fff0d8" strokeWidth="3" />
    </>}
    {(kind === 'strawberry' || kind === 'chocolate') && <>
      <path d="M-30 2q0-24 30-27Q30-22 30 2T0 21-30 2ZM-10-2q0 7 10 7t10-7Q8-8 0-8t-10 6Z" fill="#dca46f" fillRule="evenodd" />
      <path d="M-29-4q2-20 29-21 26 1 29 21l-4 6-8-3-5 3-3-8Q0-13-9-6l-3 9-6-2-5 3Z" fill={kind === 'strawberry' ? '#dc9bac' : '#9d6e5e'} />
      <path d="m-18-9 4-4m9-5 3 2m11 1 3-3m6 7 5 2m-40 5 3 2" fill="none" stroke={kind === 'strawberry' ? '#f6dfab' : '#d1b5cc'} strokeWidth="2.8" />
    </>}
    {kind === 'muffin' && <>
      <path d="m-25-1 7 20q18 7 36 0l7-20Z" fill="#ad9db3" />
      <path d="m-15 4 4 14M-2 6v15m14-17-3 16" fill="none" stroke="#e4c9d3" />
      <path d="M-27 1q-6-10 5-14 1-12 11-10 10-10 21-2 10-3 15 9 11 5 5 17-28 9-57 0Z" fill="#dba675" />
      <path d="m-18-10 3-3m8 8h2m7-15 3 2m10 7 4 1m3 9h2" stroke="#736d99" strokeWidth="4" />
    </>}
    {kind === 'bun' && <>
      <path d="M-17-7q-13-13-6-23 6-7 17 18m16 3q7-27 16-23 10 7-4 26" fill="#edc08a" />
      <path d="M-28 4q0-17 28-17T28 4q0 17-28 17T-28 4Z" fill="#e6ad75" />
      <path d="M-19 4q1-7 9-9m-1 10h.1m21 0h.1M-2 12h4" fill="none" strokeWidth="3" />
      <path d="M-18 10h2m33 0h2" stroke="#e8978d" strokeWidth="3" />
    </>}
    {(kind === 'cake' || kind === 'cloud' || kind === 'honeycomb') && <>
      <path d="m-30 4 44-28 17 20v16Q2 28-30 16Z" fill={kind === 'honeycomb' ? '#dfa358' : '#e6b890'} />
      <path d="m-30 4 44-28 17 20Q4 15-30 4Z" fill={kind === 'cloud' ? '#c2b6d4' : kind === 'honeycomb' ? '#f2d58c' : '#fff0dd'} />
      <path d="M-29 10q29 11 59-8" fill="none" stroke={kind === 'cloud' ? '#ac9bc6' : kind === 'honeycomb' ? '#b97744' : '#ce8493'} strokeWidth="3.7" />
      {kind === 'cloud' ? <g fill="#8588ac"><circle cx="4" cy="-11" r="5" /><circle cx="13" cy="-8" r="5" /><circle cx="14" cy="-17" r="4" /></g>
        : kind === 'honeycomb' ? <path d="m10-20 6-3 6 3v7l-6 4-6-4Zm-11 7 6-4 6 4v7L5-2-1-6Z" fill="#d99d53" stroke="#a77843" />
          : <><path d="M5-10Q-3-21 6-22l4 2q9-4 11 4-1 7-12 11Z" fill="#c88087" /><path d="M9-20q2-6 7-6m-9 12 1 2m6-3 1 2" fill="none" stroke="#f3d2a5" /></>}
    </>}
    {kind === 'pretzel' && <>
      <path d="M-18 13c-24-2-15-37 1-34 13 1 17 30 34 34 21 5 19-28 7-33-10-4-17 8-31 25-5 6-8 7-15 5" fill="none" stroke="#956449" strokeWidth="12" />
      <path d="M-18 13c-24-2-15-37 1-34 13 1 17 30 34 34 21 5 19-28 7-33-10-4-17 8-31 25-5 6-8 7-15 5" fill="none" stroke="#d9a16e" strokeWidth="8" />
      <path d="m-25-11 2 2m10-5 2 1m17 22 2 2m16-23 2 2m-4 18 2-1" stroke="#fff0d5" strokeWidth="2.5" />
    </>}
    {kind === 'macaron' && <>
      <path d="M-29 2q0 20 30 19 28 0 29-19Z" fill="#9fb48e" stroke="#778a72" />
      <path d="M-30-1q-1 5 3 8l7-1 6 4 8-2 7 3 6-3 8 1 6-4 7 1 3-4Z" fill="#fbebce" />
      <path d="M-30-1q0-21 30-21T30-1Q0 9-30-1Z" fill="#aabe95" stroke="#778a72" />
      <path d="M-20-8q7-8 18-8m8 0h4" fill="none" stroke="#e2e5be" />
    </>}
    {kind === 'sandwich' && <>
      <path d="m-29 6 14-22 45 22v9L1 23-28 17Z" fill="#c48e69" />
      <path d="m-29 5 15-22L30 5 1 13Z" fill="#f6deac" />
      <path d="m-28 10 7 4 6-1 6 4 6-1 4 4 6-5 7 1 5-4 6 1 3-4" fill="none" stroke="#80a77d" strokeWidth="3.2" />
      <path d="M-13-10h2m8 4h2m-10 9h2m20 1h2" stroke="#d5ae87" />
    </>}
    {kind === 'pie' && <>
      <path d="M-29 12q-4-22 10-30 18-12 39 1 10 7 9 29-25 13-58 0Z" fill="#dba577" />
      <path d="M-27 11q26 13 54 0m-48 2 2-4m5 8 1-4m6 7v-5m8 6 1-5m6 4 1-5m7 3 1-4" fill="none" stroke="#a87556" />
      <path d="m-8-6 3 5m4-9 3 6m4-4 4 5" stroke="#a46265" strokeWidth="2.6" />
    </>}
    {kind === 'marshmallow' && <>
      <path d="m-19 21 39-41" stroke="#a6886e" strokeWidth="4" />
      <rect x="-16" y="-23" width="35" height="41" rx="15" transform="rotate(28 2 0)" fill="#f2d6bf" />
      <path d="M-10-6q2-12 17-9m-10 24 6 2" fill="none" stroke="#c89670" strokeWidth="3.5" />
    </>}
    {kind === 'paw' && <>
      <path d="M-24 19q-10-6-5-17-6-8 2-17 6-5 11 1-2-12 8-14 8 0 9 9 4-12 11-10 8 2 6 13 8-5 13 4 3 7-2 15 4 10-6 16-25 5-47 0Z" fill="#e3b780" />
      <path d="M-14 12q-3-9 6-10 7-13 13 0 9 1 10 8-1 6-10 5-9-3-15 1Z" fill="#b78667" />
      <path d="m-18-4 1-3m10-4 1-4m11 3 2-4m10 10 2-4" stroke="#b78667" strokeWidth="4" />
    </>}
  </svg>
}

function BakeryShelf({ x, finish }: { x: number; finish: 'rose' | 'sage' }) {
  const trim = finish === 'rose' ? '#b78479' : '#8ba496'
  const light = finish === 'rose' ? '#d8a99e' : '#c0cbb0'
  return <g transform={`translate(${x} 0)`} stroke="#9e7667" strokeWidth="3" strokeLinejoin="round">
    <ellipse cx="236" cy="572" rx="239" ry="22" fill="#8f6a58" opacity=".16" stroke="none" />
    <path d="M14 559V164q64-28 430 0l14 395Z" fill={light} />
    <path d="M37 533V177h398v356Z" fill="#ad8779" />
    <path d="M51 507V187h368v320Z" fill={finish === 'rose' ? '#c59b8e' : '#9da797'} />
    <path d="M75 193v319m93-319v319m92-319v319m93-319v319" fill="none" stroke="#f5d7b6" strokeWidth="1.6" opacity=".44" />
    {[269, 369, 469].map(y => <g key={y} transform={`translate(0 ${y})`}>
      <path d="M34 0h402l15 11H21Z" fill="#e9bc8d" /><path d="M24 11h424v12H24Z" fill={trim} />
      <path d="M38 15h394m-350-8h42m95 0h21m102 0h29" fill="none" stroke="#f1d2aa" strokeWidth="2" opacity=".7" />
    </g>)}
    <path d="M22 491h427v68H22Z" fill={light} />
    <rect x="39" y="504" width="181" height="38" rx="10" fill={trim} /><rect x="250" y="504" width="181" height="38" rx="10" fill={trim} />
    <path d="M113 516h34m174 0h35M28 555h415" fill="none" stroke="#f2d9ad" strokeWidth="3.5" />
    <path d="M8 159h453l-11 25H18Z" fill={trim} />
    <path d="M13 151h440l8 8H8Z" fill="#f2cca3" />
    {[29, 441].map(post => <path key={post} d={`M${post} 188v293`} stroke="#ffe4c3" opacity=".57" strokeWidth="2" />)}
  </g>
}

export function BakeryShopArt({ outside, unlocked }: { outside: OutsideConditions; unlocked: boolean }) {
  const id = useId()
  return <svg className="bakery-art" viewBox="0 0 1520 720" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-wall`} x2="0" y2="1"><stop stopColor="#f5e4ce" /><stop offset="1" stopColor="#ddab9b" /></linearGradient>
      <linearGradient id={`${id}-nook`} x2="0" y2="1"><stop stopColor="#456c65" /><stop offset="1" stopColor="#203f42" /></linearGradient>
      <linearGradient id={`${id}-teal`} x2="0" y2="1"><stop stopColor="#adc5ad" /><stop offset="1" stopColor="#779b8e" /></linearGradient>
      <pattern id={`${id}-paper`} width="58" height="62" patternUnits="userSpaceOnUse"><path d="M27 31q-9-5 0-9 9 4 0 9Zm0 0v5m0-5q-12 2-13-5m13 5q12 2 13-5" fill="none" stroke="#b48377" strokeWidth="1.6" opacity=".5" /></pattern>
      <clipPath id={`${id}-opening`}><path d="M1108 523V268q0-122 155-122t157 122v255Z" /></clipPath>
    </defs>
    <rect width="1520" height="720" fill={`url(#${id}-wall)`} />
    <rect width="1520" height="522" fill={`url(#${id}-paper)`} />
    <path d="M0 62h1520v14H0Z" fill="#c89786" /><path d="M0 65h1520" stroke="#f7d9b4" strokeWidth="4" />
    <g transform="scale(1 1.385)">
      <WallPanels top={333} base={389} panel="#c1977c" inset="#e7bc9e" trim="#ad806c" />
      <WoodFloor top={389} light="#efd5aa" shade="#c8a180" seam="#b4876e" />
      <RoomWindow x={215} y={58} width={635} height={107} outside={outside} arch panes={5} trim="#b8967b" />
    </g>
    <BakeryShelf x={51} finish="rose" /><BakeryShelf x={532} finish="sage" />
    <g data-world-item="bakery-lamps" data-world-label="Bakery pendant lamps" stroke="#ad866e" strokeWidth="2.5">
      {[550, 972].map(x => <g key={x} transform={`translate(${x} 0)`}>
        <path d="M0 65v44" strokeWidth="4" /><path d="M-8 108H8l22 29h-60Z" fill="#c39977" />
        <path d="M-17 124h34" stroke="#e8bf91" /><ellipse cy="137" rx="29" ry="6" fill="#f8dba6" />
        <path d="M-23 143h46l19 43h-84Z" fill="#f6dcac" stroke="none" opacity=".19" />
      </g>)}
    </g>
    <g fill="#f2d1a5" stroke="#a17d69" strokeWidth="3">
      <path d="M1084 555V268q0-146 180-148 181 2 181 148v287Z" />
      <path d="M1098 535V269q0-134 166-135 165 1 165 135v266Z" fill={`url(#${id}-teal)`} />
      <path d="M1108 528V268q0-122 155-122t157 122v260Z" fill={`url(#${id}-nook)`} />
    </g>
    <g clipPath={`url(#${id}-opening)`}>
      <path d="M1135 509V298q0-93 128-94 128 1 128 94v211Z" fill="#557b70" stroke="#8fa28a" strokeWidth="5" />
      <path d="M1185 515V330q0-65 79-66 79 1 79 66v185Z" fill="#314e51" stroke="#b3a787" strokeWidth="4" />
      <path d="M1136 525h253l-51-73h-150Zm12-17h229m-219-18h205m-191-19h179" fill="#bb9275" stroke="#789086" strokeWidth="2" />
      <path d="M1253 220h22v14h-22Z" fill="#f2cd91" /><ellipse cx="1264" cy="237" rx="45" ry="16" fill="#f4d376" opacity=".25" />
      <g className="bakery-sliding-wall" data-open={unlocked}>
        <path d="M1108 527V268q0-122 155-122t157 122v259Z" fill={`url(#${id}-teal)`} stroke="#769284" strokeWidth="4" />
        <path d="M1124 510V276q0-109 139-108 139-1 139 108v234Z" fill="#b4c6ad" stroke="#819f8c" strokeWidth="3" />
        <path d="M1134 497h262m-262-137h262m-262 15h262m-238 32h215m-215 12h215m-215 10h215" fill="none" stroke="#dedeb5" strokeWidth="2.4" />
        <g transform="translate(1263 272)" stroke="#9e8570" strokeWidth="2">
          <ellipse rx="89" ry="74" fill="#d8d6b1" /><ellipse rx="80" ry="65" fill="#ebd9b2" />
          <path d="M-50 17q21-63 56-24 24-40 54 24Z" fill="#a5b589" /><path d="M-60 23q64-14 120-3l-12 24h-94Z" fill="#c2a47b" />
          <g transform="scale(1.55) translate(0 -7)"><BakeryMark mark="pear" /></g>
          <path d="m-65-28 2-5 3 5 5 2-5 2-3 5-2-5-5-2Zm107-7 2-6 3 6 5 2-5 3-3 5-2-5-5-3Z" fill="#e1b970" stroke="none" />
        </g>
      </g>
    </g>
    <path d="M1084 527h361l12 18h-386Z" fill="#e3bc96" stroke="#9f7c67" strokeWidth="3" />
    <g data-world-item="bakery-counter" data-world-label="Sage bakery counter" stroke="#748e81" strokeWidth="3">
      <path d="M591 545 643 508h277l55 37-16 26H608Z" fill="#e5b987" />
      <path d="M609 557h346v57q-172 20-346 0Z" fill={`url(#${id}-teal)`} />
      <path d="M591 544h383v20H591Z" fill="#cf9e75" stroke="#a38169" />
      <path d="M626 575h312v26H626Z" fill="#afbf9e" /><path d="M645 586h275m-282 23v18m285-18v18" stroke="#e5dfb5" />
    </g>
    <g data-world-item="bakery-rug" data-world-label="Bakery floor runner">
      <path d="M520 643q267-26 506 0l23 45q-275 26-554 0Z" fill="#bb8f8d" stroke="#a57c74" strokeWidth="2.5" />
      <path d="M528 651q261-23 490 0l16 30q-258 26-523-1Z" fill="none" stroke="#fad1a8" strokeDasharray="4 6" strokeWidth="3" />
      <path d="m739 659 23 13 25-14 27 10 28-11m-270 9 45-1m300 7h44" fill="none" stroke="#e2b2a0" strokeWidth="4" strokeLinecap="round" />
    </g>
  </svg>
}

export function PantryArt({ dark, dialOpen, honeyOpen }: { dark: boolean; dialOpen: boolean; honeyOpen: boolean }) {
  const id = useId()
  return <svg className="bakery-art" viewBox="0 0 1520 720" preserveAspectRatio="none" aria-hidden="true">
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
    <g stroke="#856f62" strokeWidth="3" strokeLinejoin="round">
      <path d="M50 500V174q0-61 53-61h337q44 3 44 61v326Z" fill="#b38d78" />
      <path d="M73 471V182q0-42 37-42h317q35 0 35 41v290Z" fill="#7c8173" />
      <path d="M82 281h370v12H82Zm0 103h370v12H82Zm0 85h370v17H82Z" fill="#e1b589" />
      <path d="M74 488h387v53H74Z" fill="#c6a183" />
      <path d="M549 553V358q14-54 237-54 204 0 223 54v195Z" fill="#bb9579" />
      <path d="M568 528V370q11-39 216-39 194 0 206 40v157Z" fill="#d9b690" />
      <path d="M565 439h430v16H565Zm0 91h430v17H565Z" fill="#bf9579" />
      <path d="M1063 562V230q0-83 186-83 188 0 188 83v332Z" fill="#b28e83" />
      <path d="M1084 546V246q0-79 163-79 169 0 169 79v300Z" fill="#d5ab99" />
      <path d="M1110 293q0-89 138-89 138 0 138 89v142h-276Z" fill="#6a7772" />
      <path d="M1102 435h292v14h-292Z" fill="#edc89b" />
      <path d="M1126 468h251v61h-251Z" fill={honeyOpen ? '#668374' : '#ac8580'} />
      <path d="M1136 479h231v39h-231Z" fill={honeyOpen ? '#edce97' : '#dcb39f'} />
      {!honeyOpen && <path d="M1235 494h32v8h-32Z" fill="#f0d19d" />}
    </g>
    <g transform="translate(768 165)">
      <path d="M0-96v66" stroke="#6a6962" strokeWidth="5" />
      {!dark && <ellipse rx="210" ry="122" cy="32" fill={`url(#${id}-lamp)`} />}
      <path d="M-27-25h54l25 37H-53Z" fill={dark ? '#ad9180' : '#d7ab78'} stroke="#907666" strokeWidth="3" />
      <ellipse cy="12" rx="52" ry="10" fill={dark ? '#9f9587' : '#fce3ad'} stroke="#a9856d" strokeWidth="3" />
      <path d="M45-1 63 45" stroke="#e2c5a1" strokeWidth="2.5" /><circle cx="63" cy="46" r="5" fill="#d9a782" />
    </g>
    <g transform="translate(782 431)" stroke="#987b68" strokeWidth="2.8">
      <path d="M-127 3v-30q0-61 126-61 128 0 128 61V3Z" fill={dialOpen ? '#587868' : '#b38e7d'} />
      <path d="M-113-5v-22q0-49 112-49 114 0 114 49v22Z" fill={dialOpen ? '#769481' : '#cba38b'} />
      {!dialOpen && <path d="M-90-31Q0-62 93-32M-98-14H98" fill="none" stroke="#e9c7a1" />}
    </g>
    <g data-world-item="pantry-rug" data-world-label="Pantry star rug">
      <path d="M533 617q250-27 477 1l29 56q-257 36-532 0Z" fill={dark ? '#85768b' : '#a28ca0'} stroke="#836a7e" strokeWidth="3" />
      <path d="M543 626q236-26 457 0l24 42q-250 31-497 0Z" fill="none" stroke="#e8bfa1" strokeDasharray="4 6" strokeWidth="2.7" />
      <path d="m776 629 9 17 20 2-15 13 4 17-18-9-19 10 4-18-15-13 20-2Z" fill="#e5be83" stroke="#977d81" strokeWidth="2.5" />
    </g>
  </svg>
}
