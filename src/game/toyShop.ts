import { shopLayout } from './shopLayout'
import type { StoragePort } from './storage'
import type { ToyTrainCar } from './toyTrain'

export type ToyShopBox = readonly [x: number, y: number, width: number, height: number]
export const TOY_CAR_SHELVES = {
  caboose: [373, 388, 104, 65],
  passenger: [727, 243, 104, 65],
  cargo: [1001, 274, 111, 64],
} as const satisfies Record<ToyTrainCar, ToyShopBox>

export function toyShopBoxStyle([x, y, width, height]: ToyShopBox) {
  const span = shopLayout['toy-shop'].width / 100
  return { left: `${x / span}%`, top: `${y / 7.2}%`, width: `${width / span}%`, height: `${height / 7.2}%` }
}

const TOY_SHOP_KEY = 'capy-and-co-my-little-world:toy-shop:v1'
export const TOY_SHOP_SECRETS = ['jack', 'catch', 'blocks', 'caboose', 'curtain'] as const
export type ToyShopSecret = typeof TOY_SHOP_SECRETS[number]

export function loadToyShopSecrets(storage: StoragePort): ToyShopSecret[] {
  try {
    const saved: unknown = JSON.parse(storage.getItem(TOY_SHOP_KEY) ?? '[]')
    return Array.isArray(saved) ? TOY_SHOP_SECRETS.filter(id => saved.includes(id)) : []
  } catch {
    return []
  }
}

export function findToyShopSecret(storage: StoragePort, found: readonly ToyShopSecret[], secret: ToyShopSecret): ToyShopSecret[] {
  const next = [...new Set([...loadToyShopSecrets(storage), ...found, secret])]
  try { storage.setItem(TOY_SHOP_KEY, JSON.stringify(next)) } catch { /* Keep this visit playable when saving is unavailable. */ }
  return next
}

const TOY_SHOP_FINDS_KEY = 'capy-and-co-my-little-world:toy-shop-finds:v2'
const TOY_SHOP_FINDS = ['pip', 'telescope', 'button', 'owl', 'conductor'] as const
export type ToyShopFind = typeof TOY_SHOP_FINDS[number]

export function loadToyShopFinds(storage: StoragePort): ToyShopFind[] {
  try {
    const saved: unknown = JSON.parse(storage.getItem(TOY_SHOP_FINDS_KEY) ?? '[]')
    return Array.isArray(saved) ? TOY_SHOP_FINDS.filter(id => saved.includes(id)) : []
  } catch {
    return []
  }
}

export function saveToyShopFind(storage: StoragePort, finds: readonly ToyShopFind[], find: ToyShopFind): ToyShopFind[] {
  const next = [...new Set([...loadToyShopFinds(storage), ...finds, find])]
  try { storage.setItem(TOY_SHOP_FINDS_KEY, JSON.stringify(next)) } catch { /* Keep this visit playable when saving is unavailable. */ }
  return next
}
