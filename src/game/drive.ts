import { RING_LENGTH, ringPosition, roadAt } from './street'
import { angleDelta, crossing, LANE, LINK_LENGTH, locate, ringPose, sidewalk, wrap } from './roadGeometry'
import type { Pose } from './roadGeometry'
import { nextPass } from './traffic'
import type { Vehicle } from './traffic'
import type { RoadId } from './street'

export type Heading = 1 | -1
export type Pedals = { gas: boolean; brake: boolean; steer: number }
export type NeighborCar = {
  kind: Vehicle
  position: number // arc length around the whole ring
  heading: Heading
  passing: boolean
}
export type Ride = Pose & {
  road: RoadId
  position: number // legacy street parking coordinate
  heading: Heading
  link: boolean
  speed: number
  wheel: number
  bump: number
  signalTime: number
  traffic: NeighborCar[]
}

export const TOP_SPEED = 228
const LIMIT = LANE*1.55
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

export function startRide(position: number, heading: Heading, random = Math.random): Ride {
  const road = roadAt(position)
  const station = ringPosition(road, position)
  const start = ringPose(station, LANE*heading)
  const traffic: NeighborCar[] = []
  for (const flow of [1,-1] as const) {
    const direction = heading * flow as Heading
    const first = (flow === 1 ? 280 : 490) + random()*78
    let previous = nextPass({ id: 0, kind: flow === 1 ? 'post-van' : 'school-bus', delay: 0 }, random)
    for (let distance = first; distance < RING_LENGTH-650;) {
      traffic.push({ position: wrap(station+heading*distance), heading: direction, kind: previous.kind, passing: false })
      previous = nextPass(previous, random)
      distance += 690 + previous.delay * 119
    }
  }
  return { ...start, yaw: start.yaw + (heading === 1 ? 0 : Math.PI), road, position, heading,
    link: false, speed: 0, wheel: 0, bump: 0, signalTime: 0, traffic }
}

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
    const position = car.position
    for (const line of crossing) {
      const ahead = ((line-position)*car.heading + 2*RING_LENGTH) % RING_LENGTH - 126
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


export function neighborPose(car: NeighborCar) {
  const p = ringPose(car.position, car.heading*LANE)
  if (car.heading === -1) p.yaw += Math.PI
  return p
}

function advance(ride: Ride, input: Pedals, dt: number) {
  const steering = clamp(input.steer,-1,1)
  ride.wheel += (steering-ride.wheel)*(1-Math.exp(-12*dt))
  // Full lock at playground speed fits between the curbs. At speed the
  // steering ratio opens up and the car eases down into a tight turn.
  const target = TOP_SPEED - 140*Math.abs(ride.wheel)**2
  const acceleration = input.brake ? -530 : input.gas ? clamp((target-ride.speed)*6,-285,182) : -184
  ride.speed = clamp(ride.speed + acceleration*dt,0,TOP_SPEED)
  if (!ride.speed) return
  const frame = locate(ride)
  const distance = ride.speed*dt
  let rotation = ride.wheel*Math.min(distance/53,dt*1.65)
  // Gentle self-centering when the wheel is released. At the shared mouth
  // of a T use the axis the player is facing, never select a route for them.
  const mouth = Math.abs(ride.x)<LIMIT && ride.y >= -LIMIT && ride.y <= LINK_LENGTH+LIMIT &&
    Math.min(ride.y,LINK_LENGTH-ride.y)<LIMIT
  const axis = mouth ? Math.round(ride.yaw/(Math.PI/2))*Math.PI/2 : frame.yaw
  const error = angleDelta(axis,ride.yaw)
  const correction = Math.abs(error)>Math.PI/2 ? error-Math.sign(error)*Math.PI : error
  if (Math.abs(correction)<1.42 && !steering) {
    rotation += distance*frame.curvature*Math.cos(error)
    rotation += clamp(correction,-.48,.48)*(1-Math.exp(-Math.min(distance/27,dt*5)))
  }
  ride.x += Math.cos(ride.yaw+rotation/2)*distance
  ride.y += Math.sin(ride.yaw+rotation/2)*distance
  ride.yaw += rotation
  const surface = locate(ride)
  // Only trim outward travel at the curb. The car can keep turning even
  // when approaching a curb head-on, without a position or heading reset.
  const excess = surface.offset-clamp(surface.offset,-LIMIT,LIMIT)
  if (excess) {
    ride.x += Math.sin(surface.yaw)*excess
    ride.y -= Math.cos(surface.yaw)*excess
    if (!steering) ride.speed *= Math.exp(-dt*6*Math.abs(excess)/distance)
  }
  // Preserve longitudinal parking progress when passing straight over the T.
  const north = ride.y < LINK_LENGTH/2
  const onLink = surface.link && (Math.min(ride.y,LINK_LENGTH-ride.y)>LIMIT || Math.abs(Math.sin(ride.yaw))>.7)
  const station = surface.link && !onLink ? (north ? crossing[0]+ride.x : crossing[1]-ride.x) : surface.station
  const address = sidewalk(station)
  ride.position = address.position
  ride.road = address.road
  ride.link = onLink
  const along = Math.cos(ride.yaw - (surface.link ? (north ? 0 : Math.PI) : surface.yaw))
  if (Math.abs(along) > .1) ride.heading = along > 0 ? 1 : -1
}

export function stepRide(ride: Ride, input: Pedals, seconds: number) {
  const dt = clamp(seconds,0,.05)
  if (!dt) return false
  ride.signalTime += dt
  ride.bump = Math.max(0,ride.bump-dt)
  advance(ride,input,dt)
  let bumped = false
  for (const car of ride.traffic) {
    const distance = neighborTravel(ride,car,dt)
    car.position = wrap(car.position + car.heading*distance)
    const other = neighborPose(car)
    const dx = other.x-ride.x, dy = other.y-ride.y
    const ahead = dx*Math.cos(ride.yaw)+dy*Math.sin(ride.yaw)
    const across = dy*Math.cos(ride.yaw)-dx*Math.sin(ride.yaw)
    if (dx*dx+dy*dy > 90**2) car.passing = false
    if (car.passing || Math.abs(ahead)>53 || Math.abs(across)>51) continue
    car.passing = true
    const pace = Math.cos(other.yaw-ride.yaw)*distance/dt
    if (ahead<=0 || ride.speed < Math.max(12,pace) || ride.bump>0) continue
    ride.speed *= .23
    ride.bump = .68
    bumped = true
  }
  return bumped
}
