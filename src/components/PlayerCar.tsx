import { isBike, PAINTS } from '../game/garage'
import type { CarModel, PlayerVehicle, Wheels } from '../game/garage'
import { VehicleDecal } from './VehicleDecal'

const ink = '#49332f'
const glass = '#b6e8ec'
const trim = '#fff1cd'

// Body, glass, wheel centres, wheel radius and headlamp position in the same
// 220 × 113 side view. Tyres meet the curb at 111 for every body style.
const shells = {
  hatchback: ['M14 61Q24 54 29 54Q42 24 62 20Q76 15 127 16Q150 17 173 56Q197 56 204 72L208 92L191 99H22Q7 99 7 89Z',
    'M42 55Q53 32 69 27H91L88 55ZM98 27H124Q143 29 161 56H95Z',47,169,17,199,74],
  convertible: ['M10 58Q25 52 53 55L121 56L108 26Q107 19 115 24L150 57Q204 58 211 80L207 96H17Q8 94 8 82Z',
    'M116 30L142 56H125Z',49,171,17,201,75],
  pickup: ['M7 45H92L96 19Q97 12 108 12H139Q149 13 166 47L198 51Q208 53 208 62V91H8Z',
    'M104 21H138Q146 24 156 47H103Z',43,170,21,200,63],
  camper: ['M10 94V28Q10 17 26 16H149Q167 16 172 28L192 58Q205 59 205 71V96H12Z',
    'M131 27H155Q161 27 179 57H131ZM26 29H80V56H26Z',44,166,16,198,72],
  van: ['M10 95V28Q10 9 31 9H148Q169 9 176 26L201 61Q206 68 206 94Z',
    'M135 20H151Q162 20 169 35L183 56H135Z',46,168,17,197,72],
  bubble: ['M41 86Q35 57 57 30Q76 7 108 8Q153 8 164 58Q186 63 181 87Q178 98 159 98H55Q42 97 41 86Z',
    'M54 60Q62 20 99 19L97 60ZM107 19Q141 18 154 60H105Z',72,148,15,172,73],
  offroader: ['M16 83V24L25 15H130L155 47L201 49L209 59V86H17Z',
    'M29 25H83V48H29ZM93 25H124L142 48H93Z',49,171,23,199,59],
  coupe: ['M9 69L33 57L85 34Q111 23 135 35L169 58Q206 60 214 87L203 97H20L6 84Z',
    'M54 58L91 41L101 39L97 58ZM109 38Q128 35 155 58H105Z',46,169,18,200,75],
  wagon: ['M10 94L6 57L20 24Q23 18 34 18H127Q137 18 161 53L197 56Q207 59 208 75V95Z',
    'M29 27H56V53H19ZM64 27H96V53H64ZM105 27H127L150 53H105Z',45,171,17,198,69],
  delivery: ['M20 93V74H131V29H167Q177 29 184 43L200 65V94Z',
    'M141 38H167Q176 40 187 64H141Z',46,168,16,193,76],
} as const satisfies Record<CarModel, readonly [string,string,number,number,number,number,number]>

function Details({ model, color }: { model: CarModel; color: string }) {
  switch (model) {
    case 'hatchback': return <path d="M27 64Q84 59 173 65M96 57L92 89M81 68H89M153 68H162" stroke={trim} fill="none"/>
    case 'convertible': return <>
      <path d="M27 54L21 46H53L62 54M64 54L57 37Q57 29 70 33L87 55" fill="#a85037"/>
      <path d="M59 62Q76 86 129 81L147 62M77 64H88" fill="none" stroke={trim}/>
      <path d="M88 69Q80 59 76 68Q74 73 88 79Q102 70 99 66Q94 60 88 69" fill={trim} stroke="none"/>
    </>
    case 'pickup': return <>
      <rect x="5" y="40" width="85" height="9" rx="3" fill="#e5a463"/>
      <path d="M19 56H82M19 64H82M93 42V79H143L160 52M107 55H117" fill="none"/>
      <path d="M97 90H142" strokeWidth="6"/>
    </>
    case 'camper': return <>
      <path d="M18 16L29 5H140Q157 5 158 16Z" fill={trim}/>
      <path d="M16 66H187" stroke={trim} strokeWidth="8"/>
      <path d="M50 30V55M24 26H82" stroke="#d75e49" strokeWidth="5"/>
      <rect x="89" y="24" width="34" height="69" rx="7" fill={trim}/>
      <rect x="95" y="32" width="22" height="22" rx="5" fill={glass}/>
      <circle cx="114" cy="66" r="3" fill="#f9b639"/>
      <path d="M136 85L151 66L165 84" fill="#49836a"/>
    </>
    case 'van': return <>
      <rect x="21" y="20" width="101" height="53" rx="11" fill={trim}/>
      <path d="M27 62L47 41L60 54L81 33L111 63" fill="#599878" stroke="none"/>
      <circle cx="47" cy="32" r="7" fill="#ffa524" stroke="none"/>
      <path d="M130 21V80H143M137 65H145" fill="none"/>
    </>
    case 'bubble': return <>
      <path d="M65 42Q74 26 90 25M114 26Q126 26 135 36" stroke="#fff" strokeWidth="4" fill="none"/>
      <path d="M97 64V89H124M105 68H111" fill="none"/>
      <circle cx="134" cy="73" r="7" fill={trim}/>
    </>
    case 'offroader': return <>
      <rect x="5" y="36" width="16" height="40" rx="5" fill="#414454"/>
      <path d="M31 15V6H121V15M62 7V14M87 7V14M86 52V78H136L146 53M98 58H108" fill="none" strokeWidth="4"/>
      <path d="M29 55H76L60 65H35M154 56H183" fill={trim}/>
      <path d="M23 86L31 66H65L76 86M144 86L154 67H189L199 86" strokeWidth="7" fill="none"/>
    </>
    case 'coupe': return <>
      <path d="M22 62L10 48H36L41 54M71 85L151 64L134 85Z" fill={ink}/>
      <path d="M33 64L140 62M76 90H139" stroke={trim} strokeWidth="4"/>
    </>
    case 'wagon': return <>
      <path d="M38 18V11H113V18" fill="none" strokeWidth="4"/>
      <rect x="25" y="4" width="104" height="8" rx="4" fill={trim}/>
      <path d="M16 60H189V70H153L143 83H74L65 70H16Z" fill="#c57846" stroke={trim} strokeWidth="4"/>
      <path d="M62 61V69M101 61V81M88 66H94M134 66H140" strokeWidth="2"/>
    </>
    case 'delivery': return <>
      <rect x="9" y="8" width="119" height="72" rx="8" fill={trim}/>
      <rect x="10" y="11" width="116" height="11" rx="4" fill={color}/>
      <path d="M51 43L71 32L92 42V62L71 72L51 62Z" fill="#ffbd67"/>
      <path d="M51 43L71 52L92 42M71 52V72M62 37L82 47M30 46H43M25 54H40" fill="none"/>
      <path d="M133 70H194" stroke={trim}/>
    </>
  }
}

export function Wheel({ style, color }: { style: Wheels; color: string }) {
  return <g data-wheel={style} stroke={ink} strokeWidth="2" fill="#424151">
    <circle r="18"/>
    <path d="M-14 -4Q-12-13 0-14" stroke="#868293" strokeLinecap="round" fill="none"/>
    {style === 'classic' && <><circle r="11" fill={trim}/><circle r="5.7" fill={color}/></>}
    {style === 'whitewall' && <>
      <circle r="14" fill={trim} stroke="none"/>
      <circle r="9" fill="#8ca8ba"/>
      <path d="M-6 2Q-7-7 3-6" fill="#fff" stroke="none"/>
    </>}
    {style === 'daisy' && <>
      {[0,60,120,180,240,300].map(a=><ellipse key={a} transform={`rotate(${a})`} cy="-8" rx="4.6" ry="6" fill="#ffc0d0" strokeWidth="1"/>)}
      <circle r="5" fill="#ffcb42"/>
    </>}
    {style === 'rally' && <>
      <circle r="12" stroke="#f38a41" fill="#302738"/>
      {[0,72,144,216,288].map(a=><path key={a} transform={`rotate(${a})`} d="M-3 0L-1-12H4L2 0Z" fill="#ffbd39" stroke="none"/>)}
      <circle r="4" fill="#fff4d4"/>
    </>}
  </g>
}

function CarBody({ model, color, wheels }: { model: CarModel; color: string; wheels: Wheels }) {
  const [body, windows, rear, front, radius, lamp, level] = shells[model]
  const y = 111 - radius
  return <>
    <path d={body} fill={color} strokeWidth="3.4"/>
    <path d={windows} fill={glass}/>
    <path d={body} stroke="none" fill="#583243" opacity=".15" style={{ clipPath: 'inset(75% 0 0)' }}/>
    <Details model={model} color={color}/>
    <ellipse cx={lamp} cy={level} rx="5.7" ry="7" fill="#fff29f" strokeWidth="2"/>
    <rect x={rear - radius - 16} y={y - 19} width="8" height="9" rx="2" fill="#e74e40" strokeWidth="1.9"/>
    {[rear,front].map(x => <g key={x} transform={`translate(${x} ${y}) scale(${radius/18})`}>
      <Wheel style={wheels} color={color}/>
    </g>)}
  </>
}

function Motorcycle({ color, badge }: { color: string; badge: boolean }) {
  return <>
    {/* Rear mudguard, saddle and sprung swingarm */}
    <path d="M17 69Q23 44 53 44L92 56L83 81Q68 47 30 65Z" fill={color}/>
    <path d="M26 59Q37 51 50 52" stroke={trim} strokeWidth="4"/>
    <rect x="13" y="55" width="12" height="10" rx="4" fill="#ff6957"/>
    <path d="M48 87L73 54L100 89Z" fill="#839aa4"/>
    <path d="M61 63L72 68M58 68L69 73M54 73L65 78" stroke="#ffbf48" strokeWidth="4"/>
    <path d="M60 51H145L131 94H92Z" fill="#43515a"/>
    <path d="M38 45Q33 31 50 33L85 40H102V53Q56 55 38 45Z" fill="#985536"/>
    <path d="M43 39L77 45" stroke="#ffd994" strokeWidth="2" strokeDasharray="3 4"/>
    {/* Finned engine, crankcase and polished exhaust */}
    <path d="M115 68Q150 93 121 94H72" strokeWidth="12"/>
    <path d="M115 68Q150 93 121 94H72" stroke="#bad6d8" strokeWidth="7"/>
    <path d="M85 94L32 79Q26 78 26 86L28 92L85 100Z" fill="#94a6b2"/>
    <path d="M35 84L75 93" stroke="#fff8e3"/>
    <path d="M85 56H131L116 83H94Z" fill="#b1cdd2"/>
    <path d="M91 64H123M94 70H120M97 76H117" strokeWidth="3.5"/>
    <circle cx="101" cy="87" r="13" fill="#798996"/>
    <circle cx="101" cy="87" r="7" fill={trim}/>
    <path d="M78 93H91" strokeWidth="6"/>
    {/* Telescopic fork, swept bars, mirror and lamp */}
    <path d="M145 68Q169 40 200 67Q206 78 196 73Q175 52 150 75Z" fill={color}/>
    <path d="M138 24L147 20L177 84Q178 92 169 91Z" fill="#a2c2c7"/>
    <path d="M166 78L157 57" stroke="#fff8e3" strokeWidth="3"/>
    <circle cx="172" cy="87" r="4" fill="#ffd277" strokeWidth="2"/>
    <path d="M137 32L126 16L117 18" strokeWidth="7"/>
    <path d="M127 17L135 9" strokeWidth="3"/>
    <ellipse cx="140" cy="9" rx="9" ry="6" fill={glass}/>
    <path d="M142 36Q143 20 164 22V45Q144 49 142 36Z" fill={color}/>
    <ellipse cx="164" cy="33" rx="7" ry="12" fill="#ffdc68"/>
    <path d="M164 27Q161 30 163 35" stroke="#fffbe0"/>
    {/* Enamel teardrop tank with a little wing badge */}
    <rect x="111" y="23" width="15" height="9" rx="4" fill="#a9c2c9"/>
    <path d="M86 48Q92 32 111 28Q130 24 141 41Q148 59 120 60L99 57Q83 55 86 48Z" fill={color} strokeWidth="3.5"/>
    <path d="M98 40Q109 31 122 33" stroke="white" opacity=".73" strokeWidth="4"/>
    {badge && <>
      <path d="M103 46H124L120 54H111Z" fill={trim} stroke="none"/>
      <circle cx="124" cy="48" r="6" fill="#ffcb42" strokeWidth="2"/>
    </>}
  </>
}

function Moped({ color, badge }: { color: string; badge: boolean }) {
  return <>
    {/* Low floorboard with an open step-through and curved leg shield */}
    <path d="M140 68Q155 60 168 75L170 93H161Z" fill="#adbdc3"/>
    <path d="M143 87Q149 61 176 69Q189 74 190 87Q170 78 143 87Z" fill={color}/>
    <path d="M156 75Q165 71 176 76" stroke={trim}/>
    <path d="M60 48H92Q90 73 103 77H126Q144 76 132 43L130 27L145 25Q162 42 155 61Q148 70 144 84Q141 90 132 90H75Z" fill={color} strokeWidth="3.5"/>
    <path d="M95 80H128Q151 79 137 39" stroke={trim} strokeWidth="5"/>
    <path d="M102 76H127" strokeWidth="4"/>
    <path d="M144 25L128 20L114 23" strokeWidth="7"/>
    <path d="M132 21L127 10"/>
    <ellipse cx="123" cy="9" rx="9" ry="6" fill={glass}/>
    <path d="M132 28Q128 15 157 16V36Q135 39 132 28Z" fill={color}/>
    <ellipse cx="158" cy="26" rx="6" ry="10" fill="#ffe077"/>
    <path d="M157 22V26" stroke="#ffffe4"/>
    {/* Woven basket */}
    <path d="M154 46H192L187 64H159Z" fill="#efac58"/>
    <path d="M163 50L165 61M172 50V61M182 50L180 61M159 55H188" stroke="#b76d3b" strokeWidth="2"/>
    <rect x="152" y="41" width="42" height="7" rx="3.5" fill="#ffda88"/>
    {/* Piped bench seat and skirt with a daisy medallion */}
    <path d="M19 71Q23 45 57 44H85Q97 55 93 83L75 87H20Z" fill={trim}/>
    <rect x="16" y="59" width="10" height="15" rx="4" fill="#f85f54"/>
    <path d="M30 48Q26 35 38 34H87Q99 35 95 47Q75 52 30 48Z" fill="#975236"/>
    <path d="M36 41H88" stroke="#ffdcaa" strokeWidth="2" strokeDasharray="4 4"/>
    <path d="M23 79Q26 56 55 54Q93 49 97 78Q100 88 87 88H31Q21 87 23 79Z" fill={color} strokeWidth="3.4"/>
    <path d="M32 69Q42 57 58 60M35 78H53" stroke="white" strokeWidth="4" opacity=".7"/>
    {badge && <g transform="translate(75 71)" strokeWidth="1.6" fill="#fff8e2">
      {[0,72,144,216,288].map(a=><ellipse key={a} transform={`rotate(${a})`} cy="-6" rx="4.5" ry="5.5"/>)}
      <circle r="4.6" fill="#ffb637"/>
    </g>}
  </>
}

// Patch centre and diameter on each door, side panel or tank.
const patches = {
  hatchback: [121, 80, 26], convertible: [119, 68, 20], pickup: [117, 67, 22],
  camper: [73, 81, 23], van: [152, 78, 25], bubble: [134, 73, 22],
  offroader: [112, 65, 22], coupe: [93, 76, 24], wagon: [117, 75, 24],
  delivery: [158, 79, 23], motorcycle: [118, 45, 23], moped: [75, 71, 25],
} as const satisfies Record<PlayerVehicle['model'], readonly [number, number, number]>

export function PlayerCar({ vehicle, facing = 1 }: { vehicle: PlayerVehicle; facing?: -1 | 1 }) {
  const { model, paint, wheels, decal } = vehicle
  const [x, y, size] = patches[model]
  const color = PAINTS[paint]
  const motorcycle = model === 'motorcycle'
  return <svg viewBox="0 0 220 113" className="street-car" aria-hidden="true" data-model={model} data-paint={paint}
    stroke={ink} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" fill="none">
    <g transform={facing === 1 ? undefined : 'translate(220 0) scale(-1 1)'}>
      <ellipse cx="110" cy="105" rx={model === 'bubble' ? 74 : 101} ry="7" stroke="none" fill="#46312e" opacity=".21"/>
      {isBike(model) ? <>
        {(motorcycle ? [48,172] : [51,165]).map(x => <g key={x} transform={motorcycle ? `translate(${x} 87) scale(1.333)` : `translate(${x} 93)`}>
          <Wheel style={wheels} color={color}/>
        </g>)}
        {motorcycle ? <Motorcycle color={color} badge={decal === 'none'}/> : <Moped color={color} badge={decal === 'none'}/>}
      </> : <CarBody model={model} color={color} wheels={wheels}/>}
      <VehicleDecal decal={decal} x={x} y={y} size={size}/>
    </g>
  </svg>
}
