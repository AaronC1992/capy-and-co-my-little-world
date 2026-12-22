import { RING_LENGTH, SIDE_STREETS, ringPosition, roadAt, sideTurnAt, streetLimits, streetTurnAt } from './street'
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
  steeringTime: number
  pending?: boolean
  signalTime: number
  traffic: NeighborCar[]
}

export const TOP_SPEED = 228
export const LANE_EDGE = 1.38
const CONTACT = 53
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

// Street positions are shared with the sidewalk. Lateral distances are in
// half-lanes, relative to the driver, with lane centers at -1 and +1.
export function startRide(position: number, heading: Heading, random = Math.random): Ride {
  const road = roadAt(position)
  const traffic: NeighborCar[] = []
  for (const flow of [1, -1] as const) {
    const direction = heading * flow as Heading
    const first = position + heading * ((flow === 1 ? 280 : 490) + random() * 78)
    // Vary the gaps, but keep a clear run on boarding. Each lane moves
    // together so its gaps remain safe for the entire ride.
    let previous = nextPass({ id: 0, kind: flow === 1 ? 'post-van' : 'school-bus', delay: 0 }, random)
    // Populate the whole loop once. Wrap behind the driver outside the
    // draw distance, so crossing the road boundary never respawns traffic.
    for (let distance = (first-position)*heading; distance < RING_LENGTH-650;) {
      const offset = distance > RING_LENGTH/2 ? distance-RING_LENGTH : distance
      traffic.push({ position: position+heading*offset, heading: direction, kind: previous.kind, passing: false })
      previous = nextPass(previous, random)
      distance += 690 + previous.delay * 119
    }
  }
  return { road, position, heading, lane: 1, speed: 0, wheel: 0, bump: 0, steeringTime: 0, signalTime: 0, traffic }
}

export function approach(position: number, heading: Heading) {
  return SIDE_STREETS.find(link => {
    const distance = (link.position-position)*heading
    return distance >= -145 && distance <= 690
  })
}

export function toggleTurn(ride: Ride) {
  if (!approach(ride.position,ride.heading)) return
  ride.pending = !ride.pending
  ride.steeringTime = 0
}

export function takeJunction(ride: Ride, random = Math.random) {
  const link = sideTurnAt(ride.position)
  if (!link) return ride
  const next = startRide(link.arrival, ride.heading, random)
  next.speed = ride.speed
  next.lane = ride.lane
  next.wheel = ride.wheel
  next.pending = false
  next.signalTime = ride.signalTime
  return next
}

export function turnAround(ride: Ride) {
  ride.pending = false
  ride.heading = ride.heading === 1 ? -1 : 1
  ride.speed = ride.wheel = ride.bump = ride.steeringTime = 0
  for (const car of ride.traffic) car.passing = false
}

const crossings = SIDE_STREETS.map(link => ringPosition(roadAt(link.position),link.position))
export function signalAt(seconds: number) {
  const phase = seconds % 11
  return phase < 6 ? 'green' : phase < 7.5 ? 'amber' : 'red'
}

// Cars already across the stop line clear the junction. Only neighbors
// yield, and a trailing car leaves room for the one in front to restart.
function neighborTravel(ride: Ride, car: NeighborCar, dt: number) {
  const pace = car.heading === 1 ? 87 : 102
  let distance = pace * dt
  if (signalAt(ride.signalTime) === 'red') {
    const position = ringPosition(ride.road, car.position)
    for (const crossing of crossings) {
      const ahead = ((crossing-position)*car.heading + 2*RING_LENGTH) % RING_LENGTH - 126
      if (ahead >= -.001 && ahead < 100) distance = Math.min(distance, Math.max(0,ahead), dt*(16+ahead))
    }
  }
  for (const other of ride.traffic) {
    if (other === car || other.heading !== car.heading) continue
    const ahead = ((other.position-car.position)*car.heading + 2*RING_LENGTH) % RING_LENGTH
    distance = Math.min(distance, Math.max(0, ahead-510))
  }
  return distance
}

// A contact latches until the vehicle has cleared, even after the brief
// bounce wears off. Cars passing a stationary player never push them.
export function stepRide(ride: Ride, input: Pedals, seconds: number) {
  const dt = clamp(seconds, 0, .05)
  if (!dt) return false
  const { left, right } = streetLimits(ride.road)
  ride.signalTime += dt
  const steering = clamp(input.steer, -1, 1)
  ride.wheel += (steering - ride.wheel) * (1 - Math.exp(-14 * dt))
  ride.lane = clamp(ride.lane + steering * dt * 1.86, -LANE_EDGE, LANE_EDGE)
  ride.bump = Math.max(0, ride.bump - dt)
  const branch = approach(ride.position,ride.heading)
  const side = branch ? branch.side*ride.heading : 0
  if (!branch || input.brake) ride.pending = false
  // Holding toward the branch beyond a normal lane change signals intent.
  // No need to hit the curb or keep a second finger on the accelerator.
  const turning = !input.brake && steering*side > .4 && ride.lane*side > 0 && (input.gas || ride.speed > 0)
  ride.steeringTime = turning ? ride.steeringTime + dt : 0
  if (ride.steeringTime >= .68) ride.pending = true
  const acceleration = input.brake ? -530 : ride.pending ? clamp((150-ride.speed)*4,-180,182) : input.gas ? 182 : -184
  ride.speed = clamp(ride.speed + acceleration * dt, 0, TOP_SPEED)
  ride.position += ride.heading * ride.speed * dt
  const end = ride.heading === 1 ? right : left
  if (ride.speed > 0 && (ride.position-end)*ride.heading >= 0) {
    const link = streetTurnAt(end)!
    const shift = link.arrival - end
    ride.road = link.to
    ride.position += shift
    for (const car of ride.traffic) car.position += shift
  }
  if (branch && ride.pending && (ride.position-branch.position)*ride.heading >= 0) {
    Object.assign(ride, takeJunction(ride))
    return false
  }
  let bumped = false
  for (const car of ride.traffic) {
    const same = car.heading === ride.heading
    const distance = neighborTravel(ride,car,dt)
    car.position += car.heading * distance
    const gap = car.position - ride.position
    if (Math.abs(gap) > RING_LENGTH / 2) {
      car.position -= Math.sign(gap) * RING_LENGTH
      car.passing = false
    }
    const ahead = (car.position - ride.position) * ride.heading
    if (Math.abs(ahead) > CONTACT + 30) car.passing = false
    if (car.passing || Math.abs(ahead) > CONTACT || Math.abs(ride.lane - (same ? 1 : -1)) > .86) continue
    car.passing = true
    if (ahead <= 0 || ride.speed < (same ? Math.max(12,distance/dt) : 12) || ride.bump > 0) continue
    ride.speed *= .23
    ride.bump = .68
    bumped = true
  }
  // Keep the draw order correct as cars pass one another.
  ride.traffic.sort((a,b) => ride.heading * (b.position - a.position))
  return bumped
}
