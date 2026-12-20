import { createContext } from 'react'
import { loadBakeryFinds } from '../game/bakery'
import { isPet } from '../game/model'
import type { CharacterId, PetId } from '../game/model'
import type { StoragePort } from '../game/storage'
import { loadToyShopFinds } from '../game/toyShop'

export const PetRoster = createContext<readonly PetId[]>([])

export function loadPets(storage: StoragePort): PetId[] {
  const pets: PetId[] = []
  if (loadBakeryFinds(storage).includes('moth')) pets.push('glimmer')
  if (loadToyShopFinds(storage).includes('pip')) pets.push('pip')
  return pets
}

export function isCharacterAvailable(id: CharacterId, pets: readonly PetId[]) {
  return !isPet(id) || pets.includes(id)
}
