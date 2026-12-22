import { describe, expect, it } from 'vitest'
import { CAPY_STREET, CAPY_STREET_BUILDINGS, WILLOW_LANE, WILLOW_LANE_PLACES } from './globe'
import { driveStreet, JUNCTIONS, roadAt, ROADS, STREET_PARKING_RANGE, STREET_STOPS, streetDirections, streetLimits, streetParking, streetStopAt, streetTurnAt } from './street'
import type { RoadId } from './street'

describe('Explore Street', () => {
  it('fits the Garage between the Melody Road shops without taking any existing parking or turn zone', () => {
    expect(STREET_STOPS).toHaveLength(11)
    const garage = STREET_STOPS.find(s => s.id === 'garage')!
    expect(roadAt(garage.position)).toBe('melody')
    expect(streetDirections(garage.position)).toEqual({ left: 'Toy Shop', right: 'Music Shop' })
    for (const other of STREET_STOPS) {
      if (other !== garage) expect(Math.abs(other.position - garage.position)).toBeGreaterThan(2 * STREET_PARKING_RANGE)
    }
  })

  it('connects every map location and assigns each stop to its map district', () => {
    expect(STREET_STOPS.filter(stop => stop.town === CAPY_STREET.id).map(stop => stop.id).sort())
      .toEqual(CAPY_STREET_BUILDINGS.map(place => place.id).sort())
    expect(STREET_STOPS.filter(stop => stop.town === WILLOW_LANE.id).map(stop => stop.id).sort())
      .toEqual(WILLOW_LANE_PLACES.map(place => place.id).sort())
    for (const stop of STREET_STOPS) {
      const road = roadAt(stop.position)
      expect(ROADS[road].town).toBe(stop.town)
      expect(stop.position).toBeGreaterThan(streetLimits(road).left)
      expect(stop.position).toBeLessThan(streetLimits(road).right)
      for (const delta of [-STREET_PARKING_RANGE, STREET_PARKING_RANGE]) {
        expect(streetTurnAt(stop.position + delta)).toBeUndefined()
      }
      expect(streetStopAt(stop.position + STREET_PARKING_RANGE)?.id).toBe(stop.id)
      expect(streetStopAt(stop.position + STREET_PARKING_RANGE + 1)).toBeUndefined()
    }
  })

  it('lets the driver approach a stop from either direction and keeps the car on the road', () => {
    const capy = streetParking(CAPY_STREET.id)
    const willow = streetParking(WILLOW_LANE.id)
    expect(streetStopAt(capy)).toBeUndefined()
    expect(streetStopAt(willow)).toBeUndefined()
    expect(streetStopAt(driveStreet(capy, -1, 600))?.id).toBe('home')
    expect(streetStopAt(driveStreet(willow, 1, 700))?.id).toBe('little-library')
    for (const road of Object.keys(ROADS) as RoadId[]) {
      const { left, right } = streetLimits(road)
      expect(driveStreet(right, -1, 20000)).toBe(left)
      expect(driveStreet(left, 1, 20000)).toBe(right)
      expect(streetTurnAt(left)).toBeDefined()
      expect(streetTurnAt(right)).toBeDefined()
    }
  })

  it('names the next destinations on each side, including turns at the ends', () => {
    expect(streetDirections(streetParking(CAPY_STREET.id))).toEqual({ left: 'Home', right: 'Salon' })
    expect(streetDirections(streetParking(WILLOW_LANE.id))).toEqual({ left: 'Willow Cottage', right: 'Little Library' })
    expect(streetDirections(streetLimits('market').left)).toEqual({ left: undefined, right: 'Bakery' })
    expect(streetDirections(streetLimits('melody').right)).toEqual({ left: 'Music Shop', right: undefined })
  })

  it('connects every road both ways with a shortcut between the two starting spots', () => {
    const reachable = new Set<RoadId>(['capy'])
    for (const road of reachable) {
      for (const turn of JUNCTIONS.filter(j => roadAt(j.position) === road)) {
        expect(streetTurnAt(turn.arrival)?.arrival).toBe(turn.position)
        expect(roadAt(turn.arrival)).toBe(turn.to)
        const { left, right } = streetLimits(road)
        expect(turn.position).toBeGreaterThanOrEqual(left)
        expect(turn.position).toBeLessThanOrEqual(right)
        reachable.add(turn.to)
      }
    }
    expect([...reachable].sort()).toEqual(Object.keys(ROADS).sort())
    expect(streetTurnAt(streetParking(CAPY_STREET.id))?.arrival).toBe(streetParking(WILLOW_LANE.id))
  })
})
