import { useContext, useCallback, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent, Ref } from 'react'
import type { Place } from '../game/globe'
import { CHARACTERS, isPet } from '../game/model'
import type { Look, Spot } from '../game/model'
import { driveStreet, JUNCTIONS, roadAt, ROADS, STREET_STOPS, STREET_WIDTH, streetDirections, streetLimits, streetStopAt, streetTurnAt } from '../game/street'
import type { Junction } from '../game/street'
import { TravelHands } from './TravelHands'
import { Capybara } from './Capybara'
import { Icon } from './Icon'
import { StreetCarArt, WorldStreetArt } from './NeighborhoodArt'
import { PassingTraffic, TurningCar } from './StreetTraffic'
import { useTouchTap } from './useTouchTap'

type Direction = -1 | 1
type DriveInput = number | 'ArrowLeft' | 'ArrowRight'
type Pickup = { id: number; start: Spot; moved: boolean }
const streetPercent = (position: number) => `${position / STREET_WIDTH * 100}%`
const curbPosition = (position: number) => Math.max(90, (streetStopAt(position)?.position ?? position) - 114)
const panoramaStyle = { width: `max(${STREET_WIDTH / 17.7}cqw, ${STREET_WIDTH / 11.4}svh)` }
const TURN_MS = 510
type Turn = { link: Junction; phase: 'leaving' | 'arriving'; offset: number }

export function WorldStreet({ headingRef, look, parking, onEnter, onTownChange, onHorn }: {
  headingRef: Ref<HTMLHeadingElement>
  look: Look
  parking: number
  onEnter: (place: Place, position: number) => void
  onTownChange: (town: string) => void
  onHorn: () => void
}) {
  const [seated, setSeated] = useState(false)
  const [pickup, setPickup] = useState<{ offset: Spot; overCar: boolean } | null>(null)
  const [direction, setDirection] = useState<Direction | null>(null)
  const [facing, setFacing] = useState<Direction>(1)
  const [nearby, setNearby] = useState(() => streetStopAt(parking))
  const [junction, setJunction] = useState(() => streetTurnAt(parking))
  const [directions, setDirections] = useState(() => streetDirections(parking))
  const [turn, setTurn] = useState<Turn | null>(null)
  const [passengerPosition, setPassengerPosition] = useState(() => curbPosition(parking))
  const [honking, setHonking] = useState(false)
  const position = useRef(parking)
  const panorama = useRef<HTMLDivElement>(null)
  const car = useRef<HTMLButtonElement>(null)
  const turnPress = useRef<HTMLButtonElement | null>(null)
  const widths = useRef({ scene: 0, panorama: 0 })
  const drag = useRef<Pickup | null>(null)
  const held = useRef<DriveInput | null>(null)
  const driveFrame = useRef(0)
  const hornTimer = useRef<number | undefined>(undefined)
  const hands = useContext(TravelHands)?.home
  const name = CHARACTERS.find(friend => friend.id === look.character)!.name
  const [road, setRoad] = useState(() => roadAt(parking))
  const { start, end, name: streetName, color } = ROADS[road]

  const moveScene = useCallback(() => {
    if (!panorama.current || !car.current) return
    const { scene, panorama: trackWidth } = widths.current
    const x = position.current / STREET_WIDTH * trackWidth
    const block = ROADS[roadAt(position.current)]
    const camera = Math.max(scene - block.end / STREET_WIDTH * trackWidth,
      Math.min(-block.start / STREET_WIDTH * trackWidth, scene / 2 - x))
    panorama.current.style.transform = `translate3d(${camera}px, 0, 0)`
    car.current.style.transform = `translate3d(${x}px, 0, 0)`
  }, [])

  useLayoutEffect(() => {
    const track = panorama.current!
    const scene = track.parentElement!
    const resize = () => {
      widths.current = { scene: scene.clientWidth, panorama: track.clientWidth }
      moveScene()
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(scene)
    observer.observe(track)
    return () => observer.disconnect()
  }, [moveScene])

  function stopDriving() {
    held.current = null
    cancelAnimationFrame(driveFrame.current)
    setDirection(null)
  }

  useEffect(() => {
    window.addEventListener('blur', stopDriving)
    document.addEventListener('visibilitychange', stopDriving)
    return () => {
      window.removeEventListener('blur', stopDriving)
      document.removeEventListener('visibilitychange', stopDriving)
      cancelAnimationFrame(driveFrame.current)
      window.clearTimeout(hornTimer.current)
    }
  }, [])

  function advance(next: Direction, elapsed: number) {
    const previous = position.current
    const nextPosition = driveStreet(previous, next, elapsed)
    if (nextPosition !== previous) {
      position.current = nextPosition
      moveScene()
      const stop = streetStopAt(nextPosition)
      const crossing = streetTurnAt(nextPosition)
      if (stop !== streetStopAt(previous) || crossing !== streetTurnAt(previous)) {
        setNearby(stop)
        setJunction(crossing)
        setDirections(streetDirections(nextPosition))
      }
    }
    const limits = streetLimits(road)
    if (nextPosition === (next < 0 ? limits.left : limits.right)) stopDriving()
  }

  function drive(next: Direction, input: DriveInput) {
    if (!seated || turn || held.current === input) return
    cancelAnimationFrame(driveFrame.current)
    held.current = input
    setDirection(next)
    setFacing(next)
    advance(next, 64)
    let last = performance.now()
    function frame(now: number) {
      if (held.current !== input) return
      const elapsed = Math.min(Math.max(now - last, 0), 50)
      last = now
      advance(next, elapsed)
      if (held.current === input) driveFrame.current = requestAnimationFrame(frame)
    }
    if (held.current === input) driveFrame.current = requestAnimationFrame(frame)
  }

  function release(input: DriveInput) {
    if (held.current === input) stopDriving()
  }

  function board() {
    setSeated(true)
    car.current?.focus({ preventScroll: true })
  }

  function arrive(link: Junction) {
    position.current = link.arrival
    setRoad(link.to)
    setDirections(streetDirections(link.arrival))
    setJunction(streetTurnAt(link.arrival))
    setNearby(undefined)
    setFacing(link.arrival === streetLimits(link.to).right ? -1 : 1)
    onTownChange(ROADS[link.to].town)
    moveScene()
  }

  function takeTurn() {
    if (!seated || turn || !junction || junction !== streetTurnAt(position.current)) return
    stopDriving()
    car.current?.focus({ preventScroll: true })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || car.current?.closest('[data-low-power="true"]')) {
      arrive(junction)
      return
    }
    setTurn({ link: junction, phase: 'leaving', offset: (position.current - junction.position) / STREET_WIDTH * widths.current.panorama })
  }

  const finishTurnPhase = useEffectEvent(() => {
    if (turn?.phase === 'leaving') {
      arrive(turn.link)
      setTurn({ ...turn, phase: 'arriving', offset: 0 })
    } else setTurn(null)
  })

  useEffect(() => {
    if (!turn) return
    const timer = window.setTimeout(finishTurnPhase, TURN_MS)
    return () => window.clearTimeout(timer)
  }, [turn])

  const tapCar = useTouchTap(() => {
    if (turn) return
    if (!seated) {
      board()
      return
    }
    stopDriving()
    setPassengerPosition(curbPosition(position.current))
    setSeated(false)
  }, true)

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

  function honk() {
    onHorn()
    setHonking(true)
    window.clearTimeout(hornTimer.current)
    hornTimer.current = window.setTimeout(() => setHonking(false), 440)
  }
  const tapHorn = useTouchTap(honk)

  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (!seated || turn || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!event.repeat) takeTurn()
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      if (!event.repeat) drive(event.key === 'ArrowLeft' ? -1 : 1, event.key)
    } else if (event.key.toLowerCase() === 'h' && !event.repeat) {
      event.preventDefault()
      honk()
    }
  }

  function drivingHint() {
    if (turn) return `Turning onto ${ROADS[turn.link.to].name}…`
    if (!seated) return nearby ? `Tap ${nearby.label} to visit.` : `Drag ${name} into the car.`
    if (nearby) return `Tap the car to get out at ${nearby.label}.`
    if (junction) return 'Drive or tap the sign to turn.'
    return 'Hold an arrow to drive. Tap the car to get out.'
  }

  return <section className="world-block world-street" aria-labelledby="world-title" onKeyDown={keyDown}
    data-road={road} data-turn={turn?.phase} style={{ '--street-color': color, '--turn-ms': `${TURN_MS}ms` } as CSSProperties}
    onKeyUp={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') release(event.key) }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) stopDriving() }}>
    <h1 className="sr-only" id="world-title" ref={headingRef} tabIndex={-1}>Explore Street</h1>
    <div className="world-scene" data-driving={direction !== null}>
      <div className="street-panorama" ref={panorama} style={panoramaStyle}>
        <div className="street-block" style={{ left: streetPercent(start), width: streetPercent(end - start) }}>
          <WorldStreetArt road={road} />
          <PassingTraffic key={road} road={road} greeting={honking} />
        </div>
        {JUNCTIONS.filter(link => roadAt(link.position) === road).map(link =>
          <TurnSign key={link.position} link={link} ready={seated && !turn && junction === link} onTurn={takeTurn} />)}
        {turn && <div key={turn.phase} className="street-turn-car" style={{ left: streetPercent(turn.phase === 'leaving' ? turn.link.position : turn.link.arrival),
          '--turn-offset': `${turn.offset}px` } as CSSProperties}>
          <TurningCar arriving={turn.phase === 'arriving'} look={look} />
        </div>}
        {STREET_STOPS.filter(stop => roadAt(stop.position) === road).map(stop => <StreetDoor key={stop.id} stop={stop}
          ready={!seated && nearby?.id === stop.id}
          onEnter={() => onEnter(stop.id, position.current)} />)}
        {!seated && <button className="street-passenger" data-resident={look.character} type="button" aria-label={`Bring ${name} into the car`}
          data-carried={pickup !== null}
          style={{ left: streetPercent(passengerPosition), transform: pickup ? `translate(${pickup.offset.x}px, ${pickup.offset.y}px)` : undefined }}
          onPointerDown={grab} onPointerMove={carry} onPointerUp={drop}
          onPointerCancel={event => drop(event, true)} onLostPointerCapture={event => drop(event, true)}
          onClick={event => { if (event.detail === 0) board() }}>
          <Capybara look={look} roomHands holding={hands?.holdings?.[look.character]} viewBox={isPet(look.character) ? '47 70 406 420' : '66 35 368 460'} graphics="low" mood="happy" />
        </button>}
        <button ref={car} type="button" className="street-vehicle"
          data-seated={seated} data-moving={direction !== null} data-loading={pickup?.overCar ?? false}
          aria-label={seated ? 'Get out of the car' : 'Get in the parked car'} {...tapCar}>
          <StreetCarArt facing={facing} driver={seated ? look : undefined} />
          {honking && seated && <span className="street-beep" role="status">Beep beep!</span>}
        </button>
      </div>
    </div>
    <div className="street-controls">
      <div className="street-caption scene-caption" role="status"><strong>{streetName}</strong><span>{drivingHint()}</span></div>
      {seated && <div className="street-actions" role="group" aria-label="Car controls" inert={!!turn}>
        {([-1, 1] as const).map(side => {
          const next = side < 0 ? directions.left : directions.right
          // A held arrow can be replaced under a fingertip at the end of the
          // road. Ignore the click from releasing it on the new turn button.
          if (!next && junction && direction !== side) return <button key="up" type="button" className="world-button street-arrow street-up"
            aria-label="Take the turn"
            onPointerDown={event => { turnPress.current = event.currentTarget }}
            onPointerCancel={() => { turnPress.current = null }}
            onClick={event => {
              if (event.detail === 0 || turnPress.current === event.currentTarget) takeTurn()
              turnPress.current = null
            }}><Icon name="arrow" size={24} /><span>{ROADS[junction.to].name}</span></button>
          return <button key={side} type="button" className="world-button street-arrow"
            aria-label={side < 0 ? 'Drive left' : 'Drive right'} aria-keyshortcuts={side < 0 ? 'ArrowLeft' : 'ArrowRight'}
            data-held={direction === side}
            onPointerDown={event => {
              if (event.button !== 0) return
              event.currentTarget.setPointerCapture(event.pointerId)
              drive(side, event.pointerId)
            }}
            onPointerUp={event => release(event.pointerId)} onPointerCancel={event => release(event.pointerId)}
            onLostPointerCapture={event => release(event.pointerId)}
            onClick={event => {
              if (event.detail !== 0 || !seated) return
              setFacing(side)
              advance(side, 110)
            }}><Icon name="arrow" size={24} /><span>{next ?? (junction && ROADS[junction.to].name)}</span></button>
        })}
        <button className="world-button street-horn" type="button" aria-label="Honk horn" aria-keyshortcuts="H" {...tapHorn}>
          <Icon name="sound" size={21} /> Horn
        </button>
      </div>}
    </div>
  </section>
}

function TurnSign({ link, ready, onTurn }: { link: Junction; ready: boolean; onTurn: () => void }) {
  const road = ROADS[link.to]
  const tap = useTouchTap(onTurn, true)
  return <button type="button" className="street-turn" data-turn-to={link.to} disabled={!ready}
    aria-label={`Turn onto ${road.name}`} aria-keyshortcuts="ArrowUp" {...tap}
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
