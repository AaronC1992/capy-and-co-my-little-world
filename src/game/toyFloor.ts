import { shopLayout } from './shopLayout'
import Matter from 'matter-js'
import type { Spot } from './model'

const { Bodies, Body, Composite, Engine, Sleeping } = Matter
export const TOY_FLOOR = { ...shopLayout['toy-shop'], ground: 680, left: 30, right: shopLayout['toy-shop'].width - 30 }
export const TOY_STEP = 1000 / 60
export const BALL_RADIUS = 27
export const TOP_RADIUS = 25
export const BLOCK_SIZE = { width: 40, height: 36 }
export const BLOCK_COUNT = 16
export const TOY_BOX_MOUTH = { x: 1331, y: 604 }

export type FloorToy = 'ball' | 'top' | number
export const clampToy = (value: number, from: number, to: number) => Math.max(from, Math.min(to, value))

export function createToyFloor() {
  const { ground, width, left, right } = TOY_FLOOR
  const engine = Engine.create({ enableSleeping: true, positionIterations: 9, velocityIterations: 7 })
  const wall = { isStatic: true, friction: .65 }
  Composite.add(engine.world, [
    Bodies.rectangle(width / 2, ground + 36, width + 100, 72, wall),
    Bodies.rectangle(left - 25, 360, 50, 1000, wall),
    Bodies.rectangle(right + 25, 360, 50, 1000, wall),
    Bodies.rectangle(width / 2, 35, width, 40, wall),
  ])
  const ball = Bodies.circle(825, ground - BALL_RADIUS, BALL_RADIUS, {
    label: 'ball', restitution: .62, friction: .045, frictionAir: .014, density: .0024, sleepThreshold: 36,
  })
  const top = Bodies.circle(684, ground - TOP_RADIUS, TOP_RADIUS, {
    label: 'top', restitution: .19, friction: .13, frictionAir: .048, sleepThreshold: 27,
  })
  const blocks = Array.from({ length: BLOCK_COUNT }, (_, index) => Bodies.rectangle(TOY_BOX_MOUTH.x, TOY_BOX_MOUTH.y, BLOCK_SIZE.width, BLOCK_SIZE.height, {
    label: `block-${index}`, chamfer: { radius: 2 }, density: .00145, friction: .62, frictionStatic: .83,
    frictionAir: .014, restitution: .05, sleepThreshold: 42,
  }))
  Composite.add(engine.world, [ball, top])
  Sleeping.set(ball, true)
  Sleeping.set(top, true)
  return { engine, ball, top, blocks, visibleBlocks: 0, borrowed: new Set<Matter.Body>() }
}

export type ToyFloor = ReturnType<typeof createToyFloor>

export function addToy(floor: ToyFloor, body: Matter.Body, velocity: Spot = { x: 0, y: 0 }) {
  Composite.add(floor.engine.world, body)
  Sleeping.set(body, false)
  Body.setVelocity(body, velocity)
  Body.setAngularVelocity(body, 0)
}

export function moveToy(body: Matter.Body, point: Spot, halfHeight: number) {
  Body.setPosition(body, {
    x: clampToy(point.x, TOY_FLOOR.left + 25, TOY_FLOOR.right - 25),
    y: clampToy(point.y, 104, TOY_FLOOR.ground - halfHeight),
  })
}

export function spillBlocks(floor: ToyFloor, mouth = TOY_BOX_MOUTH) {
  const row = Math.floor(floor.visibleBlocks / 4)
  const next = Math.min(floor.visibleBlocks + 4, BLOCK_COUNT)
  for (let index = floor.visibleBlocks; index < next; index++) {
    const block = floor.blocks[index]
    if (floor.borrowed.has(block)) continue
    const column = index % 4
    Body.setPosition(block, { x: mouth.x - 60 + column * 42, y: mouth.y - row * 3 })
    Body.setAngle(block, 0)
    addToy(floor, block, { x: -2.7 - (3 - column) * 2.15 - row * .4, y: -5.2 - (index * 7 % 5) * .8 })
    Body.setAngularVelocity(block, ((index * 5 % 9) - 4) * .019)
  }
  floor.visibleBlocks = next
}

export function packBlocks(floor: ToyFloor) {
  Composite.remove(floor.engine.world, floor.blocks.slice(0, floor.visibleBlocks))
  floor.visibleBlocks = 0
}

export function placeBlock(floor: ToyFloor, block: Matter.Body) {
  const position = { ...block.position }
  // Lift a released block out of any intersecting blocks so it lands from above.
  const obstruction = floor.blocks.slice(0, floor.visibleBlocks).filter(other => other !== block && !floor.borrowed.has(other)
    && other.bounds.min.x < position.x + BLOCK_SIZE.width / 2
    && other.bounds.max.x > position.x - BLOCK_SIZE.width / 2
    && other.bounds.min.y < position.y + BLOCK_SIZE.height / 2
    && other.bounds.max.y > position.y - BLOCK_SIZE.height / 2)
  const top = Math.min(...obstruction.map(other => other.bounds.min.y))
  Body.setAngle(block, 0)
  moveToy(block, { x: position.x, y: Math.min(position.y, top - BLOCK_SIZE.height / 2 - .5) }, BLOCK_SIZE.height / 2)
  addToy(floor, block)
}
