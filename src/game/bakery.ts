import type { StoragePort } from './storage'

const SAVE_KEY = 'capy-and-co-my-little-world:bakery-pantry:v1'
export const PANTRY_CODE = ['clover', 'pear', 'moon'] as const
export const BAKERY_FINDS = ['pantry', 'clockwork', 'moth', 'honey-drawer', 'nursery'] as const
export type BakeryFind = typeof BAKERY_FINDS[number]

export function loadBakeryFinds(storage: StoragePort): BakeryFind[] {
  try {
    const saved: unknown = JSON.parse(storage.getItem(SAVE_KEY) ?? '[]')
    return Array.isArray(saved) ? BAKERY_FINDS.filter(find => saved.includes(find)) : []
  } catch {
    return []
  }
}

export function saveBakeryFind(storage: StoragePort, finds: BakeryFind[], find: BakeryFind): BakeryFind[] {
  if (finds.includes(find)) return finds
  const next = [...finds, find]
  try {
    storage.setItem(SAVE_KEY, JSON.stringify(next))
  } catch { /* An unlocked room is still available during this visit. */ }
  return next
}

export function pressPantrySymbol(entries: readonly string[], symbol: string) {
  const next = [...entries, symbol]
  const matches = next.every((mark, index) => mark === PANTRY_CODE[index])
  return { entries: matches ? next : [], opened: matches && next.length === PANTRY_CODE.length }
}
