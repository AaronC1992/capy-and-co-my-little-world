import { CAPY_STREET, CAPY_STREET_BUILDINGS, WILLOW_LANE, WILLOW_LANE_PLACES } from './globe'
import type { Place } from './globe'

// Separate panoramas share one coordinate system so parking and items left on
// the street still have a unique location when a player comes back.
export const ROADS = {
  capy: { name: CAPY_STREET.name, town: CAPY_STREET.id, start: 0, end: 2800, color: '#397555' },
  market: { name: 'Market Row', town: CAPY_STREET.id, start: 2800, end: 6300, color: '#a44c38' },
  willow: { name: WILLOW_LANE.name, town: WILLOW_LANE.id, start: 6300, end: 10200, color: '#34767c' },
  melody: { name: 'Melody Road', town: CAPY_STREET.id, start: 10200, end: 13000, color: '#745489' },
} as const
export type RoadId = keyof typeof ROADS
export const STREET_WIDTH = ROADS.melody.end
export const STREET_PARKING_RANGE = 146
// Nearest front door is 405 units away with a 146-unit parking radius.
const TURN_RANGE = 248
const END_MARGIN = 400

const POSITIONS: Record<Place, number> = {
  home: 995, salon: 1805,
  bakery: 3860, 'flower-shop': 4550, 'post-office': 5240,
  'pond-garden': 7470, 'willow-cottage': 8260, 'little-library': 9100,
  'toy-shop': 11240, garage: 11626, 'music-shop': 11960,
}

export function roadAt(position: number): RoadId {
  if (position < ROADS.capy.end) return 'capy'
  if (position < ROADS.market.end) return 'market'
  if (position < ROADS.willow.end) return 'willow'
  return 'melody'
}

export const STREET_STOPS = [
  ...CAPY_STREET_BUILDINGS.map(place => ({ ...place, town: CAPY_STREET.id, position: POSITIONS[place.id] })),
  ...WILLOW_LANE_PLACES.map(place => ({ ...place, town: WILLOW_LANE.id, position: POSITIONS[place.id] })),
].sort((a, b) => a.position - b.position)

export function streetLimits(road: RoadId) {
  return { left: ROADS[road].start + END_MARGIN, right: ROADS[road].end - END_MARGIN }
}

export function streetParking(town: string) {
  return town === WILLOW_LANE.id ? 8680 : 1400
}

function connect(a: number, b: number, side: 0 | 1 = 0) {
  // Zero means continue straight. Side is relative to increasing street coordinates.
  // The two clockwise lanes face opposite directions across the shortcut.
  return [{ position: a, to: roadAt(b), arrival: b, side }, { position: b, to: roadAt(a), arrival: a, side }]
}

// The four end-to-end roads form a loop. The two residential streets also
// meet at a short cut between their main buildings.
export const JUNCTIONS = [
  ...connect(streetLimits('capy').right, streetLimits('market').left),
  ...connect(streetLimits('market').right, streetLimits('willow').left),
  ...connect(streetLimits('willow').right, streetLimits('melody').left),
  ...connect(streetLimits('melody').right, streetLimits('capy').left),
  ...connect(streetParking(CAPY_STREET.id), streetParking(WILLOW_LANE.id), 1),
]
export type Junction = typeof JUNCTIONS[number]

export function streetTurnAt(position: number) {
  return JUNCTIONS.find(turn => Math.abs(turn.position - position) <= (turn.side ? TURN_RANGE : 0))
}

export const SIDE_STREETS = JUNCTIONS.filter(link => link.side !== 0)
export function sideTurnAt(position: number) {
  return SIDE_STREETS.find(link => Math.abs(link.position - position) <= TURN_RANGE)
}

// Only the playable spans count toward distance along the ring. Sidewalk
// margins still belong to the original parking and saved item coordinates.
const roadIds = Object.keys(ROADS) as RoadId[]
export const RING_LENGTH = STREET_WIDTH - 2 * END_MARGIN * roadIds.length
export function ringPosition(road: RoadId, position: number) {
  return position - END_MARGIN * (1 + 2 * roadIds.indexOf(road))
}

export function streetStopAt(position: number) {
  return STREET_STOPS.find(stop => Math.abs(stop.position - position) <= STREET_PARKING_RANGE)
}

const landmarks = [
  ...STREET_STOPS.map(({ position, label }) => ({ position, label, range: STREET_PARKING_RANGE })),
  ...JUNCTIONS.map(({ position, to, side }) => ({ position, label: ROADS[to].name, range: side ? TURN_RANGE : 0 })),
].sort((a, b) => a.position - b.position)

export function streetDirections(position: number) {
  const road = roadAt(position)
  return {
    left: landmarks.findLast(point => roadAt(point.position) === road && position > point.position + point.range)?.label,
    right: landmarks.find(point => roadAt(point.position) === road && position < point.position - point.range)?.label,
  }
}

export function driveStreet(position: number, direction: -1 | 1, elapsed: number) {
  const limits = streetLimits(roadAt(position))
  return Math.max(limits.left, Math.min(limits.right, position + direction * .55 * elapsed))
}
