import { describe, expect, it } from 'vitest'
import { eatWorldItem, EMPTY_WORLD_ITEMS, isFoodItem, keepItem, loadWorldItems, returnRoomItems, saveWorldItems, worldItemKey } from './worldItems'
import type { RoomItem } from './worldItems'

const spot = { x: .28, y: .64 }
const prop = (origin: string, item: string): RoomItem => ({
  origin, item, label: item, room: origin, spot, image: 'data:image/svg+xml,%3Csvg%2F%3E', width: .08, ratio: 1,
})

describe('Items carried between buildings', () => {
  it('moves one copy of a prop across rooms and reloads the destination after the prop is set down', () => {
    const ball = prop('toy-shop', 'floor-ball')
    const held = keepItem(EMPTY_WORLD_ITEMS, ball, null, spot)
    const key = worldItemKey('toy-shop', 'floor-ball')
    expect(held.held).toBe(key)
    expect(keepItem(held, prop('bakery', 'flour'), null, spot)).toBe(held)
    const target = { x: .73, y: .81 }
    const dropped = keepItem(held, held.items[key], 'capy-cottage/bedroom', target)
    expect(dropped.held).toBeNull()
    expect(dropped.items[key]).toMatchObject({ origin: 'toy-shop', room: 'capy-cottage/bedroom', spot: target })
    expect(Object.keys(dropped.items)).toEqual([key])
    let value: string | null = null
    const storage = { getItem: () => value, setItem: (_key: string, saved: string) => { value = saved } }
    expect(saveWorldItems(storage, dropped)).toBe(true)
    expect(loadWorldItems(storage)).toEqual(dropped)
  })

  it('returns both visiting items and originals from a reset room without affecting other objects', () => {
    const toy = keepItem(EMPTY_WORLD_ITEMS, prop('toy-shop', 'duck'), null, spot)
    const borrowed = keepItem(toy, prop('bakery', 'honey'), 'toy-shop', spot)
    const other = keepItem(borrowed, prop('flower-shop', 'vase'), 'salon', spot)
    const reset = returnRoomItems(other, 'toy-shop')
    expect(reset.held).toBeNull()
    expect(Object.keys(reset.items)).toEqual(['flower-shop/vase'])
  })

  it('returns a baked item to the place it was made', () => {
    const pastry = { ...prop('bakery', 'fresh-tart'), returnSpot: spot }
    const placed = keepItem(EMPTY_WORLD_ITEMS, pastry, 'little-library', { x: .45, y: .33 })
    const reset = returnRoomItems(placed, 'little-library')
    expect(reset.items['bakery/fresh-tart']).toMatchObject({ room: 'bakery', spot })
  })

  it('keeps a treat off its shelf after it is eaten in another room, until the bakery is reset', () => {
    const biscuit = { ...prop('bakery', 'shelf-biscuit'), food: true as const }
    const carried = keepItem(EMPTY_WORLD_ITEMS, biscuit, null, spot)
    const eaten = eatWorldItem(carried, biscuit)
    expect(isFoodItem(biscuit)).toBe(true)
    expect(isFoodItem(prop('bakery', 'display-pastry-0'))).toBe(true)
    expect(eaten.held).toBeNull()
    expect(returnRoomItems(eaten, 'little-library').items['bakery/shelf-biscuit']).toMatchObject({ eaten: true })
    expect(returnRoomItems(eaten, 'bakery').items).toEqual({})
  })
})
