import { useContext, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent, Ref } from 'react'
import type { DayPhase } from '../game/weather'
import type { Place } from '../game/globe'
import { CHARACTERS, isPet } from '../game/model'
import type { Look, Spot } from '../game/model'
import { JUNCTIONS, roadAt, ROADS, STREET_STOPS, STREET_WIDTH, streetStopAt } from '../game/street'
import type { Junction } from '../game/street'
import type { Heading, Ride } from '../game/drive'
import { Windshield } from './Windshield'
import { TravelHands } from './TravelHands'
import { Capybara } from './Capybara'
import { Icon } from './Icon'
import { WorldStreetArt } from './NeighborhoodArt'
import { PlayerCar } from './PlayerCar'
import { isBike, type PlayerVehicle } from '../game/garage'
import { PassingTraffic } from './StreetTraffic'
import { useTouchTap } from './useTouchTap'

type Pickup = { id: number; start: Spot; moved: boolean }
const streetPercent = (position: number) => `${position / STREET_WIDTH * 100}%`
const curbPosition = (position: number) => Math.max(90, (streetStopAt(position)?.position ?? position) - 114)
const panoramaStyle = { width: `max(${STREET_WIDTH / 17.7}cqw, ${STREET_WIDTH / 11.4}svh)` }

export function WorldStreet({ headingRef, look, vehicle, phase, parking, heading, onEnter, onTownChange, onHorn }: {
  vehicle: PlayerVehicle
  headingRef: Ref<HTMLHeadingElement>
  look: Look
  phase: DayPhase
  parking: number
  heading: Heading
  onEnter: (place: Place, position: number, facing: Heading) => void
  onTownChange: (town: string) => void
  onHorn: () => void
}) {
  const [seated, setSeated] = useState(false)
  const ride = useRef<Ride | null>(null)
  const [pickup, setPickup] = useState<{ offset: Spot; overCar: boolean } | null>(null)
  const [parked, setParked] = useState(parking)
  const [facing, setFacing] = useState(heading)
  const nearby = streetStopAt(parked)
  const road = roadAt(parked)
  const panorama = useRef<HTMLDivElement>(null)
  const car = useRef<HTMLButtonElement>(null)
  const drag = useRef<Pickup | null>(null)
  const hands = useContext(TravelHands)?.home
  const name = CHARACTERS.find(friend => friend.id === look.character)!.name
  const bike = isBike(vehicle.model)
  const boarding = bike ? `${name} onto the ${vehicle.model}` : `${name} into the car`
  const { start, end, name: streetName, color } = ROADS[road]

  useLayoutEffect(() => {
    if (seated) return
    const track = panorama.current!
    const scene = track.parentElement!
    const parkedCar = car.current!
    const resize = () => {
      const width = track.clientWidth
      const x = parked / STREET_WIDTH * width
      const camera = Math.max(scene.clientWidth - end / STREET_WIDTH * width,
        Math.min(-start / STREET_WIDTH * width, scene.clientWidth / 2 - x))
      track.style.transform = `translate3d(${camera}px, 0, 0)`
      parkedCar.style.transform = `translate3d(${x}px, 0, 0)`
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(scene)
    observer.observe(track)
    return () => observer.disconnect()
  }, [seated, parked, start, end])

  function board() { setSeated(true) }
  const tapCar = useTouchTap(board, true)
  function park(position: number, heading: Heading) {
    setParked(position)
    setFacing(heading)
    setSeated(false)
    requestAnimationFrame(() => car.current?.focus({ preventScroll: true }))
  }

  function overCar(x: number, y: number) {
    const target = car.current?.getBoundingClientRect()
    return !!target && x >= target.left && x <= target.right && y >= target.top && y <= target.bottom
  }

  function grab(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return
    drag.current = { id: event.pointerId, start: { x: event.clientX, y: event.clientY }, moved: false }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function carry(event: PointerEvent<HTMLButtonElement>) {
    const current = drag.current
    if (!current || current.id !== event.pointerId) return
    const offset = { x: event.clientX - current.start.x, y: event.clientY - current.start.y }
    if (!current.moved && Math.hypot(offset.x, offset.y) < 6) return
    current.moved = true
    setPickup({ offset, overCar: overCar(event.clientX, event.clientY) })
  }

  function drop(event: PointerEvent<HTMLButtonElement>, cancel = false) {
    const current = drag.current
    if (!current || current.id !== event.pointerId) return
    drag.current = null
    setPickup(null)
    if (!cancel && current.moved && overCar(event.clientX, event.clientY)) board()
  }

  return <section className="world-block world-street" aria-labelledby="world-title"
    data-road={road} data-seated={seated} style={{ '--street-color': color } as CSSProperties}>
    <h1 className="sr-only" id="world-title" ref={headingRef} tabIndex={-1}>Explore Street</h1>
    {seated && <Windshield ride={ride} vehicle={vehicle} parking={parked} facing={facing} phase={phase}
      onExit={park} onTownChange={onTownChange} onHorn={onHorn}/>}
    <div className="world-scene" hidden={seated} inert={seated}>
      <div className="street-panorama" ref={panorama} style={panoramaStyle}>
        <div className="street-block" style={{ left: streetPercent(start), width: streetPercent(end - start) }}>
          <WorldStreetArt road={road} phase={phase} />
          {!seated && <PassingTraffic key={road} road={road} greeting={false} />}
        </div>
        {JUNCTIONS.filter(link => roadAt(link.position) === road).map(link =>
          <TurnSign key={link.position} link={link} />)}
        {STREET_STOPS.filter(stop => roadAt(stop.position) === road).map(stop => <StreetDoor key={stop.id} stop={stop}
          ready={!seated && nearby?.id === stop.id}
          onEnter={() => onEnter(stop.id, parked, facing)} />)}
        {!seated && <button className="street-passenger" data-resident={look.character} type="button" aria-label={`Bring ${boarding}`}
          data-carried={pickup !== null}
          style={{ left: streetPercent(curbPosition(parked)), transform: pickup ? `translate(${pickup.offset.x}px, ${pickup.offset.y}px)` : undefined }}
          onPointerDown={grab} onPointerMove={carry} onPointerUp={drop}
          onPointerCancel={event => drop(event, true)} onLostPointerCapture={event => drop(event, true)}
          onClick={event => { if (event.detail === 0) board() }}>
          <Capybara look={look} roomHands holding={hands?.holdings?.[look.character]} viewBox={isPet(look.character) ? '47 70 406 420' : '66 35 368 460'} graphics="low" mood="happy" />
        </button>}
        <button ref={car} type="button" className="street-vehicle"
          data-seated={false} data-moving={false} data-loading={pickup?.overCar ?? false}
          aria-label={bike ? `Ride the parked ${vehicle.model}` : 'Get in the parked car'} {...tapCar}>
          <PlayerCar vehicle={vehicle} facing={facing} />
        </button>
      </div>
    </div>
    {!seated && <div className="street-controls">
      <div className="street-caption scene-caption" role="status"><strong>{streetName}</strong>
        <span>{nearby ? `Tap ${nearby.label} to visit.` : `Drag ${boarding}.`}</span>
      </div>
    </div>}
  </section>
}

function TurnSign({ link }: { link: Junction }) {
  const road = ROADS[link.to]
  return <button type="button" className="street-turn" data-turn-to={link.to} disabled
    aria-label={`Turn onto ${road.name}`}
    style={{ left: streetPercent(link.position), backgroundColor: road.color }}>
    <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21V4m-7 7 7-7 7 7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    {road.name}
  </button>
}

function StreetDoor({ stop, ready, onEnter }: { stop: typeof STREET_STOPS[number]; ready: boolean; onEnter: () => void }) {
  const enter = useTouchTap(onEnter, true)
  return <button type="button" className="street-door" data-place={stop.id} style={{ left: streetPercent(stop.position) }}
    aria-label={`Enter ${stop.label}`} disabled={!ready} {...enter}>
    <span>{stop.label}{ready && <Icon name="arrow" size={17} />}</span>
  </button>
}
