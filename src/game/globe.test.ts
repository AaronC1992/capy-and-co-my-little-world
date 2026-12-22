import { describe, expect, it } from 'vitest'
import { CAPY_STREET, CAPY_STREET_BUILDINGS, dragLongitude, globeLayout, GLOBE_PLAYABLE_TOWNS, GLOBE_SCENE, GLOBE_TEST_TOWNS, nearestGlobeAngle, nextGlobeTown, projectGlobe, stepGlobeAngle, WILLOW_LANE, WILLOW_LANE_PLACES } from './globe'

describe('World map navigation', () => {
  it('exposes eight Capy Street buildings and three Willow Lane places with a test-only cloud destination', () => {
    expect(GLOBE_PLAYABLE_TOWNS).toEqual([CAPY_STREET, WILLOW_LANE])
    expect(CAPY_STREET_BUILDINGS.map(place => place.id))
      .toEqual(['home', 'salon', 'bakery', 'flower-shop', 'toy-shop', 'post-office', 'music-shop', 'garage'])
    expect(WILLOW_LANE_PLACES.map(place => place.id)).toEqual(['willow-cottage', 'little-library', 'pond-garden'])
    expect(GLOBE_TEST_TOWNS.map(({ id, playable }) => ({ id, playable }))).toEqual([
      { id: 'capy-street', playable: true },
      { id: 'willow-lane', playable: true },
      { id: 'cloud-test', playable: false },
    ])
  })

  it('wraps in both directions and keeps rotating past a full turn', () => {
    const towns = GLOBE_TEST_TOWNS
    const [capyStreet, willowLane, cloudTest] = towns
    expect(nextGlobeTown(towns, capyStreet, -1)).toBe(cloudTest)
    expect(nextGlobeTown(towns, capyStreet, 1)).toBe(willowLane)
    expect(nextGlobeTown(towns, cloudTest, -1)).toBe(willowLane)
    expect(nextGlobeTown(towns, cloudTest, 1)).toBe(capyStreet)
    expect(stepGlobeAngle(0, 240, 1)).toBe(360)
    expect(stepGlobeAngle(240, 0, -1)).toBe(-120)
    expect(nearestGlobeAngle(0, 372)).toBe(360)
    expect(nextGlobeTown([capyStreet], capyStreet, 1)).toBeUndefined()
  })

  it('tracks a swipe across the seam without clamping or changing direction', () => {
    expect(dragLongitude(320, -250, 1000)).toBe(400)
    expect(dragLongitude(20, 250, 1000)).toBe(-60)
  })

  it('keeps Capy Street in place for the preview and expands the shared map for more locations', () => {
    const current = globeLayout(GLOBE_PLAYABLE_TOWNS)
    const preview = globeLayout(GLOBE_TEST_TOWNS)
    expect(preview.diameter).toBe(current.diameter)
    expect(preview.districts[0]).toEqual(current.districts[0])
    const thirdTown = { id: 'future', name: 'Future', longitude: 168, playable: true }
    expect(globeLayout([...GLOBE_PLAYABLE_TOWNS, thirdTown]).diameter).toBeGreaterThan(current.diameter)
    const larger = globeLayout([...GLOBE_TEST_TOWNS, { id: 'future', name: 'Future', longitude: 168, playable: false }])
    expect(larger.diameter).toBeGreaterThan(current.diameter)
    expect(larger.districtWidth).toBe(current.districtWidth)
    expect(larger.districts.map(district => district.bearing)).toEqual([0, 90, 180, 270])
  })

  it('moves each landmark around the curved horizon and hides the far side', () => {
    const center = projectGlobe(0, 40, 0)
    const edge = projectGlobe(0, 40, 55)
    const hidden = projectGlobe(0, 40, 180)
    expect(center.x).toBeCloseTo(GLOBE_SCENE.width / 2)
    expect(edge.x).toBeLessThan(center.x)
    expect(edge.y).toBeLessThan(center.y)
    expect(edge.depth).toBeLessThan(center.depth)
    expect(edge.depth).toBeGreaterThan(0)
    expect(hidden.depth).toBeLessThan(0)
    expect(projectGlobe(0, 40, 360).x).toBeCloseTo(center.x)
    expect(projectGlobe(0, 40, 360).y).toBeCloseTo(center.y)
  })
})
