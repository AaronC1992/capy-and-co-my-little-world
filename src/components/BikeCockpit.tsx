import type { ReactNode, Ref } from 'react'
import { PAINTS, type BikeModel, type Decal, type Paint } from '../game/garage'
import { VehicleDecal } from './VehicleDecal'

// Both halves turn around the steering stem. The tank, horn and touch
// controls stay put, even when the rider is steering at full lock.
export function BikeCockpit({ model, paint, decal, bars, dial }: {
  model: BikeModel
  paint: Paint
  decal: Decal
  bars: Ref<SVGGElement>
  dial: ReactNode
}) {
  const color = PAINTS[paint]
  const scooter = model === 'moped'
  return <svg className="bike-cockpit" viewBox="0 0 800 300" aria-hidden="true"
    data-model={model} data-paint={paint} fill="none" stroke="#49332f" strokeWidth="6"
    strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id="bike-chrome" x2="0" y2="1">
        <stop stopColor="#e8fafd"/><stop offset=".55" stopColor="#99b7bf"/><stop offset="1" stopColor="#698896"/>
      </linearGradient>
    </defs>
    {scooter ? <>
      <path d="M148 650V455Q164 216 277 191Q400 161 523 191Q636 216 652 455V650" fill={color}/>
      <path d="M165 650V455Q182 225 285 206Q400 180 515 206Q618 225 635 455V650" stroke="#fff1cd" strokeWidth="10"/>
      <path d="M295 650V455L323 213Q400 188 477 213L505 455V650" fill="#fff1cd" strokeWidth="4"/>
      {[0,1,2].map(i=><path key={i} d="M354 311Q400 323 446 311" transform={`translate(0 ${i*20})`} stroke="#966044" strokeWidth="8"/>)}
    </> : <>
      <path d="M198 650V455Q188 177 400 167Q612 177 602 455V650" fill={color}/>
      <path d="M238 409Q241 277 311 233M562 409Q559 277 489 233" stroke="#fff7d9" strokeWidth="18" opacity=".65"/>
      <path d="M313 650V455L346 201H454L487 455V650" fill="#fff1cd" strokeWidth="4"/>
      <path d="M340 650V455L359 320H441L460 455V650" fill={color} stroke="none"/>
      <VehicleDecal decal={decal} x={305} y={267} size={53}/>
    </>}
    <g ref={bars} style={{ transformOrigin: '400px 140px' }}>
      {[false,true].map(flip => <g key={String(flip)} transform={flip?'translate(800 0) scale(-1 1)':undefined}>
        {/* Chrome stems and rear-view mirrors */}
        <path d="M183 145L161 94Q153 76 126 71" strokeWidth="19"/>
        <path d="M183 145L161 94Q153 76 126 71" stroke="#d3e6e4" strokeWidth="9"/>
        <g transform="translate(93 57) rotate(12)">
          <rect x="-54" y="-44" width="108" height="88" rx={scooter ? 43 : 25} fill={color}/>
          <rect x="-43" y="-33" width="86" height="66" rx={scooter ? 32 : 17} fill="#b2e7ee" strokeWidth="4"/>
          <path d="M-31 4L-12 -20M-18 16L9 -19" stroke="white" opacity=".8" strokeWidth="8"/>
          <path d="M1 23Q21 26 33 8" stroke="#80c0ce" strokeWidth="5"/>
        </g>
        {scooter ? <>
          <path d="M156 125Q245 130 319 91Q364 66 404 78V197Q341 211 299 180Q255 151 156 161Z" fill={color}/>
          <path d="M196 137Q257 134 309 108" stroke="#fff7d9" strokeWidth="9"/>
          {decal === 'none' ? <g transform="translate(272 145)" fill="#fff3ce" strokeWidth="2.5">
            {[0,72,144,216,288].map(a=><ellipse key={a} transform={`rotate(${a})`} cy="-11" rx="7.5" ry="10"/>)}
            <circle r="8" fill="#ffbd37"/>
          </g> : <VehicleDecal decal={decal} x={277} y={145} size={44}/>}
        </> : <>
          <path d="M147 143H240Q261 143 297 176H408" strokeWidth="35"/>
          <path d="M147 143H240Q261 143 297 176H408" stroke="#879fae" strokeWidth="24"/>
          <path d="M181 137H240Q259 137 299 170H385" stroke="#e4f5ed" strokeWidth="8"/>
          <path d="M274 157L302 124H400V199H301Z" fill="url(#bike-chrome)"/>
          <circle cx="311" cy="161" r="17" fill="#fff1cd" strokeWidth="4"/>
          <path d="M305 167L317 155" strokeWidth="4"/>
        </>}
        {/* Padded grip, brake lever and thumb switch */}
        <path d="M181 133Q147 105 51 108" strokeWidth="15"/>
        <path d="M181 133Q147 105 51 108" stroke="#d3e6e4" strokeWidth="6"/>
        <rect x="18" y="121" width="147" height="46" rx="18" fill={scooter ? '#a76142' : '#4a4452'}/>
        <path d="M37 132H129" stroke={scooter ? '#edac6f' : '#8a8292'} strokeWidth="7"/>
        {[48,68,88,108,128].map(x=><path key={x} d={`M${x} 125l-7 37`} strokeWidth="4"/>)}
        <rect x="146" y="113" width="48" height="62" rx="12" fill="#45606a"/>
        <rect x="157" y="122" width="26" height="19" rx="6" fill={flip ? '#ff8268' : '#ffd476'} strokeWidth="3"/>
        <path d="M164 157H176" stroke="#fff3cf" strokeWidth="5"/>
      </g>)}
      <circle cx="400" cy="133" r="69" fill={scooter ? color : '#455564'}/>
      <circle cx="400" cy="133" r="57" fill="#fff1cd" stroke={scooter ? '#855b46' : '#edb066'} strokeWidth="5"/>
      <g transform="translate(324.8 57) scale(.8)">{dial}</g>
      <circle cx="400" cy="133" r="9" fill="#f9ac48" strokeWidth="4"/>
      <path d="M381 162H419" stroke="#338575" strokeWidth="9" strokeDasharray="3 14"/>
    </g>
  </svg>
}
