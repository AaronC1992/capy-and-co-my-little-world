export interface GlobeTown {
  id: string
  name: string
  longitude: number
  playable: boolean
}

export const CAPY_STREET: GlobeTown = { id: 'capy-street', name: 'Capy Street', longitude: 0, playable: true }
export const WILLOW_LANE: GlobeTown = { id: 'willow-lane', name: 'Willow Lane', longitude: 56, playable: true }
export const CAPY_STREET_SHOPS = [
  { id: 'bakery', label: 'Bakery' },
  { id: 'flower-shop', label: 'Flower Shop' },
  { id: 'toy-shop', label: 'Toy Shop' },
  { id: 'post-office', label: 'Post Office' },
  { id: 'music-shop', label: 'Music Shop' },
] as const
export type CapyShopId = typeof CAPY_STREET_SHOPS[number]['id']

export function isCapyShop(id: string): id is CapyShopId {
  return CAPY_STREET_SHOPS.some(shop => shop.id === id)
}

export const CAPY_STREET_BUILDINGS = [
  { id: 'home', label: 'Home' },
  { id: 'salon', label: 'Salon' },
  ...CAPY_STREET_SHOPS,
  { id: 'garage', label: 'Garage' },
] as const
export type Building = typeof CAPY_STREET_BUILDINGS[number]['id']
export const WILLOW_LANE_PLACES = [
  { id: 'willow-cottage', label: 'Willow Cottage' },
  { id: 'little-library', label: 'Little Library' },
  { id: 'pond-garden', label: 'Pond Garden' },
] as const
export type Place = Building | typeof WILLOW_LANE_PLACES[number]['id']

export const GLOBE_PLAYABLE_TOWNS: readonly GlobeTown[] = [CAPY_STREET, WILLOW_LANE]
export const GLOBE_TEST_TOWNS: readonly GlobeTown[] = [
  ...GLOBE_PLAYABLE_TOWNS,
  { id: 'cloud-test', name: 'Cloud Reveal Test', longitude: 112, playable: false },
]

export function nextGlobeTown(towns: readonly GlobeTown[], town: GlobeTown, direction: -1 | 1): GlobeTown | undefined {
  if (towns.length < 2) return undefined
  const index = towns.findIndex(destination => destination.id === town.id)
  return towns[(index + direction + towns.length) % towns.length]
}

const DISTRICT_WIDTH = 318
export const GLOBE_SCENE = { width: 1440, height: 840, centerY: 850, span: 970, heightRadius: 665 }
const RADIANS = Math.PI / 180
const VIEW_TILT = 16 * RADIANS
const viewSin = Math.sin(VIEW_TILT)
const viewCos = Math.cos(VIEW_TILT)

// Longitude turns under a fixed camera. Depth also identifies the hidden side.
export function projectGlobe(longitude: number, latitude: number, turn: number) {
  const meridian = (longitude - turn) * RADIANS
  const parallel = latitude * RADIANS
  const east = Math.sin(meridian) * Math.cos(parallel)
  const forward = Math.cos(meridian) * Math.cos(parallel)
  const north = Math.sin(parallel)
  const depth = forward * viewCos + north * viewSin
  const { width, centerY, span, heightRadius } = GLOBE_SCENE
  return {
    x: width / 2 + east * span,
    y: centerY - (north * viewCos - forward * viewSin) * heightRadius,
    depth,
    lean: east * 12,
  }
}

export function globeLayout(towns: readonly GlobeTown[]) {
  // Add room around the trail as towns are added, keeping each district's footprint.
  const playableCount = towns.filter(town => town.playable).length
  const spacingRadius = DISTRICT_WIDTH / (2 * Math.sin(Math.PI / Math.max(3, towns.length)))
  const radius = Math.ceil(Math.max(160 + playableCount * 12, spacingRadius))
  const diameter = (radius + 138) * 2
  return {
    diameter,
    radius,
    districtWidth: DISTRICT_WIDTH,
    districts: [...towns].sort((a, b) => a.longitude - b.longitude).map((town, index) => ({
      town,
      bearing: index * 360 / towns.length,
    })),
  }
}

export function dragLongitude(start: number, distance: number, width: number) {
  return start - distance / Math.max(1, width) * 320
}

export function nearestGlobeAngle(bearing: number, angle: number) {
  return bearing + Math.round((angle - bearing) / 360) * 360
}

export function stepGlobeAngle(bearing: number, angle: number, direction: -1 | 1) {
  const nearest = nearestGlobeAngle(bearing, angle)
  return (nearest - angle) * direction > 0 ? nearest : nearest + direction * 360
}
