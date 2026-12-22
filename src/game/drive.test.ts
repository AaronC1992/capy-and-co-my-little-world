import { describe, expect, it } from 'vitest'
import { LANE_EDGE, signalAt, startRide, stepRide, takeJunction, toggleTurn, TOP_SPEED, turnAround } from './drive'
import type { Heading, Pedals, Ride } from './drive'
import { JUNCTIONS, roadAt, ROADS, sideTurnAt, streetLimits, streetStopAt, STREET_STOPS } from './street'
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
  it('queues from a stop in either direction, cancels, and ignores ordinary lane changes', () => {
    for (const link of JUNCTIONS.filter(j => j.side)) for (const heading of [1,-1] as Heading[]) {
      const ride = startRide(link.position-heading*600,heading,half)
      toggleTurn(ride)
      run(ride,rest,60)
      expect(ride.pending).toBe(true)
      toggleTurn(ride)
      expect(ride.pending).toBe(false)
      toggleTurn(ride)
      run(ride,rest,300)
      expect(ride.road).toBe(link.to)
      const straight = startRide(link.position-heading*510,heading,half)
      straight.lane = -link.side*heading
      run(straight,{...gas,steer:link.side*heading},65)
      run(straight,gas,220)
      expect(straight.road).toBe(roadAt(link.position))
      expect(straight.pending).toBeFalsy()
    }
  })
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
          expect(lane.length).toBeLessThanOrEqual(11)
          for (let j=1; j<lane.length; j++) expect(lane[j]-lane[j-1]).toBeGreaterThan(500)
        }
      }
      expect(ride.position).toBe(streetLimits(road).left)
    }
  })

  it('stops neighbors on both sides of a red light, then clears the line while the player stays free', () => {
    for (const link of JUNCTIONS.filter(j => j.side)) {
      const ride = startRide(link.position-40,1,half)
      ride.signalTime = 7
      expect(signalAt(ride.signalTime)).toBe('amber')
      ride.signalTime = 7.6
      ride.traffic = ([1,-1] as const).map(heading => ({
        heading, position: link.position-148*heading, kind: 'roadster', passing: false,
      }))
      run(ride,gas,140)
      expect(signalAt(ride.signalTime)).toBe('red')
      expect(ride.position).toBeGreaterThan(link.position)
      for (const car of ride.traffic) expect(car.position).toBeCloseTo(link.position-126*car.heading)
      run(ride,rest,190)
      expect(signalAt(ride.signalTime)).toBe('green')
      for (const car of ride.traffic) expect((car.position-link.position)*car.heading).toBeGreaterThan(0)
    }
  })

  it('loops both ways through all eleven stops without stopping or changing lanes', () => {
    const ride = startRide(1400,1,half)
    ride.lane = -.45
    ride.traffic = []
    for (const heading of [1,-1] as Heading[]) {
      const seen = new Set()
      const roads = [ride.road]
      ride.speed = TOP_SPEED
      for(let frame=0; frame<2700; frame++) {
        stepRide(ride,gas,1/60)
        const stop = streetStopAt(ride.position)
        if (stop) seen.add(stop.id)
        if (roads.at(-1) !== ride.road) roads.push(ride.road)
        if (ride.speed !== TOP_SPEED || ride.road !== roadAt(ride.position)) throw Error('interrupted loop')
      }
      expect(roads).toEqual(heading === 1 ? ['capy','market','willow','melody','capy'] : ['capy','melody','willow','market','capy'])
      expect(seen).toEqual(new Set(STREET_STOPS.map(s => s.id)))
      expect(ride.heading).toBe(heading)
      expect(ride.lane).toBe(-.45)
      turnAround(ride)
    }
  })

  it('carries excess travel and nearby vehicles across every seam, including the wrap', () => {
    for (const link of JUNCTIONS.filter(j=>!j.side)) {
      const heading = link.position === streetLimits(roadAt(link.position)).left ? -1 : 1
      const ride = startRide(link.position,heading,half)
      expect(takeJunction(ride)).toBe(ride)
      const neighbor = ride.traffic[0]
      const distance = neighbor.position - ride.position
      ride.speed = TOP_SPEED
      stepRide(ride,gas,.05)
      expect(ride.road).toBe(link.to)
      expect(ride.position).toBeCloseTo(link.arrival+heading*TOP_SPEED*.05)
      expect(neighbor.position-link.arrival).toBeCloseTo(distance+heading*(heading===1?87:102)*.05)
    }
  })

  it('offers only the optional branch and requires sustained outward steering or a tap', () => {
    for (const link of JUNCTIONS.filter(j=>j.side)) for (const heading of [1,-1] as Heading[]) {
      const ride = startRide(link.position-heading*245,heading,half)
      expect(sideTurnAt(ride.position)).toBe(link)
      expect(takeJunction(ride,half).position).toBe(link.arrival)
      ride.speed = TOP_SPEED
      const steer = { ...gas, steer: link.side*heading }
      run(ride,steer,16)
      expect(ride.road).toBe(roadAt(link.position))
      run(ride,steer,86)
      expect(ride.road).toBe(link.to)
      expect(ride.heading).toBe(heading)
      expect(ride.speed).toBeGreaterThan(0)
    }
  })
})
