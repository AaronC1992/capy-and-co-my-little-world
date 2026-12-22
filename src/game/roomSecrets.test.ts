import { describe, expect, it } from 'vitest'
import { loadPets, rememberPets, isCharacterAvailable } from '../components/PetRoster'
import { saveBakeryFind } from './bakery'
import { saveToyShopFind } from './toyShop'
import { companions, install, locks, lostBooks, restoreInstalled } from './roomSecrets'
import { prizeKinds } from './workshops'
import { EMPTY_WORLD_ITEMS, eatWorldItem, holdWorldItem, keepItem, loadWorldItems, returnRoomItems, saveWorldItems } from './worldItems'
import type { RoomItem } from './worldItems'

const spot = { x: .51, y: .8 }
function item(origin: string, id: string): RoomItem {
  return { origin, item: id, room: origin, spot, label: id, image: 'data:image/svg+xml,%3Csvg%2F%3E', ratio: .8, width: .1, grab: true }
}
function store() {
  const entries = new Map<string,string>()
  return { getItem: (key: string) => entries.get(key) ?? null, setItem: (key: string, value: string) => entries.set(key, value) }
}

describe('World discoveries and room cleanup', () => {
  it('keeps earned pets and friends in Character Select, separate from room objects', () => {
    const storage = store()
    expect(loadPets(storage)).toEqual([])
    saveToyShopFind(storage, [], 'pip')
    rememberPets(storage, loadPets(storage))
    expect(isCharacterAvailable('glimmer', loadPets(storage))).toBe(false)
    saveBakeryFind(storage, ['pantry'], 'moth')
    rememberPets(storage, loadPets(storage))
    const owner = 'toy-shop'
    const moved = keepItem(EMPTY_WORLD_ITEMS, item(owner, 'ball'), 'bakery', spot)
    const lent = holdWorldItem(moved, item('bakery', 'cup'), owner, spot, 'pip')
    const reset = returnRoomItems(lent, owner)
    expect(reset.items).toEqual({})
    saveWorldItems(storage, reset)
    // Simulate resetting even the shop puzzles. Unlocks can only grow.
    storage.setItem('capy-and-co-my-little-world:toy-shop-finds:v2', '[]')
    storage.setItem('capy-and-co-my-little-world:bakery-pantry:v1', '[]')
    rememberPets(storage, ['pip'])
    for (const id of ['mochi','biscuit','glimmer','pip'] as const) expect(isCharacterAvailable(id, loadPets(storage))).toBe(true)
  })

  it.each(locks)('requires the right object and destination for $id', ({id, from, to}) => {
    const object = item(from, id)
    const held = keepItem(EMPTY_WORLD_ITEMS, object, null, spot)
    expect(install(held, to, id, item('wrong-shop',id))).toBe(held)
    expect(install(held, 'wrong-room', id, object)).toBe(held)
    expect(install(held, to, 'wrong-slot', object)).toBe(held)
    const after = install(held, to, id, object)
    expect(after).toEqual({items:{}, held:null, installed:[id]})
    expect(install(after, to, id, object)).toBe(after)
  })

  it('keeps partial and complete shelf progress through travel, eating, room resets and reloads', () => {
    const storage = store()
    let state = EMPTY_WORLD_ITEMS
    expect(new Set(lostBooks.map(book=>book.shop)).size).toBe(3)
    for (const book of [...lostBooks].reverse()) {
      const object = item(book.shop, book.id)
      state = holdWorldItem(state, object, 'little-library', spot, 'mochi')
      state = install(state, 'little-library', book.id, object)
      state = eatWorldItem(state, item('bakery', 'cake'))
      const before = state.installed
      saveWorldItems(storage, returnRoomItems(returnRoomItems(state, book.shop), 'little-library'))
      state = loadWorldItems(storage)
      expect(state.installed?.sort()).toEqual(before?.sort())
      expect(state.installed).toContain(book.id)
    }
    expect(state.installed).toHaveLength(3)
  })

  it('ignores invalid and duplicate placements', () => {
    expect(restoreInstalled(null)).toEqual([])
    expect(restoreInstalled([false, 'owl', 'acorn-key', 'acorn-key'])).toEqual(['acorn-key'])
  })

  it('keeps one companion per hideout and two in each workshop', () => {
    expect(new Set(Object.values(companions).map(doll=>doll.id)).size).toBe(4)
    for (const shelf of Object.values(prizeKinds)) expect(shelf.filter(kind=>kind === null)).toHaveLength(2)
  })

  it('retains a carried owl from the old library without duplicating the new one', () => {
    const storage = store()
    saveWorldItems(storage, keepItem(EMPTY_WORLD_ITEMS, item('little-library','hideaway-quill'), null, spot))
    const restored = loadWorldItems(storage)
    expect(restored.held).toBe('little-library/owl/hideaway-quill')
    expect(Object.keys(restored.items)).toEqual([restored.held])
  })
})
