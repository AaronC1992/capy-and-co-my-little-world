import type { StoragePort } from './storage'

export type Workshop = 'flower-shop' | 'post-office' | 'music-shop' | 'salon'

export const prizes = {
  'flower-shop': ['Clover the garden rabbit', 'Poppy the seedling bear', 'Orchid the butterfly', 'Dew the rain frog', 'Luna the moon cat'],
  'post-office': ['Pipkin the letter mouse', 'Captain Finch', 'Maple the parcel bear', 'Skye the pilot rabbit', 'Penny the postal cat'],
  'music-shop': ['Aria the songbird', 'Solo the guitar cat', 'Bongo the rhythm frog', 'Disco the star bear', 'Echo the studio rabbit'],
  salon: ['Pearl the powder puff', 'Velvet the bow cat', 'Bubble the bath frog', 'Honey the perfume bear', 'Twinkle the star rabbit'],
} as const

export const clue = {
  'flower-shop': [0, 4, 2],
  'post-office': [1, 5, 3],
  'music-shop': [0, 2, 4, 2],
  salon: [1, 0, 2],
} as const

export function endsWithTune(history: readonly number[], tune: readonly number[]) {
  return history.length >= tune.length && tune.every((value, i) => history[history.length - tune.length + i] === value)
}

const saveKey = (shop: Workshop) => 'capy-and-co-my-little-world:workshop:' + shop + ':v1'

export function loadPrizes(storage: StoragePort, shop: Workshop): number[] {
  try {
    const saved = JSON.parse(storage.getItem(saveKey(shop)) ?? '[]')
    return Array.isArray(saved) ? prizes[shop].map((_, i) => i).filter(i => saved.includes(i)) : []
  } catch { return [] }
}

export function savePrizes(storage: StoragePort, shop: Workshop, found: number[]) {
  try {
    storage.setItem(saveKey(shop), JSON.stringify(found))
  } catch { /* The display still works with browser storage disabled. */ }
}
