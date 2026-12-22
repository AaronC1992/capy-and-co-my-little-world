import { createContext } from 'react'
import { loadBakeryFinds } from '../game/bakery'
import { isPet } from '../game/model'
import type { CharacterId, PetId } from '../game/model'
import type { StoragePort } from '../game/storage'
import { loadToyShopFinds } from '../game/toyShop'

export const PetRoster = createContext<readonly PetId[]>([])

// Keep the roster independent of resettable shop scenes. Old saves have
// only the two discovery flags, so use those as additional unlocks.
const UNLOCKS = 'capy-and-co-my-little-world:unlocked-friends:v1'

function savedPets(storage: StoragePort): PetId[] {
  try {
    const saved: unknown = JSON.parse(storage.getItem(UNLOCKS) ?? '[]')
    return Array.isArray(saved) ? saved.filter(id => id === 'glimmer' || id === 'pip') : []
  } catch { return [] }
}

export function rememberPets(storage: StoragePort, pets: readonly PetId[]) {
  if (!pets.length) return
  try {
    const unlocked = new Set([...savedPets(storage), ...pets])
    storage.setItem(UNLOCKS, JSON.stringify([...unlocked]))
  } catch { /* The current roster still works without browser storage. */ }
}

export function loadPets(storage: StoragePort): PetId[] {
  const pets: PetId[] = []
  if (loadBakeryFinds(storage).includes('moth')) pets.push('glimmer')
  if (loadToyShopFinds(storage).includes('pip')) pets.push('pip')
  return [...new Set([...savedPets(storage), ...pets])]
}

export function isCharacterAvailable(id: CharacterId, pets: readonly PetId[]) {
  return !isPet(id) || pets.includes(id)
}
