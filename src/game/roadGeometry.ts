import { RING_LENGTH, ROADS, SIDE_STREETS, ringPosition, roadAt, streetLimits } from './street'
import type { RoadId } from './street'

export type Point = { x: number; y: number }
export type Pose = Point & { yaw: number }
export const LANE = 60
export const LINK_LENGTH = 1280
export const crossing = SIDE_STREETS.map(link => ringPosition(roadAt(link.position), link.position))
export const wrap = (station: number) => ((station % RING_LENGTH) + RING_LENGTH) % RING_LENGTH
export const angleDelta = (a: number,b: number) => Math.atan2(Math.sin(a-b), Math.cos(a-b))

// Distances along the two halves of the ring are fixed by existing parking
// positions. Bend the ends around a straight shared Capy–Willow connector.
// X points east, Y south, yaw increases clockwise. Stations exclude sidewalks.
const radius = 530
const arc = Math.PI * radius / 2
const upright = LINK_LENGTH - 2 * radius
const eastLength = crossing[1] - crossing[0]
const halves = [eastLength, RING_LENGTH-eastLength].map((length,i) => ({
  length, origin: crossing[i], run: (length - upright - 2*arc)/2, sign: i ? -1 : 1,
}))

export function ringPose(station: number, offset = 0): Pose {
  const east = wrap(station - crossing[0])
  const h = halves[east < eastLength ? 0 : 1]
  const along = east < eastLength ? east : east - eastLength
  const far = along > h.length/2
  const d = (far ? h.length-along : along) - h.run
  const turn = Math.min(Math.PI/2, Math.max(0,d/radius))
  const x = h.run + Math.min(0,d) + (radius-offset)*Math.sin(turn)
  const y = radius - (radius-offset)*Math.cos(turn) + Math.max(0,d-arc)
  const angle = far ? Math.PI-turn : turn
  return {
    x: h.sign*x,
    y: (far ? -1 : 1)*h.sign === 1 ? y : LINK_LENGTH-y,
    yaw: h.sign === 1 ? angle : angle+Math.PI,
  }
}

const spans = (Object.keys(ROADS) as RoadId[]).map(road => {
  const { left } = streetLimits(road)
  return { road, left, start: ringPosition(road,left) }
})
export function sidewalk(station: number) {
  const s = wrap(station)
  const span = spans.findLast(part => s >= part.start)!
  return { road: span.road, position: span.left+s-span.start }
}

// Invert the rounded rectangle on the driveable surface, including its bends.
// The closest curb position is only for parking and the HUD, never the camera.
export function locate(point: Point) {
  const h = halves[point.x >= 0 ? 0 : 1]
  const far = (point.y > LINK_LENGTH/2) === (h.sign === 1)
  const x = Math.abs(point.x)
  const y = Math.min(point.y, LINK_LENGTH-point.y)
  const dx = x - h.run
  let along = x, offset = y, turn = 0
  if (dx > 0) {
    if (y < radius) {
      turn = Math.atan2(dx, radius-y)
      along = h.run + turn*radius
      offset = radius - Math.hypot(dx, radius-y)
    } else {
      along = h.run + arc + y-radius
      turn = Math.PI/2
      offset = radius-dx
    }
  }
  const link = x < offset
  const station = link ? crossing[point.y < LINK_LENGTH/2 ? 0 : 1] : wrap(h.origin + (far ? h.length-along : along))
  const yaw = link ? Math.PI/2 : (far ? Math.PI-turn : turn) + (h.sign === 1 ? 0 : Math.PI)
  const curvature = dx>0 && y<radius ? 1/(radius-offset) : 0
  return { station, link, yaw, offset: link ? -point.x : offset, curvature }
}
