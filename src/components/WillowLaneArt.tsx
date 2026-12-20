import { memo } from 'react'
import type { HomeRoomId } from '../game/home'
import { WILLOW_ROOMS } from '../game/willow'
import { Blossom, Leaf, Star } from './WorkshopArt'

function Wisteria({ x, y, length, mirror = false }: { x: number; y: number; length: number; mirror?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${mirror ? -1 : 1} 1)`} strokeLinejoin="round">
    <path d={`M0 0q-18 ${length*.35} 3 ${length*.62}t1 ${length*.38}`} fill="none" stroke="#688762" strokeWidth="2.5" />
    {Array.from({ length: 7 }, (_, i) => <Leaf key={i} x={i > 3 ? i*4-14 : -5} y={i*length/8} angle={i%2 ? -115 : 125} scale={.75-i*.045} />)}
    {[0,1,2,3,4,5].map(i=><g key={i} transform={`translate(${i%2 ? 8 : 1} ${length-15+i*7}) rotate(${i%2? -18:18}) scale(${1-i*.08})`}>
      <path d="M0-4Q-16 3-6 13q6 7 11-1Q12 3 0-4Z" fill={i%2?'#ceacce':'#ae95bd'} stroke="#896c94" strokeWidth="1.2" />
      <path d="M-4 4q-2 4 2 6" fill="none" stroke="#f9dae4" strokeWidth="2.2" />
    </g>)}
  </g>
}

function CottageSash({ color, width }: { color: string; width: number }) {
  return <g stroke="#946a61" strokeWidth="1.7" strokeLinejoin="round">
    {Array.from({ length: 8 }, (_,i)=><g key={i} transform={`translate(${width*i/8} 0) scale(${width/320} 1)`}>
      <path d="M0 0h40v33q-20 21-40 0Z" fill={i%2 ? '#fff0cf' : color} />
      <path d="M4 30q16 17 32 0" fill="none" stroke="#c48a74" strokeDasharray="2 3" />
    </g>)}
    {[0,1].map(i=><g key={i} transform={`translate(${i ? width : 0} 4) scale(${i?-1:1} 1)`}>
      <path d="M-7 0h84Q58 80 20 115l19 61q-24 17-59 5Q2 134-4 112Z" fill={color}/>
      <path d="M6 0Q26 36 6 111M45 0q-4 61-31 111m-2 9 6 59m-10-50-10 50" fill="none" stroke="#fff3d6" strokeWidth="4" opacity=".64"/>
      <rect x="-11" y="109" width="38" height="11" rx="5" fill="#f4c378" />
      <g transform="translate(9 114)"><Blossom kind={3} size={.49}/></g>
    </g>)}
    <path d={`M-22 0h${width+44}`} strokeWidth="7" strokeLinecap="round" />
    <path d={`M-22-1h${width+44}`} stroke="#f6cf9c" strokeWidth="2" strokeLinecap="round" />
  </g>
}

function Lantern({ x, y, tone }: { x: number; y: number; tone: string }) {
  return <g transform={`translate(${x} ${y})`} stroke="#9c765c" strokeWidth="1.8">
    <path d="M0-43v98m-6 4 6-7 6 7v11H-6Z" fill="#dea967"/>
    <rect x="-11" y="-6" width="22" height="53" rx="4" fill="#a87b59"/>
    <rect x="-21" width="42" height="41" rx="16" fill={tone}/>
    <path d="M-19 11h38m-40 9h42m-40 10h38" opacity=".5"/>
    <path d="M-7 4q-11 11-4 28" stroke="#fff4ce" strokeWidth="5" opacity=".8" fill="none" />
    <Star x={3} y={20} scale={.53} color="#fff0b0"/>
  </g>
}

function SilhouetteGarden({ x, y, width }: { x: number; y: number; width: number }) {
  return <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: Math.floor(width/23) }, (_,i)=><g transform={`translate(${i*23} 0)`} key={i}>
      <Leaf x={0} y={0} angle={-38} scale={.48+i%4*.09} />
      <Leaf x={-3} y={0} angle={31} scale={.44+i%3*.15} />
      {i%3!==2 && <g transform={`translate(-4 ${-16-i%4*5})`}><Blossom kind={[0,3,2,1,3][i%5]} size={.28+i%3*.05} /></g>}
    </g>)}
  </g>
}

export const CottageDetails = memo(function CottageDetails({ room }: { room: HomeRoomId }) {
  const { window: [x,y,w,h] } = WILLOW_ROOMS[room]
  if (room === 'backyard') return <>
    <SilhouetteGarden x={180} y={383} width={1183}/>
    {[[237,134],[471,93],[721,76],[968,102],[1267,127]].map(([x,length],i)=>
      <Wisteria key={x} x={x} y={84} length={length} mirror={i%2===1}/>)}
    {[362,589,844,1107].map((x,i)=><Lantern x={x} y={141} key={x} tone={i%2?'#ffd28c':'#eb9997'}/>)}
  </>
  if (room === 'living-room') return <>
    <SilhouetteGarden x={x+18} y={y+h-3} width={w}/>
    {[451,523,589,936,997,1053].map((x,i)=><Wisteria key={x} x={x} y={i===0||i===5 ? 66 : 48} length={[130,94,58,69,93,130][i]} mirror={i>2}/>)}
    <g stroke="#af795a" strokeWidth="2.1" strokeLinejoin="round">
      <path d="M608 51q151 113 305 0" fill="none" />
      {[650,702,762,822,874].map((x,i)=><g key={x} transform={`translate(${x} ${[77,99,106,99,77][i]})`}>
        <path d="M0 1v33" />
        <circle r="4.6" fill="#efb966"/>
        <path d="M0 21 12 38 0 55-12 38Z" fill={['#90c8b3','#eba7ab','#f6d373','#a7b6dc','#90c8b3'][i]}/>
        <path d="M0 27-6 38l5 8" stroke="#fff6d5" fill="none" />
      </g>)}
    </g>
  </>
  if (room === 'bedroom') return <>
    <g transform={`translate(${x-5} ${y-3})`}><CottageSash color="#ab9ac6" width={w+10}/></g>
    <g transform="translate(632 183)" stroke="#98769d" strokeLinejoin="round">
      <path d="M-74-20-27 11 9-42 43-24 67 30" strokeDasharray="5 4" strokeWidth="2" fill="none"/>
      {[[-74,-20],[-27,11],[9,-42],[43,-24],[67,30]].map(([x,y],i)=><Star key={x} x={x} y={y} scale={i%2?.52:.85} color="#ffe0a0"/>)}
      <path d="M-54 77q-31-3-19-24 5-10 18-8 6-36 39-24 9 3 15 15 26-8 29 15 25 18-9 26Z" fill="#fff1ed" strokeWidth="1.7"/>
      <path d="M-43 52q4 6 10 0m12 0q5 6 10 0" strokeWidth="2.5" fill="none"/>
      <path d="M-47 60h6m29 0h6" stroke="#e9b2b5" strokeWidth="6" strokeLinecap="round"/>
    </g>
  </>
  if (room === 'bathroom') return <>
    <g transform={`translate(${x-4} ${y-4})`}><CottageSash color="#db9995" width={w+8}/></g>
    <SilhouetteGarden x={x+17} y={y+h-2} width={w}/>
    {[456,824,1286].map((x,i)=><Wisteria x={x} y={20} key={x} length={i===1?124:88}/>)}
  </>
  return <>
    <g transform={`translate(${x} ${y})`}><CottageSash color="#82b9ac" width={w}/></g>
    {[[617,148,-7],[636,226,8],[998,132,6],[1018,217,-5]].map(([x,y,r],i)=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x="-40" y="-40" width="80" height="86" fill="#a56952" opacity=".2"/>
      <rect x="-41" y="-43" width="80" height="84" rx="3" fill="#ffefcf" stroke="#bd8b6f" strokeWidth="1.7"/>
      <rect x="-32" y="-34" width="62" height="58" fill={['#b3cacc','#d7b9c9','#ebbf98','#bbcca1'][i]} />
      {i%2?<Blossom kind={i-1} size={.73}/>:<Star y={-4} scale={1.15} color="#fff1b9"/>}
      <path d="M-16-43h32" stroke="#e29492" opacity=".81" strokeWidth="14" strokeDasharray="6 1" />
    </g>)}
  </>
})

export function LibraryNook() {
  return <g strokeLinejoin="round" strokeLinecap="round">
    <g stroke="#96694e" strokeWidth="2">
      <rect x="527" y="322" width="465" height="96" rx="9" fill="#be8764" />
      <rect x="537" y="343" width="445" height="62" rx="4" fill="#795447" />
      {Array.from({length:24},(_,i)=><g key={i} transform={`translate(${545+i*18} 403) rotate(180)`}>
        <rect x="-12" width="14" height={38+i*7%19} rx="2" fill={['#d98c8b','#93b9ae','#ecc27c','#b091aa'][i%4]} strokeWidth="1"/>
        <path d="M-10 8H0m-10 5H0m-10 18H0" stroke="#ffefc5" strokeWidth="1.5" />
      </g>)}
      <rect x="520" y="297" width="480" height="37" rx="16" fill="#8ab7a4"/>
      <path d="M531 315h458" stroke="#ffe3b5" strokeDasharray="4 4"/>
      {[565,951].map((x,i)=><g key={x} transform={`translate(${x} 268) rotate(${i?10:-10})`}>
        <path d="M-44-35q45 8 88 0-10 36 0 70-44-7-88 0 12-34 0-70Z" fill={i?'#d9aec0':'#efb778'}/>
        <path d="M-36-29q37 9 71 0-8 30 0 56-35-6-71 0 11-28 0-56Z" strokeDasharray="3 4" fill="none" stroke="#ffefc8"/>
        <Star scale={1.2} color="#fff4d2"/>
      </g>)}
      <path d="M479 65Q756-13 1041 65" strokeWidth="8" fill="none"/>
      <path d="M479 63Q756-15 1041 63" strokeWidth="3" stroke="#edbc84" fill="none"/>
      {[542,613,678,842,907,978].map((x,i)=><g key={x} transform={`translate(${x} ${[49,37,30,30,37,49][i]})`}>
        <path d={`M0 0v${i%2 ? 78:59}`} />
        <circle cy="28" r="4" fill="#dfb274"/>
        <Star y={i%2?78:59} scale={i%2?.83:.61} color={i%2?'#fed585':'#f6bcaf'}/>
      </g>)}
      <g transform="translate(760 110)">
        <path d="M0-83v22M39-43A58 58 0 1 0 54 19Q-22 49 0-12 13-42 39-43Z" fill="#f7c264" strokeWidth="2.5"/>
        <path d="M-45-9q3-29 32-36" fill="none" stroke="#fff3c3" strokeWidth="6"/>
        <path d="M-20 26q-6-18 0-46l15 9q17-5 25 0l12-9q8 48-12 52-27 7-40-6Z" fill="#b88870"/>
        <path d="M-16 16Q-25-14 5-4q29-10 22 18Q3 42-16 16Z" fill="#fff0ce"/>
        <path d="M-10 7q4-6 9 0m13 0q5-6 9 0" fill="none" strokeWidth="3"/>
        <path d="M1 10h9l-5 6Z" fill="#e19d51"/>
        <path d="M-13 32Q4 22 20 33q17-11 33-3l-4 23q-15-5-29 3-13-8-28-3Z" fill="#c87980"/>
        <path d="M-8 34q13-5 28 5 14-10 28-6M20 39v12" fill="none" stroke="#ffedba" strokeWidth="3"/>
      </g>
    </g>
    <Wisteria x={489} y={62} length={80}/>
    <Wisteria x={1032} y={62} length={93} mirror/>
    {[371,1154].map((x,i)=><Wisteria key={x} x={x} y={19} length={i?132:148} mirror={!i}/>)}
    {[556,606,656,706,756,806,856,906,956].map((x,i)=><Star key={x} x={x} y={468} scale={i%2?.37:.5} color="#f9d6a4"/>)}
  </g>
}

function Reeds({ x, y, mirror = false }: { x: number; y: number; mirror?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${mirror?-1:1} 1)`} strokeLinejoin="round">
    <ellipse rx="56" ry="10" fill="#537f66" opacity=".35"/>
    {[-29,-11,8,29].map((v,i)=><g transform={`translate(${v} 0) rotate(${v*.55})`} key={v}>
      <path d="M0 0V-102" stroke="#617e56" strokeWidth="4"/>
      <rect x="-6" y={-114+i%2*10} width="12" height="37" rx="6" fill="#ad7558" stroke="#8d654e" strokeWidth="2"/>
      <path d="M-2-99v15" stroke="#e3a570" strokeWidth="3"/>
      <path d="M0 0Q-20-12-17-65L0-11Q7-44 24-47 8-26 0 0Z" fill={i%2?'#93b076':'#76a275'} stroke="#597f5b" strokeWidth="2"/>
    </g>)}
  </g>
}

function Koi({x,y,angle,gold}:{x:number;y:number;angle:number;gold:boolean}) {
  const color = gold ? '#eeb257' : '#e77f64'
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <g className="pond-koi" stroke="#937765" strokeWidth="1.7" strokeLinejoin="round">
      <ellipse cx="-5" cy="10" rx="51" ry="13" opacity=".19" fill="#386657" stroke="none"/>
      <path d="M0-12Q8-36 26-34L14-10m-14 20q9 25 22 21l-9-21M-27 0Q-59-24-72-13l19 12-15 17q22-3 41-16Z" fill={color}/>
      <path d="M-45 1C-10-14 20-30 41-7q8 11-3 18Q24 23-10 11Z" fill="#fff2d6" />
      <path d="M-37 1Q-9-14-11 1t-26 0M-4-10Q7-22 13-8T-4-10M13 6q8-10 15 8Q14 21 13 6M22-6q9-11 17 1-3 11-17-1" fill={color} stroke="none"/>
      <path d="M-9-5q11-6 26-6" stroke="#fff" strokeWidth="3" fill="none"/>
      <circle cx="31" cy="-8" r="2.6" fill="#533e36"/><circle cx="31" cy="8" r="2.6" fill="#533e36"/>
    </g>
  </g>
}

export function PondBanks() {
  return <>
    <g stroke="#89a975" strokeWidth="2">
      {[379,469,553,661,764,886,970,1058].map((x,i)=><g key={x} transform={`translate(${x} ${327-i%3*21}) scale(${.67+i%4*.1})`}>
        <path d="M0 0v-50" stroke="#927f60" strokeWidth="10" />
        <path d="M-50-34Q-90-54-54-87q7-26 31-23 14-35 55-11 29 11 23 41 37 35-6 49-35 12-51-8-21 19-48 5" fill={i%3===0?'#dbac9c':i%2?'#99ba82':'#81ac85'} />
        <path d="M-39-83q6-14 22-13m21-14q20-8 28 9" fill="none" stroke="#f3dfb1" strokeWidth="6" strokeLinecap="round"/>
      </g>)}
    </g>
    <path d="M622 300Q780 320 756 444L430 510Q679 438 622 300Z" fill="#9bc3ba" stroke="#8cae93" strokeWidth="3"/>
    <path d="M665 320q59 42-8 92m-90 66 54-30" stroke="#e3e5ce" strokeWidth="5" fill="none"/>
    <SilhouetteGarden x={320} y={398} width={220}/>
    <SilhouetteGarden x={804} y={367} width={292}/>
  </>
}

export function PondDetails() {
  return <>
    <path d="M544 457q124 17 211-33L751 376l-157 20Z" fill="#9bc3ba"/>
    <path d="M495 444q18-20 53-19l-9 28-55-6M744 398q52-27 86 6l-22 13-54 4" fill="#baca9b"/>
    <path d="M501 436q24 0 39 7m203-30q24-9 68-10" stroke="#d9c9a3" strokeWidth="11" fill="none"/>
    <path d="M528 469q153 17 228-29" stroke="#dbf1df" strokeWidth="4" fill="none"/>
    <Koi x={563} y={662} angle={-22} gold={false}/>
    <Koi x={883} y={560} angle={161} gold/>
    <Koi x={1166} y={692} angle={-8} gold={false}/>
    {[[192,547],[377,504],[473,736],[919,730],[1112,546],[1322,652]].map(([x,y],i)=><g key={x} transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse rx="58" ry="13" cy="7" fill="#628e84" opacity=".38"/>
      <path d="M-47 6Q-74-23-7-20q76 1 51 26L18 3 33 13q-37 11-80-7Z" fill="#8db67b" stroke="#658e65" strokeWidth="2.4"/>
      <path d="M-38 3-12-4l-14-8m35 1 23 4" stroke="#c1d88a" fill="none" strokeWidth="2.2"/>
      {[ -62,-34,0,34,62 ].map(a=><g key={a} transform={`rotate(${a})`}>
        <path d="M0 3Q-18-8 0-37Q18-8 0 3Z" fill={i%2?'#f4b7c2':'#ffdfb4'} stroke="#bf817b" strokeWidth="2"/>
        <path d="M0-6V-22" stroke="#fff2e2" strokeWidth="3"/>
      </g>)}
      <ellipse rx="12" ry="6" fill="#f7c662" stroke="#bf817b" strokeWidth="2"/>
    </g>)}
    {[[84,656],[225,482],[410,824],[1037,817],[1387,742],[1428,551]].map(([x,y],i)=><Reeds key={x} x={x} y={y} mirror={i%2===1}/>)}
    {[86,130,209,311,1378,1437].map((x,i)=><Wisteria x={x} y={i<4? 188:216} length={i%2?70:111} key={x}/>)}
    <SilhouetteGarden x={265} y={868} width={238}/>
    <SilhouetteGarden x={1015} y={861} width={306}/>
    <Lantern x={1140} y={374} tone="#eba094"/>
    <Lantern x={1307} y={374} tone="#eba094"/>
  </>
}
