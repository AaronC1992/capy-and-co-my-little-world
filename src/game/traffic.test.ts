import { describe, expect, it } from 'vitest'
import { ROADS } from './street'
import type { RoadId } from './street'
import { crossingTime, initialTraffic, MAX_VEHICLE_WIDTH, nextPass } from './traffic'

describe('passing street traffic', () => {
  it('starts every road with safely spaced traffic and one future arrival', () => {
    for (const road of Object.keys(ROADS) as RoadId[]) {
      for (const random of [() => 0, () => .5, () => .999]) {
        const passes = initialTraffic(road, random)
        expect(passes[0].delay).toBeGreaterThan(-crossingTime(road))
        expect(passes.filter(pass => pass.delay <= 0).length).toBeGreaterThanOrEqual(2)
        expect(passes.filter(pass => pass.delay > 0)).toHaveLength(1)
        const { start, end } = ROADS[road]
        for (let i = 1; i < passes.length; i++) {
          const gap = (passes[i].delay - passes[i - 1].delay) / crossingTime(road)
          expect(gap * (end - start)).toBeGreaterThan(MAX_VEHICLE_WIDTH)
          expect(passes[i].kind).not.toBe(passes[i - 1].kind)
        }
      }
    }
  })

  it('can follow the same van with different drivers, short gaps and long breaks', () => {
    const van = initialTraffic('capy', () => 0)[0]
    const close = nextPass(van, () => 0)
    const far = nextPass(van, () => .999)
    expect(close.kind).not.toBe(far.kind)
    expect(far.delay).toBeGreaterThan(close.delay * 3)
    expect(nextPass(close, () => 0).kind).toBe(van.kind)
  })
})
