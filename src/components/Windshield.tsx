import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { roadAt, ROADS, streetDirections, streetStopAt } from '../game/street'
import { approach, startRide, stepRide, toggleTurn, TOP_SPEED, turnAround } from '../game/drive'
import type { Heading, Ride } from '../game/drive'
import type { DayPhase } from '../game/weather'
import { DriveHills, DriveSprites, loadDriveSprites } from './DriveArt'
import { Dashboard, DriveIcon } from './Dashboard'
import type { PlayerVehicle } from '../game/garage'
import { drawRoad, roadside } from './driveRoad'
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

function guide({ road, position, heading, pending }: Pick<Ride, 'road'|'position'|'heading'|'pending'>) {
  const next = streetDirections(position)
  return { road, heading, pending, turn: approach(position,heading), stop: streetStopAt(position), next: heading === 1 ? next.right : next.left }
}

export function Windshield({ parking, facing, phase, vehicle, onExit, onTownChange, onHorn }: {
  vehicle: PlayerVehicle
  parking: number
  facing: Heading
  phase: DayPhase
  onExit: (position: number, heading: Heading) => void
  onTownChange: (town: string) => void
  onHorn: () => void
}) {
  const ride = useRef<Ride | null>(null)
  const [sign, setSign] = useState(() => guide({ position: parking, heading: facing, road: roadAt(parking) }))
  const root = useRef<HTMLDivElement>(null)
  const surface = useRef<HTMLCanvasElement>(null)
  const library = useRef<HTMLDivElement>(null)
  const wheel = useRef<SVGGElement>(null)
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
    if (ride.current) ride.current.speed = ride.current.wheel = ride.current.steeringTime = 0
  }

  function turn(junction: boolean) {
    if (!ride.current) return
    if (junction) {
      toggleTurn(ride.current)
    } else {
      release()
      turnAround(ride.current)
    }
    setSign(guide(ride.current))
    root.current?.focus({ preventScroll: true })
  }

  function leave() {
    if (!ride.current) return
    release()
    onExit(ride.current.position, ride.current.heading)
  }

  useLayoutEffect(() => { onTownChange(ROADS[sign.road].town) }, [sign.road, onTownChange])

  useLayoutEffect(() => {
    ride.current = startRide(parking, facing)
    const host = root.current!
    const canvas = surface.current!
    const ctx = canvas.getContext('2d')!
    const images = new Map<string,HTMLCanvasElement>()
    host.focus({ preventScroll: true })
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const low = !!host.closest('[data-low-power="true"]')
    loadDriveSprites(library.current!, images, low)
    const buttons = Array.from(host.querySelectorAll<HTMLButtonElement>('[data-pedal]'))
    let scenery = roadside(ride.current.road)
    let previous = guide(ride.current)
    let last = performance.now()
    let frame = 0
    let lastRotation: number | undefined
    let lastSpeed: number | undefined
    const resize = () => {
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
      if (document.hidden || document.activeElement?.closest('dialog')) return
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
      if (state.road !== previous.road) scenery = roadside(state.road)
      if (state.road !== previous.road || state.heading !== previous.heading ||
          streetStopAt(state.position) !== previous.stop || approach(state.position,state.heading) !== previous.turn ||
          state.pending !== previous.pending) {
        previous = guide(state)
        setSign(previous)
      }
      drawRoad(ctx, images, scenery, state, still)
      const rotation = Math.round(state.wheel * (still ? 14 : 58))
      const speed = Math.round(116 * state.speed / TOP_SPEED - 58)
      if (wheel.current && rotation !== lastRotation) wheel.current.style.transform = 'rotate('+rotation+'deg)'
      if (needle.current && speed !== lastSpeed) needle.current.style.transform = 'rotate('+speed+'deg)'
      lastRotation = rotation
      lastSpeed = speed
    }
    frame = requestAnimationFrame(tick)
    const clear = () => { release(); last = performance.now() }
    window.addEventListener('blur', clear)
    document.addEventListener('visibilitychange', clear)
    return () => {
      clear()
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('blur', clear)
      document.removeEventListener('visibilitychange', clear)
      clearTimeout(hornTimer.current)
    }
  }, [parking, facing])

  const driveKey = useEffectEvent((event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]')) return
      const key = event.key.toLowerCase()
      if (Object.hasOwn(keys, key)) {
        event.preventDefault()
        if (!event.repeat) presses.current.set(key,{action:keys[key]})
      } else if (!event.repeat) {
        if (key === 'h') honk()
        if (key === 'u') turn(false)
        if (key === 't') turn(true)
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
        if (press?.action !== 'gas' || press.origin === undefined) return
        // With a mouse, pull the accelerator sideways to steer while driving.
        const dx = e.clientX - press.origin
        press.steer = Math.sign(dx)*Math.max(0,Math.abs(dx)-10)/55
      }}
      onPointerUp={lift} onPointerCancel={lift} onLostPointerCapture={lift}
      onClick={e => {
        if (e.detail === 0) presses.current.set(action,{action,until:performance.now()+260})
      }}>
      <DriveIcon kind={action}/>
    </button>
  }

  return <div className="windshield" ref={root} tabIndex={-1} role="group" aria-label="Car controls"
    data-phase={phase} data-heading={sign.heading} data-road={sign.road}
    onBlur={e=>{ if (!e.currentTarget.contains(e.relatedTarget)) release() }}>
    <DriveSprites source={library}/>
    <DriveHills road={sign.road} phase={phase}/>
    <canvas className="drive-road" ref={surface} aria-hidden="true"/>
    <Dashboard vehicle={vehicle} wheel={wheel} needle={needle} honk={honk}/>
    <div className="drive-signs">
      <div className="drive-name" style={{background: ROADS[sign.road].color}} role="status">
        {ROADS[sign.road].name}
        {!sign.stop && sign.next && <span><i aria-hidden="true">↑</i> {sign.next}</span>}
      </div>
      {sign.turn && <button type="button" className="drive-link drive-branch" data-left={sign.turn.side*sign.heading<0}
        aria-pressed={!!sign.pending} aria-label={(sign.pending ? 'Cancel turn onto ' : 'Turn onto ')+ROADS[sign.turn.to].name}
        aria-keyshortcuts="T" onClick={()=>turn(true)}>
        <span style={{ display: 'flex', transform: sign.turn.side * sign.heading < 0 ? 'scaleX(-1)' : undefined }}>
          <DriveIcon kind="turn"/>
        </span>{ROADS[sign.turn.to].name}{sign.pending && <b>× Cancel</b>}
      </button>}
      {sign.stop && <button type="button" className="drive-link drive-park" onClick={leave}>
        <b aria-hidden="true">P</b> {sign.stop.label}
      </button>}
    </div>
    <div className="drive-bank drive-steering">{pedal('left')}{pedal('right')}</div>
    <div className="drive-bank drive-pedals">{pedal('brake')}{pedal('gas')}</div>
    <button type="button" className="drive-key drive-around" aria-label="Turn around" aria-keyshortcuts="U" onClick={()=>turn(false)}><DriveIcon kind="around"/></button>
    <button type="button" className="drive-key drive-exit" aria-label="Get out of the car" aria-keyshortcuts="E" onClick={leave}><DriveIcon kind="exit"/></button>
    <div className="drive-pop" role="status">{beep && 'Beep beep!'}</div>
    <div className="drive-stars" aria-hidden="true"><i>✦</i>★<i>✦</i></div>
  </div>
}
