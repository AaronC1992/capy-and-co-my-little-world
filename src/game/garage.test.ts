import { describe, expect, it } from 'vitest'
import { GARAGE_KEY, MODELS, loadGarage, resetCar, saveGarage, vehicleFor, WHEELS } from './garage'

describe('World Garage', () => {
  it('uses the original hatchback with old, invalid or inaccessible saves', () => {
    for (const raw of [null, '{', 'false', '[]', '{"selected":"car","paints":{"hatchback":"toString"}}']) {
      expect(vehicleFor(loadGarage({ getItem: () => raw, setItem() {} }))).toEqual({ model: 'hatchback', paint: 'lagoon', wheels: 'classic' })
    }
    const blocked = { getItem(): never { throw Error() }, setItem() { throw Error() } }
    expect(loadGarage(blocked).selected).toBe('hatchback')
    expect(saveGarage(blocked, { selected: 'pickup', paints: {} })).toBe(false)
  })

  it('loads recognized colors independently and discards unexpected data', () => {
    const raw = '{"selected":"van","paints":{"van":"wrong","camper":"pear","car":"blueberry","pickup":[]}}'
    const state = loadGarage({ getItem: () => raw, setItem() {} })
    expect(state).toEqual({ selected: 'van', paints: { camper: 'pear' } })
    expect(vehicleFor(state).paint).toBe('blueberry')
  })

  it('remembers twelve independent models and paints without writing to other saves', () => {
    const data = new Map<string, string>()
    const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => data.set(key,value) }
    expect(MODELS).toHaveLength(12)
    expect(new Set(MODELS.map(m => m.id)).size).toBe(12)
    for (const { id } of MODELS) {
      const { paints } = loadGarage(storage)
      expect(saveGarage(storage, { selected: id, paints: { ...paints, [id]: 'cream' } })).toBe(true)
      expect(vehicleFor(loadGarage(storage))).toEqual({ model: id, paint: 'cream', wheels: 'classic' })
    }
    const loaded = loadGarage(storage)
    for (const { id } of MODELS) expect(vehicleFor(loaded,id).paint).toBe('cream')
    expect([...data.keys()]).toEqual([GARAGE_KEY])
  })

  it('extends a v1 car save and resets a bike independently of both its neighbors', () => {
    let raw = '{"selected":"coupe","paints":{"coupe":"honey"},"wheels":{"coupe":"rally"}}'
    const store = { getItem: () => raw, setItem: (_key:string, value:string) => { raw = value } }
    const old = loadGarage(store)
    const car = vehicleFor(old)
    expect(car).toEqual({ model: 'coupe', paint: 'honey', wheels: 'rally' })
    expect(vehicleFor(old,'motorcycle')).toEqual({ model: 'motorcycle', paint: 'cherry', wheels: 'classic' })
    expect(vehicleFor(old,'moped')).toEqual({ model: 'moped', paint: 'lagoon', wheels: 'classic' })
    saveGarage(store, {
      selected: 'moped',
      paints: { ...old.paints, motorcycle: 'plum', moped: 'blossom' },
      wheels: { ...old.wheels, motorcycle: 'whitewall', moped: 'daisy' },
    })
    const both = loadGarage(store)
    expect(vehicleFor(both)).toEqual({ model: 'moped', paint: 'blossom', wheels: 'daisy' })
    expect(vehicleFor(both,'motorcycle')).toEqual({ model: 'motorcycle', paint: 'plum', wheels: 'whitewall' })
    for (const selected of ['moped','motorcycle'] as const) {
      saveGarage(store, resetCar({ ...both, selected }))
      const after = loadGarage(store)
      const other = selected === 'moped' ? 'motorcycle' : 'moped'
      expect(vehicleFor(after)).toEqual(vehicleFor(old,selected))
      expect(vehicleFor(after,other)).toEqual(vehicleFor(both,other))
      expect(vehicleFor(after,'coupe')).toEqual(car)
    }
  })

  it('ignores malformed bike overrides without losing a valid selection', () => {
    const raw = '{"selected":"moped","paints":{"moped":"__proto__","motorcycle":"pear"},"wheels":{"moped":[]}}'
    const state = loadGarage({ getItem: () => raw, setItem() {} })
    expect(vehicleFor(state)).toEqual({ model:'moped', paint:'lagoon', wheels:'classic' })
    expect(vehicleFor(state,'motorcycle').paint).toBe('pear')
  })

  it('validates wheels and resets only the selected vehicle', () => {
    let raw = '{"selected":"van","wheels":{"van":"invalid","pickup":"rally"},"paints":{"pickup":"cream","van":"pear"}}'
    const store = { getItem: () => raw, setItem: (_key:string, value:string) => { raw = value } }
    expect(vehicleFor(loadGarage(store)).wheels).toBe('classic')
    for (const wheels of WHEELS) {
      const state = loadGarage(store)
      saveGarage(store, { ...state, wheels: { ...state.wheels, van: wheels } })
      expect(vehicleFor(loadGarage(store)).wheels).toBe(wheels)
    }
    saveGarage(store, resetCar(loadGarage(store)))
    expect(vehicleFor(loadGarage(store))).toEqual({ model: 'van', paint: 'blueberry', wheels: 'classic' })
    expect(vehicleFor(loadGarage(store),'pickup')).toEqual({ model: 'pickup', paint: 'cream', wheels: 'rally' })
  })
})
