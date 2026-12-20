import { describe, expect, it } from 'vitest'
import { loadBakeryFinds, PANTRY_CODE, pressPantrySymbol, saveBakeryFind } from './bakery'

describe('Bakery pantry', () => {
  it('opens after the pictured sequence and clears the panel after a wrong symbol', () => {
    const [first, second, third] = PANTRY_CODE
    expect(pressPantrySymbol([], second)).toEqual({ entries: [], opened: false })
    const one = pressPantrySymbol([], first)
    const two = pressPantrySymbol(one.entries, second)
    expect(two.opened).toBe(false)
    expect(pressPantrySymbol(two.entries, first)).toEqual({ entries: [], opened: false })
    expect(pressPantrySymbol(two.entries, third)).toEqual({ entries: [...PANTRY_CODE], opened: true })
  })

  it('saves unlocked finds without reseeding repeated rewards', () => {
    let value: string | null = null
    const storage = { getItem: () => value, setItem: (_key: string, next: string) => { value = next } }
    const pantry = saveBakeryFind(storage, [], 'pantry')
    const unlocked = saveBakeryFind(storage, pantry, 'moth')
    expect(saveBakeryFind(storage, unlocked, 'moth')).toBe(unlocked)
    expect(loadBakeryFinds(storage)).toEqual(['pantry', 'moth'])
  })
})
