import { useId, useState } from 'react'
import type { CharacterId, Looks, Spot } from '../game/model'
import { RoomResidents } from './RoomResidents'
import { Icon } from './Icon'
import { Prize } from './BuildingSurprises'

function Lanterns() {
  return <g stroke="#654150" strokeWidth="3" strokeLinejoin="round">
    <path d="M0 0Q230 180 498 25T866 60Q983 117 1200 8" fill="none" stroke="#e0a469" strokeWidth="5"/>
    {[120,224,322,892,986,1082].map((x,i) => <g key={x} transform={'translate('+x+' '+[69,90,81,68,80,60][i]+')'}>
      <path d={'M0 0v'+(i%2 ? 74:36)} stroke="#ffcc71"/>
      <g transform={'translate(0 '+(i%2 ? 74:36)+')'}>
        <circle r="43" fill="#ffd984" opacity=".15" stroke="none"/>
        <path d="M0-19 8-6 22-4 12 7 14 22 0 15-14 22-12 7-22-4-8-6Z" fill="#ffdb78"/>
        <path d="M-8 0h4l4-8" stroke="#fff6c3" fill="none"/>
      </g>
    </g>)}
  </g>
}

function OwlDen() {
  const id = useId()
  return <svg className="owl-den" viewBox="0 0 1200 680" preserveAspectRatio="none" aria-hidden="true" stroke="#68424c" strokeWidth="3">
    <defs>
      <linearGradient id={id} x2="0" y2="1"><stop stopColor="#423966"/><stop offset="1" stopColor="#aa7091"/></linearGradient>
      <pattern id={id+'paper'} width="72" height="86" patternUnits="userSpaceOnUse">
        <path d="M36 4Q40 34 65 43 40 48 36 82 30 50 7 43 30 34 36 4Z" fill="none" stroke="#ffdaab" opacity=".14" strokeWidth="2"/>
        <circle cx="36" cy="43" r="5" fill="#ffd291" stroke="none" opacity=".3"/>
      </pattern>
    </defs>
    <path d="M0 0H1200V680H0Z" fill={'url(#'+id+')'}/>
    <path d="M0 0H1200V490H0Z" fill={'url(#'+id+'paper)'}/>
    <path d="M0 413H1200V514H0Z" fill="#85525e"/>
    <path d="M0 418H1200M0 494H1200" stroke="#d58c71" strokeWidth="12"/>
    {Array.from({length:6},(_,i)=><path key={i} d={'M0 '+(504+i*32)+'h1200v32H0Z'} fill={i%2?'#dba179':'#d19778'} stroke="#ba765f"/>)}
    <ellipse cx="600" cy="573" rx="508" ry="89" fill="#906586"/>
    <ellipse cx="600" cy="573" rx="474" ry="78" fill="#ba7a8f" stroke="#ffd394" strokeWidth="5" strokeDasharray="9 7"/>
    <ellipse cx="600" cy="569" rx="416" ry="63" fill="#cc8a91"/>
    <rect x="294" y="75" width="612" height="342" rx="60" fill="#87495c"/>
    <rect x="309" y="86" width="582" height="320" rx="55" fill="#412f54" stroke="#fed591" strokeWidth="6"/>
    {[0,1].map(side => <g key={side} transform={side?'translate(1200 0) scale(-1 1)':undefined}>
      <path d="M0 72Q125 216 0 503H265Q120 185 353 0H0Z" fill="#955565"/>
      <path d="M18 472Q138 308 70 151M214 459Q129 270 242 83M145 200Q136 103 287 15" stroke="#c07972" strokeWidth="12" fill="none"/>
      <rect x="44" y="184" width="217" height="306" rx="26" fill="#bd7a69"/>
      <rect x="57" y="195" width="191" height="278" rx="18" fill="#664358"/>
      {[275,361,447].map((y,row)=><g key={y}>
        {Array.from({length:9},(_,i)=><g key={i} transform={'translate('+(65+i*20)+' '+y+')'}>
          <rect y={-53-(i*5+row*8)%20} width="19" height={53+(i*5+row*8)%20} rx="3" fill={['#e89685','#7bb6a8','#ffd282','#927bb8','#e4b69e'][(i+row*2)%5]}/>
          <path d="M3-43H16M3-11H16" stroke="#ffe4ad"/><circle cx="10" cy="-26" r="3" fill="#fff0bd" stroke="none"/>
        </g>)}
        <rect x="48" y={y} width="212" height="10" rx="4" fill="#efb37c"/>
      </g>)}
      <path d="M0 0H504Q370 94 262 64 116 142 0 91Z" fill="#994f62"/>
      <path d="M0 80Q130 129 262 54 376 85 483 0" fill="none" stroke="#ffcc7c" strokeWidth="7"/>
      <path d="M285 53Q272 195 355 263L299 412H243q-34-141 42-359Z" fill="#ac576c"/>
      <path d="M272 129q4 81 55 136l-44 127" fill="none" stroke="#dd8291" strokeWidth="12"/>
      <path d="M263 263h80v20h-80Z" fill="#ffc978"/>
      <ellipse cx="148" cy="516" rx="138" ry="21" fill="#704956" opacity=".36"/>
      <rect x="22" y="454" width="228" height="59" rx="29" fill="#5a968e"/>
      <rect x="29" y="445" width="215" height="43" rx="22" fill="#8bc6ae" stroke="#ffdf9f" strokeDasharray="8 6"/>
      <path d="M83 458q11-64 63-57 44 6 55 57Z" fill="#ffce73"/>
      <path d="M113 436q7-9 14 0m25 0q7-9 14 0m-34 7q6 8 13 0" fill="none" strokeLinecap="round"/>
    </g>)}
    <rect x="278" y="386" width="644" height="22" rx="10" fill="#ffc57f"/>
    <path d="M294 408h614v24H294Z" fill="#b77367"/><path d="M309 419h582" stroke="#ffd995" strokeDasharray="8 13" strokeWidth="6"/>
    <Lanterns/>
  </svg>
}

function OwlTale({ page }: { page: number }) {
  return <svg viewBox="0 0 500 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true" stroke="#54374b" strokeWidth="3" strokeLinejoin="round">
    <rect width="500" height="230" fill={['#534981','#526d9e','#e79c93'][page]} stroke="none"/>
    <circle cx={page===2?233:370} cy="60" r="44" fill="#ffe19a" stroke="#fff3bd" strokeWidth="6"/>
    {[32,72,143,179,248,320,435,474].map((x,i)=><path className="story-twinkle" key={i} transform={'translate('+x+' '+(16+(x*3)%62)+')'} d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z" fill="#fff4bd" stroke="none"/>)}
    <path d="M0 148Q66 65 164 126T372 112Q446 82 500 153V230H0Z" fill="#6a8d90"/>
    <path d="M0 173Q135 100 238 154T500 128V230H0Z" fill="#81ad91"/>
    {page===1 ? <g fill="#79c0cc">
      <path d="M0 155Q86 145 209 165T500 163V230H0Z"/>
      <path d="M20 190h86m201-8h143m-220 27h80" stroke="#d5ece4" strokeWidth="5" strokeLinecap="round"/>
    </g> : [30,87,155,354,423,471].map((x,i)=><g key={x} transform={'translate('+x+' '+(138+i%2*38)+')'}>
      <rect x="-6" width="12" height="60" fill="#bd7e63"/>
      <path d="M0-66 38 0H26L48 27H-48L-26 0H-38Z" fill={i%2?'#4e8380':'#88b388'}/>
    </g>)}
    <g key={page} className="owl-actor">
      {page===1 && <path d="M147 147Q250 186 349 147L313 187H182Z" fill="#f09966"/>}
      <g transform={page===0?'translate(250 113)':page===1?'translate(239 111)':'translate(203 121)'}>
        <ellipse cy="17" rx="39" ry="44" fill="#b67a59"/>
        <ellipse cy="23" rx="26" ry="31" fill="#ffdfad"/>
        <path d="M-28 16q-64 0-52-39Q-38-23-28 16ZM28 16q64 0 52-39Q38-23 28 16Z" fill="#b67a59"/>
        <path d="M-46-20v-45l27 17q20-7 38 0l27-17v45q4 39-46 40t-46-40Z" fill="#dc9767"/>
        {[-20,20].map(x=><g key={x}><circle cx={x} cy="-17" r="20" fill="#fff4cf"/><circle cx={x} cy="-15" r="8" fill="#512f40"/><circle cx={x+3} cy="-19" r="3" fill="white" stroke="none"/></g>)}
        <path d="M-8-4H8L0 6Z" fill="#f3a239"/>
        <path d="M-32 16q32 15 64 0v12q-32 13-64 0Z" fill="#e77f93"/>
      </g>
      {page===2 && <g transform="translate(314 140)">
        <path d="M0 5Q-53-56-51-3q-4 21 16 19-3 42 35 5 38 37 35-5 20 2 16-19Q53-56 0 5Z" fill="#f9b1d1"/>
        <circle r="23" fill="#ffd18d"/><path d="M-7-18q-4-27-20-26m34 26q4-27 20-26" strokeWidth="5" fill="none"/>
        <path d="M-11 0h1m20 0h1" strokeWidth="7" strokeLinecap="round"/>
        <path d="M-5 7q5 5 10 0" fill="none"/>
      </g>}
    </g>
    {[0,1,2].map(i=><circle key={i} cx={220+i*30} cy="212" r="7" fill={i===page?'#ffe79f':'#725070'}/>)}
  </svg>
}

export function OwlStoryRoom({ active, guests, looks, select, onChime, leave }: {
  active: CharacterId | null; guests: CharacterId[]; looks: Looks; select: (friend: CharacterId) => void
  onChime: () => void; leave: () => void
}) {
  const [page,setPage] = useState(0)
  const [positions,setPositions] = useState<Partial<Record<CharacterId,Spot>>>(() => Object.fromEntries(guests.map((friend,i) =>
    [friend, { x: [.3,.7,.45,.55][i%4], y: .89 }])))
  return <div className="world-visit-scene owl-room room-view">
    <OwlDen/>
    <button type="button" className="story-screen" aria-label="Next scene of the owl story" onClick={() => {
      setPage((page+1)%3)
      onChime()
    }}><OwlTale page={page}/><span><Icon name="arrow" /></span></button>
    <Prize collection="library" x={50} y={48} />
    <Prize kind="tea" x={38} y={51} />
    <Prize kind="star" x={62} y={51} />
    <RoomResidents active={active} looks={looks} residents={guests} positions={positions} movable onSelect={select}
      onMove={(friend, spot) => setPositions(previous=>({...previous, [friend]:spot}))} />
    <button type="button" className="story-exit world-button" aria-label="Back to Little Library" onClick={leave}>
      <Icon name="arrow"/><svg viewBox="0 0 60 60" width="40" height="40" stroke="#714739" strokeWidth="3" strokeLinejoin="round" fill="#ffd47c">
        <path d="M3 13q14-7 27 3 13-10 27-3v38q-16-7-27 1-11-8-27-1Z"/><path d="M30 16v35M10 23h12m-12 8h12m16-9h12m-12 8h12"/>
      </svg>
    </button>
  </div>
}
