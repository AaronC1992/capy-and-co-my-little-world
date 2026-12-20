import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import Matter from 'matter-js'
import type { Sound } from '../game/audio'
import { ballContact, flightPoint } from '../game/livingBall'
import type { BallReaction } from '../game/livingBall'
import type { CharacterId, Spot } from '../game/model'
import { addToy, BALL_RADIUS, BLOCK_COUNT, BLOCK_SIZE, clampToy, createToyFloor, moveToy, packBlocks, placeBlock, spillBlocks, TOP_RADIUS, TOY_BOX_MOUTH, TOY_FLOOR, TOY_STEP } from '../game/toyFloor'
import type { FloorToy } from '../game/toyFloor'
import { BallShape } from './LivingBallArt'
import { trackRoomEdge } from './RoomView'
import { BlockArt, BlockBoxArt, SpinTopArt } from './ToyFloorArt'
import { useTouchTap } from './useTouchTap'

const { Body, Composite, Engine, Events, Query } = Matter
const { width, height } = TOY_FLOOR
const PIECES = ['ball', 'top', ...Array.from({ length: BLOCK_COUNT }, (_, index) => index)] as const
const distance = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.y - b.y)
const bodyHalfHeight = (id: FloorToy) => id === 'ball' ? BALL_RADIUS : id === 'top' ? TOP_RADIUS : BLOCK_SIZE.height / 2

interface Pickup {
  id: FloorToy
  origin: Spot
  moving: boolean
  moved: boolean
  pointer?: { id: number; start: Spot; client: Spot; offset: Spot; stop?: () => void }
}

interface Toss {
  from: Spot
  to: Spot
  receiver?: { id: CharacterId; returnTo: Spot }
  duration: number
  elapsed: number
}

interface Catch {
  friend: CharacterId
  position: Spot
  returnTo: Spot
  time: number
}

export function ToyShopFloor({ active, fps, friend, onPose, onSound, onMessage, onSpill }: {
  active: boolean; fps: number; friend: CharacterId | null
  onPose: (reaction: BallReaction | null) => void; onSound: (sound: Sound) => void
  onMessage: (message: string) => void; onSpill: () => void
}) {
  const [floor] = useState(createToyFloor)
  const [open, setOpen] = useState(false)
  const svg = useRef<SVGSVGElement>(null)
  const boxButton = useRef<HTMLButtonElement>(null)
  const mouth = useRef<Spot>(TOY_BOX_MOUTH)
  const nodes = useRef(new Map<FloorToy, SVGGElement>())
  const grip = useRef<Pickup | null>(null)
  const toss = useRef<Toss | null>(null)
  const caught = useRef<Catch | null>(null)
  const spin = useRef(0)
  const spillAfter = useRef(0)
  const frame = useRef(0)
  const previous = useRef(0)
  const stepTime = useRef(0)
  const paintTime = useRef(0)
  const aim = useRef<HTMLElement | null>(null)
  const live = useRef({ active, fps, friend, onPose, onSound, onMessage, onSpill })

  function bodyOf(id: FloorToy) {
    if (id === 'ball') return floor.ball
    if (id === 'top') return floor.top
    return floor.blocks[id]
  }

  function paint() {
    for (const [id, node] of nodes.current) {
      const body = bodyOf(id)
      const visible = id === 'ball' ? !caught.current : typeof id !== 'number' || id < floor.visibleBlocks
      const angle = id === 'top' ? 0 : body.angle * 180 / Math.PI
      node.setAttribute('visibility', visible ? 'visible' : 'hidden')
      node.setAttribute('tabindex', visible ? '0' : '-1')
      node.setAttribute('transform', `translate(${body.position.x} ${body.position.y}) rotate(${angle})`)
      node.dataset.held = String(grip.current?.id === id)
      if (id === 'ball') node.dataset.motion = grip.current?.id === id ? 'held' : caught.current ? 'caught'
        : toss.current || !body.isSleeping ? 'flight' : 'rest'
      if (id === 'top') node.dataset.spinning = String(spin.current > 0)
    }
  }

  function roomPoint(client: Spot) {
    const layer = svg.current!
    const view = layer.viewBox.baseVal
    const rect = layer.getBoundingClientRect()
    return { x: (client.x - rect.left) * width / rect.width, y: view.y + (client.y - rect.top) * view.height / rect.height }
  }

  function resident(id: CharacterId) {
    return svg.current?.parentElement?.querySelector<HTMLElement>(`.room-resident[data-resident="${id}"]`)
  }

  function pawsOf(id: CharacterId, from: Spot) {
    const art = resident(id)?.querySelector('.resident-art')
    if (!art) return null
    const bounds = art.getBoundingClientRect()
    const start = roomPoint({ x: bounds.left, y: bounds.top })
    const end = roomPoint({ x: bounds.right, y: bounds.bottom })
    return ballContact({ id, left: start.x, top: start.y, width: end.x - start.x, height: end.y - start.y }, 'throw', from)
  }

  function friendAt(point: Spot) {
    const floor = svg.current?.parentElement
    for (const element of document.elementsFromPoint(point.x, point.y)) {
      if (!element.closest('.resident-art')) continue
      const friend = element.closest<HTMLElement>('.room-resident[data-moving="false"]')
      if (friend && floor?.contains(friend)) return friend
    }
    return null
  }

  function throwToCapy(id: CharacterId, from: Spot, returnTo: Spot) {
    const to = pawsOf(id, from)
    if (!to) return false
    toss.current = { from, to, receiver: { id, returnTo }, duration: Math.max(200, Math.min(780, 190 + distance(from, to) * .85)), elapsed: 0 }
    live.current.onSound('boing')
    live.current.onMessage('Catch!')
    return true
  }

  function updateToss(move: Toss) {
    const ball = floor.ball
    const from = { ...ball.position }
    move.elapsed += TOY_STEP
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const progress = Math.min(1, move.elapsed / (reduce ? 100 : move.duration))
    Body.setPosition(ball, flightPoint(move.from, move.to, 'throw', progress))
    Body.setAngle(ball, ball.angle + .18 * (Math.sign(move.to.x - move.from.x) || 1))
    const bumped = Query.collides(ball, floor.blocks.slice(0, floor.visibleBlocks).filter(block => !floor.borrowed.has(block)))
    if (bumped.length) {
      const to = { ...ball.position }
      Body.setPosition(ball, from)
      addToy(floor, ball, { x: clampToy(to.x - from.x, -20, 20), y: clampToy(to.y - from.y, -20, 20) })
      live.current.onPose(null)
      toss.current = null
      return
    }
    if (progress < 1) return
    toss.current = null
    const receiver = move.receiver
    const friend = receiver && resident(receiver.id)
    const paws = receiver && pawsOf(receiver.id, move.from)
    if (!receiver || !paws || friend?.dataset.moving === 'true' || distance(paws, move.to) > BALL_RADIUS * 1.45) {
      addToy(floor, ball)
      live.current.onPose(null)
      return
    }
    const side = receiver.returnTo.x < paws.x ? -1 : 1
    caught.current = { friend: receiver.id, position: paws, returnTo: receiver.returnTo, time: 790 }
    live.current.onPose({ kind: 'catch', friend: receiver.id, side })
    live.current.onSound('pop')
    live.current.onMessage('Caught it! Here it comes back.')
  }

  function returnBall(held: Catch) {
    const friend = resident(held.friend)
    if (friend?.dataset.moving === 'true') return
    caught.current = null
    const from = pawsOf(held.friend, held.returnTo)
    if (!from) {
      moveToy(floor.ball, held.position, BALL_RADIUS)
      addToy(floor, floor.ball)
      live.current.onPose(null)
      return
    }
    Body.setPosition(floor.ball, from)
    toss.current = { from, to: held.returnTo, elapsed: 0, duration: Math.min(950, 290 + distance(from, held.returnTo) * .88) }
    live.current.onPose({ kind: 'throw', friend: held.friend, side: held.returnTo.x < from.x ? -1 : 1 })
    live.current.onSound('boing')
  }

  function tick(now: number) {
    frame.current = 0
    if (!live.current.active) return
    stepTime.current += Math.min(TOY_STEP * 3, previous.current ? now - previous.current : TOY_STEP)
    previous.current = now
    while (stepTime.current >= TOY_STEP - .01) {
      stepTime.current = Math.max(0, stepTime.current - TOY_STEP)
      if (spillAfter.current > 0) {
        spillAfter.current -= TOY_STEP
        if (spillAfter.current <= 0) {
          spillBlocks(floor, mouth.current)
          spillAfter.current = floor.visibleBlocks < BLOCK_COUNT ? 86 : 0
        }
      }
      if (toss.current) updateToss(toss.current)
      if (caught.current) {
        caught.current.time -= TOY_STEP
        if (caught.current.time <= 0) returnBall(caught.current)
      }
      if (spin.current > 0) spin.current = Math.max(0, spin.current - TOY_STEP)
      Engine.update(floor.engine, TOY_STEP)
    }
    const moving = Boolean(toss.current || caught.current || spillAfter.current || spin.current
      || floor.engine.world.bodies.some(body => !body.isStatic && !body.isSleeping))
    if (!moving || now - paintTime.current >= 1000 / live.current.fps - 1.5) {
      paintTime.current = now
      paint()
    }
    if (moving) frame.current = requestAnimationFrame(tick)
    else previous.current = 0
  }

  function run() {
    if (!frame.current && live.current.active) frame.current = requestAnimationFrame(tick)
  }

  useLayoutEffect(() => {
    live.current = { active, fps, friend, onPose, onSound, onMessage, onSpill }
  }, [active, fps, friend, onPose, onSound, onMessage, onSpill])

  useLayoutEffect(() => {
    const layer = svg.current!
    const resize = () => {
      const stage = layer.getBoundingClientRect()
      if (!stage.width || !stage.height) return
      const viewHeight = stage.height * width / stage.width
      const top = TOY_FLOOR.ground * (1 - viewHeight / height)
      layer.setAttribute('viewBox', `0 ${top} ${width} ${viewHeight}`)
      const box = boxButton.current!.getBoundingClientRect()
      mouth.current = roomPoint({ x: box.left + box.width * .55, y: box.top + box.height * .53 })
    }
    const observer = new ResizeObserver(resize)
    observer.observe(layer)
    resize()
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    paint()
    if (active) run()
    return () => {
      cancelAnimationFrame(frame.current)
      frame.current = 0
      previous.current = 0
    }
  }, [active])

  useEffect(() => () => grip.current?.pointer?.stop?.(), [])

  useEffect(() => {
    const layer = svg.current!
    const sync = () => {
      for (const [id, node] of nodes.current) {
        const body = bodyOf(id)
        const away = node.hasAttribute('data-world-away')
        if (away && !floor.borrowed.has(body)) {
          floor.borrowed.add(body)
          Composite.remove(floor.engine.world, body)
          if (id === 'ball') {
            toss.current = null
            caught.current = null
            live.current.onPose(null)
          }
        } else if (!away && floor.borrowed.delete(body) && (typeof id !== 'number' || id < floor.visibleBlocks)) {
          addToy(floor, body)
          run()
        }
      }
    }
    const observer = new MutationObserver(sync)
    observer.observe(layer, { attributes: true, subtree: true, attributeFilter: ['data-world-away'] })
    sync()
    return () => observer.disconnect()
  }, [floor])

  useEffect(() => {
    let lastImpact = -Infinity
    const impact = ({ pairs, timestamp }: Matter.IEventCollision<Matter.Engine>) => {
      if (timestamp - lastImpact < 220 || floor.ball.speed < 5) return
      if (pairs.some(({ bodyA, bodyB }) => (bodyA === floor.ball && bodyB.label.startsWith('block-'))
        || (bodyB === floor.ball && bodyA.label.startsWith('block-')))) {
        lastImpact = timestamp
        live.current.onSound('pop')
      }
    }
    Events.on(floor.engine, 'collisionStart', impact)
    return () => Events.off(floor.engine, 'collisionStart', impact)
  }, [floor])

  function pickUp(id: FloorToy): Pickup | null {
    if (grip.current || (id === 'ball' && caught.current)) return null
    const body = bodyOf(id)
    const next = { id, origin: { ...body.position }, moving: !body.isSleeping || !!toss.current, moved: false }
    if (id === 'ball') {
      toss.current = null
      live.current.onPose(null)
    }
    if (id === 'top') spin.current = 0
    Composite.remove(floor.engine.world, body)
    grip.current = next
    paint()
    run()
    return next
  }

  function startPointer(event: PointerEvent<SVGGElement>, id: FloorToy) {
    if (!event.isPrimary || event.button !== 0) return
    const view = svg.current?.closest<HTMLElement>('.toy-shop-viewport')
    if (!view) return
    const pickup = pickUp(id)
    if (!pickup) return
    const client = { x: event.clientX, y: event.clientY }
    const point = roomPoint(client)
    const pointer: NonNullable<Pickup['pointer']> = { id: event.pointerId, start: client, client,
      offset: { x: pickup.origin.x - point.x, y: pickup.origin.y - point.y } }
    pickup.pointer = pointer
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.focus({ preventScroll: true })
    pointer.stop = trackRoomEdge(view, () => grip.current === pickup && pickup.moved ? pointer : null, () => carry(pickup))
  }

  function carry(pickup: Pickup) {
    const pointer = pickup.pointer
    if (!pointer) return
    const point = roomPoint(pointer.client)
    const next = { x: point.x + pointer.offset.x, y: point.y + pointer.offset.y }
    moveToy(bodyOf(pickup.id), next, bodyHalfHeight(pickup.id))
    if (pickup.id === 'ball') showAim(friendAt(pointer.client))
    paint()
  }

  function showAim(friend: HTMLElement | null) {
    if (aim.current === friend) return
    aim.current?.removeAttribute('data-ball-target')
    aim.current = friend
    aim.current?.setAttribute('data-ball-target', '')
  }

  function startSpin(from: Spot) {
    spin.current = 1770
    addToy(floor, floor.top, { x: from.x < 1190 ? 5.6 : -5.6, y: -.7 })
    live.current.onSound('shake')
    live.current.onMessage('Watch the top spin!')
  }

  function release(pickup: Pickup, cancelled = false) {
    const { id, origin, moving, moved, pointer } = pickup
    const body = bodyOf(id)
    grip.current = null
    pointer?.stop?.()
    showAim(null)
    if (cancelled) {
      Body.setPosition(body, origin)
      addToy(floor, body)
    } else if (typeof id === 'number') {
      placeBlock(floor, body)
      if (moved) live.current.onSound('pop')
    } else if (id === 'top') {
      if (moved) addToy(floor, body)
      else startSpin(origin)
    } else if (moved) {
      const from = { ...body.position }
      const destination = pointer ? roomPoint(pointer.client) : from
      const receiver = pointer ? friendAt(pointer.client)?.dataset.resident as CharacterId | undefined : undefined
      const dx = destination.x - origin.x, lift = origin.y - destination.y
      if (!receiver || !throwToCapy(receiver, from, origin)) {
        const thrown = lift > 30
        const roll = Math.abs(dx) > 42 ? Math.sign(dx) * clampToy(Math.abs(dx) * .115, 10, 20) : dx * .10
        addToy(floor, body, { x: roll, y: thrown ? -clampToy(lift * .042, 5.2, 11) : 0 })
        live.current.onSound(thrown ? 'boing' : 'pop')
      }
    } else if (moving) {
      addToy(floor, body)
      live.current.onSound('pop')
      live.current.onMessage('Nice catch!')
    } else if (!live.current.friend || !throwToCapy(live.current.friend, origin, origin)) {
      addToy(floor, body, { x: 4.5, y: -7 })
    }
    paint()
    run()
  }

  function pointerMove(event: PointerEvent<SVGGElement>) {
    const pickup = grip.current, pointer = pickup?.pointer
    if (!pickup || !pointer || pointer.id !== event.pointerId) return
    pointer.client = { x: event.clientX, y: event.clientY }
    if (pickup.moved || distance(pointer.client, pointer.start) >= 5) {
      pickup.moved = true
      carry(pickup)
    }
  }

  function pointerEnd(event: PointerEvent<SVGGElement>, cancelled = false) {
    const pickup = grip.current, pointer = pickup?.pointer
    if (!pickup || !pointer || pointer.id !== event.pointerId) return
    if (!cancelled && pickup.moved) pointerMove(event)
    release(pickup, cancelled)
  }

  function keyboard(event: KeyboardEvent<SVGGElement>, id: FloorToy) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (event.repeat) return
      if (grip.current?.id === id && !grip.current.pointer) release(grip.current)
      else {
        const pickup = pickUp(id)
        if (!pickup) return
        if (typeof id === 'number') live.current.onMessage('Use arrow keys to move the block. Press Enter to drop it.')
        else release(pickup)
      }
      return
    }
    const pickup = grip.current
    if (!pickup || pickup.id !== id || pickup.pointer) return
    if (event.key === 'Escape') { release(pickup, true); return }
    const directions: Record<string, Spot> = { ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 },
      ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 } }
    const direction = directions[event.key]
    if (!direction) return
    event.preventDefault()
    const body = bodyOf(id)
    const step = event.shiftKey ? 4 : 15
    moveToy(body, { x: body.position.x + direction.x * step, y: body.position.y + direction.y * step }, bodyHalfHeight(id))
    pickup.moved = true
    paint()
  }

  const boxTap = useTouchTap(() => {
    if (grip.current) return
    if (open) {
      spillAfter.current = 0
      packBlocks(floor)
      live.current.onMessage('Blocks packed away.')
    } else {
      spillBlocks(floor, mouth.current)
      spillAfter.current = 86
      live.current.onSpill()
    }
    live.current.onSound(open ? 'pop' : 'shake')
    setOpen(!open)
    paint()
    run()
  })

  return <>
    <button ref={boxButton} className="toy-target toy-block-box" type="button" data-toy="block-box"
      data-world-item="block-box" data-world-label="Wooden block box" aria-expanded={open}
      aria-label={open ? 'Pack the blocks away' : 'Tip out the wooden blocks'} {...boxTap}>
      <span className="toy-picture"><BlockBoxArt open={open} /></span>
    </button>
    <svg className="toy-floor-layer" ref={svg} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      {PIECES.map(id => {
        const label = id === 'ball' ? 'Toy Shop ball' : id === 'top' ? 'Spinning top' : `Wooden block ${id + 1}`
        const half = bodyHalfHeight(id)
        const body = bodyOf(id)
        return <g key={id} ref={node => { if (node) nodes.current.set(id, node); else nodes.current.delete(id) }}
          data-floor-toy={id} data-block={typeof id === 'number' ? id + 1 : undefined} className="toy-floor-piece"
          transform={`translate(${body.position.x} ${body.position.y})`} visibility={typeof id === 'number' ? 'hidden' : 'visible'}
          tabIndex={typeof id === 'number' ? -1 : 0} role="button" aria-label={label}
          aria-description={id === 'ball' ? 'Drag to roll or throw. Drop onto your capy friend to play catch.'
            : id === 'top' ? 'Tap to spin, or drag it to another spot.'
            : 'Drag to stack. Enter picks up or drops the block, and arrow keys move it.'}
          onPointerDown={event => startPointer(event, id)} onPointerMove={pointerMove}
          onPointerUp={pointerEnd} onPointerCancel={event => pointerEnd(event, true)}
          onLostPointerCapture={event => pointerEnd(event, true)} onKeyDown={event => keyboard(event, id)}
          onBlur={() => { if (grip.current?.id === id && !grip.current.pointer) release(grip.current, true) }}>
          <rect className="toy-piece-grip" x={-half - 5} y={-half - 5} width={half * 2 + 10} height={half * 2 + 10} rx="8" />
          <g aria-hidden="true">
            {id === 'ball' ? <g transform={`scale(${BALL_RADIUS / 14})`}><BallShape /></g>
              : id === 'top' ? <SpinTopArt /> : <BlockArt index={id} />}
          </g>
        </g>
      })}
    </svg>
  </>
}
