import { BakeryAwning, BloomSign, DoughnutSign } from './ShopTrim'
import { memo } from 'react'
import type { Place } from '../game/globe'
import { ShopAccents } from './GlobeAccents'
import { GarageFront } from './GarageFront'

// Every miniature meets its path at (120, 200) in the same 240 × 216 space.
// The exterior art is independent of the side-on street and room artwork.
const paints = {
  honey: ['#ffe7a1', '#ffaf50', '#df7339'],
  cinnamon: ['#ffc189', '#d87150', '#a54d3f'],
  cream: ['#fffaf0', '#fff1d6', '#edbe93'],
  mint: ['#94e2c5', '#268d83', '#21656b'],
  willow: ['#a0dab1', '#43977f', '#286055'],
  pond: ['#bdf5e3', '#6dd4cf', '#3babad'],
  lake: ['#94daf7', '#518ac9', '#415e9a'],
  berry: ['#ffa4a9', '#e85d78', '#ad3a5c'],
  orchid: ['#ffc3d3', '#df689e', '#a4437c'],
  rose: ['#ffebde', '#ffd0ca', '#ee97a6'],
  night: ['#b09ade', '#7355a5', '#473364'],
  lilac: ['#f5e3ff', '#c9b0ed', '#9074b8'],
  glass: ['#8bcedf', '#d9f5eb', '#fff0bc'],
  light: ['#fffde9', '#ffe8a7', '#ffb764'],
  leaf: ['#dcf39a', '#92ca65', '#479468'],
  wood: ['#f2b57a', '#c47b50', '#8e4d39'],
}
type Paint = keyof typeof paints
const ink = 'var(--globe-ink, #774633)'
const paint = (color: Paint) => `url(#village-${color})`
export const VillagePaint = memo(function VillagePaint() {
  return <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
    <defs>
      <radialGradient id="village-lantern">
        <stop stopColor="#fff6be" stopOpacity=".72" />
        <stop offset=".42" stopColor="#ffcc66" stopOpacity=".44" />
        <stop offset="1" stopColor="#ff9942" stopOpacity="0" />
      </radialGradient>
      {Object.entries(paints).map(([name, [a,b,c]]) => <linearGradient id={`village-${name}`} key={name} x1=".25" x2=".53" y2="1">
        <stop stopColor={a} /><stop offset=".6" stopColor={b} /><stop offset="1" stopColor={c} />
      </linearGradient>)}
    </defs>
  </svg>
})

function Star({ x, y, size = 9 }: { x: number; y: number; size?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${size / 10})`} d="M0-12Q1-2 10 0 2 1 0 12-1 2-10 0-2-1 0-12Z" fill="#fff7a8" stroke="#cb8342" strokeWidth="1.6" />
}

function Capy({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} strokeWidth="3" stroke={ink}>
    <path d="M-26-9C-49-26-23-40-17-17M16-17C24-39 48-26 26-8" fill="#b77043" />
    <path d="M-34 4Q-33-21 0-21T34 4Q36 26 0 26T-34 4Z" fill={paint('wood')} />
    <path d="M-25-7q6-8 19-9" fill="none" stroke="#ffd297" />
    <ellipse cy="11" rx="19" ry="12" fill="#ffcf92" strokeWidth="1.5" />
    <path d="M-17-2q4-6 8 0m18 0q4-6 8 0M0 8v5m-6 0q6 6 12 0" fill="none" stroke="#54342a" />
    <ellipse cy="6" rx="4" ry="2" fill="#54342a" />
    <path d="M-25 6h4m42 0h4" stroke="#ff9682" strokeWidth="5" />
  </g>
}

function Door({ color = 'wood', tall = 0 }: { color?: Paint; tall?: number }) {
  return <g transform={`translate(120 197) scale(1 ${1 + tall / 60})`}>
    <path d="M-25 0v-38a25 25 0 1 1 50 0V0Z" fill={paint('cream')} />
    <path d="M-19 0v-37a19 19 0 0 1 38 0V0Z" fill={paint(color)} />
    <path d="M-11-46V-4M0-51V-4M11-46V-4" stroke="#623f38" strokeWidth="1.6" opacity=".48" />
    <circle cy="-37" r="11" fill={paint('light')} />
    <path d="M-9-37H9M0-46v18" strokeWidth="1.9" />
    <circle cx="11" cy="-16" r="3.5" fill="#ffd360" strokeWidth="2" />
    <path d="M-26-2h52l6 7h-64Z" fill="#faddab" strokeWidth="2.3" />
  </g>
}

function Window({ x, y, color = 'glass', scale = 1 }: { x: number; y: number; color?: Paint; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-17 20v-24a17 17 0 0 1 34 0v24Z" fill={paint(color)} />
    <path d="M-12-4q1-10 10-12m-10 24L-6 2" stroke="#fffbee" fill="none" strokeWidth="3" />
    <path d="M0-19v39M-16-1h32" strokeWidth="2.4" />
    <rect x="-21" y="18" width="42" height="6" rx="3" fill="#ffe2a2" strokeWidth="2" />
  </g>
}

function Blossoms({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} strokeWidth="2">
    <path d="M-24 7Q-39-7-23-11q-2-18 17-12 12-15 23 2 17-3 14 13 13 13-6 17Z" stroke="#467e4e" fill={paint('leaf')} />
    {['#fff5ba','#ff8a73','#fffaf0'].map((fill,i) => <g key={fill} transform={`translate(${i * 17 - 16} ${i === 1 ? -15 : -4})`}>
      <path d="M-4-4C-7-12 7-12 4-4 14-7 13 7 5 4 7 12-6 12-4 4-13 7-14-7-4-4Z" fill={fill} stroke="#be7447" strokeWidth="1.4" />
      <circle r="3.3" fill="#ffb52e" stroke="none" />
    </g>)}
  </g>
}

function Porch({ color, trim, width = 172 }: { color: Paint; trim: Paint; width?: number }) {
  const x = 120 - width / 2
  return <>
    <rect x={x} y="96" width={width} height="99" rx="14" fill={paint(color)} />
    <rect x={x} y="181" width={width} height="15" rx="5" fill={paint(trim)} />
    <path d={`M${x + 4} 117h${width - 8}`} stroke="#652933" strokeWidth="15" opacity=".15" />
    <path d={`M${x + 6} 169h${width - 12}`} stroke="#fff5ca" strokeWidth="3" opacity=".7" />
  </>
}

function Cottage({ willow = false }: { willow?: boolean }) {
  const roof = willow ? 'willow' : 'honey'
  return <>
    <path d="M162 103 167 40h24l-1 79" fill={paint('cinnamon')} />
    <rect x="162" y="33" width="34" height="13" rx="4" fill="#ffd8a7" />
    <path d="M168 57h9m4 11h8" stroke="#fec498" />
    <Porch color="cream" trim={willow ? 'willow' : 'wood'} />
    <path d="M47 116Q91 62 120 56q38 12 75 64" stroke="#90563d" strokeWidth="11" fill="#ffedbb" />
    <path d="M15 120C49 98 44 33 113 31Q168 25 185 69Q205 104 225 105Q224 129 194 125Q175 127 157 108L119 74Q90 91 72 120Q48 149 15 120Z" fill={paint(roof)} />
    <path d="M27 118Q52 118 78 93T120 61Q138 62 173 98T216 109" fill="none" stroke="#fff2ad" strokeWidth="5" />
    <path d="M62 66q10-20 36-24M54 78l-3 6m98-33q13 6 21 22" stroke="#fff9c9" fill="none" opacity=".8" strokeWidth="5" />
    {willow ? <>
      <path d="M53 98q-3-57 53-80c44 30 62 32 81 80-43-10-70-48-70-48Q90 81 53 98Z" fill={paint('leaf')} stroke="#457648" />
      <path d="M61 81q26-18 48-51m0 0q26 37 62 53" fill="none" stroke="#dbef91" strokeWidth="4" />
      <path d="M21 126C0 108 17 60 63 51Q47 78 43 112Q42 130 31 151L23 130" fill={paint('leaf')} stroke="#4e764d" />
      <path d="M17 115Q12 153 28 163m15-49q4 25-3 34m154-36q2 37 20 38m-11-36q21 9 15 25" stroke="#477951" fill="none" strokeWidth="4" />
      {[21,34,202,214].map((x,i)=><path key={x} transform={`translate(${x} ${i%2?131:145})`} d="M0-13q17 7 4 34Q-11 7 0-13" fill={paint('lilac')} stroke="#714e84" />)}
      <path d="M98 35Q67 34 65 7q27 2 39 19 8-29 42-25-5 30-48 34Z" fill={paint('leaf')} stroke="#45794a" />
      <Star x={150} y={71} size={12} />
    </> : <>
      <circle cx="114" cy="32" r="20" fill={paint('honey')} />
      <path d="M114 13q8-19 33-8-14 16-33 8Z" fill={paint('leaf')} stroke="#427747" />
      <path d="M100 29q1-7 9-8" fill="none" stroke="#fff7ab" />
    </>}
    <Capy x={120} y={100} scale={.81} />
    <Window x={66} y={152} color="light" scale={.92} />
    <Window x={174} y={152} color="light" scale={.92} />
    <Door color={willow ? 'wood' : 'cinnamon'} tall={7} />
    <Blossoms x={51} y={189} /><Blossoms x={191} y={190} scale={1.13} />
  </>
}

function Awning({ color, y }: { color: Paint; y: number }) {
  return <g transform={`translate(28 ${y})`} strokeWidth="2">
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${12+i*20} 0h20l${(i-3)*3} 21q-11 15-23 0Z`} fill={paint(i%2===0?color:'cream')} />)}
    <path d="M9-2h165" stroke="#ffdda0" strokeWidth="5" />
  </g>
}

function Salon() {
  return <>
    {[41,199].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <rect x="-17" y="65" width="34" height="126" rx="12" fill={paint('rose')} />
      <path d="M-24 77Q-6 56 0 22q7 37 24 55-22 10-48 0Z" fill={paint('orchid')} />
      <path d="M-11 69 0 46" stroke="#ffd7bc" />
      <Star x={0} y={23} />
    </g>)}
    <Porch color="rose" trim="orchid" />
    <path d="M19 109Q17 84 52 79C54 37 95 30 115 38 152 17 188 50 189 78Q224 78 222 109Z" fill={paint('orchid')} />
    <path d="M30 97Q37 86 60 88q4-40 41-40m61-4q19 7 20 39 19-1 29 14" stroke="#ffd2da" strokeWidth="5" fill="none" />
    <circle cx="120" cy="61" r="44" fill={paint('honey')} />
    <circle cx="120" cy="61" r="36" fill="#fff3d2" strokeWidth="2" />
    <path d="M133 71 104 32q-6 15 18 38l7 9M108 71l29-39q6 15-19 38l-7 9" fill="#98dada" stroke="#715078" />
    <circle cx="106" cy="78" r="10" strokeWidth="6" stroke="#9d396c" />
    <circle cx="134" cy="78" r="10" strokeWidth="6" stroke="#9d396c" />
    <circle cx="120" cy="57" r="4" fill="#ffa552" />
    <path d="M120 16 104 1Q89 14 102 26l18-5 18 5q13-12-2-25Z" fill={paint('orchid')} />
    <circle cx="120" cy="18" r="7" fill={paint('honey')} />
    <Awning color="orchid" y={105} />
    <Door color="orchid" />
    {[65,175].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <ellipse cy="155" rx="21" ry="25" fill={paint('glass')} />
      <path d="m-10 151 8-10m-5 18 13-17" stroke="#fff" />
      <path d="M-12 179q-14-23 0-20h24q14-3 0 20Z" fill={paint('orchid')} strokeWidth="2" />
      <path d="M-15 180h30" strokeWidth="5" />
    </g>)}
    <Blossoms x={28} y={191} scale={.7} /><Blossoms x={210} y={191} scale={.72} />
    <g transform="translate(12 17) scale(.35)"><ShopAccents place="salon" /></g>
  </>
}

function Bakery() {
  return <g stroke="#49332F">
    <path d="M52 114 40 44h28l8 59" fill={paint('cinnamon')} />
    <rect x="34" y="34" width="39" height="15" rx="5" fill={paint('cream')} />
    <path d="M54 24Q34 15 49 4m9 16q-2-11 12-11" stroke="#fffcee" strokeWidth="8" opacity=".87" />
    <Porch color="cream" trim="berry" />
    <path d="M22 112C17 77 48 57 81 63 90 37 159 28 170 62Q221 64 217 112Z" fill="#E85D78" />
    <path d="M34 99Q39 71 79 74m93 1q27-1 32 18" fill="none" stroke="#ffb6b1" strokeWidth="5" />
    <g transform="translate(120 64) rotate(-12)">
      <DoughnutSign />
    </g>
    <BakeryAwning x={23} y={106} width={194} height={28} stripes={9} inset={13} />
    <Door color="berry" />
    {[64,176].map(x => <g key={x} transform={`translate(${x} 135)`}>
      <rect x="-24" width="48" height="44" rx="11" fill="#7b4044" />
      <path d="M-22 23h44" stroke="#FFF1D6" />
      <path d="M-13 20q-19-5-2-20l11 16 14-16q23 10 3 20Z" fill={paint('honey')} strokeWidth="2" />
      <path d="M-18 42q-5-15 15-15t19 15Z" fill="#FFF1D6" strokeWidth="2" />
      <path d="M-15 35q5-12 12-5 9-8 14 3l-6 3-7-2-6 3Z" fill="#ff8293" stroke="none" />
      <rect x="-27" y="41" width="54" height="6" rx="3" fill="#FFF1D6" strokeWidth="2" />
    </g>)}
    <Blossoms x={41} y={191} scale={.72} />
    <g transform="translate(8 20) scale(.5)"><ShopAccents place="bakery" /></g>
  </g>
}

function FlowerShop() {
  return <g stroke="#49332F">
    <path d="M38 185C5 155 29 90 92 74L144 76Q214 77 213 155Q216 194 196 196H44Z" fill={paint('glass')} stroke="#49332F" />
    <path d="M46 185Q31 150 67 98m-4 82q-2-42 22-64m74-13q32 42 20 80m14-77q21 30 8 76M32 142h177" stroke="#268D83" strokeWidth="5" />
    <path d="M42 137l12-21m6 15 5-9m121-9 8 15" stroke="#fffced" strokeWidth="5" />
    <rect x="27" y="173" width="184" height="20" rx="6" fill="#268D83" />
    <path d="M33 178h171" stroke="#8af2c3" />
    <path d="M75 194q-8-94 45-91t44 91Z" fill={paint('cream')} />
    <Door color="mint" tall={13} />
    <path d="M113 110Q20 138 6 46q38-7 85 34M129 102Q187 15 231 35 222 125 129 102" fill={paint('leaf')} stroke="#49332F" />
    <path d="M18 56q19 24 54 39m103-12 44-38" stroke="#e2f3a0" strokeWidth="4" />
    <g transform="translate(117 66)"><BloomSign /></g>
    <Blossoms x={36} y={171} scale={.8} /><Blossoms x={58} y={189} />
    <g transform="translate(4 16) scale(.5)"><ShopAccents place="flower-shop" /></g>
  </g>
}

function ToyShop() {
  return <>
    <Porch color="cream" trim="lake" />
    <g transform="translate(15 10) scale(.43)"><ShopAccents place="toy-shop" /></g>
    <Capy x={120} y={65} scale={1.13} />
    <path d="M64 95h20v13h22V95h28v13h22V95h22v36H64Z" fill={paint('berry')} />
    <rect x="71" y="124" width="99" height="10" rx="5" fill="#ffedba" />
    {[51,189].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <path d="M-25 190V99h50v91q-26 12-50 0Z" fill={paint('honey')} />
      <path d="M0 58V14l24 7L0 32" fill="#ed655f" />
      <path d="M-35 99Q-16 76 0 40q12 31 35 59-34 14-70 0Z" fill={paint('lake')} />
      <path d="M-19 91q10-12 16-29" stroke="#fffae6" strokeWidth="5" />
      <circle cy="39" r="7" fill={paint('honey')} />
      <Window x={0} y={143} scale={.9} color="light" />
      <path d="M-24 176q23 8 48 0v14q-24 10-48 0Z" fill={paint('lake')} />
    </g>)}
    <Door color="lake" />
    <path transform="translate(0 -9)" d="m92 49 4-23 17 16 11-22 10 21 15-13-1 25Z" fill={paint('honey')} />
    <Star x={120} y={33} size={7} />
    <g transform="translate(16 166) rotate(-10)"><rect width="32" height="31" rx="5" fill={paint('honey')} /><Star x={16} y={15} /></g>
    <circle cx="208" cy="182" r="17" fill={paint('berry')} />
    <path d="M193 177q18 7 21 19" stroke="#fff4ce" strokeWidth="5" fill="none" />
  </>
}

function PostOffice() {
  return <>
    <Porch color="cream" trim="cinnamon" />
    <path d="M15 132 33 89h177l15 43Z" fill={paint('cinnamon')} />
    <path d="M23 125h196m-185-9h169" stroke="#ffbda4" />
    <rect x="78" y="52" width="84" height="88" rx="8" fill={paint('cream')} />
    <path d="M61 65Q106 38 120 10q14 28 59 55Z" fill={paint('cinnamon')} />
    <circle cx="120" cy="10" r="6.5" fill={paint('honey')} />
    <circle cx="120" cy="75" r="30" fill={paint('honey')} />
    <circle cx="120" cy="75" r="24" fill="#fff9d8" />
    <path d="M120 57v3m0 30v3m-19-18h3m32 0h3m-30-5 11 6 8-12" stroke="#573d38" strokeWidth="4" fill="none" />
    <Window x={60} y={156} scale={.9} /><Window x={180} y={156} scale={.9} />
    <Door color="lake" tall={-3} />
    {[1,-1].map(s => <path key={s} transform={`translate(120 122) scale(${s} 1)`} d="M23-8Q53-6 75-32q8 14-8 25 8 9-11 14-3 10-33 7Z" fill="#fffbee" />)}
    <rect x="87" y="99" width="66" height="44" rx="6" fill="#fff0c3" />
    <path d="m90 103 30 23 30-23m-59 36 21-18m38 18-21-18" fill="none" stroke="#b27548" />
    <path d="M120 120c-9-14-25 0 0 14 25-14 9-28 0-14Z" fill="#ec6355" stroke="#ad453e" strokeWidth="2" />
    <g transform="translate(28 13) scale(.54)"><ShopAccents place="post-office" /></g>
    <rect x="185" y="149" width="31" height="47" rx="6" fill={paint('lake')} />
    <path d="M181 159q1-27 20-24 18 1 19 24Z" fill="#83c9ee" />
    <path d="M193 170h16" strokeWidth="6" />
  </>
}

function MusicShop() {
  return <>
    <path d="M32 187V97Q78 92 101 63C160-3 217 45 213 128V186Q126 209 32 187Z" fill={paint('night')} stroke="#583654" />
    <path d="M23 104Q10 51 49 32L35 8Q-5 44 3 91Q9 143 67 126V99Z" fill={paint('honey')} />
    <ellipse transform="rotate(-38 45 28)" cx="45" cy="28" rx="17" ry="30" fill="#994e35" stroke="#f3b740" strokeWidth="6" />
    <path d="M28 91Q75 90 101 54C145 6 203 29 209 82" fill="none" stroke="#ffcc70" strokeWidth="6" />
    <path d="M165 24Q142 69 191 69C151 104 114 39 165 24Z" fill={paint('light')} />
    <path d="M27 96C117 120 148 65 217 87l4 39Q179 105 123 130T25 130Z" fill="ivory" stroke="#583654" />
    {[42,60,78,96,114,132,150,168,186,204].map((x,i) => {
      const y = [99,100,101,98,94,89,85,82,82,84][i]
      return <g key={x} transform={`translate(${x} ${y})`} stroke="#563a56">
        <path d="M0 0v33" strokeWidth="2" />
        {i%4 !== 2 && <path d="M0 1v16" strokeWidth="9" />}
      </g>
    })}
    <Door color="lilac" tall={-1} />
    {[61,179].map(x => <g key={x}>
      <circle cx={x} cy="161" r="24" fill={paint('lilac')} stroke="#513758" />
      <circle cx={x} cy="161" r="17" fill="#544064" strokeWidth="1.5" />
      <circle cx={x} cy="161" r="8" fill="#ffca68" />
    </g>)}
    <Star x={190} y={20} /><Star x={207} y={54} size={7} />
    <g transform="translate(52 -4) scale(.5)"><ShopAccents place="music-shop" /></g>
    <Blossoms x={31} y={191} scale={.65} /><Blossoms x={214} y={190} scale={.66} />
  </>
}

function Library() {
  return <>
    <Porch color="wood" trim="cinnamon" />
    <path d="M79 184v-63l41-23 41 23v63" fill={paint('cream')} />
    {[51,189].map(x=><g key={x} transform={`translate(${x} 122)`}>
      <rect x="-21" width="42" height="57" rx="3" fill="#70413a" />
      {[4,29].map(y=><g key={y} transform={`translate(-14 ${y})`}>
        <path d="M0 1v18" stroke="#fb9c71" strokeWidth="8" />
        <path d="M10 5v14" stroke="#8adbd4" strokeWidth="8" />
        <path d="M19 2l8 17" stroke="#ffda69" strokeWidth="8" />
        <path d="M-6 22h40" stroke="#edb26f" strokeWidth="4" />
      </g>)}
    </g>)}
    <Door color="cinnamon" tall={8} />
    <path d="M11 98 25 60Q80 43 120 79 158 42 213 60L228 99v18q-58-16-108 14-48-29-109-14Z" fill={paint('cinnamon')} />
    {[1,-1].map(s => <g key={s} transform={`translate(120 0) scale(${s} 1)`}>
      <path d="M0 82Q39 42 90 53l11 54Q45 92 0 125Z" fill={paint('cream')} />
      <path d="M4 108Q51 77 98 93M5 116Q54 84 99 100" stroke="#be884b" strokeWidth="2" fill="none" />
      <path d="M19 81q23-18 58-16M40 80q16-8 40-6" stroke="#b17956" fill="none" />
    </g>)}
    <path d="M44 95q15-6 24-4l-2 55-11-13-11 9Z" fill={paint('mint')} />
    <path d="M86 43 84 15l23 13q12-6 25 0l24-13-3 28Q170 88 120 90T86 43Z" fill={paint('wood')} />
    {[105,135].map(x => <g key={x}>
      <circle cx={x} cy="52" r="16" fill="#fff8e3" /><circle cx={x} cy="53" r="7" fill="#493449" />
      <circle cx={x+2} cy="50" r="3" fill="white" stroke="none" />
    </g>)}
    <path d="m112 66 8-6 8 6-8 11Z" fill={paint('honey')} />
    <Blossoms x={40} y={192} scale={.9} /><Blossoms x={198} y={191} scale={.86} />
    <Star x={50} y={35} /><Star x={188} y={18} /><Star x={173} y={37} size={6} />
  </>
}

function Pond() {
  return <>
    <path d="M9 162C-3 135 38 95 83 114 131 59 239 92 230 157Q241 203 114 203T9 162Z" fill={paint('leaf')} stroke="#4c845c" />
    <path d="M15 167Q13 136 78 133C92 90 205 107 223 147Q246 194 117 197T15 167Z" fill={paint('pond')} stroke="#38877d" />
    <path d="M78 177q-29 7-51-3m140-4q31 4 42-7" stroke="#ffffea" strokeWidth="4" fill="none" />
    <path d="M44 86v62m17-65v57m116-52v52m18-61v69" stroke={ink} strokeWidth="12" />
    <path d="M44 86v62m17-65v57m116-52v52m18-61v69" stroke="#e99a5b" strokeWidth="7" />
    <path d="M35 145q85-18 170 0v9H35Z" fill={paint('wood')} />
    <path d="M90 200q39-15 12-50h37q-12 20 9 50Z" fill={paint('cream')} />
    <path d="M107 162h28m-27 11h28m-32 12h35" />
    <path d="M15 85Q76 84 118 18 156 78 224 85q-11 29-54 14-29 26-51 3-26 22-49-3-51 14-55-14Z" fill={paint('mint')} stroke={ink} />
    <path d="M27 88q26 7 42 1 24 18 50 4 33 14 50-5 25 8 42 0" stroke="#fff4ac" strokeWidth="4" fill="none" />
    <path d="M114 45Q96 70 71 88m54-43q16 26 44 42" stroke="#337e71" />
    <path d="M119 46Q78 46 76 12q18-1 30 13Q109 9 119 1q12 10 13 24 13-14 31-12-6 37-44 33Z" fill={paint('orchid')} stroke={ink} />
    {[66,173].map(x => <g key={x}>
      <ellipse cx={x} cy="116" rx="10" ry="13" fill={paint('light')} />
      <path d={`M${x} 129v6`} stroke="#cc6047" strokeWidth="5" />
    </g>)}
    <Capy x={120} y={128} scale={.69} />
    <Blossoms x={45} y={181} scale={.85} /><Blossoms x={205} y={152} scale={.62} />
    <path d="M174 171C159 146 190 140 189 164l14-4q5 29-32 20Z" fill="#fff9e5" strokeWidth="2" />
    <path d="M174 164h-9" stroke="#ea8539" strokeWidth="5" />
    <circle cx="179" cy="159" r="2" fill={ink} />
  </>
}

const exteriors = {
  garage: GarageFront,
  home: Cottage, salon: Salon, bakery: Bakery, 'toy-shop': ToyShop, 'flower-shop': FlowerShop,
  'post-office': PostOffice, 'music-shop': MusicShop, 'willow-cottage': () => <Cottage willow />,
  'little-library': Library, 'pond-garden': Pond,
}

const lanterns: Record<Place, [number, number][]> = {
  garage: [[34,132],[206,132]],
  home: [[66, 152], [174, 152]],
  salon: [[65, 152], [175, 152]],
  bakery: [[64, 154], [176, 154]],
  'flower-shop': [[55, 138], [185, 138]],
  'toy-shop': [[51, 143], [189, 143]],
  'post-office': [[60, 156], [180, 156]],
  'music-shop': [[61, 161], [179, 161]],
  'willow-cottage': [[66, 152], [174, 152]],
  'little-library': [[51, 145], [189, 145]],
  'pond-garden': [[66, 116], [173, 116]],
}

export const VillageArt = memo(function VillageArt({ place }: { place: Place }) {
  const Building = exteriors[place]
  return <svg viewBox="0 0 240 216" aria-hidden="true" data-village-art={place}
    fill="none" stroke={ink} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="120" cy="194" rx="112" ry="14" fill="#405d3a" opacity=".28" stroke="none" />
    <Building />
    <g className="village-night-lights" stroke="none" fill="url(#village-lantern)">
      {lanterns[place].map(([x,y]) => <circle key={x} cx={x} cy={y} r="32" />)}
      {place !== 'pond-garden' && <circle cx="120" cy="159" r="20" />}
    </g>
  </svg>
})
