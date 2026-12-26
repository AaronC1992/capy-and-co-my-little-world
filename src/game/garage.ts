import type { StoragePort } from './storage'

export const GARAGE_KEY = 'capy-and-co-my-little-world:garage:v1'
export const PAINTS = {
  lagoon: '#30b5a5', cherry: '#ed5e58', honey: '#ffbd37', blueberry: '#438ddf',
  blossom: '#fa8cb7', plum: '#9c76d5', pear: '#94c853', cream: '#ffedc6',
} as const
export type Paint = keyof typeof PAINTS
function isPaint(value: unknown): value is Paint {
  return typeof value === 'string' && Object.hasOwn(PAINTS, value)
}

// Player choices are cosmetic. Traffic and driving physics don't consume these IDs.
export const MODELS = [
  { id: 'hatchback', name: 'Hatchback', paint: 'lagoon' },
  { id: 'convertible', name: 'Convertible', paint: 'blossom' },
  { id: 'pickup', name: 'Pickup', paint: 'cherry' },
  { id: 'camper', name: 'Camper', paint: 'pear' },
  { id: 'van', name: 'Van', paint: 'blueberry' },
  { id: 'bubble', name: 'Bubble car', paint: 'honey' },
  { id: 'offroader', name: 'Off-roader', paint: 'lagoon' },
  { id: 'coupe', name: 'Sport coupe', paint: 'plum' },
  { id: 'wagon', name: 'Retro wagon', paint: 'cherry' },
  { id: 'delivery', name: 'Delivery truck', paint: 'honey' },
  { id: 'motorcycle', name: 'Motorcycle', paint: 'cherry' },
  { id: 'moped', name: 'Moped', paint: 'lagoon' },
] as const satisfies readonly { id: string; name: string; paint: Paint }[]
export type PlayerModel = typeof MODELS[number]['id']
export type BikeModel = 'motorcycle' | 'moped'
export type CarModel = Exclude<PlayerModel, BikeModel>
export function isBike(model: PlayerModel): model is BikeModel {
  return model === 'motorcycle' || model === 'moped'
}

export const WHEELS = ['classic', 'daisy', 'rally', 'whitewall'] as const
export type Wheels = typeof WHEELS[number]
export const DECALS = ['none', 'flower', 'star', 'stripes', 'paw'] as const
export type Decal = typeof DECALS[number]
export type GarageState = {
  selected: PlayerModel
  paints: Partial<Record<PlayerModel, Paint>>
  wheels?: Partial<Record<PlayerModel, Wheels>>
  decals?: Partial<Record<PlayerModel, Decal>>
}
export type PlayerVehicle = { model: PlayerModel; paint: Paint; wheels: Wheels; decal: Decal }

export function resetCar(state: GarageState): GarageState {
  const paints = { ...state.paints }
  const wheels = { ...state.wheels }
  const decals = { ...state.decals }
  delete paints[state.selected]
  delete wheels[state.selected]
  delete decals[state.selected]
  return { ...state, paints, wheels, decals }
}

export function vehicleFor(state: GarageState, model = state.selected): PlayerVehicle {
  return {
    model, paint: state.paints[model] ?? MODELS.find(m => m.id === model)!.paint,
    wheels: state.wheels?.[model] ?? 'classic', decal: state.decals?.[model] ?? 'none',
  }
}

export function loadGarage(storage: StoragePort): GarageState {
  const garage: GarageState = { selected: 'hatchback', paints: {} }
  try {
    const saved = JSON.parse(storage.getItem(GARAGE_KEY) ?? 'null')
    for (const { id } of MODELS) {
      if (saved?.selected === id) garage.selected = id
      const paint = saved?.paints?.[id]
      if (isPaint(paint)) garage.paints[id] = paint
      const wheels = WHEELS.find(style => style === saved?.wheels?.[id])
      if (wheels) (garage.wheels ??= {})[id] = wheels
      const decal = DECALS.find(option => option === saved?.decals?.[id])
      if (decal && decal !== 'none') (garage.decals ??= {})[id] = decal
    }
  } catch { /* Storage may be blocked, or contain incomplete JSON. */ }
  return garage
}

export function saveGarage(storage: StoragePort, garage: GarageState) {
  try {
    storage.setItem(GARAGE_KEY, JSON.stringify(garage))
    return true
  } catch {
    return false
  }
}
