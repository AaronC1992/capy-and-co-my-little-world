import { ROADS } from './street'
import type { RoadId } from './street'

const vehicles = ['post-van', 'school-bus', 'flower-truck', 'roadster'] as const
export type Vehicle = typeof vehicles[number]
export type Pass = { id: number; kind: Vehicle; delay: number }

// Everyone in the far lane travels at the same speed. Gaps are measured
// from front bumper to front bumper in street coordinates.
export const MAX_VEHICLE_WIDTH = 260
const SPEED = 245

export function crossingTime(road: RoadId) {
  return (ROADS[road].end - ROADS[road].start + MAX_VEHICLE_WIDTH) / SPEED
}

export function nextPass(previous: Pass, random = Math.random): Pass {
  const choices = vehicles.filter(kind => kind !== previous.kind)
  const kind = choices[Math.floor(random() * choices.length)]
  const spacing = random()
  const distance = spacing < .4 ? 345 + random() * 140
    : spacing < .75 ? 570 + random() * 240 : 940 + random() * 330
  return { id: previous.id + 1, kind, delay: distance / SPEED }
}

// Start with neighbors already on the road and one waiting beyond the edge.
export function initialTraffic(road: RoadId, random = Math.random) {
  const passes: Pass[] = [{
    id: 0, kind: vehicles[Math.floor(random() * vehicles.length)],
    delay: -crossingTime(road) + (.5 + random() * 1.5),
  }]
  let last = passes[0]
  while (last.delay <= 0) {
    const next = nextPass(last, random)
    next.delay += last.delay
    passes.push(next)
    last = next
  }
  return passes
}
