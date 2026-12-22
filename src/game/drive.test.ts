import { describe, expect, it } from 'vitest'
import { LANE_EDGE, startRide, stepRide, takeJunction, TOP_SPEED, turnAround } from './drive'
import type { Heading, Pedals, Ride } from './drive'
import { JUNCTIONS, roadAt, ROADS, streetLimits, streetStopAt, STREET_STOPS } from './street'
import type { RoadId } from './street'

const rest = { gas: false, brake: false, steer: 0 }
const gas = { ...rest, gas: true }
const half = () => .5
function run(car: Ride, input: Pedals, frames: number) {
  let hits = 0
  for (let i=0; i<frames; i++) if (stepRide(car, input, 1/60)) hits++
  return hits
}

describe('windshield driving', () => {
  it('accelerates while steering, holds an intermediate lane position and brakes independently', () => {
    const car = startRide(1400,1,half)
    run(car, { ...gas, steer: -1 }, 24)
    const lane = car.lane
    expect(lane).toBeGreaterThan(0)
    expect(lane).toBeLessThan(.4)
    expect(car.speed).toBeGreaterThan(0)
    expect(car.position).toBeGreaterThan(1400)
    run(car, { ...gas, brake: true }, 60)
    expect(car.speed).toBe(0)
    expect(car.lane).toBe(lane)
    run(car, { ...rest, steer: -1 }, 120)
    expect(car.lane).toBe(-LANE_EDGE)
    run(car, { ...rest, steer: 1 }, 120)
    expect(car.lane).toBe(LANE_EDGE)
  })

  it('caps long frames and can dodge a car in either direction', () => {
    for (const heading of [1,-1] as const) {
      const ride = startRide(1400,1,half)
      ride.traffic = [{ kind: 'post-van', heading, position: 1550, passing: false }]
      ride.lane = -heading
      ride.speed = TOP_SPEED
      stepRide(ride, gas, 7)
      expect(ride.position - 1400).toBeLessThan(12)
      expect(run(ride,gas,125)).toBe(0)
      expect(ride.traffic[0].position).toBeLessThan(ride.position)
      expect(ride.speed).toBe(TOP_SPEED)
    }
  })

  it('slows gently on contact, suppresses repeated overlaps, then accelerates again', () => {
    for (const heading of [1,-1] as const) {
      const ride = startRide(1400,1,half)
      ride.traffic = [{kind:'flower-truck', heading, position:1454, passing:false}]
      ride.speed = TOP_SPEED
      ride.lane = heading
      expect(stepRide(ride,gas,1/60)).toBe(true)
      expect(ride.speed).toBeGreaterThan(0)
      expect(ride.speed).toBeLessThan(TOP_SPEED/2)
      expect(ride.bump).toBeGreaterThan(0)
      expect(run(ride,gas,100)).toBe(0)
      expect(ride.bump).toBe(0)
      expect(ride.speed).toBe(TOP_SPEED)
      expect(ride.lane).toBe(heading)
    }
  })

  it('keeps two traffic flows spaced through wraparound without bumping a parked car', () => {
    for (const road of Object.keys(ROADS) as RoadId[]) {
      const ride = startRide(streetLimits(road).left,1,half)
      for (let elapsed = 0; elapsed < 80; elapsed++) {
        expect(run(ride,rest,60)).toBe(0)
        for (const side of [-1,1]) {
          const lane = ride.traffic.filter(car=>car.heading===side).map(car=>car.position).sort((a,b)=>a-b)
          expect(lane.length).toBeGreaterThan(2)
          for (let j=1; j<lane.length; j++) expect(lane[j]-lane[j-1]).toBeGreaterThan(500)
        }
      }
      expect(ride.position).toBe(streetLimits(road).left)
    }
  })

  it('uses the existing stops in both directions and cannot drive off either end', () => {
    for (const road of Object.keys(ROADS) as RoadId[]) {
      const {left,right} = streetLimits(road)
      const ride = startRide(left,1,half)
      for (const direction of [1,-1] as Heading[]) {
        expect(ride.heading).toBe(direction)
        const seen = new Set()
        for(let frame=0; frame<1800; frame++) {
          stepRide(ride,gas,1/60)
          const stop = streetStopAt(ride.position)
          if (stop) seen.add(stop.id)
        }
        expect(seen).toEqual(new Set(STREET_STOPS.filter(s=>roadAt(s.position)===road).map(s=>s.id)))
        expect(ride.position).toBe(direction===1 ? right : left)
        expect(ride.speed).toBe(0)
        turnAround(ride)
      }
    }
  })

  it('respects every existing junction and faces into the destination road', () => {
    const parked = startRide(995,1,half)
    expect(takeJunction(parked)).toBe(parked)
    for (const turn of JUNCTIONS) {
      const car = takeJunction(startRide(turn.position,1,half),half)
      expect(car.road).toBe(turn.to)
      expect(car.position).toBe(turn.arrival)
      expect(car.speed).toBe(0)
      run(car,gas,60)
      expect(car.position).not.toBe(turn.arrival)
    }
  })
})
