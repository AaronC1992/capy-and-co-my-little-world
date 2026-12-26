import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DECALS, MODELS, vehicleFor } from '../game/garage'
import { Dashboard } from './Dashboard'
import { PlayerCar } from './PlayerCar'
import { VehicleDecal } from './VehicleDecal'

describe('Garage decals', () => {
  it('draws four different pictures and no mark for none', () => {
    const pictures = DECALS.map(decal => renderToStaticMarkup(<VehicleDecal decal={decal}/>).replace(/data-decal="\w+"/, ''))
    expect(pictures[0]).toBe('')
    expect(new Set(pictures).size).toBe(5)
  })

  it('puts the chosen patch on every parked model and its matching cockpit', () => {
    for (const { id } of MODELS) {
      const vehicle = vehicleFor({ selected: id, paints: {}, decals: { [id]: 'paw' } })
      const side = renderToStaticMarkup(<PlayerCar vehicle={vehicle} facing={-1}/>)
      const driver = renderToStaticMarkup(<Dashboard vehicle={vehicle} wheel={null} needle={null} honk={() => {}}/>)
      expect(side).toContain('data-decal="paw"')
      expect(driver).toContain('data-decal="paw"')
      expect(renderToStaticMarkup(<PlayerCar vehicle={{ ...vehicle, decal: 'none' }}/>)).not.toContain('data-decal')
    }
  })
})
