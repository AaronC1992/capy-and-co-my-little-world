import { useContext } from 'react'
import type { Ref } from 'react'
import { DECALS, isBike, MODELS, PAINTS, resetCar, vehicleFor, WHEELS } from '../game/garage'
import { VehicleDecal } from './VehicleDecal'
import type { GarageState, Paint } from '../game/garage'
import { isPet } from '../game/model'
import type { Look } from '../game/model'
import { Capybara } from './Capybara'
import { TravelHands } from './TravelHands'
import { PlayerCar, Wheel } from './PlayerCar'
import '../garage.css'

function Workshop() {
  return <svg className="garage-workshop" viewBox="0 0 900 720" preserveAspectRatio="none" aria-hidden="true"
    stroke="#49332f" strokeLinejoin="round" strokeLinecap="round" strokeWidth="4" fill="none">
    <defs>
      <pattern id="garage-checks" width="48" height="48" patternUnits="userSpaceOnUse">
        <rect width="48" height="48" fill="#fff1d6"/><path d="M0 0H24V48H48V24H0Z" fill="#34877d" stroke="none"/>
      </pattern>
    </defs>
    <path d="M-6 0H910V544H-6Z" fill="#ffe3ae" stroke="none"/>
    <rect x="-4" y="290" width="920" height="254" fill="#48aa9b"/>
    <path d="M0 370H910M0 449H910M0 522H910" stroke="#28887d"/>
    <rect x="-6" y="246" width="920" height="48" fill="url(#garage-checks)"/>
    <rect x="-6" y="3" width="920" height="39" fill="#b26944"/>
    <path d="M0 20H900" stroke="#e69f69" strokeWidth="13"/>
    <rect x="181" y="82" width="638" height="440" rx="25" fill="#dc7148"/>
    <rect x="204" y="103" width="592" height="415" rx="15" fill="#fff3cf"/>
    {Array.from({length:8},(_,i)=><path key={i} d={`M208 ${145+i*45}h582`} stroke="#efd5a5" strokeWidth="6"/>)}
    {[153,810].map(x=><g key={x} transform={`translate(${x} 0)`}>
      <path d="M0 20V83" strokeWidth="8"/>
      <ellipse cy="123" rx="29" ry="17" fill="#fff8a5"/>
      <path d="M-53 119Q-39 77 0 77T53 119Z" fill="#ffb832"/>
      <rect x="-55" y="115" width="110" height="10" rx="5" fill="#ffda73"/>
      <path d="M-43 138H43L130 441H-130Z" fill="#fffac4" opacity=".27" stroke="none"/>
    </g>)}
    <path d="M0 544H900M0 631H900M240 544L134 720M481 544V720M721 544L836 720" stroke="#bd895d"/>
    <g transform="translate(9 342)">
      <rect width="175" height="191" rx="11" fill="#e55743"/>
      <rect x="-5" y="-6" width="185" height="18" rx="5" fill="#595360"/>
      {[22,70,118].map(y=><g key={y}><rect x="11" y={y} width="148" height="39" rx="5" fill="#f47c52"/>
        <path d={`M60 ${y+12}h54`} stroke="#fff2bd" strokeWidth="7"/></g>)}
    </g>
    <ellipse cx="495" cy="570" rx="377" ry="24" fill="#703d33" stroke="none" opacity=".21"/>
    <rect x="178" y="505" width="639" height="65" rx="12" fill="#316b69"/>
    <rect x="145" y="499" width="715" height="38" rx="10" fill="#ffb631"/>
    {Array.from({length:16},(_,i)=><path key={i} d={`M${166+i*43} 531l14-26h22l-14 26Z`} fill="#514552" stroke="none"/>)}
  </svg>
}

export function Garage({ headingRef, garage, look, onChange }: {
  headingRef: Ref<HTMLHeadingElement>
  garage: GarageState
  look: Look
  onChange: (next: GarageState) => void
}) {
  const hands = useContext(TravelHands)?.home
  const vehicle = vehicleFor(garage)
  const resetLabel = isBike(vehicle.model) ? `Reset this ${vehicle.model}` : 'Reset this car'
  return <section className="garage" aria-labelledby="world-title">
    <h1 tabIndex={-1} ref={headingRef} id="world-title">Garage</h1>
    <div className="garage-bay">
      <Workshop />
      <div className="garage-accessories">
        <div className="garage-wheels" role="group" aria-label="Wheels and reset">
          {WHEELS.map(style=><button key={style} type="button" aria-label={`${style} wheels`} aria-pressed={vehicle.wheels === style}
            onClick={()=>onChange({ ...garage, wheels: { ...garage.wheels, [vehicle.model]: style } })}>
            <svg viewBox="-21 -21 42 42" aria-hidden="true"><Wheel style={style} color={PAINTS[vehicle.paint]}/></svg>
          </button>)}
          <button type="button" aria-label={resetLabel} title={resetLabel} onClick={()=>onChange(resetCar(garage))}>
            <svg viewBox="0 0 42 42" aria-hidden="true" fill="none" stroke="#49332f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 16A14 14 0 1 1 9 29M7 6V17H18"/>
            </svg>
          </button>
        </div>
        <div className="garage-decals" role="group" aria-label="Decals">
          {DECALS.map(decal=><button key={decal} type="button"
            aria-label={decal === 'none' ? 'No decal' : `${decal} decal`} aria-pressed={vehicle.decal === decal}
            onClick={()=>onChange({ ...garage, decals: { ...garage.decals, [vehicle.model]: decal } })}>
            <svg viewBox="-24 -24 48 48" aria-hidden="true">
              {decal === 'none' ? <g stroke="#a54942" strokeWidth="4" fill="none">
                <circle r="16"/><path d="M-11-11L11 11"/>
              </g> : <VehicleDecal decal={decal}/>}
            </svg>
          </button>)}
        </div>
      </div>
      <div className="garage-preview"><PlayerCar vehicle={vehicle}/></div>
      <div className="garage-friend">
        <Capybara look={look} roomHands holding={hands?.holdings?.[look.character]} graphics="low" mood="happy"
          viewBox={isPet(look.character) ? '47 70 406 420' : '66 35 368 460'}/>
      </div>
      <div className="garage-paints" role="group" aria-label="Paint">
        {(Object.keys(PAINTS) as Paint[]).map(paint=><button type="button" key={paint}
          aria-label={`Paint ${paint}`} aria-pressed={vehicle.paint === paint}
          onClick={()=>onChange({ ...garage, paints: { ...garage.paints, [vehicle.model]: paint } })}>
          <svg viewBox="0 0 64 64" aria-hidden="true" stroke="#49332f" strokeWidth="3.5">
            <circle cx="32" cy="32" r="28" fill={PAINTS[paint]}/>
            <path d="M13 26Q16 15 28 13" stroke="white" strokeOpacity=".8" fill="none" strokeWidth="5" strokeLinecap="round"/>
            {vehicle.paint === paint && <path d="M17 33L28 45L48 21" fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>}
          </svg>
        </button>)}
      </div>
    </div>
    <div className="garage-models" role="group" aria-label="Choose a vehicle">
      {MODELS.map(({ id, name })=><button key={id} type="button" aria-label={name} aria-pressed={id === vehicle.model}
        onClick={()=>onChange({ ...garage, selected: id })}>
        <PlayerCar vehicle={vehicleFor(garage, id)}/><span>{name}</span>
      </button>)}
    </div>
  </section>
}
