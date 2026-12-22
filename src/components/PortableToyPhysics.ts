import { itemScale } from '../game/shopLayout'
import Matter from 'matter-js'
import type { Spot } from '../game/model'
import { isPortableBall, isPortableBlock } from '../game/worldItems'
import type { RoomItem } from '../game/worldItems'

const { Bodies, Body, Composite, Engine, Sleeping } = Matter
const STEP = 1000 / 60
const MAX_STEPS = 240

export function animatePortableToys(stage: HTMLElement, items: Record<string, RoomItem>, impulses: Record<string, Spot>,
  onSettle: (positions: Record<string, { spot: Spot; rotation: number }>) => void) {
  const width = stage.offsetWidth
  const originalWidth = width * itemScale(stage)
  const height = stage.offsetHeight
  if (!width || !height) return () => {}
  const ground = height * .94
  const engine = Engine.create({ enableSleeping: true })
  const toys = Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-carried-key]')).flatMap(element => {
    const key = element.dataset.carriedKey!
    const item = items[key]
    if (!item || item.holder || (!isPortableBall(item) && !isPortableBlock(item))) return []
    const w = Math.max(14, item.width * originalWidth * .84)
    const h = Math.max(12, item.width * originalWidth / item.ratio * .82)
    const x = Math.max(w / 2, Math.min(width - w / 2, item.spot.x * width))
    const y = Math.min(ground - h / 2, item.spot.y * height)
    const body = isPortableBall(item)
      ? Bodies.circle(x, y, (w + h) / 4, { restitution: .64, friction: .08, frictionAir: .017 })
      : Bodies.rectangle(x, y, w, h, { chamfer: { radius: 2 }, friction: .63, frictionStatic: .85, restitution: .07 })
    Body.setAngle(body, (item.rotation ?? 0) * Math.PI / 180)
    Composite.add(engine.world, body)
    return [{ key, element, body }]
  })
  if (!toys.length) return () => {}

  Composite.add(engine.world, [
    Bodies.rectangle(width / 2, ground + 24, width + 48, 48, { isStatic: true }),
    Bodies.rectangle(-24, height / 2, 48, height * 2, { isStatic: true }),
    Bodies.rectangle(width + 24, height / 2, 48, height * 2, { isStatic: true }),
  ])
  for (const { key, body } of toys) {
    const impulse = impulses[key]
    if (!impulse) { Sleeping.set(body, true); continue }
    if (isPortableBlock(items[key])) {
      const overlap = toys.filter(other => other.body !== body && other.body.bounds.min.x < body.bounds.max.x
        && other.body.bounds.max.x > body.bounds.min.x && other.body.bounds.min.y < body.bounds.max.y
        && other.body.bounds.max.y > body.bounds.min.y)
      if (overlap.length) {
        const top = Math.min(...overlap.map(other => other.body.bounds.min.y))
        Body.setPosition(body, { x: body.position.x, y: top - (body.bounds.max.y - body.bounds.min.y) / 2 - 1 })
      }
    }
    Body.setVelocity(body, impulse)
  }

  let frame = 0
  let steps = 0
  let last = 0
  let elapsed = 0
  let running = true
  function finish() {
    if (!running) return
    running = false
    cancelAnimationFrame(frame)
    const positions = Object.fromEntries(toys.map(({ key, body, element }) => {
      const spot = { x: Math.min(1, Math.max(0, body.position.x / width)), y: Math.min(1, Math.max(0, body.position.y / height)) }
      const rotation = body.angle * 180 / Math.PI
      element.style.left = `${spot.x * 100}%`
      element.style.top = `${spot.y * 100}%`
      element.style.rotate = `${rotation}deg`
      return [key, { spot, rotation }]
    }))
    Engine.clear(engine)
    onSettle(positions)
  }

  function step() {
    Engine.update(engine, STEP)
    steps++
    return steps < MAX_STEPS && toys.some(({ body }) => !body.isSleeping)
  }

  function tick(now: number) {
    elapsed += Math.min(STEP * 3, last ? now - last : STEP)
    last = now
    while (elapsed >= STEP - .01) {
      elapsed -= STEP
      if (!step()) { finish(); return }
    }
    for (const { element, body } of toys) {
      element.style.left = `${body.position.x}px`
      element.style.top = `${body.position.y}px`
      element.style.rotate = `${body.angle}rad`
    }
    frame = requestAnimationFrame(tick)
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    while (step()) { /* Settle before painting for reduced motion. */ }
    finish()
  } else frame = requestAnimationFrame(tick)

  return finish
}
