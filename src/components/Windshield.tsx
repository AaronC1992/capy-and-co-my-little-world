import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent, RefObject } from 'react'
import { roadAt, ROADS, SIDE_STREETS, streetDirections, streetStopAt } from '../game/street'
import { startRide, stepRide, TOP_SPEED } from '../game/drive'
import type { Heading, Ride } from '../game/drive'
import type { DayPhase } from '../game/weather'
import { DriveHills, DriveSprites, loadDriveSprites } from './DriveArt'
import { Dashboard, DriveIcon } from './Dashboard'
import { isBike, type PlayerVehicle } from '../game/garage'
import { drawRoad } from './driveRoad'
import './driving.css'

const actions = ['left','right','brake','gas'] as const
type Action = typeof actions[number]
const keys: Record<string, Action> = {
  arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right',
  arrowup: 'gas', w: 'gas', arrowdown: 'brake', s: 'brake',
}
const controls = {
  left: ['Steer left','ArrowLeft A'], right: ['Steer right','ArrowRight D'],
  gas: ['Drive forward','ArrowUp W'], brake: ['Brake','ArrowDown S'],
}
type Press = { action: Action; origin?: number; steer?: number; until?: number }

function branchAhead(position: number,heading: Heading) {
  return SIDE_STREETS.find(j => (j.position-position)*heading >= -55 && (j.position-position)*heading < 500)
}

function guide({ road, position, heading, link }: Pick<Ride, 'road'|'position'|'heading'|'link'>) {
  const next = streetDirections(position)
  return { road, heading, link, branch: branchAhead(position,heading), stop: streetStopAt(position), next: heading === 1 ? next.right : next.left }
}

export function Windshield({ ride, parking, facing, phase, vehicle, onExit, onTownChange, onHorn }: {
  ride: RefObject<Ride | null>
  vehicle: PlayerVehicle
  parking: number
  facing: Heading
  phase: DayPhase
  onExit: (position: number, heading: Heading) => void
  onTownChange: (town: string) => void
  onHorn: () => void
}) {
  const [sign, setSign] = useState(() => guide(ride.current ?? { position: parking, heading: facing, link: false, road: roadAt(parking) }))
  const root = useRef<HTMLDivElement>(null)
  const surface = useRef<HTMLCanvasElement>(null)
  const library = useRef<HTMLDivElement>(null)
  const wheel = useRef<SVGGElement>(null)
  const bike = isBike(vehicle.model)
  const needle = useRef<SVGGElement>(null)
  const presses = useRef(new Map<number|string,Press>())
  const [beep, setBeep] = useState(false)
  const hornTimer = useRef<number | undefined>(undefined)

  function honk() {
    onHorn()
    setBeep(true)
    clearTimeout(hornTimer.current)
    hornTimer.current = window.setTimeout(() => setBeep(false), 530)
  }

  function release() {
    presses.current.clear()
    if (ride.current) ride.current.speed = ride.current.wheel = 0
  }

  function leave() {
    if (!ride.current) return
    release()
    onExit(ride.current.position, ride.current.heading)
  }

  useLayoutEffect(() => { onTownChange(ROADS[sign.road].town) }, [sign.road, onTownChange])

  useLayoutEffect(() => {
    ride.current ??= startRide(parking, facing)
    const host = root.current!
    const canvas = surface.current!
    const ctx = canvas.getContext('2d')!
    const images = new Map<string,HTMLCanvasElement>()
    host.focus({ preventScroll: true })
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const low = !!host.closest('[data-low-power="true"]')
    loadDriveSprites(library.current!, images, low)
    const buttons = Array.from(host.querySelectorAll<HTMLButtonElement>('[data-pedal]'))
    const sky = host.querySelector<SVGSVGElement>('.drive-hills')!
    let previous = guide(ride.current)
    let last = performance.now()
    let frame = 0
    let lastRotation: number | undefined
    let lastSpeed: number | undefined
    const resize = () => {
      if (canvas.width && canvas.height && (canvas.width > canvas.height) !== (host.clientWidth > host.clientHeight)) release()
      const ratio = Math.min(devicePixelRatio, low ? 1 : 1.65, (low ? 1160 : 1920)/host.clientWidth)
      canvas.width = Math.max(1,Math.round(host.clientWidth*ratio))
      canvas.height = Math.max(1,Math.round(host.clientHeight*ratio))
    }
    const observer = new ResizeObserver(resize)
    resize()
    observer.observe(host)
    function tick(now: number) {
      frame = requestAnimationFrame(tick)
      if (now - last < (low || reduced.matches ? 32 : 15)) return
      const dt = (now-last)/1000
      last = now
      if (document.hidden || document.activeElement?.closest('dialog')) { release(); return }
      const state = ride.current!
      let gas = false, brake = false, steer = 0
      for (const [key, input] of presses.current) {
        if (input.until && now >= input.until) { presses.current.delete(key); continue }
        if (input.action === 'gas') gas = true
        if (input.action === 'brake') brake = true
        steer += input.action === 'left' ? -1 : input.action === 'right' ? 1 : input.steer ?? 0
      }
      const active = { left: steer < 0, right: steer > 0, brake, gas }
      for (const button of buttons) {
        const down = active[button.dataset.pedal as Action]
        if (down !== button.hasAttribute('data-held')) button.toggleAttribute('data-held',down)
      }
      const still = reduced.matches || low
      const bumped = stepRide(state, {gas, brake, steer}, dt)
      if (bumped) host.dataset.bump = 'true'
      if (state.bump === 0 && host.dataset.bump) delete host.dataset.bump
      if (state.road !== previous.road || state.heading !== previous.heading ||
          streetStopAt(state.position) !== previous.stop || state.link !== previous.link ||
          branchAhead(state.position,state.heading) !== previous.branch) {
        previous = guide(state)
        setSign(previous)
      }
      drawRoad(ctx, images, state, still)
      if (!still) sky.style.transform = 'translateX('+(-5*Math.sin(state.yaw))+'%)'
      const rotation = bike
        ? Math.round(state.wheel * (still ? 10 : 60)) / 10
        : Math.round(state.wheel * (still ? 14 : 58))
      const speed = Math.round(116 * state.speed / TOP_SPEED - 58)
      if (wheel.current && rotation !== lastRotation) wheel.current.style.transform = 'rotate('+rotation+'deg)'
      if (needle.current && speed !== lastSpeed) needle.current.style.transform = 'rotate('+speed+'deg)'
      lastRotation = rotation
      lastSpeed = speed
    }
    frame = requestAnimationFrame(tick)
    const clear = () => { release(); last = performance.now() }
    window.addEventListener('blur', clear)
    window.addEventListener('pagehide', clear)
    window.addEventListener('orientationchange', clear)
    document.addEventListener('visibilitychange', clear)
    return () => {
      clear()
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('blur', clear)
      window.removeEventListener('pagehide', clear)
      window.removeEventListener('orientationchange', clear)
      document.removeEventListener('visibilitychange', clear)
      clearTimeout(hornTimer.current)
    }
  }, [parking, facing, ride, bike])

  const driveKey = useEffectEvent((event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]')) return
      const key = event.key.toLowerCase()
      if (Object.hasOwn(keys, key)) {
        event.preventDefault()
        if (!event.repeat) presses.current.set(key,{action:keys[key]})
      } else if (!event.repeat) {
        if (key === 'h') honk()
        if (key === 'e') leave()
      }
  })
  useEffect(() => {
    // Keep steering available after a pedal, horn or junction takes focus.
    const keyDown = (event: KeyboardEvent) => driveKey(event)
    const keyUp = (event: KeyboardEvent) => { presses.current.delete(event.key.toLowerCase()) }
    window.addEventListener('keydown',keyDown)
    window.addEventListener('keyup',keyUp)
    return () => {
      window.removeEventListener('keydown',keyDown)
      window.removeEventListener('keyup',keyUp)
    }
  }, [])

  function lift(e: PointerEvent<HTMLButtonElement>) { presses.current.delete(e.pointerId) }
  function pedal(action: Action) {
    return <button type="button" key={action} className="drive-key" data-pedal={action}
      aria-label={controls[action][0]} aria-keyshortcuts={controls[action][1]}
      onPointerDown={e => {
        if (e.button !== 0) return
        e.currentTarget.setPointerCapture(e.pointerId)
        presses.current.set(e.pointerId,{action,origin:e.clientX})
      }}
      onPointerMove={e => {
        const press = presses.current.get(e.pointerId)
        if (e.pointerType === 'touch' || press?.action !== 'gas' || press.origin === undefined) return
        // With a mouse, pull the accelerator sideways to steer while driving.
        const dx = e.clientX - press.origin
        press.steer = Math.sign(dx)*Math.max(0,Math.abs(dx)-10)/55
      }}
      onPointerUp={lift} onPointerCancel={release} onLostPointerCapture={lift}
      onClick={e => {
        if (e.detail === 0) presses.current.set(action,{action,until:performance.now()+260})
      }}>
      <DriveIcon kind={action}/>
    </button>
  }

  return <div className="windshield" ref={root} tabIndex={-1} role="group" aria-label={bike ? `${vehicle.model} controls` : 'Car controls'}
    data-phase={phase} data-connector={sign.link} data-heading={sign.heading} data-road={sign.road} data-bike={bike}
    onBlur={e=>{ if (!e.currentTarget.contains(e.relatedTarget)) release() }}>
    <DriveSprites source={library}/>
    <DriveHills road={sign.road} phase={phase}/>
    <canvas className="drive-road" ref={surface} aria-hidden="true"/>
    <Dashboard vehicle={vehicle} wheel={wheel} needle={needle} honk={honk}/>
    <div className="drive-signs">
      <div className="drive-name" style={{background: ROADS[sign.road].color}} role="status">
        {sign.link ? 'Capy ↔ Willow' : ROADS[sign.road].name}
        {!sign.link && !sign.stop && (sign.branch
          ? <span className="drive-direction"><i aria-hidden="true">{sign.heading===1 ? '↱' : '↰'}</i> {ROADS[sign.branch.to].name}</span>
          : sign.next && <span><i aria-hidden="true">↑</i> {sign.next}</span>)}
      </div>
      {sign.stop && <button type="button" className="drive-link drive-park" onClick={leave}>
        <b aria-hidden="true">P</b> {sign.stop.label}
      </button>}
    </div>
    <div className="drive-bank drive-steering">{pedal('left')}{pedal('right')}</div>
    <div className="drive-bank drive-pedals">{pedal('brake')}{pedal('gas')}</div>
    <button type="button" className="drive-key drive-exit" aria-label={bike ? `Get off the ${vehicle.model}` : 'Get out of the car'} aria-keyshortcuts="E" onClick={leave}><DriveIcon kind="exit"/></button>
    <div className="drive-pop" role="status">{beep && 'Beep beep!'}</div>
    <div className="drive-stars" aria-hidden="true"><i>✦</i>★<i>✦</i></div>
  </div>
}
