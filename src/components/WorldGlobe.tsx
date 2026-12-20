import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent, Ref } from 'react'
import { CAPY_STREET, CAPY_STREET_BUILDINGS, dragLongitude, globeLayout, GLOBE_SCENE, nearestGlobeAngle, nextGlobeTown, projectGlobe, stepGlobeAngle, WILLOW_LANE, WILLOW_LANE_PLACES } from '../game/globe'
import type { GlobeTown, Place } from '../game/globe'
import { GLOBE_DOOR_ANCHORS, GlobeGround, GlobePlaceArt, MapCloud, StreetCarArt } from './NeighborhoodArt'
import { TownBadge } from './GlobeAccents'

interface GlobeDrag {
  id: number
  x: number
  y: number
  width: number
  angle: number
  moved: boolean
  touchButton: HTMLButtonElement | null
}

const DRAG_THRESHOLD = 8
const TOUCH_CLICK_WAIT = 350
// Each lot has its own junction with the town road.
const SITES: Record<Place, readonly [longitude: number, latitude: number, size: number, junction: number]> = {
  home: [-15, 42, 242, -13],
  salon: [12, 35, 227, 13],
  bakery: [-49, 55, 221, -29],
  'flower-shop': [.5, 60, 218, -1],
  'toy-shop': [-47, 35, 217, -47],
  'post-office': [47, 56, 220, 32],
  'music-shop': [46, 36, 219, 47],
  'willow-cottage': [-26, 39, 229, -27],
  'little-library': [1, 47, 240, 3],
  'pond-garden': [28, 38, 247, 28],
}
const DISTRICTS = {
  [CAPY_STREET.id]: CAPY_STREET_BUILDINGS,
  [WILLOW_LANE.id]: WILLOW_LANE_PLACES,
}

export function WorldGlobe({ headingRef, towns, town, onSelect, onExplore, onEnter }: {
  headingRef: Ref<HTMLHeadingElement>
  towns: readonly GlobeTown[]
  town: GlobeTown
  onSelect: (town: GlobeTown) => void
  onExplore: () => void
  onEnter: (building: Place) => void
}) {
  const layout = useMemo(() => globeLayout(towns), [towns])
  const bearing = (destination: GlobeTown) => layout.districts.find(district => district.town.id === destination.id)?.bearing ?? 0
  const [angle, setAngle] = useState(() => bearing(town))
  const [dragging, setDragging] = useState(false)
  const displayedAngle = useRef(angle)
  const targetAngle = useRef(angle)
  const animation = useRef(0)
  const dragFrame = useRef(0)
  const queuedAngle = useRef(angle)
  const drag = useRef<GlobeDrag | null>(null)
  const suppressSceneClick = useRef(false)
  const touchClick = useRef<number | undefined>(undefined)
  useEffect(() => () => {
    window.clearTimeout(touchClick.current)
    cancelAnimationFrame(animation.current)
    cancelAnimationFrame(dragFrame.current)
  }, [])
  const districts = useMemo(() => layout.districts.map(({ town: destination, bearing }) => ({
    destination, bearing,
    stops: DISTRICTS[destination.id]?.map(building => {
      const [offset, latitude, size, junction] = SITES[building.id]
      return { ...building, longitude: bearing + offset, latitude, size, junction: bearing + junction }
    }),
  })), [layout])

  function showAngle(value: number) {
    displayedAngle.current = value
    setAngle(value)
  }

  function rotateTo(target: number) {
    cancelAnimationFrame(animation.current)
    targetAngle.current = target
    const start = displayedAngle.current
    if (Math.abs(target - start) < .1 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      showAngle(target)
      return
    }
    const started = performance.now()
    const duration = Math.min(660, 260 + Math.abs(target - start) * 2.2)
    const frame = (now: number) => {
      const time = Math.min(1, (now - started) / duration)
      showAngle(start + (target - start) * (1 - (1 - time) ** 3))
      if (time < 1) animation.current = requestAnimationFrame(frame)
    }
    animation.current = requestAnimationFrame(frame)
  }

  function select(destination: GlobeTown, target: number) {
    rotateTo(target)
    onSelect(destination)
  }

  function step(direction: -1 | 1) {
    const destination = nextGlobeTown(towns, town, direction)
    if (destination) select(destination, stepGlobeAngle(bearing(destination), targetAngle.current, direction))
  }

  function chooseTown(destination: GlobeTown) {
    if (drag.current || destination.id === town.id) return
    select(destination, nearestGlobeAngle(bearing(destination), displayedAngle.current))
  }

  function start(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return
    window.clearTimeout(touchClick.current)
    suppressSceneClick.current = false
    const touchButton = event.pointerType === 'touch' && event.target instanceof Element
      ? event.target.closest('button') : null
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, width: event.currentTarget.clientWidth, angle: displayedAngle.current, moved: false, touchButton }
  }

  function move(event: PointerEvent<HTMLElement>) {
    const current = drag.current
    if (!current || current.id !== event.pointerId) return
    const dx = event.clientX - current.x, dy = event.clientY - current.y
    if (!current.moved) {
      if (Math.abs(dx) < Math.max(DRAG_THRESHOLD, Math.abs(dy))) return
      current.moved = true
      current.angle = displayedAngle.current
      suppressSceneClick.current = true
      cancelAnimationFrame(animation.current)
      event.currentTarget.setPointerCapture(event.pointerId)
      setDragging(true)
    }
    queuedAngle.current = dragLongitude(current.angle, dx, current.width)
    if (!dragFrame.current) dragFrame.current = requestAnimationFrame(() => {
      dragFrame.current = 0
      showAngle(queuedAngle.current)
    })
  }

  function finish(event: PointerEvent<HTMLElement>, cancelled = false) {
    const current = drag.current
    if (!current || current.id !== event.pointerId) return
    drag.current = null
    cancelAnimationFrame(dragFrame.current)
    dragFrame.current = 0
    const dx = event.clientX - current.x, dy = event.clientY - current.y
    const moved = current.moved || Math.hypot(dx, dy) >= DRAG_THRESHOLD
    if (moved || cancelled) suppressSceneClick.current = true
    setDragging(false)
    if (!cancelled && current.moved) showAngle(dragLongitude(current.angle, dx, current.width))
    if (!cancelled && current.moved && Math.abs(dx) >= Math.max(Math.abs(dy), Math.min(120, Math.max(32, current.width * .09)))) {
      const released = displayedAngle.current
      let closest = town
      let target = nearestGlobeAngle(bearing(town), released)
      for (const district of layout.districts) {
        const candidate = nearestGlobeAngle(district.bearing, released)
        if (Math.abs(candidate - released) < Math.abs(target - released)) {
          closest = district.town
          target = candidate
        }
      }
      const direction = dx < 0 ? 1 : -1
      const adjacent = nextGlobeTown(towns, town, direction)
      if (closest.id === town.id && adjacent && Math.abs(released - target) > DRAG_THRESHOLD && Math.abs(current.angle - target) < 15) {
        select(adjacent, stepGlobeAngle(bearing(adjacent), target, direction))
      } else {
        select(closest, target)
      }
    } else if (current.moved) {
      rotateTo(nearestGlobeAngle(bearing(town), displayedAngle.current))
    }
    const { touchButton } = current
    if (!cancelled && !moved && touchButton?.contains(document.elementFromPoint(event.clientX, event.clientY))) {
      // A tap after a swipe may arrive without a click. Let native clicks finish before switching screens.
      touchClick.current = window.setTimeout(() => touchButton.click(), TOUCH_CLICK_WAIT)
    }
  }

  function keyNavigation(event: KeyboardEvent<HTMLElement>) {
    if (event.ctrlKey || event.altKey || event.metaKey || drag.current) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      event.currentTarget.focus({ preventScroll: true })
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return <section className="capy-globe" aria-labelledby="world-title" tabIndex={0} aria-keyshortcuts="ArrowLeft ArrowRight"
    data-town={town.id} data-angle={angle.toFixed(2)}
    data-dragging={dragging} onKeyDown={keyNavigation}
    onPointerDown={start} onPointerMove={move} onPointerUp={finish}
    onPointerCancel={event => finish(event, true)}
    onLostPointerCapture={event => { if (event.target === event.currentTarget) finish(event, true) }}
    onPointerLeave={event => { if (!drag.current?.moved && event.pointerType === 'mouse') finish(event, true) }}
    onClickCapture={event => {
      window.clearTimeout(touchClick.current)
      if (event.detail > 0 && suppressSceneClick.current) {
        event.preventDefault()
        event.stopPropagation()
      }
    }}>
    <h1 className="globe-title" id="world-title" ref={headingRef} tabIndex={-1}>My Little World</h1>
    <div className="globe-sky" aria-hidden="true">
      <span className="globe-sun" />
      <MapCloud className="globe-sky-cloud globe-sky-cloud-left" />
      <MapCloud className="globe-sky-cloud globe-sky-cloud-right" />
      <MapCloud className="globe-sky-cloud globe-sky-cloud-distant" />
    </div>
    <div className="globe-drag-surface" aria-label="Drag the map to turn it" role="group">
      <GlobeGround turn={angle} districts={districts} />
      {districts.map(({ destination, bearing, stops }) => <div key={destination.id} className="globe-district" data-landmark={destination.id}>
        {stops ? stops.map(building => {
          const point = projectGlobe(building.longitude, building.latitude, angle)
          const width = building.size * (.50 + Math.max(0, point.depth) * .58) * layout.districtWidth * 2 / layout.diameter
          const [x, y] = GLOBE_DOOR_ANCHORS[building.id]
          return <button key={building.id} className="globe-building globe-landmark" data-building={building.id} type="button"
            aria-label={`Enter ${building.label}`} style={{ ...landmarkStyle(point, width),
              '--door-x': `${x / 4.1}%`, '--door-y': `${y / 3.78}%`, '--building-lean': `${point.lean}deg`,
            } as CSSProperties}
            inert={point.depth < .13 || point.x < 38 || point.x > GLOBE_SCENE.width - 38}
            onClick={() => {
              if (drag.current) return
              onSelect(destination)
              onEnter(building.id)
            }}>
            <span className="globe-building-art"><GlobePlaceArt place={building.id} /></span>
            <span className="globe-building-label" style={{ opacity: Math.min(1, Math.max(0, (point.depth - .3) * 5)) }}>
              {building.label}
            </span>
          </button>
        }) : <div className="globe-landmark globe-cloud-reveal" style={landmarkStyle(projectGlobe(bearing, 46, angle), 570, true)}
          data-revealed={town.id === destination.id && !dragging && Math.abs(nearestGlobeAngle(bearing, angle) - angle) < 9} aria-hidden="true">
          <MapCloud className="globe-reveal-cloud globe-reveal-left" />
          <MapCloud className="globe-reveal-cloud globe-reveal-right" />
        </div>}
      </div>)}
    </div>
    <div className="globe-stop">
      <p className="sr-only" role="status">{town.name}</p>
      <div className="globe-towns" role="group" aria-label="Choose a town">
        {towns.filter(destination => destination.playable).map(destination =>
          <button type="button" className="globe-town" key={destination.id} aria-pressed={town.id === destination.id}
            onClick={() => chooseTown(destination)}>
            <TownBadge town={destination.id} />
            {destination.name}
            {town.id === destination.id && <svg className="town-check" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="11" fill="#386e4b" stroke="#fff8dd" strokeWidth="2" />
              <path d="m6.8 12 3.4 3.5 7-7" fill="none" stroke="#fff8dd" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>}
          </button>)}
      </div>
      {town.playable ? <button className="globe-explore" type="button" onClick={() => { if (!drag.current) onExplore() }}>
        <StreetCarArt facing={1} />
        Explore Street
      </button> : <p className="globe-test-label">Rotation preview</p>}
    </div>
  </section>
}

function landmarkStyle(point: ReturnType<typeof projectGlobe>, width: number, cloud = false): CSSProperties {
  const visible = point.depth > 0 && point.x > -width / 2 && point.x < GLOBE_SCENE.width + width / 2
  const size = `${width / GLOBE_SCENE.width * 100}cqw`
  return {
    transform: `translate3d(${point.x / GLOBE_SCENE.width * 100}cqw, ${point.y / GLOBE_SCENE.height * 100}cqh, 0)`,
    width: cloud ? size : `clamp(var(--globe-building-min), ${size}, var(--globe-building-max))`,
    opacity: Math.min(1, Math.max(0, point.depth * 5)),
    visibility: visible ? undefined : 'hidden',
    contentVisibility: visible ? undefined : 'hidden',
    zIndex: Math.round(point.y),
  }
}
