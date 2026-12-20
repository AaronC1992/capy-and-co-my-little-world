import type { HomeRoomId } from './home'
import type { DecorBox, DecorItem, DecorKind, DecorSurface } from './worldDecor'

export const WILLOW_ROOMS = {
  'living-room': { id: 'greenhouse', label: 'Greenhouse', wall: '#dce6ca', trim: '#91aa7a', floor: '#bc9a74', window: [496, 54, 530, 258] },
  kitchen: { id: 'craft-studio', label: 'Craft Studio', wall: '#f8e1c8', trim: '#c28a80', floor: '#ca9e87', window: [246, 58, 292, 230] },
  bedroom: { id: 'bunk-loft', label: 'Bunk Loft', wall: '#e0dff0', trim: '#9f99b9', floor: '#b99983', window: [744, 49, 282, 218] },
  bathroom: { id: 'tea-room', label: 'Tea Room', wall: '#f4e1bb', trim: '#a9a47b', floor: '#ccad84', window: [860, 50, 395, 263] },
  backyard: { id: 'butterfly-patio', label: 'Butterfly Patio', wall: '#bce3e3', trim: '#7e9c70', floor: '#cdb498', window: [0, 0, 0, 0] },
} as const satisfies Record<HomeRoomId, { id: string; label: string; wall: string; trim: string; floor: string; window: DecorBox }>

type WillowIndoor = Exclude<HomeRoomId, 'backyard'>

function furnishing(id: string, label: string, kind: DecorKind, box: DecorBox, surface: DecorSurface = 'floor'): DecorItem {
  return { id, label, kind, box, surface }
}

export const WILLOW_FURNISHINGS = {
  'living-room': [
    furnishing('willow-potting-bench', 'Seed bench', 'table', [111, 254, 326, 162]),
    furnishing('willow-planter', 'Sprouting planter', 'plant', [600, 269, 326, 153]),
    furnishing('willow-glass-terrarium', 'Bell jar terrarium', 'plant', [1155, 245, 143, 172]),
    furnishing('willow-rattan-chair', 'Rattan egg chair', 'seating', [1321, 227, 153, 190]),
    furnishing('willow-herb-shelf', 'Seed and herb shelf', 'rack', [130, 93, 257, 112], 'wall'),
    furnishing('willow-seed-chart', 'Botanical print', 'picture', [1127, 100, 130, 127], 'wall'),
  ],
  kitchen: [
    furnishing('willow-easel', 'Painting easel', 'table', [682, 90, 255, 330]),
    furnishing('willow-craft-desk', 'Ribbon worktable', 'table', [118, 279, 367, 147]),
    furnishing('willow-craft-stool', 'Button stool', 'seating', [519, 338, 105, 87]),
    furnishing('willow-art-cart', 'Mobile art cart', 'storage', [1131, 265, 220, 156]),
    furnishing('willow-garland', 'Paper pennant garland', 'lights', [1055, 65, 390, 103], 'wall'),
    furnishing('willow-patchwork-rug', 'Patchwork mat', 'rug', [679, 459, 395, 49]),
  ],
  bedroom: [
    furnishing('willow-bunk', 'Willow bunk beds', 'bed', [147, 85, 402, 334]),
    furnishing('willow-camp-trunk', 'Camping chest', 'storage', [630, 327, 204, 97]),
    furnishing('willow-moon-lantern', 'Moon night-light', 'lamp', [1067, 174, 138, 245]),
    furnishing('willow-tent', 'Reading teepee', 'seating', [1244, 177, 229, 244]),
    furnishing('willow-star-mobile', 'Silver star mobile', 'lights', [511, 0, 197, 124], 'ceiling'),
    furnishing('willow-cloud-mat', 'Cloud mat', 'rug', [760, 457, 415, 50]),
  ],
  bathroom: [
    furnishing('willow-tea-cabinet', 'Tea dresser', 'storage', [95, 83, 300, 337]),
    furnishing('willow-tea-table', 'Tea service table', 'table', [622, 254, 354, 172]),
    furnishing('willow-tea-chair', 'Loop-back chair', 'seating', [1093, 232, 142, 189]),
    furnishing('willow-cake-stand', 'Cake display trolley', 'counter', [1324, 255, 161, 168]),
    furnishing('willow-tea-clock', 'Daisy clock', 'clock', [526, 87, 116, 114], 'wall'),
    furnishing('willow-oval-rug', 'Woven oval mat', 'rug', [589, 456, 510, 52]),
  ],
} satisfies Record<WillowIndoor, DecorItem[]>

export interface WillowStamp { x: number; y: number; color: string }
export interface WillowPlayState {
  seed: number
  growth: number
  stamps: WillowStamp[]
  lantern: boolean
  trunk: boolean
  tea: number
  poured: boolean
  butterflies: number
}

export const WILLOW_PLAY_START: WillowPlayState = {
  seed: 0, growth: 0, stamps: [], lantern: false, trunk: false, tea: 0, poured: false, butterflies: 0,
}

export function recoverWillowPlay(value: unknown): WillowPlayState {
  if (!value || typeof value !== 'object') return WILLOW_PLAY_START
  const data = value as Partial<WillowPlayState>
  const counter = (number: unknown, max: number) =>
    typeof number === 'number' && Number.isInteger(number) && number >= 0 && number <= max ? number : 0
  const stamps = Array.isArray(data.stamps) ? data.stamps.slice(-32).filter(stamp => stamp && typeof stamp === 'object'
    && typeof stamp.x === 'number' && stamp.x >= 0 && stamp.x <= 1 && typeof stamp.y === 'number' && stamp.y >= 0 && stamp.y <= 1
    && typeof stamp.color === 'string' && /^#[0-9a-f]{6}$/i.test(stamp.color)) : []
  return { seed: counter(data.seed, 2), growth: counter(data.growth, 3), stamps, lantern: data.lantern === true, trunk: data.trunk === true,
    tea: counter(data.tea, 2), poured: data.poured === true, butterflies: counter(data.butterflies, 4) }
}
