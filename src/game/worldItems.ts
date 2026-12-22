import { restoreInstalled } from './roomSecrets'
import type { CharacterId, Spot } from './model'
import type { StoragePort } from './storage'

const SAVE_KEY = 'capy-and-co-my-little-world:carried-items:v1'

export interface WorldItemArt {
  image: string
  width: number
  ratio: number
}

export interface RoomItem extends WorldItemArt {
  origin: string
  item: string
  label: string
  room: string | null
  spot: Spot
  rotation?: number
  eaten?: true
  food?: true
  doll?: true
  grab?: true
  holder?: CharacterId
  returnSpot?: Spot
  packed?: readonly (WorldItemArt & { item: string; label: string })[]
}

export interface WorldItems {
  installed?: string[]
  items: Record<string, RoomItem>
  held: string | null
}

export const EMPTY_WORLD_ITEMS: WorldItems = { items: {}, held: null }
export const worldItemKey = (room: string, item: string) => `${room}/${item}`
export const isPortableBall = (item: RoomItem) => item.item === 'floor-ball' || item.item === 'living-ball'
export const isPortableBlock = (item: RoomItem) => item.origin === 'toy-shop' && /^floor-\d+$/.test(item.item)
export const isFoodItem = (item: RoomItem) => item.food === true || (item.origin === 'bakery' && /^(display-pastry-|fresh-)/.test(item.item))

export function keepItem(state: WorldItems, item: RoomItem, room: string | null, spot: Spot): WorldItems {
  const key = worldItemKey(item.origin, item.item)
  const items = { ...state.items, [key]: { ...item, room, spot, holder: undefined } }
  if (!room && state.held && state.held !== key) return state
  return { ...state, items, held: room ? state.held === key ? null : state.held : key }
}

export function holdWorldItem(state: WorldItems, item: RoomItem, room: string, spot: Spot, holder: CharacterId): WorldItems {
  const next = keepItem(state, item, room, spot)
  const items = Object.fromEntries(Object.entries(next.items).map(([key, old]) =>
    [key, old.holder === holder ? { ...old, holder: undefined, room, spot } : old]))
  const key = worldItemKey(item.origin, item.item)
  return { ...next, items: { ...items, [key]: { ...next.items[key], holder } } }
}

export function returnRoomItems(state: WorldItems, room: string): WorldItems {
  const items: Record<string, RoomItem> = {}
  for (const [key, item] of Object.entries(state.items)) {
    if (item.origin !== room && item.room !== room) items[key] = item
    else if (item.returnSpot && !item.eaten) items[key] = { ...item, room: item.origin, spot: item.returnSpot, holder: undefined }
  }
  return { ...state, items, held: state.held && items[state.held]?.room === null ? state.held : null }
}

export function eatWorldItem(state: WorldItems, item: RoomItem): WorldItems {
  const key = worldItemKey(item.origin, item.item)
  return { ...state, items: { ...state.items, [key]: { ...item, eaten: true, room: item.origin } }, held: state.held === key ? null : state.held }
}

export function returnOneItem(state: WorldItems, key: string): WorldItems {
  const items = { ...state.items }
  const item = items[key]
  if (item?.returnSpot) items[key] = { ...item, room: item.origin, spot: item.returnSpot, holder: undefined }
  else delete items[key]
  return { ...state, items, held: state.held === key ? null : state.held }
}

function savedItem(value: unknown): value is RoomItem {
  if (!value || typeof value !== 'object') return false
  const entry = value as Partial<RoomItem>
  return typeof entry.origin === 'string' && typeof entry.item === 'string' && typeof entry.label === 'string'
    && (entry.room === null || typeof entry.room === 'string')
    && typeof entry.image === 'string' && entry.image.startsWith('data:image/svg+xml,')
    && typeof entry.width === 'number' && Number.isFinite(entry.width) && entry.width > 0
    && typeof entry.ratio === 'number' && Number.isFinite(entry.ratio) && entry.ratio > 0
    && (entry.rotation === undefined || Number.isFinite(entry.rotation))
    && isSpot(entry.spot) && (entry.returnSpot === undefined || isSpot(entry.returnSpot))
}

function isSpot(spot: Spot | undefined) {
  return !!spot && [spot.x, spot.y].every(value => Number.isFinite(value) && value >= 0 && value <= 1)
}

function restoreFoodViewport(item: RoomItem) {
  if (!isFoodItem(item) || typeof DOMParser === 'undefined') return item
  try {
    const xml = decodeURIComponent(item.image.slice('data:image/svg+xml,'.length))
    const outer = new DOMParser().parseFromString(xml, 'image/svg+xml').documentElement
    const [defs, food] = Array.from(outer.children)
    if (outer.localName !== 'svg' || outer.children.length !== 2 || defs.localName !== 'defs'
      || food.localName !== 'svg' || outer.getAttribute('viewBox') !== food.getAttribute('viewBox')) return item
    food.prepend(defs)
    return { ...item, image: 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(food)) }
  } catch {
    return item
  }
}

export function loadWorldItems(storage: StoragePort): WorldItems {
  try {
    const data = JSON.parse(storage.getItem(SAVE_KEY) ?? 'null') as { items?: unknown; held?: unknown; installed?: unknown } | null
    if (!data || !data.items || typeof data.items !== 'object') return EMPTY_WORLD_ITEMS
    const items: Record<string, RoomItem> = {}
    if (data.held === 'little-library/hideaway-quill') data.held = 'little-library/owl/hideaway-quill'
    for (const item of Object.values(data.items)) {
      if (savedItem(item)) {
        if (item.origin === 'little-library' && item.item === 'hideaway-quill') item.origin = 'little-library/owl'
        const key = worldItemKey(item.origin, item.item)
        if (item.room !== null || data.held === key) items[key] = restoreFoodViewport(item)
      }
    }
    const installed = restoreInstalled(data.installed)
    return { ...(installed.length ? { installed } : {}), items, held: typeof data.held === 'string' && items[data.held]?.room === null ? data.held : null }
  } catch {
    return EMPTY_WORLD_ITEMS
  }
}

export function saveWorldItems(storage: StoragePort, state: WorldItems) {
  try {
    storage.setItem(SAVE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}
