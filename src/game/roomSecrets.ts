import type { RoomItem, WorldItems } from './worldItems'

export const lostBooks = [
  { id: 'sunrise-loaf', name: 'Sunrise loaf', shop: 'bakery', color: '#d96d49', edge: '#953a32', x: 22, y: 16 },
  { id: 'wild-rose', name: 'Wild rose', shop: 'flower-shop', color: '#46a388', edge: '#21695c', x: 64, y: 49 },
  { id: 'evening-song', name: 'Evening song', shop: 'music-shop', color: '#9063b9', edge: '#533a78', x: 81, y: 21 },
] as const
export type LostBook = typeof lostBooks[number]
export const pearls = ['pink-pearl', 'gold-pearl', 'blue-pearl'] as const
export const locks = [
  ...lostBooks.map(book => ({ id: book.id, from: book.shop, to: 'little-library' })),
  ...pearls.map(id => ({ id, from: 'pond-garden', to: 'pond-garden' })),
  { id: 'acorn-key', from: 'capy-cottage/bedroom', to: 'capy-cottage/living-room' },
  { id: 'moon-seed', from: 'willow-cottage/backyard', to: 'willow-cottage/living-room' },
]

export function canInstall(room: string, slot: string, item: RoomItem) {
  return item.item === slot && locks.some(lock => lock.id === slot && lock.from === item.origin && lock.to === room)
}

// Moving a quest object into its fixture is one save operation. It no longer
// belongs to the loose inventory, so Reset Room cannot make a second copy.
export function install(state: WorldItems, room: string, slot: string, item: RoomItem): WorldItems {
  if (!canInstall(room, slot, item) || state.installed?.includes(slot)) return state
  const key = item.origin + '/' + item.item
  const items = { ...state.items }
  delete items[key]
  return { items, held: state.held === key ? null : state.held, installed: [...state.installed ?? [], slot] }
}

export function restoreInstalled(data: unknown) {
  return Array.isArray(data) ? locks.filter(lock => data.includes(lock.id)).map(lock => lock.id) : []
}

export type Collection = 'capy' | 'willow' | 'library' | 'pond'
export type Doll = { id: string; name: string; animal: 'bear' | 'moth' | 'owl' | 'frog'; coat: string }
export const companions: Record<Collection, Doll> = {
  library: { id: 'quill', name: 'Quill the story owl', animal: 'owl', coat: '#bb815b' },
  pond: { id: 'lotus', name: 'Lotus the frog', animal: 'frog', coat: '#9dcc77' },
  capy: { id: 'honey', name: 'Honey the bear', animal: 'bear', coat: '#e09d5a' },
  willow: { id: 'dew', name: 'Dew the orchid moth', animal: 'moth', coat: '#f1a5bd' },
}

export const treasures = {
  cake: 'Honeycomb cake', star: 'Shooting star biscuit', nectar: 'Moonflower nectar', float: 'Lotus jelly soda',
  tea: 'Cinnamon cocoa', lantern: 'Owl lantern', whistle: 'Brass train whistle', music: 'Pocket harp',
  rose: 'Rose lemonade', shell: 'Pearl music box', camera: 'Instant camera', key: 'Acorn key',
  seed: 'Moonflower seed', letter: 'Ribbon letter', perfume: 'Starlight perfume', vinyl: 'Sunset record',
  jam: 'Strawberry roulade', crown: 'Pressed flower crown', gem: 'Prism hairbrush', mint: 'Mint milkshake',
  cakepop: 'Lemon cake pop',
} as const
export type Treasure = keyof typeof treasures
export const edible = (kind: Treasure) => ['cake', 'star', 'nectar', 'float', 'tea', 'rose', 'jam', 'mint', 'cakepop'].includes(kind)
