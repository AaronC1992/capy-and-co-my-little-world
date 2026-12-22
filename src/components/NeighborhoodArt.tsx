import { PondBanks, PondDetails } from './WillowLaneArt'
import { memo, useEffect, useEffectEvent, useId, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, Ref } from 'react'
import { CAPY_STREET, GLOBE_SCENE, isCapyShop, projectGlobe, WILLOW_LANE } from '../game/globe'
import type { Place } from '../game/globe'
import type { Look } from '../game/model'
import { JUNCTIONS, roadAt, ROADS, STREET_STOPS, streetLimits } from '../game/street'
import type { RoadId } from '../game/street'
import { SPRING_MORNING, type DayPhase } from '../game/weather'
import { BackyardDuck, GardenFlower, ShadeTree } from './BackyardRoom'
import { Capybara } from './Capybara'
import { SHOP_DOOR_X, ShopStorefront } from './CapyShopStorefronts'
import { OutdoorSky } from './OutsideArt'
import { SALON_DOOR_X, SalonStorefront } from './SalonStorefront'

const OUTLINE = '#9a806b'

export function MapCloud({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 260 86" aria-hidden="true">
    <path d="M9 65q-3-18 29-21 4-21 40-21 19-25 51-18 25 4 33 23 25-12 52 3 11 6 13 16 23 1 25 15 5 20-45 20H51Q8 82 9 65Z"
      fill="#fffaf0" stroke="#b7d8e2" strokeWidth="2" />
    <path d="M14 66q17 10 51 6 30-7 58-1 31 6 63-2 30 4 61-4-5 16-42 16H53q-32 0-39-15Z" fill="#d7e9f2" opacity=".85" />
    <path d="M76 27q16 2 26 12m58-10q-12 5-17 15m60-7q8 4 11 11" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
  </svg>
}

function FrontWindow({ x, y, width, height, arch = false, display = 'curtain' }: {
  x: number; y: number; width: number; height: number; arch?: boolean; display?: 'curtain' | 'books'
}) {
  const windowId = useId()
  const radius = arch ? Math.min(width * .34, height * .3) : 4
  return <g transform={`translate(${x} ${y})`}>
    <defs><clipPath id={windowId}><rect width={width} height={height} rx={radius} /></clipPath></defs>
    <rect x="-6" y="0" width={width + 15} height={height + 14} rx={radius + 4} fill="#875c49" opacity=".12" />
    <rect x="-5" y="-5" width={width + 10} height={height + 12} rx={radius + 4} fill="#b28d72" stroke={OUTLINE} strokeWidth="1.7" />
    <g clipPath={`url(#${windowId})`}>
      <g transform={`scale(${width / 100} ${height / 100})`}>
        <rect width="100" height="100" fill={display === 'curtain' ? '#c9d8c8' : '#e2c3a4'} />
        {display === 'curtain' && <>
          <path d="M0 64q29-15 52 1t48-4v39H0Z" fill="#a3bca6" />
          <path d="M0 0h29q-3 27-18 44L0 43ZM100 0H71q3 27 18 44l11-1Z" fill="#efd2ab" />
          <path d="M4 2v31m12-31-6 27m85-27v30M85 2l5 27" fill="none" stroke="#c6a78d" strokeWidth="2" />
        </>}
        {display === 'books' && <>
          <path d="M0 53h100m-100 35h100" stroke="#a7836e" strokeWidth="5" />
          {[12, 23, 34, 61, 73, 85].map((cx, index) => <g key={cx} fill={['#9cae9f', '#c3919e', '#bca2bd'][index % 3]}>
            <rect x={cx} y={29 - index % 3 * 4} width="7" height={22 + index % 3 * 4} rx="1.5" />
            <rect x={cx} y={62 + index % 3 * 3} width="8" height={24 - index % 3 * 3} rx="1.5" />
            <path d={`M${cx + 1} 44h5m-5 34h6`} stroke="#f4dcbc" strokeWidth="2" />
          </g>)}
        </>}
      </g>
    </g>
    <rect x="2" y="2" width={width - 4} height={height - 4} rx={Math.max(2, radius - 2)} fill="none" stroke="#fff0d4" strokeWidth="1.9" opacity=".54" />
    <path d={`M7 ${height * .73}l${width * .56} -${height * .59}m-5 ${height * .58} ${width * .39} -${height * .44}`}
      fill="none" stroke="#f7f0d9" opacity=".74" strokeWidth="3.4" strokeLinecap="round" />
    <path d={`M${width / 2} 1v${height - 2}M2 ${height * .53}h${width - 4}`} stroke="#f3ddba" strokeWidth="4" />
    <rect x="-9" y={height + 1} width={width + 18} height="7" rx="2.5" fill="#dfbb93" stroke={OUTLINE} strokeWidth="1.3" />
  </g>
}

function Door({ x = 138, y = 235, width = 70, height = 130, color }: { x?: number; y?: number; width?: number; height?: number; color: string }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d={`M-7 ${height}V37q0-43 ${width / 2 + 7}-43T${width + 7} 37v${height - 37}Z`} fill="#c4a282" stroke={OUTLINE} strokeWidth="2.3" />
    <path d={`M0 ${height}V38Q0 0 ${width / 2} 0t${width / 2} 38v${height - 38}Z`} fill={color} stroke="#9a826a" strokeWidth="2" />
    <path d={`M8 ${height - 14}V39Q8 11 ${width / 2} 11t${width / 2 - 8} 28v${height - 53}Z`} fill="none" stroke="#fff2d3" strokeWidth="2" opacity=".45" />
    <path d={`M17 ${height - 13}V56m${width - 34} ${height - 69}V56`} stroke="#795f58" strokeWidth="1.4" opacity=".25" />
    <rect x={width / 2 - 12} y="20" width="24" height="26" rx="9" fill="#d7e0cd" stroke="#a99075" strokeWidth="1.7" />
    <path d={`M${width / 2} 21v24`} stroke="#f8eacb" strokeWidth="2" />
    <circle cx={width - 14} cy={height * .6} r="4.6" fill="#e8c58c" stroke="#a88968" strokeWidth="1.3" />
    <path d={`M-10 ${height}h${width + 20}l12 12H-22Zm-13 12h${width + 46}l4 7H-27Z`} fill="#ccb79d" stroke="#a68c72" strokeWidth="1.2" />
  </g>
}

function FlowerBox({ x, y, width = 58 }: { x: number; y: number; width?: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d={`M0-5q${width / 2} -21 ${width} 0v14H0Z`} fill="#93aa7a" />
    {[.22, .52, .78].map((fraction, i) => <g key={fraction} transform={`translate(${width * fraction} ${i === 1 ? -14 : -7}) scale(.47)`}>
      <GardenFlower petal={['#f0dfb6', '#e2a8ac', '#eac58e'][i]} />
    </g>)}
    <path d={`M-3 1h${width + 6}l-5 16H2Z`} fill="#c69a76" stroke={OUTLINE} strokeWidth="1.3" />
    <path d={`M3 6h${width - 6}m-${width - 10} 5h${width - 10}`} stroke="#eec9a0" strokeWidth="1.5" />
  </g>
}

function Lamp({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`} stroke="#9a7b5d" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M0 12V3q0-8 10-8" fill="none" /><path d="m-9 13 9-4 9 4-2 20H-7Z" fill="#f5d897" />
    <path d="M0 15v16m-9-19h18m-16 21H7" fill="none" />
  </g>
}

function PorchPlanter({ x, y, bloom }: { x: number; y: number; bloom: string }) {
  return <g transform={`translate(${x} ${y})`}>
    <ellipse cx="1" cy="3" rx="18" ry="5" fill="#797858" opacity=".2" />
    <path d="M-15-15q-7-13 0-18 5-6 11-2 2-14 11-10 8 2 6 13 12 0 8 11-3 10-36 6Z"
      fill="#91aa79" stroke="#799365" strokeWidth="1.6" />
    <g transform="translate(-8 -29) scale(.36)"><GardenFlower petal={bloom} /></g>
    <g transform="translate(8 -35) scale(.31)"><GardenFlower petal="#f0dcaa" /></g>
    <path d="M-16-16h32L11 1H-10Z" fill="#c49375" stroke="#aa7e65" strokeWidth="1.65" />
    <path d="M-15-13h30m-20 3 1 9" stroke="#ecc4a2" strokeWidth="1.7" />
  </g>
}

function WillowVine({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0 73q19-19 4-36T5 0" fill="none" stroke="#819b72" strokeWidth="2.6" strokeLinecap="round" />
    {[10, 24, 38, 52, 63].map((cy, index) => <path key={cy}
      d={index % 2 ? `M6 ${cy}q7-15 18-10-5 11-18 10Z` : `M6 ${cy}q-13-2-17-12 15-4 17 12Z`}
      fill={index % 2 ? '#8fa57b' : '#a6bc8d'} stroke="#78936c" strokeWidth="1.1" />)}
    <g transform="translate(7 29) scale(.25)"><GardenFlower petal="#d4aac1" /></g>
  </g>
}

type Landmark = 'cottage' | 'willow' | 'library'

function VillageBuilding({ building, x, y, scale }: { building: Landmark; x: number; y: number; scale: number }) {
  const id = useId()
  const cottage = building === 'cottage' || building === 'willow'
  const library = building === 'library'
  const wall = { cottage: '#f3e3c6', willow: '#f0e1cd', library: '#ddd0dc' }[building]
  const roof = { cottage: '#d6a080', willow: '#8fafaa', library: '#a69ab8' }[building]
  const roofTrim = { cottage: '#b18169', willow: '#739792', library: '#8c7b9e' }[building]
  const side = { cottage: '#d9b396', willow: '#cbb9a1', library: '#c2adc5' }[building]
  const roofShape = cottage ? 'M-8 162 160 37q16-13 32 1L361 161l-17 24L176 66 12 183Z'
    : 'M-4 155 106 65l70-44 70 44 111 90-15 23-166-115L11 176Z'
  const doorColor = { cottage: '#a1b593', willow: '#d8af7f', library: '#bc9ea5' }[building]
  return <g transform={`translate(${x} ${y}) scale(${scale})`} strokeLinejoin="round">
    <defs>
      <linearGradient id={`${id}-wall`} x2="0" y2="1"><stop stopColor={wall} /><stop offset="1" stopColor={cottage ? '#dec4a6' : '#c6b2c4'} /></linearGradient>
      <linearGradient id={`${id}-tiles`} x2="0" y2="1"><stop stopColor={roof} /><stop offset="1" stopColor={roofTrim} /></linearGradient>
      <pattern id={`${id}-shingles`} width="32" height="22" patternUnits="userSpaceOnUse">
        <path d="M-16 0q8 13 16 0 8 13 16 0 8 13 16 0m-32 11q8 13 16 0 8 13 16 0" fill="none" stroke={roofTrim} strokeWidth="1.8" />
        <path d="M5 14q3 4 6 1m10-12q4 4 7 0" fill="none" stroke="#f5dfc9" strokeWidth="1.05" opacity=".65" />
      </pattern>
      <clipPath id={`${id}-roof`}><path d={roofShape} /></clipPath>
    </defs>
    <ellipse cx="180" cy="377" rx="202" ry="15" fill="#7b8462" opacity=".22" />
    <path d="M327 164 377 142v201l-50 22Z" fill={side} stroke={OUTLINE} strokeWidth="2.2" />
    <path d="m327 350 50-22v17l-50 22Z" fill="#baa38b" stroke={OUTLINE} strokeWidth="1.4" />
    <path d="m331 177 43-19v18l-43 19Z" fill={roofTrim} opacity=".45" />
    <path d="m339 191 31-14m-31 32 30-14m-30 109 29-13m-29 30 29-13" stroke="#f7dfc4" strokeWidth="1.55" opacity=".55" />
    <g transform="matrix(.57 -.26 0 1 341 230)">
      <FrontWindow x={0} y={0} width={48} height={61} arch={library} display={library ? 'books' : 'curtain'} />
    </g>
    <path d={library ? 'M176 22 213 6 397 140l-39 16Z' : 'M175 37 218 16 403 142l-44 23Z'} fill={roofTrim} stroke={OUTLINE} strokeWidth="2.3" />
    <path d="M193 35 371 158m-134-111 143 103m-109-85 118 79" fill="none" stroke="#f1cfb2" strokeWidth="2.1" opacity=".62" />
    {cottage && <g stroke={OUTLINE} strokeWidth="2">
      <path d="M52 127V32h34v74Z" fill="#c9a68a" /><path d="m86 31 11-6v73l-11 14Z" fill="#b0927b" />
      <rect x="46" y="25" width="49" height="15" rx="4" fill="#dbb99a" />
      <path d="M54 55h31m-30 17h30m-20-16v16m8 1v16m-20 10h28" fill="none" stroke="#aa8a72" opacity=".7" />
    </g>}
    <path d="M16 365V155L174 49l158 106v210Z"
      fill={`url(#${id}-wall)`} stroke={OUTLINE} strokeWidth="2.6" />
    <path d="M17 363h313v-25H17Z" fill={library ? '#b3a4b5' : '#ccb299'} stroke={OUTLINE} strokeWidth="1.6" />
    {[23, 49, 74, 264, 288, 317].map((cx, i) => <path key={cx} d={`M${cx} ${345 + i % 2 * 10}h17`} stroke="#a9917b" strokeWidth="1.5" opacity=".7" />)}
    <path d="M27 354V180m298 174V180" stroke={cottage ? '#c7a588' : roofTrim} strokeWidth="7" opacity=".65" />
    <path d="M38 180h271M39 187h271m-267 32h19m222-27h18" stroke="#fff3d9" strokeWidth="2.3" opacity=".52" />
    <path d={roofShape} fill={`url(#${id}-tiles)`} stroke={roofTrim} strokeWidth="3.8" />
    <g clipPath={`url(#${id}-roof)`} fill="none">
      <rect x="-10" width="380" height="185" fill={`url(#${id}-shingles)`} />
      <path d="M-5 151 169 27h17l174 125" stroke="#f9d5b3" opacity=".45" strokeWidth="6" />
    </g>
    {cottage && <>
      <FrontWindow x={151} y={128} width={50} height={53} arch />
      <FrontWindow x={48} y={225} width={63} height={65} />
      <FrontWindow x={241} y={225} width={63} height={65} />
      {building === 'willow' ? <>
        <path d="M32 224h13v69H32Zm81 0h13v69h-13Zm112 0h13v69h-13Zm81 0h13v69h-13Z" fill="#ad9cb6" stroke="#9c85a4" strokeWidth="1.55" />
        <path d="M34 237h10m-10 20h10m-10 21h10m71-41h10m-10 20h10m-10 21h10m103-41h10m-10 20h10m-10 21h10m71-41h10m-10 20h10m-10 21h10"
          stroke="#d8c5d4" strokeWidth="1.65" />
        <WillowVine x={19} y={276} /><WillowVine x={298} y={146} />
        <path d="M146 209q28-23 57 0-33 17-57 0Z" fill="#aaba94" stroke="#8fa385" strokeWidth="1.4" />
        <path d="M156 208h34" stroke="#ecdfc5" strokeWidth="2" />
      </> : <>
        <path d="M43 332h75m-62-15v35m48-35v35m147-20h73m-61-15v35m47-35v35" stroke="#ae8469" strokeWidth="7" strokeLinecap="round" />
        <path d="M44 329h75m133 0h71" stroke="#e6b890" strokeWidth="2.2" strokeLinecap="round" />
        <g transform="translate(176 208)" stroke="#a78165" strokeWidth="1.6">
          <ellipse rx="28" ry="15" fill="#dfc399" /><path d="M-18 3q-2-14 8-13l3 4q12-3 18 4 6 0 5 7-15 9-34-2Z" fill="#c99d76" />
          <path d="M3-2h.1m7 6h.1" stroke="#82644f" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      </>}
      <FlowerBox x={51} y={288} /><FlowerBox x={243} y={288} />
    </>}
    {library && <>
      <path d="M111 127q32-12 64 3 32-15 65-3v43q-30-9-65 1-34-10-64-1Z" fill="#f3ddba" stroke="#9c8674" strokeWidth="2.6" />
      <path d="M175 132v39m-52-35q24-5 41 5m22 0q21-10 42-5" fill="none" stroke="#cba889" strokeWidth="2" />
      <FrontWindow x={45} y={207} width={72} height={97} arch display="books" /><FrontWindow x={236} y={207} width={72} height={97} arch display="books" />
      <path d="M31 192h288m-279-5h270m-195 47v70m125-70v70" fill="none" stroke="#ab92ad" strokeWidth="3.7" />
      <path d="M41 191h268m-182 53v62m104-62v62" fill="none" stroke="#f5dcca" strokeWidth="2.1" />
      <FlowerBox x={49} y={307} width={64} /><FlowerBox x={239} y={307} width={64} />
    </>}
    <Door x={139} y={230} width={73} height={135} color={doorColor} />
    <Lamp x={127} y={213} /><Lamp x={225} y={213} />
    <PorchPlanter x={35} y={370} bloom="#f1dc9f" />
    <PorchPlanter x={312} y={370} bloom={library ? '#bcabcd' : '#d6a3ad'} />
  </g>
}

function MeadowFlowers({ points, scale = 1 }: { points: readonly (readonly [number, number])[]; scale?: number }) {
  return <g>{points.map(([x, y], i) => <g key={x} transform={`translate(${x} ${y}) scale(${scale * (.65 + i % 3 * .18)})`}>
    <path d="M-6 10Q-5-10-14-14m8 24Q1 0 12-5M3 10q3-16 13-22" fill="none" stroke="#7f9a6d" strokeWidth="2.1" strokeLinecap="round" />
    <g transform="translate(-12 -15) scale(.44)"><GardenFlower petal={i % 2 ? '#edd19e' : '#dfacb5'} /></g>
    <g transform="translate(14 -13) scale(.47)"><GardenFlower petal="#f6e8c5" /></g>
    <path d="M-2 9Q10 0 14 8 7 13-2 9Z" fill="#a2b77e" />
  </g>)}</g>
}

function Footbridge({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#a17e64" strokeLinejoin="round">
    <path d="M0 68Q95 15 192 68v18Q96 40 0 86Z" fill="#ac8067" strokeWidth="2.4" />
    <path d="M2 61Q94 1 192 61l-2 19Q96 30 4 80Z" fill="#dab18b" strokeWidth="2.4" />
    <path d="M1 62 7 19m34 23 4-41m51 28V-10m56 53-3-42m43 61-3-43" fill="none" strokeWidth="7" strokeLinecap="round" />
    <path d="M4 20Q96-37 190 20m-9 49Q98 23 9 70" fill="none" stroke="#b68a72" strokeWidth="8" strokeLinecap="round" />
    <path d="M7 18q87-53 179 0m-175 44Q95 14 182 62" fill="none" stroke="#ebc7a0" strokeWidth="2.5" strokeLinecap="round" />
    <path d="m28 51 6 16m24-27 4 16m25-23 3 16m24-15-1 16m27-9-4 15m29-3-5 14" stroke="#b3896c" strokeWidth="1.7" />
  </g>
}

function Gazebo({ x, y, scale }: { x: number; y: number; scale: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#8e9284" strokeWidth="2" strokeLinejoin="round">
    <ellipse cx="108" cy="178" rx="116" ry="13" fill="#68896f" opacity=".24" stroke="none" />
    <path d="M9 153h202l17 19H-7Z" fill="#c7ab8c" stroke="#a28971" />
    <path d="M9 88h10v63H9Zm45 2h9v60h-9Zm105 0h9v60h-9Zm47-2h10v64h-10Z" fill="#e7dfcc" />
    <path d="M12 121q21-39 46 0m105 0q22-39 48 0" fill="none" stroke="#c6c5b3" strokeWidth="6" />
    <path d="M17 130h38m110 0h41m-180 2v16m20-16v16m128-16v16m20-16v16" stroke="#b0b3a4" strokeWidth="3" />
    <path d="m20 133 31 17m-31 0 31-17m118 0 34 17m-34 0 34-17" fill="none" stroke="#d5cfba" strokeWidth="1.7" />
    <path d="M-7 92 28 54 110 22l85 32 35 38Z" fill="#a0b6bc" stroke="#829fa6" />
    <path d="M6 85h211M27 72h168M57 60h104m-50-37v69M56 62 43 90m116-28 14 28" fill="none" stroke="#8ca8b1" strokeWidth="1.7" />
    <path d="m29 78 4-5m43 13 5-13m67 13-5-13m43 13-8-13M81 54l7-11m48 11-8-11"
      fill="none" stroke="#d9e6dd" strokeWidth="1.55" opacity=".76" />
    <path d="M8 89h206" stroke="#d5ded2" strokeWidth="3" /><ellipse cx="110" cy="19" rx="8" ry="10" fill="#e0d9bd" />
    <path d="M14 94q8 10 17 0 8 10 17 0 8 10 17 0 8 10 17 0 8 10 17 0 8 10 17 0 8 10 17 0 8 10 17 0 8 10 17 0 8 10 17 0 8 10 17 0"
      fill="none" stroke="#ebdfc5" strokeWidth="2.1" />
    <path d="M32 164h164m-140-9-5 10m108-10 5 10" stroke="#ab8e75" strokeWidth="1.25" />
  </g>
}

function WaterLines({ points, light = '#e6efda' }: { points: readonly (readonly [number, number])[]; light?: string }) {
  return <g fill="none" stroke={light} strokeWidth="3" strokeLinecap="round" opacity=".64">
    {points.map(([x, y], i) => <path key={`${x}-${y}`} d={`M${x} ${y}q22-7 ${37 + i % 3 * 12} 0m-9 8h31`} />)}
  </g>
}

const trailLatitude = (longitude: number) => 27.5 + 2.6 * Math.sin(longitude * Math.PI / 90 - .3)
const riverLatitude = (longitude: number) => 14 + 3.4 * Math.sin(longitude * Math.PI / 60 + .52) - 2 * Math.cos(longitude * Math.PI / 45)

// Sideways offsets for the two control points, in the projected map's view box.
// Doorsteps and junctions stay pinned to the same places as the globe turns.
const WALK_BENDS: Record<Place, readonly [number, number]> = {
  bakery: [77, -49], 'flower-shop': [89, -73], 'post-office': [93, -53],
  'toy-shop': [-18, -31], home: [-8, -99], salon: [-8, -40], 'music-shop': [34, 99],
  'willow-cottage': [58, -161], 'little-library': [102, -88], 'pond-garden': [-50, 147],
}

const SQUARE = [-4, 39] as const
const FORK = [30, 36] as const
const WILLOW_GREEN = [2, 37] as const
type Junction = 'square' | 'fork' | number

interface GlobeDistrictArt {
  destination: { id: string }
  bearing: number
  stops?: readonly { id: Place; longitude: number; latitude: number; junction: Junction }[]
}

function globeBelt(turn: number, latitude: (longitude: number) => number) {
  let path = '', onFront = false
  for (let step = -180; step <= 180; step += 3) {
    const longitude = turn + step
    const point = projectGlobe(longitude, latitude(longitude), turn)
    if (point.depth < 0) {
      onFront = false
      continue
    }
    path += `${onFront ? 'L' : 'M'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`
    onFront = true
  }
  return path
}

type Scenery = 'spring' | 'grove' | 'orchard' | 'meadow' | 'ridge' | 'willows' | 'flowers' | 'reeds' | 'rest' | 'stones'
type ScenerySpot = readonly [kind: Scenery, longitude: number, latitude: number, scale: number]
const RIDGELINE: readonly ScenerySpot[] = [
  ['ridge', -152, 65, .87], ['ridge', -105, 65, 1.02], ['ridge', -57, 68, .89], ['ridge', -10, 69, .95],
  ['ridge', 42, 68, .91], ['ridge', 89, 66, 1.07], ['ridge', 139, 68, .96], ['ridge', 180, 68, 1.07],
]
const TOWN_SCENERY: Record<string, readonly ScenerySpot[]> = {
  [CAPY_STREET.id]: [
    ['spring', ...SQUARE, .92], ['grove', -81, 50, .7], ['willows', -48, 64.5, .88],
    ['grove', 13, 68, .83], ['willows', 63, 59, .59], ['grove', -24, 31.5, .55],
    ['rest', 52.5, 34.5, .57], ['meadow', -12, 30, .63], ['flowers', 22, 31.5, .44],
    ['orchard', -36, 19, .61], ['orchard', 45, 23, .61], ['flowers', -51, 28.5, .47],
    ['rest', 25, 35, .49], ['flowers', -75, 47, .48], ['flowers', -30, 37, .44],
    ['flowers', 25, 41, .39], ['flowers', -25, 21, .67], ['flowers', 40, 33, .58],
    ['stones', 22, 24, .54], ['stones', -1, 52, .47],
  ],
  [WILLOW_LANE.id]: [
    ['spring', ...WILLOW_GREEN, 1.04], ['willows', -57, 58, .85], ['grove', -32, 62, .69],
    ['grove', 28, 56, 1.08], ['willows', 64, 44, .87], ['grove', -61, 44, .91],
    ['orchard', -48, 36, .8], ['orchard', 37, 21, .75], ['meadow', -11, 32, .64],
    ['flowers', 45, 33, .5], ['willows', -13, 45, .68], ['rest', 16, 42, .78],
    ['flowers', -18, 54, .52], ['flowers', 14, 51, .48], ['flowers', 17, 31.5, .57],
    ['flowers', -26, 30.5, .62], ['flowers', 52, 48, .7], ['stones', 8, 46, .52],
  ],
}
const RIVER_DETAILS: readonly ScenerySpot[] = [-154, -113, -70, -46, 53, 73, 119, 157].map((longitude, index) => [
  index % 2 ? 'stones' : 'reeds', longitude, riverLatitude(longitude) + (index % 2 ? 5.8 : 0), .73,
])

const GlobeScenery = memo(function GlobeScenery({ kind }: { kind: Scenery }) {
  if (kind === 'spring') return <g stroke="#654137" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <ellipse rx="87" ry="40" fill="#e6c18e" stroke="#986548" />
    <ellipse rx="79" ry="34" fill="#ffe6b8" stroke="#ffedc5" strokeWidth="9" strokeDasharray="14 4" />
    <path d="M-61-12v13c0 32 122 32 122 0v-13Z" fill="#d88e65" />
    <ellipse cy="-12" rx="61" ry="22" fill="#ffdda2" />
    <ellipse cy="-10" rx="53" ry="17" fill="#4fbfc1" stroke="#518b88" />
    <path d="M-44-8q5 8 25 8m61-7Q33 0 25-2" fill="none" stroke="#e9fff2" />
    <path d="M-22-9q12-13 9-41h26q-3 29 9 41-22 8-44 0Z" fill="#f5c17b" />
    <path d="M-37-49q5 19 37 19t37-19" fill="#e4a465" />
    <ellipse cy="-49" rx="37" ry="10" fill="#96dcd0" />
    <path d="M-29-47q-20-4-11 30m11-23q-4 6-2 14m53-18q8-5 8 25m6-29q17 3 9 23" fill="none" stroke="#f5fff3" strokeWidth="4.6" />
    <path d="M-22-71C-43-82-25-96-16-83L15-81C30-99 40-77 22-71" fill="#efa956" />
    <path d="M-25-66q2-19 25-19t25 19Q27-45 0-45T-25-66Z" fill="#ffcb68" />
    <ellipse cy="-57" rx="14" ry="8" fill="#ffecaf" strokeWidth="2" />
    <path d="M-15-67q3-5 6 0m18 0q3-5 6 0m-10 6h-4m-2 4q4 3 8 0" fill="none" stroke="#713f2b" />
    <circle cy="-91" r="9" fill="#ff9847" />
    <path d="M0-99q4-12 17-9-4 11-17 9Z" fill="#7fb562" stroke="#5b8a47" />
  </g>
  if (kind === 'grove') return <g strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy="4" rx="95" ry="20" fill="#37785e" opacity=".38" />
    {([-47, 18, 55] as const).map((x,i) => <g key={x} transform={`translate(${x} ${[-7,-12,10][i]}) scale(${[.84,1,.66][i]})`}>
      <path d="M-10 0q12-20 4-59h13Q2-17 11 0Z" fill="#bc8456" stroke="#835941" strokeWidth="3" />
      <path d="M-37-54Q-53-77-29-93q5-36 34-32 28 1 28 32 27 19 3 40 3 23-32 19-34 10-41-20Z"
        fill={['#87c46d','#fa9c93','#43a07d'][i]} stroke={i === 1 ? '#ad6660' : '#407557'} strokeWidth="3" />
      <path d="M-31-78Q-18-85-21-98q8-23 30-17M-13-65l5-6" fill="none" stroke={i === 1 ? '#ffcfb2' : '#c8e791'} strokeWidth="7" />
      <path d="M-23-44Q6-40 16-66q9 8 23-8-1 36-33 35Z" fill={i === 1 ? '#da7f79' : '#39865f'} />
      <circle cx="13" cy="-91" r="6" fill="#fff4aa" /><circle cx="-18" cy="-81" r="4" fill="#fff1bc" />
    </g>)}
    <MeadowFlowers scale={.88} points={[[-55, 17], [-23, 7], [21, 19]]} />
  </g>
  if (kind === 'ridge') return <>
    <path d="M-177 7q33-33 72-42 35-44 86-37 44-16 87 19 62 0 107 51Z" fill="#8fbfaf" stroke="#81b4a4" strokeWidth="1.5" />
    <path d="M-147-1q35-30 86-29m114-19q25 5 42 20" stroke="#cce6cc" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M-180 12q54-34 115-16 57-20 101-1 70-15 131 16-115 24-347 1Z" fill="#a1caa6" opacity=".64" />
    <path d="m-113-6 17-7m12 4 13-6m107 8 28-7m21 5 22 2" fill="none" stroke="#84b695" strokeWidth="1.6" strokeLinecap="round" />
  </>
  if (kind === 'willows') return <>
    <path d="M-96 15q9-56 66-53 64-12 106 31 35 21-16 31-78 17-156-9Z" fill="#417d65" opacity=".24" />
    <ShadeTree x={-61} y={-14} scale={.29} season="spring" />
    <ShadeTree x={21} y={-26} scale={.42} season="spring" />
    <ShadeTree x={-22} y={14} scale={.32} season="spring" />
    <ShadeTree x={70} y={8} scale={.25} season="spring" />
    <MeadowFlowers scale={.55} points={[[-76, 14], [33, 20], [72, 32]]} />
  </>
  if (kind === 'orchard') return <>
    <path d="M-111-15q63-29 153-26l58 35-17 46-169 5Z" fill="#f5c988" fillOpacity=".4" stroke="#72996c" strokeWidth="2.4" />
    {[0, 1, 2, 3, 4].map(index => <g key={index} transform={`translate(${-73 + index * 29} ${9 - index * 3})`}>
      <path d="m-18 24 31-47" stroke="#987349" strokeWidth="7" strokeLinecap="round" />
      {[0, 1, 2, 3].map(row => <g key={row} transform={`translate(${10 - row * 8} ${-24 + row * 13})`}>
        <path d="M0 2v8" stroke="#a48663" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M-10 2q-7-6 1-11 5-7 11-4 8-2 10 8 5 8-8 9Z" fill={row % 2 ? '#518d63' : '#76ab67'} stroke="#3a725a" strokeWidth="1.2" />
        <circle cx="-4" cy="-5" r="1.8" fill="#ffdb8a" /><circle cx="5" cy="-4" r="1.7" fill="#ff9980" />
      </g>)}
    </g>)}
  </>
  if (kind === 'meadow') return <>
    <path d="M-94-4q37-27 104-33 51-1 83 34-23 38-108 35-53-1-79-32Z" fill="#78b675" fillOpacity=".36" stroke="#80ad79" strokeWidth="1.6" />
    <path d="M-70 0q57-33 126-16m-104 32q36-18 83-16" fill="none" stroke="#d6eca1" strokeWidth="3" strokeLinecap="round" />
    <MeadowFlowers scale={.63} points={[[-70, 5], [-44, 9], [-17, -13], [18, -12], [43, 15], [66, 5]]} />
    <path d="M-79 21 65 29m-137-19v21m39-19v20M7 14v20m43-18v19" fill="none" stroke="#9d6848" strokeWidth="4" strokeLinecap="round" />
    <path d="M-78 18 63 25" stroke="#ffe0a6" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M-65-12q6 3 10-4m14-3q6 3 11-3m56 7q6 4 13-2m9 19 7-4m-76 11 8-5" fill="none" stroke="#8fa877" strokeWidth="1.7" strokeLinecap="round" />
  </>
  if (kind === 'rest') return <>
    <path d="M-65 13q23-29 92-25 23 0 34 18-12 17-48 21-49 10-78-14Z" fill="#508760" opacity=".26" />
    <path d="M-60 17q28 13 66 7m-51-10 7-3m61 9 9-3" fill="none" stroke="#e6d8ad" strokeWidth="2" strokeLinecap="round" />
    <g transform="translate(-18 0)" stroke="#794c3b" strokeWidth="1.75" strokeLinejoin="round">
      <path d="M-30-27 35-29l-1 19-63 3Z" fill="#d99669" />
      <path d="M-26-14h57m-55 18v12M28 5v12m-55-44v28m57-28v25" strokeLinecap="round" />
      <path d="M-29-5 34-8 43 3l-68 4Z" fill="#edb47f" />
      <path d="M-26-21 31-23m-52 22 54-3" stroke="#f4d3a7" strokeWidth="1.45" strokeLinecap="round" />
    </g>
    <path d="M47 15v-51q0-9 9-9" fill="none" stroke="#8b8269" strokeWidth="3.5" strokeLinecap="round" />
    <Lamp x={56} y={-42} />
    <MeadowFlowers scale={.43} points={[[-51, 9], [24, 13], [63, 16]]} />
  </>
  if (kind === 'stones') return <>
    <path d="M-65 5q14-21 59-19 59-18 81 11-18 20-73 21-39-4-67-13Z" fill="#34765e" opacity=".64" />
    <path d="M-39 11q-8-9 4-18 6-12 25-12 14 1 18 15l-3 15Z"
      fill="#c0b7a0" stroke="#9a9b82" strokeWidth="1.6" />
    <path d="M-34-3q14-15 32-9l-7 6q-14-3-25 3Z" fill="#ded4b8" />
    <path d="M2 11q9-18 20-16 14 0 21 15-16 9-41 1Z" fill="#acae98" stroke="#92987e" strokeWidth="1.55" />
    <path d="M31 10q7-13 16-10 10 2 13 12-14 5-29-2Z" fill="#d0c3a7" stroke="#a7a389" strokeWidth="1.3" />
    <path d="M-45 8q3-14-6-23m4 17q0-12 7-17m102 19q2-9 8-13m-5 11q3-5 9-5"
      fill="none" stroke="#789870" strokeWidth="2.3" strokeLinecap="round" />
  </>
  if (kind === 'reeds') return <>
    <path d="M-35 5q27-10 63-2m-43 9H1" fill="none" stroke="#e7efdb" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M-30 17q1-12-6-20m7 20q5-9 10-12M34 7q1-17 10-23m-10 23q-5-6-10-8" stroke="#709971" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <g transform="translate(3 -9) scale(.57)"><BackyardDuck /></g>
    <g transform="translate(24 3) scale(.4)"><BackyardDuck chick /></g>
    <path d="M-29 0q-9-6-16 1 3 5 14 4l-4-3Z" fill="#a9c58d" stroke="#7ca880" strokeWidth="1.25" />
    <path d="M56 16q-8-6-15 0 5 7 15 6l-3-3Z" fill="#a9c58d" stroke="#7ca880" strokeWidth="1.25" />
  </>
  return <g strokeWidth="2.5" strokeLinejoin="round">
    <ellipse rx="59" ry="15" cy="6" fill="#729649" opacity=".27" />
    {['#fff7db','#ff9588','#fff6d0','#ffcf54','#fff7db'].map((color,i) => <g key={i}
      transform={`translate(${i*24-48} ${[3,13,-4,6,0][i]}) rotate(${i*12-22})`}>
      <path d="M0 5Q-14 6-16-6-5-9 0 5 4-10 17-9 16 4 0 5" stroke="#55824a" fill="#82bc60" />
      <path d="M0-18C-13-29-22-12-11-9Q-15 6-1-3 10 9 12-7 23-14 9-18 7-28 0-18Z" stroke="#b47b48" fill={color} />
      <circle cy="-11" r="5" fill="#f7a83c" />
    </g>)}
  </g>
})

const SPRITE_BOXES: Record<Scenery, readonly [number, number, number, number]> = {
  spring: [-88, -135, 176, 178],
  grove: [-109, -145, 219, 179],
  ridge: [-187, -97, 374, 138],
  willows: [-132, -142, 268, 196],
  orchard: [-122, -74, 245, 115],
  meadow: [-115, -48, 240, 104],
  rest: [-83, -75, 167, 116],
  stones: [-77, -46, 160, 85],
  reeds: [-56, -45, 121, 78],
  flowers: [-77, -38, 154, 75],
}
type GlobeSprites = Partial<Record<Scenery, HTMLCanvasElement>>
let globeSprites: Promise<GlobeSprites> | undefined

const GlobeSpriteSources = memo(function GlobeSpriteSources({ sourceRef }: { sourceRef: Ref<HTMLDivElement> }) {
  return <div hidden ref={sourceRef}>
    {(Object.keys(SPRITE_BOXES) as Scenery[]).map(kind => {
      const box = SPRITE_BOXES[kind]
      return <svg key={kind} data-sprite={kind} xmlns="http://www.w3.org/2000/svg" viewBox={box.join(' ')}
        width={box[2] * 2} height={box[3] * 2}>
        <GlobeScenery kind={kind} />
      </svg>
    })}
  </div>
})

async function prepareGlobeSprites(source: HTMLDivElement): Promise<GlobeSprites> {
  const images: GlobeSprites = {}
  const serializer = new XMLSerializer()
  await Promise.all(Array.from(source.querySelectorAll('svg[data-sprite]'), svg => new Promise<void>(resolve => {
    const kind = svg.getAttribute('data-sprite') as Scenery
    const image = new Image()
    image.onload = () => {
      const bitmap = document.createElement('canvas')
      bitmap.width = image.naturalWidth
      bitmap.height = image.naturalHeight
      bitmap.getContext('2d')?.drawImage(image, 0, 0)
      images[kind] = bitmap
      resolve()
    }
    image.onerror = () => resolve()
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serializer.serializeToString(svg))}`
  })))
  return images
}

function drawGlobeSprite(context: CanvasRenderingContext2D, sprites: GlobeSprites, kind: Scenery,
  x: number, y: number, angle: number, scale: number, verticalScale: number, opacity: number) {
  const image = sprites[kind]
  if (!image) return
  context.save()
  context.translate(x, y)
  context.rotate(angle * Math.PI / 180)
  context.scale(scale, scale * verticalScale)
  context.globalAlpha = opacity
  context.drawImage(image, ...SPRITE_BOXES[kind])
  context.restore()
}

function GlobeDetails({ turn, districts }: { turn: number; districts: readonly GlobeDistrictArt[] }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const source = useRef<HTMLDivElement>(null)
  const [sprites, setSprites] = useState<GlobeSprites | null>(null)
  useEffect(() => {
    let active = true
    globeSprites ??= prepareGlobeSprites(source.current!)
    void globeSprites.then(images => { if (active) setSprites(images) })
    return () => { active = false }
  }, [])

  const draw = useEffectEvent(() => {
    const layer = canvas.current!
    const context = layer.getContext('2d')
    if (!context || !sprites) return
    const { width, height } = GLOBE_SCENE
    context.setTransform(layer.width / width, 0, 0, layer.height / height, 0, 0)
    context.clearRect(0, 0, width, height)
    const aspect = (layer.width / width) / (layer.height / height)
    const townFeatures = districts.flatMap(({ destination, bearing }) => (TOWN_SCENERY[destination.id] ?? []).map(
      ([kind, longitude, latitude, scale]): ScenerySpot => [kind, bearing + longitude, latitude, scale],
    ))
    const features = [...RIDGELINE, ...RIVER_DETAILS, ...townFeatures].map(([kind, longitude, latitude, scale]) => ({
      kind, scale, ...projectGlobe(longitude, latitude, turn),
    })).filter(point => point.depth > 0 && point.x > -190 && point.x < width + 190).sort((a, b) => a.y - b.y)
    for (const { kind, x, y, depth, lean, scale } of features) {
      // Tall ridges reach the skyline sooner than trees as the globe turns.
      const horizon = kind === 'ridge' ? .28 : .16
      const opacity = Math.min(1, (depth - horizon) * 5)
      if (opacity <= 0) continue
      // Keep upright details round while the turf stretches with the viewport.
      const upright = kind === 'spring' || kind === 'grove' || kind === 'willows' || kind === 'rest'
      const size = scale * (.5 + depth * .6) * (upright ? Math.min(1, 1.14 / aspect) : 1)
      drawGlobeSprite(context, sprites, kind, x, y, lean * .75, size, upright ? aspect : Math.min(1, aspect * 1.6), opacity)
    }
  })

  useLayoutEffect(() => {
    const layer = canvas.current!
    const resize = () => {
      const { width, height } = layer.getBoundingClientRect()
      const density = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(2_000_000 / Math.max(1, width * height)))
      const pixelsWide = Math.max(1, Math.round(width * density))
      const pixelsHigh = Math.max(1, Math.round(height * density))
      if (layer.width === pixelsWide && layer.height === pixelsHigh) return
      layer.width = pixelsWide
      layer.height = pixelsHigh
      draw()
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(layer)
    return () => observer.disconnect()
  }, [])
  useLayoutEffect(() => { draw() }, [turn, sprites])

  // Keep the original vector artwork as reusable sources and composite each motif once per frame.
  return <><GlobeSpriteSources sourceRef={source} /><canvas ref={canvas} className="globe-details" /></>
}

function globeBridgeLayout(turn: number, longitude: number) {
  const river = riverLatitude(longitude)
  const nearBank = Math.min(river + 5.2, trailLatitude(longitude - 4) - 1.5)
  const start = projectGlobe(longitude - 4, nearBank, turn)
  const finish = projectGlobe(longitude + 4, river - 5.2, turn)
  const junction = projectGlobe(longitude - 7, trailLatitude(longitude - 7), turn)
  const landing = projectGlobe(longitude + 9, river - 9, turn)
  if (Math.min(junction.depth, start.depth, finish.depth, landing.depth) <= .12) return null
  const dx = finish.x - start.x, dy = finish.y - start.y
  const length = Math.hypot(dx, dy)
  const angle = Math.atan2(dy, dx) * 180 / Math.PI
  // Keep each approach tangent to the deck without bending back into the main road.
  const intoDeck = Math.min(14, Math.hypot(start.x - junction.x, start.y - junction.y) * .35) / length
  const offDeck = Math.min(14, Math.hypot(landing.x - finish.x, landing.y - finish.y) * .35) / length
  const approach = `M${junction.x} ${junction.y}Q${start.x - dx * intoDeck} ${start.y - dy * intoDeck} ${start.x} ${start.y}`
    + `M${finish.x} ${finish.y}Q${finish.x + dx * offDeck} ${finish.y + dy * offDeck} ${landing.x} ${landing.y}`
  return { start, angle, length, approach }
}

function GlobeFootbridge({ start, angle, length }: NonNullable<ReturnType<typeof globeBridgeLayout>>) {
  return <g data-globe-bridge transform={`translate(${start.x} ${start.y}) rotate(${angle})`} strokeLinejoin="round">
    <rect x="-3" y="-15" width={length + 6} height="33" rx="5" fill="#638f7e" opacity=".28" />
    <rect x="-3" y="-11" width={length + 6} height="22" rx="4" fill="#c6926b" stroke="#9f765b" strokeWidth="2" />
    <path d={`M1-6h${length - 2}`} fill="none" stroke="#edc99c" strokeWidth="11" />
    <path d={`M2 7h${length - 4}`} fill="none" stroke="#e3b68d" strokeWidth="4" />
    {[.1, .27, .44, .61, .78, .95].map(fraction => <path key={fraction}
      d={`M${length * fraction} -9v18`} stroke="#ac805f" strokeWidth="1.4" />)}
    <path d={`M0-12H${length}M0 12H${length}`} stroke="#a27355" strokeWidth="3.8" strokeLinecap="round" />
    {[0, .33, .67, 1].map(fraction => <g key={fraction} transform={`translate(${length * fraction})`}>
      <circle cy="-12" r="3.2" fill="#eac69a" stroke="#a87a5a" strokeWidth="1.3" />
      <circle cy="12" r="3.2" fill="#eac69a" stroke="#a87a5a" strokeWidth="1.3" />
    </g>)}
  </g>
}

export function GlobeGround({ turn, districts }: { turn: number; districts: readonly GlobeDistrictArt[] }) {
  const id = useId()
  const { width, height, centerY, span, heightRadius } = GLOBE_SCENE
  const land = { cx: width / 2, cy: centerY, rx: span, ry: heightRadius }
  const trail = globeBelt(turn, trailLatitude)
  const river = globeBelt(turn, riverLatitude)
  const shallows = globeBelt(turn, longitude => riverLatitude(longitude) - 1.5)
  const uplands = globeBelt(turn, longitude => 60 + 4 * Math.sin(longitude * Math.PI / 90))
  const bridges = districts.flatMap(({ destination, bearing, stops }) => {
    if (!stops) return []
    const bridge = globeBridgeLayout(turn, bearing + (destination.id === WILLOW_LANE.id ? -41 : 40))
    return bridge ? [{ id: destination.id, ...bridge }] : []
  })
  const bridgeApproaches = bridges.map(bridge => bridge.approach).join('')
  // Project the shared junctions once per town so the paths stay connected during a swipe.
  const walks = districts.flatMap(({ destination, bearing, stops }) => {
    if (!stops) return []
    const willow = destination.id === WILLOW_LANE.id
    const local = ([offset, lat]: readonly [number, number]) => projectGlobe(bearing + offset, lat, turn)
    const square = local(willow ? WILLOW_GREEN : SQUARE)
    const fork = local(FORK)
    const road = (offset: number) => projectGlobe(bearing + offset, trailLatitude(bearing + offset), turn)
    function walk(key: string, start: typeof square, end: typeof square, nearDoor: number, nearRoad: number, place?: Place) {
      const depth = Math.min(start.depth, end.depth)
      if (depth <= .05) return []
      const bend = Math.min(1, depth * 1.35)
      const dy = end.y - start.y
      const bow = (place === 'willow-cottage' || place === 'pond-garden') ? 40 * bend : 0
      const path = `M${start.x} ${start.y}C${start.x + nearDoor * bend} ${start.y + dy * .6 + bow} ${end.x + nearRoad * bend} ${end.y - dy * .28 + bow} ${end.x} ${end.y}`
      return [{ key, place, depth, path }]
    }
    const paths = stops.flatMap(({ id, longitude, latitude, junction }) => {
      const start = projectGlobe(longitude, latitude, turn)
      const end = junction === 'square' ? square : junction === 'fork' ? fork : road(junction)
      return walk(id, start, end, ...WALK_BENDS[id], id)
    })
    paths.push(...walk(destination.id, square, road(willow ? 8 : -5), willow ? 92 : -89, 71))
    if (!willow) paths.push(...walk('market', fork, road(33), 20, -6))
    return paths
  })
  const crown = `ellipse(${span / width * 100}% ${heightRadius / height * 100}% at 50% ${centerY / height * 100}%)`
  return <div className="globe-ground" aria-hidden="true" style={{ '--crown': crown } as CSSProperties}>
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
    <defs>
      <linearGradient id={`${id}-turf`} x2="0" y2=".5">
        <stop stopColor="var(--hilltop)" />
        <stop offset=".52" stopColor="var(--meadow)" />
        <stop offset="1" stopColor="var(--riverbank)" />
      </linearGradient>
      <radialGradient id={`${id}-sunlight`} cx=".61" cy=".22" r=".46">
        <stop stopColor="#fff5bc" stopOpacity=".42" />
        <stop offset="1" stopColor="#fff5bc" stopOpacity="0" />
      </radialGradient>
      <clipPath id={`${id}-crown`}><ellipse {...land} /></clipPath>
    </defs>
    <ellipse {...land} fill={`url(#${id}-turf)`} stroke="var(--riverbank)" strokeWidth="2.6" />
    <g clipPath={`url(#${id}-crown)`}>
      <path d={uplands} fill="none" stroke="#438873" strokeWidth="97" strokeLinecap="round" opacity=".15" />
      <path d={uplands} fill="none" stroke="#e8f1c6" strokeWidth="39" strokeLinecap="round" opacity=".18" />
      <ellipse className="globe-sunlight" {...land} fill={`url(#${id}-sunlight)`} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={river} stroke="#538e79" strokeWidth="62" />
        <path d={river} stroke="#94dfcd" strokeWidth="53" />
        <path d={river} stroke="var(--river)" strokeWidth="37" />
        <path d={shallows} stroke="#c8f3eb" strokeWidth="8" opacity=".35" />
        <path d={shallows} stroke="#f0fff9" strokeWidth="2.3" strokeDasharray="16 13 7 48" opacity=".88" />
        {/* Draw all road edges below the pavement so junctions have one continuous surface. */}
        {walks.map(({ key, depth, path }) => <path key={key} d={path} stroke="#538664" strokeWidth="27" opacity={Math.min(1, depth * 6) * .22} />)}
        {walks.map(({ key, depth, path }) => <path key={key} d={path} stroke="#bc916b" strokeWidth={12 + 6 * depth} opacity={Math.min(1, depth * 6)} />)}
        <path d={bridgeApproaches} stroke="#bc916b" strokeWidth="18" />
        <path d={trail} stroke="#bc916b" strokeWidth="28" />
        {walks.map(({ key, place, depth, path }) => <g key={key} opacity={Math.min(1, depth * 6)}>
          <path data-globe-walk={place} d={path} stroke="var(--path-sand)" strokeWidth={9 + 6 * depth} />
          <path d={path} stroke="#fff1d6" strokeWidth={3 + 2 * depth} strokeDasharray="6 11 3 12 8 16" opacity=".78" />
        </g>)}
        <path d={bridgeApproaches} data-bridge-approaches stroke="var(--path-sand)" strokeWidth="14" />
        <path d={trail} data-globe-trail stroke="var(--path-sand)" strokeWidth="24" />
        <path d={trail} stroke="#fff0c7" strokeWidth="1.7" strokeDasharray="8 10 2 8" opacity=".84" />
      </g>
      {bridges.map(bridge => <GlobeFootbridge key={bridge.id} {...bridge} />)}
    </g>
    </svg>
    <GlobeDetails turn={turn} districts={districts} />
  </div>
}

const STREET_BUILDINGS: Partial<Record<Place, readonly [Landmark, number, number]>> = {
  home: ['cottage', 226, 1.42],
  'willow-cottage': ['willow', 227, 1.43],
  'little-library': ['library', 231, 1.42],
}
const STREET_SALON = { x: -251, y: 247, scale: 1.43 }
const POND_STOP = STREET_STOPS.find(stop => stop.id === 'pond-garden')!
const STREET_TREES: Record<RoadId, number[]> = {
  capy: [97, 680, 2085, 2690],
  market: [73, 688, 1420, 2090, 2770, 3440],
  melody: [101, 680, 1400, 2110, 2710],
  willow: [92, 690, 1605, 3115, 3790],
}

function SideRoad({ x, color }: { x: number; color: string }) {
  return <g transform={`translate(${x} 0)`} strokeLinejoin="round">
    <path d="M-71 393q-21-35 17-46-2-24 28-24 16-31 43-13 27-9 32 24 43 7 30 56Z" fill="#85aa7e" stroke="#73966e" strokeWidth="3" />
    <path d="M-59 353q5-4 15-4 4-19 19-16m8-9q11-16 28-6m14 8q12 1 12 13" fill="none" stroke="#b6cf8e" strokeWidth="6" strokeLinecap="round" />
    <path d="M-51 403v-17a51 51 0 0 1 102 0v17Z" fill="#d2c6aa" stroke="#968c7b" strokeWidth="3" />
    <path d="M-36 401v-15a36 36 0 0 1 72 0v15Z" fill="#667567" stroke="#897e6f" strokeWidth="3" />
    <path d="M-48 379h13m-5-23 11 9m29-30v15m40 6-11 9m5 14h14" stroke="#988e7b" strokeWidth="3" />
    <path d="M-47 403v-14m93 14v-14" stroke={color} strokeWidth="6" />
    <path d="M-212 875Q-88 848-62 674L-27 400h54L62 674q24 170 150 201Z"
      fill="#c1b69f" stroke="#9ca483" strokeWidth="4" />
    <path d="M-168 884Q-76 845-50 671L-20 400h40L50 671q26 178 118 213Z" fill="#a4a7a3" />
    <path d="M0 856V527" stroke="#eee6c8" strokeWidth="6" strokeDasharray="32 23" />
    <path d="M0 523V400" fill="none" stroke="#eee6c8" strokeWidth="3" strokeDasharray="12 15" />
    {[-1, 1].map(side => <g key={side} transform={`scale(${side} 1)`}>
      {[0, 1, 2].map(i => <g key={i} transform={`translate(${56 + i * 19} ${578 + i * 97}) scale(${.55 + i * .24})`}>
        <ellipse cy="1" rx="17" ry="5" fill="#647856" opacity=".28" />
        <rect x="-7" y="-46" width="14" height="48" rx="5" fill="#fff0cc" stroke="#948267" strokeWidth="2" />
        <path d="M-6-35H6v12H-6Z" fill={color} />
      </g>)}
    </g>)}
    <path d="M-92 814h184m-208 20h232" stroke="#f8f0d9" strokeWidth="12" strokeDasharray="21 11" />
    <path d="M-151 875h302" stroke="#a4a7a3" strokeWidth="15" />
  </g>
}

function EveningLight({ phase }: { phase: DayPhase }) {
  const id = useId()
  if (phase !== 'night' && phase !== 'dusk') return null
  const night = phase === 'night'
  return <>
    <defs><linearGradient id={id} x2="0" y2="1">
      <stop stopColor="#313672" stopOpacity="0" />
      <stop offset=".48" stopColor={night ? '#202554' : '#ff9e72'} stopOpacity={night ? .46 : .18} />
      <stop offset="1" stopColor={night ? '#242043' : '#60375a'} stopOpacity={night ? .43 : .18} />
    </linearGradient></defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} pointerEvents="none" />
  </>
}

export const WorldStreetArt = memo(function WorldStreetArt({ road, phase }: { road: RoadId; phase: DayPhase }) {
  const { start, end } = ROADS[road]
  const width = end - start
  const stops = STREET_STOPS.filter(stop => roadAt(stop.position) === road)
  const turns = JUNCTIONS.filter(junction => roadAt(junction.position) === road)
  const limits = streetLimits(road)
  const season = road === 'melody' ? 'fall' : road === 'market' ? 'summer' : 'spring'
  return <svg className="street-art" data-phase={phase} viewBox={`0 0 ${width} 1180`} aria-hidden="true" preserveAspectRatio="none">
    <OutdoorSky conditions={{ ...SPRING_MORNING, phase }} width={width} height={760} horizon={510} skyline={[445, 445]} orb={[width * .64, 147, 61]}
      clouds={[[98, 129, 211, 68], [650, 79, 307, 92], [1195, 201, 263, 70], [1715, 107, 242, 67], [2250, 181, 297, 86],
        [2830, 86, 302, 90], [3430, 122, 253, 72]]} />
    <path d="M0 374q215-192 451-94t446 11q314-122 623 46t715-40q395-182 748 20t731-14q416-134 846 31V760H0Z"
      fill={road === 'melody' ? '#dbcbad' : '#c1d2b2'} />
    <path d="M0 426q258-129 493-20t453-68q318-102 574 78t698-42q334-137 689 19t801-5q491-132 852 24V782H0Z"
      fill={road === 'willow' ? '#91b8a6' : '#a9c2a0'} />
    <rect y="646" width={width} height="170" fill="#b6c698" />
    {STREET_TREES[road].map((x, i) => <ShadeTree key={x} x={x} y={739} scale={i % 2 ? 1.35 : 1.85} season={season} />)}
    {road === 'market' && <g stroke="#a47455" strokeWidth="3" strokeLinejoin="round">
      <path d={`M0 120q${width / 2} 199 ${width} 0`} fill="none" />
      {Array.from({ length: 32 }, (_, i) => {
        const t = (i + .5) / 32
        return <path key={i} d="M-29 0H29L0 45Z" fill={['#f5b876', '#e9948a', '#f5e5b1', '#9bc2af'][i % 4]}
          transform={`translate(${width * t} ${120 + 398 * t * (1 - t)}) rotate(${7 - 14 * t})`} />
      })}
    </g>}
    <g transform={`translate(${-start} 0)`}>
    {road === 'willow' && <g transform={`translate(${POND_STOP.position} 0)`}>
      <path d="M-347 664q67-108 243-78 123-48 234 2 160-37 243 42 69 90-58 131-114 37-231-1-185 55-323 12-147-21-108-108Z"
        fill="#b5bd93" stroke="#96a97e" strokeWidth="4" />
      <path d="M-331 664q65-86 232-56 131-44 237 10 133-48 213 29 42 60-61 90-107 40-213-1-166 58-303 12-140-11-105-84Z"
        fill="#a5c7bd" stroke="#8baea2" strokeWidth="3" />
      <WaterLines points={[[-284, 699], [-119, 716], [73, 690], [244, 711]]} />
      <Gazebo x={-260} y={343} scale={1.59} />
      <Footbridge x={10} y={628} scale={1.36} />
      <g transform="translate(-179 668) scale(1.12)"><BackyardDuck /></g>
      <g transform="translate(-127 685) scale(.8)"><BackyardDuck chick /></g>
      <g fill="#cfae88" stroke="#a48b70" strokeWidth="4" strokeLinejoin="round">
        <path d="M-27 800V704h10v96m69 0V704h10v96" />
        <rect x="-41" y="693" width="116" height="48" rx="7" />
      </g>
      <path d="M-11 724q14-25 30-10 13-16 31 6-20 16-61 4Z" fill="#8ea797" stroke="#688778" strokeWidth="2.4" />
    </g>}
    {stops.map(stop => {
      const shop = isCapyShop(stop.id) ? stop.id : null
      const landmark = STREET_BUILDINGS[stop.id]
      const salon = stop.id === 'salon'
      const doorway = shop ? -243 + SHOP_DOOR_X[shop] * 1.39
        : salon ? STREET_SALON.x + SALON_DOOR_X * STREET_SALON.scale : 0
      return <g key={stop.id} transform={`translate(${stop.position} 0)`}>
        <path d={`M${doorway - 25} 744h50l${34 - doorway} 88H-59Z`} fill="#e8d8b4" />
        {shop && <ShopStorefront shop={shop} x={-243} y={253} scale={1.39} />}
        {salon && <SalonStorefront {...STREET_SALON} />}
        {landmark && <VillageBuilding building={landmark[0]} x={-175.5 * landmark[2]} y={landmark[1]} scale={landmark[2]} />}
      </g>
    })}
    {stops.map(({ position }) => <g key={position} transform={`translate(${position} 0)`}>
      <MeadowFlowers scale={1.22} points={[[-233, 787], [-188, 797], [-163, 792], [151, 789], [195, 800], [235, 783]]} />
    </g>)}
    {turns.filter(({ position }) => position === limits.left || position === limits.right).map(({ position }) => <g key={position}>
      {[-1, 1].map(side => <g key={side} transform={`translate(${position + 156 * side} 642) scale(${-side * 1.16} 1.16)`}>
        <path d="M0 115V0q1-24 23-22" fill="none" stroke="#7f8271" strokeWidth="6" strokeLinecap="round" />
        <Lamp x={26} y={-27} />
        <g transform="translate(0 119) scale(.51)"><GlobeScenery kind="willows" /></g>
      </g>)}
    </g>)}
    </g>
    <rect y="805" width={width} height="69" fill="#d9c8af" />
    <path d={`M0 814h${width}m0 39H0`} stroke="#c0ad99" strokeWidth="4" />
    <path d={Array.from({ length: Math.ceil(width / 107) }, (_, i) => `M${i * 107 + 7} 815l-5 38`).join('')}
      stroke="#c3b29c" strokeWidth="2" />
    <rect y="869" width={width} height="311" fill="#a4a7a3" />
    <path d={`M0 869h${width}m0 11H0`} stroke="#888f8c" strokeWidth="4" />
    <g transform={`translate(${-start} 0)`}>
      {turns.map(({ position, to }) => <SideRoad key={position} x={position} color={ROADS[to].color} />)}
    </g>
    <path d={`M0 1018h${width}`} stroke="#fff1c9" strokeWidth="6" strokeLinecap="round" strokeDasharray="53 38" opacity=".88" />
    <path d={`M0 1162h${width}`} stroke="#dedfd4" strokeWidth="5" />
    <path d={`M0 1175h${width}`} stroke="#878f8a" strokeWidth="10" />
    <EveningLight phase={phase} />
  </svg>
})

export const StreetCarArt = memo(function StreetCarArt({ facing, driver }: { facing: -1 | 1; driver?: Look }) {
  const id = useId()
  const body = '#9dbbb3'
  const border = '#72978c'
  return <svg className="street-car" viewBox="0 0 220 113" aria-hidden="true" style={{ scale: `${facing} 1` }}>
    <defs><clipPath id={id}><path d="M98 27h26q19 2 37 29H95Z" /></clipPath></defs>
    <ellipse cx="111" cy="105" rx="101" ry="7" fill="#6b6962" opacity=".22" />
    <path d="M28 57q14-31 34-37 14-5 65-4 23 1 46 40Z" fill={body} stroke={border} strokeWidth="3" />
    <path d="M42 55q11-23 27-28h22l-3 28Zm56-28h26q19 2 37 29H95Z" fill="#d7e4dc" stroke={border} strokeWidth="2" />
    {driver && <g clipPath={`url(#${id})`}>
      <Capybara look={driver} graphics="low" mood="happy" x="99" y="17" width="52" height="41" viewBox="103 143 290 225" />
    </g>}
    <path d={driver ? 'm60 49 17-16' : 'm60 49 17-16m34 16 17-16m-2 17 10-9'} stroke="#fff5df" strokeWidth="3" strokeLinecap="round" />
    <path d="M14 61q10-7 23-7l134 2q24 0 33 16l4 20-17 7H22Q7 99 7 89Z" fill={body} stroke={border} strokeWidth="3" />
    <path d="M12 90q8-6 23-6h169l2 8-16 7H22q-8 0-10-9Z" fill={border} opacity=".62" />
    <path d="M27 64q57-5 146 1m-77-8-4 32m-11-21h8m64 0h9" fill="none" stroke="#f2e0b9" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="199" cy="74" rx="6" ry="8" fill="#f9e7a9" stroke={border} strokeWidth="2" />
    <path d="M8 77h10v10H8Z" fill="#d48e8a" stroke={border} strokeWidth="1.6" />
    {[47, 169].map(x => <g key={x}>
      <circle cx={x} cy="94" r="17" fill="#6c6666" stroke="#59535a" strokeWidth="2" />
      <g className="street-wheel" stroke="#a5a096">
        <circle cx={x} cy="94" r="9" fill="#ddd7c2" strokeWidth="2" />
        <path d={`M${x - 6} 94h12m-6-6v12`} strokeWidth="1.75" />
        <circle cx={x} cy="94" r="3" fill="#a5a096" />
      </g>
    </g>)}
  </svg>
})

export function PondGardenArt({ phase }: { phase: DayPhase }) {
  const water = useId()
  return <svg className="pond-art" data-phase={phase} viewBox="0 0 1520 900" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id={water} x2="0" y2="1"><stop stopColor="#b5cec3" /><stop offset="1" stopColor="#94b9b2" /></linearGradient>
    </defs>
    <OutdoorSky conditions={{ ...SPRING_MORNING, phase }} width={1520} height={440} horizon={320} skyline={[320, 320]} orb={[1020, 104, 49]}
      clouds={[[172, 91, 182, 55], [731, 51, 218, 61], [1233, 120, 174, 50]]} />
    <path d="M0 283q201-134 402-25 141 75 344-34t363 15q156-78 411 60v142H0Z" fill="#becfb0" />
    <path d="M0 365q198-122 442-54t419 12q311-136 659 12v162H0Z" fill="#a8bf9d" />
    <path d="M0 424q206-128 439-54t482-30q207-85 599 63v497H0Z" fill="#bac99a" />
    <path d="M0 741q290-115 659-9 362 128 861-56v224H0Z" fill="#aec08a" />
    <path d="M0 420q191 13 384-24m820-9q121 5 306 32" fill="none" stroke="#ced7aa" strokeWidth="6" strokeLinecap="round" />
    <ShadeTree x={224} y={451} scale={1.42} season="spring" />
    <ShadeTree x={1358} y={430} scale={.97} season="spring" />
    <PondBanks />
    <path d="M18 593q20-103 161-143 121-27 213-14 98 10 224-19 225-65 366 6 312-40 467 113 76 75 37 159-32 67-153 100-212 73-482 32-262-42-486-1-244 27-320-102-44-69-27-131Z"
      fill="#91ac82" opacity=".61" />
    <path d="M22 581q37-102 159-125 130-34 214-15 101 7 227-23 207-55 362 13 314-38 455 113 73 75 34 145-44 73-172 102-195 60-455 24-241-42-488-2-217 38-301-83-49-70-35-149Z"
      fill="#d1c5a1" stroke="#9ca782" strokeWidth="4" />
    <path d="M48 606q35-100 151-126 111-32 198-14 130 10 239-30 199-47 344 23 313-38 441 112 66 77 13 135-54 55-162 80-193 52-424 12-241-43-496 1-203 32-273-90-38-59-31-103Z"
      fill={`url(#${water})`} stroke="#83a798" strokeWidth="3.2" />
    <path d="M70 609q27-71 129-104m913-17q154 12 228 75M146 752q66 54 240 27m680 13q184 4 277-50" fill="none" stroke="#e1e5cb" strokeWidth="6" opacity=".69" strokeLinecap="round" />
    <WaterLines points={[[185, 549], [295, 645], [449, 509], [654, 613], [697, 694], [825, 526], [944, 654], [1012, 746], [1208, 614], [1269, 703], [125, 649], [390, 729]]} />
    <path d="M1161 450q-82 26-126 76l-23-18q42-64 124-89Z" fill="#cdac87" stroke="#aa8b6f" strokeWidth="3" />
    <path d="M1027 508l10-20m13 5 14-23m14 8l12-24m14 8 12-25m14 11 14-23" fill="none" stroke="#b69476" strokeWidth="2" />
    <Gazebo x={1084} y={224} scale={1.3} />
    <PondDetails />
    <Footbridge x={502} y={318} scale={1.55} />
    <g transform="translate(1221 534) scale(1.24)"><BackyardDuck /></g>
    <g transform="translate(1282 551) scale(.85)"><BackyardDuck chick /></g>
    {[[104, 567], [79, 699], [206, 790], [317, 809], [1348, 751], [1397, 702], [1457, 576]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y}) scale(${.85 + i % 3 * .21})`}>
      <path d="M-25 8q-2-15 16-22 24-8 40 9l-3 13Z" fill="#b8ad9b" stroke="#9b937e" strokeWidth="2" />
      <path d="M-20 2q15-15 39-7" fill="none" stroke="#dcd2b6" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M18 8q8-36 4-48m-2 45q15-25 24-26m-22 24Q14-29 8-32" fill="none" stroke="#7d9b6c" strokeWidth="3.3" strokeLinecap="round" />
    </g>)}
    <MeadowFlowers scale={1.7} points={[[97, 425], [369, 421], [506, 394], [839, 333], [1470, 446], [65, 838], [532, 871], [576, 843], [987, 872], [1272, 842], [1443, 815]]} />
    <EveningLight phase={phase} />
  </svg>
}

export function PondLilyArt() {
  return <svg viewBox="0 0 98 37" aria-hidden="true">
    <path d="M2 19Q1 4 40 3q30-2 54 12L66 19l29 8Q73 39 38 35 8 32 2 19Z" fill="#6c9b80" opacity=".32" />
    <path d="M3 16Q7 4 39 2q36-2 56 11L67 17l28 7Q80 34 41 33 14 32 3 16Z" fill="#a7be87" stroke="#789b73" strokeWidth="2" />
    <path d="M66 17 21 12m45 5-29 10m28-10L44 6" fill="none" stroke="#d5db9b" strokeWidth="1.6" opacity=".8" />
  </svg>
}
