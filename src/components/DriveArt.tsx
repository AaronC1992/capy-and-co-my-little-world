import { memo } from 'react'
import type { Ref } from 'react'
import { ROADS, STREET_STOPS } from '../game/street'
import type { RoadId } from '../game/street'
import type { Vehicle } from '../game/traffic'
import type { DayPhase } from '../game/weather'
import { VillageArt, VillagePaint } from './VillageArt'
import { Neighbor, NeighborVehicle } from './StreetTraffic'
import { ShadeTree } from './BackyardRoom'

const trim = '#49332f'
const paint = {
  'post-van': ['#5486bf', '#d9f3ff'],
  'school-bus': ['#ffb638', '#fff2b0'],
  'flower-truck': ['#e9677e', '#ffdbda'],
  roadster: ['#37ae99', '#b6f3dd'],
}

function NeighborCar({ kind, front }: { kind: Vehicle; front: boolean }) {
  const [body, light] = paint[kind]
  const low = kind === 'roadster'
  const bus = kind === 'school-bus'
  return <svg data-sprite={kind + (front ? '-front' : '-rear')} viewBox="0 0 180 150" fill={body}
    stroke={trim} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="90" cy="139" rx="85" ry="10" fill="#303343" opacity=".32" stroke="none"/>
    {[0,1].map(i => <g key={i} transform={i ? 'translate(180 0) scale(-1 1)' : undefined}>
      <rect x="26" y="108" width="25" height="33" rx="9" fill="#544c53"/>
      <path d="M27 83 14 66" fill="none" strokeWidth="6"/>
      <rect x="4" y="50" width="17" height="21" rx="6" fill={light}/>
    </g>)}
    <g transform={low ? 'translate(0 19)' : undefined}>
      <path d="M21 88 27 30Q28 10 49 9Q90 5 131 9Q152 10 153 30L159 88Z"/>
      <path d="M41 16Q90 9 139 16" stroke={light} strokeWidth="6" fill="none"/>
      <path d="M34 76 39 33Q40 25 50 25H130Q140 25 141 33L146 76Z" fill="#a4dbe4"/>
      {front ? <>
        <Neighbor x={114} y={56} scale={.92} hat={kind}/>
        {bus && <Neighbor x={65} y={56} scale={.78}/>}
        <path d="M95 77q19-27 39 0" fill="none" strokeWidth="6"/>
      </> : <path d="M37 76V65Q45 53 70 58L76 76M103 76l7-18q25-5 34 7v11" fill="#876156"/>}
      <path d="M45 51 62 31m-7 24 18-22" stroke="#fffef1" opacity=".68" strokeWidth="6"/>
      {bus && <path d="M90 26v52M53 9h8m58 0h8" strokeWidth="5"/>}
    </g>
    <rect x="17" y={low ? 91 : 73} width="146" height={low ? 35 : 53} rx="13"/>
    <path d={low ? 'M30 99h120' : 'M30 82h120'} stroke={light} strokeWidth="6"/>
    <rect x="14" y="117" width="152" height="14" rx="7" fill="#fbe2bc"/>
    {[39,141].map(x => <g key={x}>
      <rect x={x-12} y={low ? 99 : 88} width="24" height={low ? 13 : 22} rx={bus ? 4 : 10} fill={front ? '#fff5ae' : '#dc4252'}/>
      <path d={'M'+(x-4)+' '+(low?104:94)+'h7'} stroke="#fff8e5" strokeWidth="4"/>
    </g>)}
    {kind === 'post-van' && <g fill="#fff2d8"><rect x="71" y="86" width="38" height="24" rx="3"/><path d="m73 88 17 13 17-13"/></g>}
    {kind === 'flower-truck' && <g fill="#fff6df"><path d="M90 87c-11-10-17 1-12 6-14 5-4 16 4 12-3 13 16 13 15 1 11 4 18-9 6-13 5-8-6-15-13-6Z"/><circle cx="90" cy="97" r="6" fill="#ffcd4f"/></g>}
    {(bus || low) && <path d="M71 103q19 11 38 0" fill="none" strokeWidth="5"/>}
    <rect x="73" y="116" width="34" height="13" rx="4" fill="#fff8e0" strokeWidth="2"/>
  </svg>
}

export const DriveSprites = memo(function DriveSprites({ source }: { source: Ref<HTMLDivElement> }) {
  return <div hidden ref={source}>
    <VillagePaint />
    {(Object.keys(paint) as Vehicle[]).map(kind => <NeighborVehicle key={kind} kind={kind} sprite={paint[kind][0]}/>)}
    {STREET_STOPS.map(stop => <VillageArt place={stop.id} key={stop.id}/>)}
    {(Object.keys(paint) as Vehicle[]).map(kind => <NeighborCar key={kind} kind={kind} front/>)}
    {(Object.keys(paint) as Vehicle[]).map(kind => <NeighborCar key={kind} kind={kind} front={false}/>)}
    {(['spring','summer','fall'] as const).map(season =>
      <svg key={season} data-sprite={season} viewBox="-137 -268 280 285">
        <ShadeTree x={0} y={0} scale={1} season={season}/>
      </svg>)}
    <svg data-sprite="lamp" viewBox="0 0 84 258" stroke="#49392e" strokeLinejoin="round" strokeWidth="4" fill="#397a72">
      <ellipse cx="42" cy="247" rx="40" ry="10" fill="#4e5233" opacity=".2" stroke="none"/>
      <path d="M25 246v-11l9-6 3-152h10l3 152 9 6v11Z"/>
      <path d="M33 217h18M32 98h20" stroke="#dc9c55" strokeWidth="8"/>
      <path d="M12 39h60L62 82H22Z" fill="#ffeea3"/><path d="M28 40l5 41m23-41-5 41"/>
      <path d="M5 39q0-10 19-14L42 8l18 17q19 4 19 14Z"/><circle cx="42" cy="9" r="6" fill="#ecb34f"/>
      <path d="m15 108 55-2M20 105v44l12-9 11 9v-44" fill="#ef7962"/>
    </svg>
    <svg data-sprite="garden" viewBox="0 0 186 74">
      <ellipse cx="93" cy="62" rx="91" ry="11" fill="#586d43" opacity=".35"/>
      <path d="M10 60q-10-33 24-29Q43 0 78 18q31-33 58 4 33-7 39 37Z" fill="#5ba869" stroke="#45694a" strokeWidth="4"/>
      <path d="M39 35q8-20 32-12m21-7q23-15 40 12" stroke="#aaca69" fill="none" strokeLinecap="round" strokeWidth="7"/>
      {[30,59,97,123,156].map((x,i) => <g key={x} transform={'translate('+x+' '+[49,35,46,27,48][i]+')'}>
        <path d="M0-8C8-18 16-8 10-2Q23 7 8 8Q0 22-8 8Q-23 7-10-2C-16-8-8-18 0-8" fill={i%2?'#ff94a2':'#fff2cf'}/>
        <circle r="5" fill="#fabb38"/>
      </g>)}
    </svg>
    {Object.entries(ROADS).map(([id, road]) =>
      <svg key={id} data-sprite={'gate-'+id} viewBox="0 0 440 230" fill={road.color} stroke="#533e35" strokeWidth="5" strokeLinejoin="round">
        {[0,1].map(side => <g key={side} transform={side ? 'translate(440 0) scale(-1 1)' : undefined}>
          <ellipse cx="38" cy="218" rx="38" ry="10" fill="#445246" opacity=".32" stroke="none"/>
          <path d="M24 212V59h27v153Z" fill="#f7d69f"/>
          <path d="M14 214v-28h46v28ZM15 60V36h44v24Z"/>
          <path d="M10 39 37 8l28 31Z" fill="#f59957"/>
          <path d="M40 53q15 57 83 4L43 141Z" fill="#c79264"/>
        </g>)}
        <path d="M48 56Q220 122 392 56" fill="none" strokeWidth="3"/>
        {Array.from({length:11},(_,i) => <path key={i} transform={'translate('+(73+29*i)+' '+(87-(5-i)**2*.88)+') rotate('+(5-i)*3+')'}
          d="M-12 0H12L0 23Z" strokeWidth="2" fill={['#ffbd53','#ff8079','#fff2be'][i%3]}/>)}
        <path d="M28 48Q220-21 412 48L406 76Q220 14 34 76Z"/>
        <path d="M45 55Q220-4 395 55" stroke="#fff4cf" strokeWidth="6" fill="none"/>
        <circle cx="220" cy="40" r="35" fill="#ffdb73"/>
        <path d="M212 62V40H198L220 16L242 40H228V62Z" fill="#fff7dc" strokeWidth="3"/>
      </svg>)}
  </div>
})

// Bake the detailed SVG illustrations once. Only bitmap blits and the road
// projection run per frame, even when a shop passes close to the windshield.
export function loadDriveSprites(source: HTMLDivElement, images: Map<string, HTMLCanvasElement>, low: boolean) {
  const serializer = new XMLSerializer()
  const defs = source.querySelector('defs')!
  for (const node of source.querySelectorAll<SVGSVGElement>('svg[data-sprite],svg[data-village-art]')) {
    const svg = node.cloneNode(true) as SVGSVGElement
    const building = svg.dataset.villageArt
    const id = building ?? svg.dataset.sprite!
    const size = (building ? 800 : 360) * (low ? .65 : 1)
    const box = node.viewBox.baseVal
    const scale = size / Math.max(box.width, box.height)
    svg.setAttribute('width', String(Math.round(box.width * scale)))
    svg.setAttribute('height', String(Math.round(box.height * scale)))
    if (building) {
      svg.prepend(defs.cloneNode(true))
      svg.querySelector('.village-night-lights')?.remove()
    }
    const image = new Image()
    image.onload = () => {
      const bitmap = document.createElement('canvas')
      bitmap.width = image.naturalWidth
      bitmap.height = image.naturalHeight
      bitmap.getContext('2d')?.drawImage(image, 0, 0)
      images.set(id, bitmap)
    }
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(serializer.serializeToString(svg))
  }
}

export const DriveHills = memo(function DriveHills({ road, phase }: { road: RoadId; phase: DayPhase }) {
  const night = phase === 'night'
  const hills = { capy: '#7ab38d', market: '#c0ab6f', willow: '#5eaf9e', melody: '#b597c2' }
  return <>
    <svg className="drive-sun" viewBox="0 0 90 90" aria-hidden="true">
      <circle cx="45" cy="45" r="40" fill={night ? '#fff6d5' : '#ffe078'} stroke="#ffedaf" strokeWidth="8"/>
      {night && <circle cx="61" cy="33" r="34" fill="#484a80"/>}
    </svg>
    <svg className="drive-hills" viewBox="0 0 1400 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    {[8,337,778,1164].map((x,i)=><path key={x} transform={'translate('+x+' '+[122,55,135,107][i]+')'}
      d="M0 58Q1 26 38 30Q80-27 122 28Q182 16 184 58Z" fill="#fffbeb" opacity={night ? .22 : .8}/>)}
    <path d="M0 213Q148 39 362 225Q505 130 708 249Q883 110 1048 227Q1274 68 1400 190V320H0Z" fill="#74adb9"/>
    <path d="M0 215Q119 146 294 244Q517 169 725 270Q883 215 1014 238Q1272 141 1400 209V320H0Z" fill={hills[road]}/>
    {Array.from({length:39},(_,i)=><g key={i} transform={'translate('+i*37+' '+(286-(i*73)%33)+')'}>
      {i%3 ? <circle r="38" fill={i%2?'#538968':'#689971'}/> : <g fill="#fff0c0">
        <path d="M-24-18h48v47h-48Z"/><path d="M-31-14 0-48 31-14Z" fill="#c97a58"/>
        <path d="M-13-3h9v14h-9Zm18 0h9v14H5Z" fill="#789faa"/>
      </g>}
    </g>)}
  </svg>
  </>
})
