import Matter from 'matter-js'
import { describe, expect, it } from 'vitest'
import { BALL_RADIUS, BLOCK_COUNT, BLOCK_SIZE, createToyFloor, packBlocks, placeBlock, spillBlocks, TOY_FLOOR, TOY_STEP } from './toyFloor'
import type { ToyFloor } from './toyFloor'

const { Body, Composite, Engine, Sleeping } = Matter
const STACK_X = 960

function settle(floor: ToyFloor, ticks = 120) {
  for (let step = 0; step < ticks; step++) Engine.update(floor.engine, TOY_STEP)
}

function stack(floor: ToyFloor, offsets: readonly number[]) {
  floor.visibleBlocks = offsets.length
  for (const [index, offset] of offsets.entries()) {
    const block = floor.blocks[index]
    Body.setPosition(block, { x: STACK_X + offset, y: TOY_FLOOR.ground - BLOCK_SIZE.height * (index + .5) })
    placeBlock(floor, block)
    settle(floor)
  }
}

describe('Toy Shop floor', () => {
  it('spills sixteen distinct blocks and packs them away for another round', () => {
    const floor = createToyFloor()
    for (let row = 0; row < 4; row++) {
      spillBlocks(floor)
      settle(floor, 5)
    }
    expect(floor.visibleBlocks).toBe(16)
    expect(new Set(Composite.allBodies(floor.engine.world).filter(body => body.label.startsWith('block-'))).size).toBe(BLOCK_COUNT)
    packBlocks(floor)
    expect(Composite.allBodies(floor.engine.world).some(body => body.label.startsWith('block-'))).toBe(false)
    spillBlocks(floor)
    expect(floor.visibleBlocks).toBe(4)
  })

  it('supports a centered tower and lets an overhanging block fall', () => {
    const floor = createToyFloor()
    stack(floor, [0, 0, 0])
    expect(floor.blocks[2].position.y).toBeCloseTo(TOY_FLOOR.ground - BLOCK_SIZE.height * 2.5, -1)
    const unbalanced = createToyFloor()
    stack(unbalanced, [0, 27])
    expect(unbalanced.blocks[1].position.y).toBeGreaterThan(TOY_FLOOR.ground - BLOCK_SIZE.height)
  })

  it('transfers a ball impact into a tower and moves its upper blocks', () => {
    const floor = createToyFloor()
    stack(floor, [0, 0, 0, 0])
    const top = floor.blocks[3]
    const before = { ...top.position }
    Body.setPosition(floor.ball, { x: STACK_X - 150, y: TOY_FLOOR.ground - BALL_RADIUS })
    Sleeping.set(floor.ball, false)
    Body.setVelocity(floor.ball, { x: 17, y: 0 })
    settle(floor, 170)
    expect(Math.abs(top.position.x - before.x)).toBeGreaterThan(10)
    expect(top.position.y).toBeGreaterThan(before.y + BLOCK_SIZE.height)
  })
})
