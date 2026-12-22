import { roadAt, streetLimits, streetTurnAt } from './street'
import type { RoadId } from './street'
import { nextPass } from './traffic'
import type { Vehicle } from './traffic'

export type Heading = 1 | -1
export type Pedals = { gas: boolean; brake: boolean; steer: number }
export type NeighborCar = {
  kind: Vehicle
  position: number
  heading: Heading
  passing: boolean
}
export type Ride = {
  road: RoadId
  position: number
  heading: Heading
  speed: number
  lane: number
  wheel: number
  bump: number
  traffic: NeighborCar[]
}

export const TOP_SPEED = 228
export const LANE_EDGE = 1.38
const CONTACT = 53
const TRAFFIC_MARGIN = 1550
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

// Street positions are shared with the sidewalk. Lateral distances are in
// half-lanes, relative to the driver, with lane centers at -1 and +1.
export function startRide(position: number, heading: Heading, random = Math.random): Ride {
  const road = roadAt(position)
  const { left, right } = streetLimits(road)
  const traffic: NeighborCar[] = []
  for (const flow of [1, -1] as const) {
    const direction = heading * flow as Heading
    const first = position + heading * ((flow === 1 ? 280 : 490) + random() * 78)
    // Vary the gaps, but keep a clear run on boarding. Each lane moves
    // together so its gaps remain safe for the entire ride.
    let previous = nextPass({ id: 0, kind: flow === 1 ? 'post-van' : 'school-bus', delay: 0 }, random)
    for (const side of [1, -1]) {
      let x = side === 1 ? first : first - heading * (890 + random() * 235)
      // Reserve half a gap at each end, including where traffic wraps.
      while (x >= left - TRAFFIC_MARGIN + 270 && x <= right + TRAFFIC_MARGIN - 270) {
        traffic.push({ position: x, heading: direction, kind: previous.kind, passing: false })
        previous = nextPass(previous, random)
        x += side * heading * (390 + previous.delay * 103)
      }
    }
  }
  return { road, position, heading, lane: 1, speed: 0, wheel: 0, bump: 0, traffic }
}

export function takeJunction(ride: Ride, random = Math.random) {
  const link = streetTurnAt(ride.position)
  if (!link) return ride
  const { left, right } = streetLimits(link.to)
  return startRide(link.arrival, link.arrival === left ? 1 : link.arrival === right ? -1 : ride.heading, random)
}

export function turnAround(ride: Ride) {
  ride.heading = ride.heading === 1 ? -1 : 1
  ride.speed = ride.wheel = ride.bump = 0
  for (const car of ride.traffic) car.passing = false
}

// A contact latches until the vehicle has cleared, even after the brief
// bounce wears off. Cars passing a stationary player never push them.
export function stepRide(ride: Ride, input: Pedals, seconds: number) {
  const dt = clamp(seconds, 0, .05)
  if (!dt) return false
  const { left, right } = streetLimits(ride.road)
  const steering = clamp(input.steer, -1, 1)
  ride.wheel += (steering - ride.wheel) * (1 - Math.exp(-14 * dt))
  ride.lane = clamp(ride.lane + steering * dt * 1.86, -LANE_EDGE, LANE_EDGE)
  ride.bump = Math.max(0, ride.bump - dt)
  const acceleration = input.brake ? -530 : input.gas ? 182 : -184
  ride.speed = clamp(ride.speed + acceleration * dt, 0, TOP_SPEED)
  ride.position = clamp(ride.position + ride.heading * ride.speed * dt, left, right)
  if (ride.position === (ride.heading === 1 ? right : left)) ride.speed = 0
  let bumped = false
  for (const car of ride.traffic) {
    const same = car.heading === ride.heading
    const pace = car.heading === 1 ? 87 : 102
    car.position += car.heading * pace * dt
    if (car.position > right + TRAFFIC_MARGIN || car.position < left - TRAFFIC_MARGIN) {
      car.position -= car.heading * (right - left + 2 * TRAFFIC_MARGIN)
      car.passing = false
    }
    const ahead = (car.position - ride.position) * ride.heading
    if (Math.abs(ahead) > CONTACT + 30) car.passing = false
    if (car.passing || Math.abs(ahead) > CONTACT || Math.abs(ride.lane - (same ? 1 : -1)) > .86) continue
    car.passing = true
    if (ahead <= 0 || ride.speed < (same ? pace : 12) || ride.bump > 0) continue
    ride.speed *= .23
    ride.bump = .68
    bumped = true
  }
  // Keep the draw order correct as cars pass one another.
  ride.traffic.sort((a,b) => ride.heading * (b.position - a.position))
  return bumped
}
