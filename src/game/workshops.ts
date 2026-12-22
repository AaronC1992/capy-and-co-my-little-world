import { treasures } from './roomSecrets'
import type { StoragePort } from './storage'

export type Workshop = 'flower-shop' | 'post-office' | 'music-shop' | 'salon'

export const prizeKinds = {
  'flower-shop': [null, null, 'crown', 'rose', 'shell'],
  'post-office': [null, null, 'cakepop', 'camera', 'letter'],
  'music-shop': [null, null, 'music', 'mint', 'vinyl'],
  salon: [null, null, 'gem', 'perfume', 'jam'],
} as const

function shelf(shop: Workshop, first: string, second: string) {
  return prizeKinds[shop].map((kind, i) => kind ? treasures[kind] : i === 0 ? first : second)
}

export const prizes = {
  'flower-shop': shelf('flower-shop', 'Clover the garden rabbit', 'Poppy the seedling bear'),
  'post-office': shelf('post-office', 'Pipkin the letter mouse', 'Captain Finch'),
  'music-shop': shelf('music-shop', 'Aria the songbird', 'Solo the guitar cat'),
  salon: shelf('salon', 'Pearl the powder puff', 'Velvet the bow cat'),
}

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
