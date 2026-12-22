import { salonWashOffset } from '../game/shopLayout'
import { SalonSpa } from './ShopScenes'
import type { OutsideConditions } from '../game/weather'
import { SprayCaddy } from './BathroomRoom'
import { WeatherWindow } from './OutsideArt'

function Pendant({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`} data-world-item={`salon-lamp-${x}`} data-world-label="Pendant light">
    <ellipse cx="0" cy="87" rx="85" ry="57" fill="url(#salon-pendant-glow)" />
    <path d="M0 0v53" stroke="#aa7f69" strokeWidth="4" />
    <path d="M-27 77q8-25 27-25t27 25Z" fill="#d9a366" stroke="#b78656" strokeWidth="2" />
    <path d="M-19 73q3-13 11-16" stroke="#f3ce93" strokeWidth="4" strokeLinecap="round" />
    <ellipse cy="78" rx="27" ry="5" fill="#fff0bd" />
  </g>
}

function ProductShelf() {
  return <g data-salon-product-shelf="" data-world-item="product-shelf" data-world-label="Salon product shelf">
    <ellipse cx="172" cy="410" rx="138" ry="9" fill="#684653" opacity=".18" />
    <path d="M58 379h20l-4 31H61Zm207 0h20l-3 31h-13Z" fill="#704f64" />
    <path d="M59 385V163q0-45 112-45t112 45v222Z" fill="#986e87" stroke="#785772" strokeWidth="3" />
    <path d="M74 313V168q0-34 97-34t97 34v145Z" fill="#e3c5c4" stroke="#ab8592" strokeWidth="3" />
    <path d="M83 174q86-41 177 0m-175 10q84-38 171 0" fill="none" stroke="#f5d7d0" strokeWidth="2" />
    <path d="M70 231h203m-203 79h203" stroke="#75546e" strokeWidth="10" strokeLinecap="round" />
    <path d="M71 227h201m-201 79h201" stroke="#d3a5a8" strokeWidth="3" strokeLinecap="round" />
    <rect x="73" y="324" width="197" height="47" rx="7" fill="#b58da0" stroke="#7d5c76" strokeWidth="2" />
    <path d="M140 339h62" stroke="#e3bb80" strokeWidth="5" strokeLinecap="round" />
    {([[101, 271, '#bdd5be'], [132, 259, '#d88d91'], [166, 275, '#e3bd81']] as const).map(([x, y, color]) => <g key={x} transform={`translate(${x} ${y})`}
      data-world-item={`salon-bottle-${x}`} data-world-label="Salon product bottle">
      <rect x="-7" y="-6" width="14" height="9" rx="3" fill="#a38462" />
      <path d={`M-12 8q0-7 12-7t12 7V${304 - y}H-12Z`} fill={color} stroke="#976f78" strokeWidth="1.6" />
      <path d="M-7 13h14" stroke="#fff0d5" strokeWidth="5" />
    </g>)}
    <SprayCaddy />
  </g>
}

function FrontWindow({ outside }: { outside: OutsideConditions }) {
  return <>
    <rect x="322" y="56" width="376" height="282" rx="110" fill="#a47788" stroke="#936979" strokeWidth="3" />
    <g clipPath="url(#salon-window-arch)">
      <WeatherWindow x={331} y={66} width={358} height={262} conditions={outside} />
      <path d="M330 221h360v114H330Z" fill="#dcc7ab" opacity=".35" />
      <path d="M505 65v266M330 161h362" stroke="#fff0db" strokeWidth="8" />
      <path d="m355 279 151-170m-105 182 129-155m17 139 112-120" stroke="#f7eee0" strokeWidth="6" opacity=".36" />
    </g>
    <path d="M313 316h393" stroke="#8d6478" strokeWidth="10" strokeLinecap="round" />
    <path d="M320 314h379" stroke="#dfb4ac" strokeWidth="3" strokeLinecap="round" />
    <path d="M326 76q5-25 45-30h272q36 3 54 30l10 36H313Z" fill="#f8e6cd" stroke="#d4aaa0" strokeWidth="2" />
    {[332, 409, 486, 563, 640].map((x, index) => <path key={x}
      d={`M${x + (index === 0 ? 14 : 0)} 51h38l${index > 2 ? 10 : -2} 62q-19 19-38 0Z`} fill="#ce8b9d" />)}
    <path d="M314 111q20 18 39 0 19 18 39 0 19 18 39 0 19 18 39 0 19 18 39 0 19 18 39 0 19 18 39 0 19 18 39 0 19 18 39 0 19 18 41 0" fill="none" stroke="#ad778c" strokeWidth="2" />

    <ellipse cx="510" cy="416" rx="170" ry="10" fill="#674351" opacity=".18" />
    <path d="M373 386h16l-5 25h-11Zm261 0h16l3 25h-12Z" fill="#80586c" />
    <path d="M367 368v-38q0-42 42-42h194q45 0 45 42v38Z" fill="#b66d85" stroke="#98596f" strokeWidth="3" />
    <path d="M386 350v-19q0-27 29-27h182q31 0 31 27v19Z" fill="#d79caf" />
    <rect x="361" y="344" width="294" height="49" rx="17" fill="#cd899f" stroke="#a26178" strokeWidth="2" />
    <path d="M379 353q116-10 259 0m-246 27h228" fill="none" stroke="#edb7c0" strokeWidth="3" strokeLinecap="round" />
    <rect x="409" y="316" width="51" height="36" rx="13" transform="rotate(-10 434 334)" fill="#edcb93" stroke="#c79662" strokeWidth="2" />
    <rect x="550" y="317" width="53" height="36" rx="13" transform="rotate(9 575 335)" fill="#b5c5af" stroke="#91a18e" strokeWidth="2" />
  </>
}

function StylingStation() {
  return <>
    <rect x="799" y="182" width="174" height="58" rx="15" fill="#d4abba" stroke="#957187" strokeWidth="2" data-styling-rack="" />
    <path d="M809 232h153" stroke="#926878" strokeWidth="6" strokeLinecap="round" />
    {[836, 888, 940].map(x => <path key={x} d={`M${x} 192v12`} stroke="#f5dcbb" strokeWidth="4" strokeLinecap="round" />)}
    <path d="M955 241V137q0-74 77-74t77 74v104Z" fill="#9b7080" stroke="#8c6478" strokeWidth="3" />
    <path d="M965 231v-94q0-62 67-62t67 62v94Z" fill="url(#salon-mirror)" stroke="#ecc18c" strokeWidth="5" />
    <path d="m978 205 88-111m-37 116 56-71m-96 43 72-93" stroke="#fff8e7" strokeWidth="4" opacity=".48" strokeLinecap="round" />
    {[[963, 141], [960, 176], [961, 213], [972, 103], [992, 81], [1032, 69], [1073, 81], [1094, 103], [1102, 141], [1103, 176], [1102, 213]].map(([x, y]) =>
      <circle key={`${x}-${y}`} cx={x} cy={y} r="4.8" fill="#fff2c5" stroke="#d9ae7b" strokeWidth="1.2" />)}

    <g data-beauty-cabinet="" data-world-item="beauty-cabinet" data-world-label="Beauty cabinet">
      <rect x="1118" y="102" width="103" height="139" rx="10" fill="#a67b95" stroke="#825c78" strokeWidth="2.4" />
      <rect x="1125" y="109" width="89" height="125" rx="6" fill="#e5c0c5" />
      <path d="M1125 172h89m-89 62h89" stroke="#9f728b" strokeWidth="7" />
      <path d="M1127 169h85m-85 62h85" stroke="#edc8bc" strokeWidth="2" />
      <rect x="1127" y="209" width="38" height="21" rx="5" fill="#dd97ad" stroke="#b46b87" strokeWidth="2" />
      <path d="M1139 210v-6h14v6m-10 9h6" fill="none" stroke="#fff1ce" strokeWidth="2" strokeLinecap="round" />
    </g>

    <ellipse cx="974" cy="411" rx="253" ry="10" fill="#684653" opacity=".18" />
    <path d="M730 386h15l-4 24h-11Zm479 0h15v24h-11Z" fill="#866071" />
    <rect x="720" y="294" width="514" height="103" rx="10" fill="#ac7997" stroke="#885f7b" strokeWidth="3" />
    {[743, 870, 997, 1124].map(x => <g key={x}>
      <rect x={x} y="313" width="101" height="68" rx="9" fill="#c297ad" stroke="#9f738e" strokeWidth="2" />
      <path d={`M${x + 35} 327h31`} stroke="#e6bf83" strokeWidth="4.5" strokeLinecap="round" />
    </g>)}
    <rect x="711" y="284" width="531" height="16" rx="7" fill="#f4dbc2" stroke="#bf9b94" strokeWidth="2" />
    <ellipse cx="738" cy="282" rx="16" ry="4.5" fill="#f8eed9" />
    <path d="M851 284q7-19 28-19h22l-7 19Z" fill="#b7c5ad" /><path d="M862 280h26" stroke="#e9eada" strokeWidth="2" />
  </>
}

function WashCorner() {
  return <>
    <path d="M1261 286V126q0-46 111-46t111 46v160Z" fill="#d7acb9" stroke="#c497a8" strokeWidth="2" />
    <path d="M1272 279V128q0-38 100-38t100 38v151" fill="none" stroke="#ebc9cb" strokeWidth="3" />
    <path d="M1284 227h168" stroke="#946a83" strokeWidth="7" strokeLinecap="round" />
    {[0, 1, 2].map(index => <rect key={index} x="1301" y={203 + index * 7} width="67" height="8" rx="4" fill={['#b1c2af', '#e4bbab', '#f4d7b1'][index]} stroke="#a58590" strokeWidth="1"
      data-world-item={`salon-towel-${index}`} data-world-label="Folded towel" />)}
    <rect x="1383" y="174" width="36" height="46" rx="6" fill="#b78ba4" stroke="#9d778e" strokeWidth="2"
      data-world-item="wash-bottle" data-world-label="Wash bottle" />
    <path d="m1395 167 4 14m7-15-1 15" stroke="#e7ba91" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="1370" cy="413" rx="112" ry="9" fill="#684653" opacity=".16" />
    <rect x="1271" y="275" width="196" height="125" rx="18" fill="#ac819c" stroke="#8d6983" strokeWidth="2.5" />
    <path d="M1282 385h175M1369 319v68m-36-42h15m42 0h15" fill="none" stroke="#e1b7ad" strokeWidth="3" strokeLinecap="round" />
    <path d="M1289 275q6 35 81 35t81-35Z" fill="#e6e6db" stroke="#b99ca2" strokeWidth="2" />
    <ellipse cx="1370" cy="275" rx="82" ry="12" fill="#f7eedd" stroke="#b99ca2" strokeWidth="2" />
    <ellipse cx="1370" cy="275" rx="68" ry="7" fill="#c7d8ca" />
    <path d="M1411 269v-19q0-13 10-13t10 12" fill="none" stroke="#c19a6e" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="1366" cy="260" rx="17" ry="4" fill="#e9c7ae" />
  </>
}

export function StylingSalon({ outside }: { outside: OutsideConditions }) {
  return <g data-salon-interior="">
    <defs>
      <linearGradient id="salon-wall" x2="0" y2="1"><stop stopColor="#f4dede" /><stop offset="1" stopColor="#e3bdc6" /></linearGradient>
      <linearGradient id="salon-mirror" x2="1" y2="1"><stop stopColor="#c8c7db" /><stop offset=".52" stopColor="#efddd4" /><stop offset="1" stopColor="#bbccd2" /></linearGradient>
      <radialGradient id="salon-pendant-glow"><stop stopColor="#ffe9ad" stopOpacity=".73" /><stop offset="1" stopColor="#ffe9ad" stopOpacity="0" /></radialGradient>
      <pattern id="salon-wallpaper" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M24 12v24m-12-12h24" stroke="#fff4df" strokeWidth="2.5" strokeLinecap="round" opacity=".5" /><circle cx="24" cy="24" r="3" fill="#fff4df" opacity=".55" /></pattern>
      <pattern id="salon-floor" width="154" height="60" patternUnits="userSpaceOnUse"><rect width="154" height="60" fill="#ead6be" /><path d="M0 0h77v30H0Zm77 30h77v30H77Z" fill="#caadb8" /><path d="M0 0h154M0 30h154M0 0v60m77-60v60" stroke="#ae8e97" strokeWidth="1.2" opacity=".45" /></pattern>
      <clipPath id="salon-window-arch"><rect x="331" y="66" width="358" height="262" rx="84" /></clipPath>
    </defs>
    <rect width="1900" height="413" fill="url(#salon-wall)" />
    <rect width="1900" height="316" fill="url(#salon-wallpaper)" />
    <rect y="314" width="1900" height="99" fill="#bb93a9" />
    {Array.from({ length: 20 }, (_, index) => <rect key={index} x={index * 97 + 10} y="334" width="77" height="64" rx="7" fill="none" stroke="#a27892" strokeWidth="2" />)}
    <path d="M0 313h1900m-1900 99h1900" stroke="#9f778f" strokeWidth="9" />
    <path d="M0 311h1900" stroke="#eac8c7" strokeWidth="3" />
    <rect y="416" width="1900" height="104" fill="url(#salon-floor)" />
    <ellipse cx="940" cy="473" rx="279" ry="32" fill="#9e7089" /><ellipse cx="940" cy="472" rx="263" ry="24" fill="none" stroke="#f0cfb1" strokeWidth="2.3" strokeDasharray="5 7" />
    <ProductShelf /><FrontWindow outside={outside} /><StylingStation /><SalonSpa />
    <g transform={`translate(${salonWashOffset} 0)`}><WashCorner /></g>
    <Pendant x={190} /><Pendant x={763} /><Pendant x={1595} />
  </g>
}
