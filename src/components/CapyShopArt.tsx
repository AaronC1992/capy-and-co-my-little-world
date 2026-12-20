import type { CapyShopId } from '../game/globe'
import { GardenFlower } from './BackyardRoom'
import { PlayDrawing } from './DiscoveryArt'

export const SHOP_PALETTES = {
  bakery: { wall: '#f3dfbe', light: '#e9c29d', roof: '#c67f65', trim: '#a26854', counter: '#d9a88a', accent: '#f1c382' },
  'flower-shop': { wall: '#e1e8ca', light: '#c3d3ab', roof: '#91b5a5', trim: '#6d947f', counter: '#a8bb96', accent: '#e6b3ad' },
  'toy-shop': { wall: '#f2ded1', light: '#e7c0ad', roof: '#b18fa9', trim: '#8b6f91', counter: '#c8a7ba', accent: '#ebbb7b' },
  'post-office': { wall: '#e5e2cd', light: '#c0d0cb', roof: '#819fa7', trim: '#637f8c', counter: '#a0b8b5', accent: '#d79984' },
  'music-shop': { wall: '#eee1ca', light: '#d9c9b3', roof: '#9a929e', trim: '#776d86', counter: '#c0a0a1', accent: '#d3b494' },
} as const

export function ShopPastry({ kind }: { kind: number }) {
  return <g stroke="#a47457" strokeWidth="1.7" strokeLinejoin="round">
    {kind === 0 ? <>
      <path d="M-23 15Q-32 3-19-11-3-24 17-13 27-5 25 10l-10 8-6-8-17-1-7 10Z" fill="#dca26c" />
      <path d="M-18 7Q-17-5-9-10m0 18q-1-16 9-24m3 25q4-10 2-21m5 23 6-15M21 12l-3-14" fill="none" stroke="#b77f51" />
      <path d="M-18-6Q-9-15 3-14m6 1 6 2" fill="none" stroke="#f6d6a2" strokeWidth="2.7" strokeLinecap="round" />
    </> : kind === 1 ? <>
      <path d="M-23 2h46l-5 14q-18 8-36 0Z" fill="#d9a171" />
      <path d="M-13 9l3 8m10-7v9m10-10-2 8" stroke="#a97457" />
      <ellipse cy="2" rx="23" ry="10" fill="#dfa991" />
      <path d="M-19 1q9-14 14-8 9-12 16 3 12-5 11 7-17 8-41-2Z" fill="#bf8797" />
      {[[-9, -3], [1, -7], [11, 1]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.7" fill="#8f7598" stroke="#7c657f" />)}
    </> : <>
      <path d="M-20 9q-8-8 0-15-1-9 8-10 6-8 14-3 10-4 17 7 9 3 5 13 4 10-8 13-5 7-14 4-9 6-16-1-6 2-6-8Z" fill="#d7a165" />
      <path d="M0-12q12-4 14 6Q14 4 1 10-10 5-13-2q-2-8 8-8 3 0 5 4Z" fill="#f3db9b" stroke="#bf925e" />
      <path d="M-14 8h.5m29-10h.5m-22 15h.5m-7-24h.5" stroke="#995f4c" strokeWidth="2.4" strokeLinecap="round" />
    </>}
  </g>
}

export function ShopEnvelope({ stamp }: { stamp?: string }) {
  return <g stroke="#a47d6a" strokeWidth="1.7" strokeLinejoin="round">
    <rect x="-25" y="-16" width="50" height="34" rx="4" fill="#f1dec0" />
    <path d="M-24-13 0 5l24-18M-24 16-9 0m33 16L9 0" fill="none" />
    <rect x="13" y="-14" width="9" height="10" rx="1.5" fill={stamp ?? '#bc8c96'} stroke="#faf1d7" strokeDasharray="1.6 1" />
  </g>
}

export function ShopMark({ shop }: { shop: CapyShopId }) {
  if (shop === 'bakery') return <ShopPastry kind={0} />
  if (shop === 'flower-shop') return <g transform="scale(1.56)"><GardenFlower petal="#dba0a7" /></g>
  if (shop === 'post-office') return <ShopEnvelope />
  return <g stroke="#816a68" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    <PlayDrawing kind={shop === 'toy-shop' ? 'train' : 'note'} tone={SHOP_PALETTES[shop].accent} />
  </g>
}
