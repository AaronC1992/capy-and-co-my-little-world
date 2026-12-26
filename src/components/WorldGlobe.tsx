import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent, Ref } from 'react'
import { CAPY_STREET, CAPY_STREET_BUILDINGS, dragLongitude, globeLayout, GLOBE_SCENE, nearestGlobeAngle, nextGlobeTown, projectGlobe, stepGlobeAngle, WILLOW_LANE, WILLOW_LANE_PLACES } from '../game/globe'
import type { GlobeTown, Place } from '../game/globe'
import { GlobeGround, MapCloud } from './NeighborhoodArt'
import { PlayerCar } from './PlayerCar'
import type { PlayerVehicle } from '../game/garage'
import type { DayPhase } from '../game/weather'
import { MapSky } from './MapSky'
import { VillageArt, VillagePaint } from './VillageArt'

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
// Numbered junctions meet the main road. Other paths meet in the village.
const SITES: Record<Place, readonly [longitude: number, latitude: number, size: number, junction: number | 'square' | 'fork']> = {
  home: [-21, 42, 292, 'square'],
  salon: [12, 35, 287, 6],
  bakery: [-54, 55, 280, -31],
  'flower-shop': [-13, 65, 274, 'square'],
  'toy-shop': [-44, 32, 259, -36],
  'post-office': [37, 59, 265, 'fork'],
  'music-shop': [50, 41, 266, 'fork'],
  garage: [12, 62, 205, 'square'],
  'willow-cottage': [-29, 39, 317, 'square'],
  'little-library': [-2, 56, 326, 'square'],
  'pond-garden': [30, 36, 341, 'square'],
}
// Use the extra vertical space on phones. Ground paths and button positions
// share these coordinates so the art and tap targets turn together.
const PHONE_SITES: typeof SITES = {
  bakery: [-64, 62, 424, -31],
  'flower-shop': [0, 69, 440, 'square'],
  'post-office': [64, 62, 424, 'fork'],
  home: [-29, 46, 410, 'square'],
  salon: [29, 46, 410, 'fork'],
  'toy-shop': [-36, 29, 383, -36],
  garage: [0, 32, 365, 0],
  'music-shop': [36, 29, 383, 36],
  'willow-cottage': [-30, 40, 507, 'square'],
  'little-library': [0, 61, 548, 'square'],
  'pond-garden': [30, 40, 507, 'square'],
}
const DISTRICTS = {
  [CAPY_STREET.id]: CAPY_STREET_BUILDINGS,
  [WILLOW_LANE.id]: WILLOW_LANE_PLACES,
}

export function WorldGlobe({ headingRef, towns, town, vehicle, phase, onChangeTime, onSelect, onExplore, onEnter }: {
  vehicle: PlayerVehicle
  phase: DayPhase
  onChangeTime: () => void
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
  const [portrait, setPortrait] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(orientation: portrait)').matches)
  useEffect(() => {
    const media = matchMedia('(orientation: portrait)')
    const update = () => setPortrait(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  const districts = useMemo(() => layout.districts.map(({ town: destination, bearing }) => ({
    destination, bearing, portrait,
    stops: DISTRICTS[destination.id]?.map(building => {
      const [offset, latitude, size, junction] = (portrait ? PHONE_SITES : SITES)[building.id]
      return { ...building, longitude: bearing + offset, latitude, size, junction }
    }),
  })), [layout, portrait])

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
    data-phase={phase} data-dragging={dragging} onKeyDown={keyNavigation}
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
    <MapSky night={phase === 'night'} onChangeTime={onChangeTime} />
    <div className="globe-drag-surface" aria-label="Drag the map to turn it" role="group">
      <VillagePaint />
      <GlobeGround turn={angle} districts={districts} />
      {districts.map(({ destination, bearing, stops }) => <div key={destination.id} className="globe-district" data-landmark={destination.id}>
        {stops ? stops.map(building => {
          const point = projectGlobe(building.longitude, building.latitude, angle)
          // High-latitude phone sites can peek over the opposite horizon.
          // Fade them out by the point where their tap targets go inert.
          const fade = portrait ? Math.max(0, Math.min(1,(point.depth-.13)*5)) : undefined
          const width = building.size * (.50 + Math.max(0, point.depth) * .58) * layout.districtWidth * 2 / layout.diameter
          return <button key={building.id} className="globe-building globe-landmark" data-building={building.id} type="button"
            aria-label={`Enter ${building.label}`} style={{ ...landmarkStyle(point, width),
              ...(portrait ? { opacity: fade } : {}),
              '--building-lean': `${point.lean}deg`,
            } as CSSProperties}
            inert={point.depth < .13 || point.x < 38 || point.x > GLOBE_SCENE.width - 38}
            onClick={() => {
              if (drag.current) return
              onSelect(destination)
              onEnter(building.id)
            }}>
            <span className="globe-building-art"><VillageArt place={building.id} /></span>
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
      {town.playable ? <button className="globe-explore" type="button" onClick={() => { if (!drag.current) onExplore() }}>
        <PlayerCar vehicle={vehicle} />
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
