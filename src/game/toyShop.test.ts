import { describe, expect, it } from 'vitest'
import { findToyShopSecret, loadToyShopSecrets, TOY_SHOP_SECRETS } from './toyShop'

describe('Toy Shop discoveries', () => {
  it('remembers five unique secrets across visits and filters retired Toy Shop discoveries', () => {
    const values = new Map([['capy-and-co-my-little-world:v1', 'world progress']])
    const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value) } }
    expect(loadToyShopSecrets(storage)).toEqual([])
    const shopKey = 'capy-and-co-my-little-world:toy-shop:v1'
    values.set(shopKey, JSON.stringify(['drawer', 'mouse', 'lights', 'caboose']))
    expect(loadToyShopSecrets(storage)).toEqual(['caboose'])
    for (const secret of TOY_SHOP_SECRETS) findToyShopSecret(storage, [], secret)
    expect(loadToyShopSecrets(storage)).toEqual(TOY_SHOP_SECRETS)
    expect(findToyShopSecret(storage, [], 'jack')).toHaveLength(5)
    expect(values.get(shopKey)).not.toContain('drawer')
    expect(values.get(shopKey)).not.toContain('mouse')
    expect(values.get(shopKey)).not.toContain('lights')
    expect(values.get('capy-and-co-my-little-world:v1')).toBe('world progress')
  })

  it('keeps a discovery for the current visit when storage is unavailable', () => {
    const storage = { getItem: () => { throw Error('Unavailable') }, setItem: () => { throw Error('Unavailable') } }
    expect(loadToyShopSecrets(storage)).toEqual([])
    expect(findToyShopSecret(storage, ['catch'], 'blocks')).toEqual(['catch', 'blocks'])
  })
})
