import { memo, useState } from 'react'
import type { CSSProperties } from 'react'
import { ROADS } from '../game/street'
import type { RoadId } from '../game/street'
import { crossingTime, initialTraffic, MAX_VEHICLE_WIDTH, nextPass } from '../game/traffic'
import type { Pass, Vehicle } from '../game/traffic'
import type { Look } from '../game/model'
import { Capybara } from './Capybara'

export function Neighbor({ x, y, scale = 1, hat }: { x: number; y: number; scale?: number; hat?: Vehicle }) {
  const fur = hat === 'roadster' ? '#ac7454' : hat === 'flower-truck' ? '#e4b27a' : '#cd905c'
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#71482e" strokeWidth="2.3">
    <path d="M-17 14q14-8 32 0l6 19h-42Z" fill={hat === 'school-bus' ? '#83b0a4' : '#e48978'} />
    <path d="M-22-6q-8-13 3-15 6-1 9 6 11-4 20 0 5-9 12-4 6 5-1 13 14 30-22 28-34 1-21-28Z" fill={fur} />
    <path d="M-20-12q-4-6 2-5m34 3q3-4 4-1" fill="none" stroke="#955c3b" strokeWidth="3.5" />
    <ellipse cx="-6" cy="10" rx="13" ry="9.5" fill="#a76c45" strokeWidth="1.6" />
    <ellipse cx="14" cy="10" rx="5.6" ry="3.4" fill="#ee9070" stroke="none" />
    <g fill="#493127" stroke="none">
      <circle cx="-17" cy="0" r="2.7" /><circle cx="7" cy="0" r="2.7" />
      <path d="M-13 6q2-4 8-1l-3 5h-3Z" />
    </g>
    <path d="M-10 9v4m-4 1 4-1q4 3 7-1" fill="none" strokeWidth="1.6" />
    {hat === 'post-van' && <g fill="#546e84" stroke="#3b5365">
      <path d="M-18-14q-6-12 15-13t17 14l-30 3-12-1Z" />
      <path d="M-11-17h7" stroke="#fbd477" strokeWidth="4" />
    </g>}
    {hat === 'school-bus' && <path d="M-24-14q4-11 17-10 10 0 18 10Z" fill="#d9745b" />}
    {hat === 'flower-truck' && <Blossom x={10} y={-15} color="#ffbdd1" />}
    {hat === 'roadster' && <g fill="#f8d686" stroke="#906142">
      <path d="M-23-4q1-23 20-23t23 23" strokeWidth="4" fill="none" />
      <rect x="14" y="-9" width="12" height="20" rx="6" />
    </g>}
    {hat && <>
      <path d="M-35 22l14 18m-7-10-9 10" strokeWidth="5" stroke="#514b47" />
      <ellipse cx="-21" cy="26" rx="8" ry="5.5" fill={fur} transform="rotate(-25 -21 26)" />
    </>}
  </g>
}

function Blossom({ x, y, color }: { x: number; y: number; color: string }) {
  return <g transform={`translate(${x} ${y})`} stroke="#bc7d63" strokeWidth="1.5">
    <path d="M-3-4C-6-14 7-14 4-4 14-9 15 4 5 4 13 13 0 15 0 6-2 15-14 12-6 3-15 5-14-10-3-4Z" fill={color} />
    <circle r="3" fill="#efb254" />
  </g>
}

function Wheel({ x }: { x: number }) {
  return <g transform={`translate(${x} 119)`}>
    <circle r="21" fill="#534c4e" stroke="#403c40" strokeWidth="2.5" />
    <circle r="14.5" fill="#f6e6cc" stroke="#84756c" strokeWidth="3" />
    <g className="traffic-spokes" stroke="#b09e88" strokeWidth="3">
      <path d="M-11 0h22M0-11v22" />
      <circle r="5" fill="#d9cfbc" />
    </g>
  </g>
}

const paint = {
  'school-bus': ['#f2be55', '#a86e37'], 'post-van': ['#e57965', '#9d5046'],
  'flower-truck': ['#9bbd93', '#507c62'], roadster: ['#7eb3d5', '#476c93'],
}

export const NeighborVehicle = memo(function NeighborVehicle({ kind, sprite }: { kind: Vehicle; sprite?: string }) {
  const [body, trim] = sprite ? [sprite, '#49332f'] : paint[kind]
  const bus = kind === 'school-bus'
  const van = kind === 'post-van'
  const open = kind === 'roadster'
  return <svg data-sprite={sprite ? kind+'-side' : undefined} viewBox="0 0 260 146" strokeLinejoin="round" strokeLinecap="round" fill={body} stroke={trim} strokeWidth="3">
    <ellipse cx="129" cy="134" rx="124" ry="9" stroke="none" fill="#52605d" opacity=".34" />
    {van && <g>
      <rect x="120" y="23" width="123" height="86" rx="13" fill="#fff2d5" />
      <path d="M120 82h123v15H120Z" fill={trim} />
      <g transform="translate(185 52) rotate(-9)">
        <rect x="-28" y="-17" width="56" height="34" rx="5" fill="#fff9e8" />
        <path d="M-25-14 0 4 25-14" fill="none" />
        <path d="M0 10C-25-3-4-12 0-4 6-13 23-2 0 10Z" />
        <path d="M-44-4h9m-15 8h15m-6 8h5" />
      </g>
    </g>}
    {bus && <g>
      <path d="M98 18H226q19 0 19 20v64H98Z" />
      <path d="M131 29h102v47H131Z" fill="#a1c3c8" />
      <Neighbor x={156} y={54} scale={.81} />
      <Neighbor x={208} y={54} scale={.83} />
      <path d="M182 30v46M131 76h105" strokeWidth="6" />
      <path d="M140 83h99" stroke="#665447" strokeWidth="6" />
      <rect x="230" y="21" width="9" height="6" rx="3" fill="#d9674c" />
    </g>}
    {!bus && !van && !open && <g>
      <path d="M123 94V69l118 2v32" />
      <path d="M139 79q-19-31 2-35l14 10q10-34 28-5 11-19 23-4 21-22 30 1l-5 32Z" fill="#6c985e" />
      {['#ffbbc0','#fff3c7','#ea9ba7','#ffe8a7','#ef9d91'].map((color, i) =>
        <Blossom key={i} x={143 + i * 20} y={i % 2 ? 58 : 41} color={color} />)}
      <path d="M128 72h114v26H128Z" fill="#deb37f" stroke="#956645" />
      <path d="M150 73v23m74-23v23m-94-11h110" stroke="#956645" />
    </g>}
    {open ? <g>
      <path d="M67 83 47 49q27-16 46 30" fill="#d5edf0" />
      <path d="M184 83q9-33 33-28l12 39" fill="#f7d092" />
      <Neighbor x={168} y={58} scale={1.03} />
    </g> : <g>
      <path d="M23 86 45 33Q51 18 68 18h52q11 0 11 18v58Z" />
      <path d="M36 77 55 33q3-5 12-5h53v49Z" fill="#c3e0e0" />
      <path d="M45 69 60 36" stroke="#f6fff3" strokeWidth="4" />
    </g>}
    <Neighbor x={open ? 97 : 88} y={open ? 54 : 52} scale={open ? 1.13 : 1} hat={kind} />
    <path d="M6 103Q9 78 34 77H122q16 15 53 8l63-5q10 0 11 11l3 29H8Z" />
    <path d="M9 108H248l4 12H8Z" fill={trim} />
    <path d="M24 89h42m15 0h23m29 6h99" fill="none" stroke="#fff2cb" strokeWidth="4" />
    <path d="M116 80v35m-22-16h10" strokeWidth="3.5" />
    {open && <path d="m150 81 5 9 12 2-9 7 2 11-10-6-10 6 2-11-8-7 11-2Z" fill="#ffe68c" strokeWidth="2" />}
    <rect x="4" y="96" width="17" height="11" rx="5" fill="#fff2ab" />
    <rect x="237" y="93" width="13" height="12" rx="3" fill="#c64642" />
    <Wheel x={53} /><Wheel x={204} />
  </svg>
})

// Queue just one new neighbor when the last one starts moving. CSS handles
// the trip, including the initial negative delays for cars already in view.
export const PassingTraffic = memo(function PassingTraffic({ road, greeting }: { road: RoadId; greeting: boolean }) {
  const [passes, setPasses] = useState(() => initialTraffic(road))
  const seconds = crossingTime(road)
  const { start, end } = ROADS[road]

  function queueAfter(pass: Pass) {
    const next = nextPass(pass)
    setPasses(current => current.at(-1) === pass ? [...current, next] : current)
  }

  return <div className="street-traffic" aria-hidden="true">
    {passes.map(pass => <div key={pass.id} data-vehicle={pass.kind} className="passing-vehicle"
      onAnimationStart={event => {
        if (event.target === event.currentTarget && passes.at(-1) === pass) queueAfter(pass)
      }}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) setPasses(current => current.filter(entry => entry !== pass))
      }}
      style={{ animationDuration: `${seconds}s`, animationDelay: `${pass.delay}s`,
        maxWidth: `${100 * MAX_VEHICLE_WIDTH / (end - start)}cqw`,
        '--rest-position': `${pass.delay > 0 ? 120 : 100 * (1 + pass.delay / seconds)}cqw` } as CSSProperties}>
      <NeighborVehicle kind={pass.kind} />
      {greeting && <svg className="traffic-heart" viewBox="0 0 40 38">
        <path d="M20 35C-18 12 13-9 20 10 31-9 56 12 20 35Z" fill="#ec807e" stroke="#fff4d7" strokeWidth="3" />
      </svg>}
    </div>)}
  </div>
})

export function TurningCar({ arriving, look }: { arriving: boolean; look: Look }) {
  return <svg viewBox="0 0 160 132" fill="#9dbbb3" stroke="#577e73" strokeWidth="4" strokeLinejoin="round">
    <ellipse cx="80" cy="123" rx="76" ry="8" fill="#59635b" opacity=".3" stroke="none" />
    <path d="M14 87h24v36H14Zm109 0h24v36h-24Z" fill="#635c59" stroke="#554d49" />
    <path d="M15 67 29 21Q33 7 53 7h54q20 0 24 14l14 46Z" />
    <path d="m27 58 12-33q3-7 15-7h52q11 0 15 7l12 33Z" fill="#dce9e2" />
    {arriving && <Capybara look={look} graphics="low" mood="happy" x="66" y="20" width="54" height="45" viewBox="103 143 290 225" />}
    <path d="M41 49 62 26M56 49l9-10" stroke="#fff9e5" strokeLinecap="round" />
    <rect x="7" y="59" width="146" height="53" rx="16" />
    <path d="M12 102h136" strokeWidth="9" />
    <rect x="58" y="87" width="44" height="17" fill="#fff1cb" rx="5" />
    {[26,134].map(x => <circle key={x} cx={x} cy="80" r="12" fill={arriving ? '#fff2a7' : '#ed8b80'} />)}
  </svg>
}
