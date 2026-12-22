import type { HomeRoomId, RoomId } from './home'
import type { StoragePort } from './storage'
import { WILLOW_FURNISHINGS } from './willow'

export const WORLD_HOME_ID = 'capy-cottage'
export const WILLOW_HOME_ID = 'willow-cottage'
export const WORLD_DECOR_KEY = 'capy-and-co-my-little-world:decor:v1'
const WORLD_CATALOG_KEY = 'capy-and-co-my-little-world:decor-catalog:v1'
export const DECORATABLE_ROOMS = ['living-room', 'bathroom', 'bedroom', 'kitchen'] as const satisfies readonly HomeRoomId[]
export type DecoratableRoom = typeof DECORATABLE_ROOMS[number]

export function isDecoratableRoom(room: RoomId): room is DecoratableRoom {
  return DECORATABLE_ROOMS.some(candidate => candidate === room)
}

export const PAINTS = { original: 'Original', sage: 'Sage', rose: 'Rose', sky: 'Sky blue', butter: 'Butter yellow' } as const
export const WALLPAPERS = { original: 'Original', plain: 'Plain', stripes: 'Stripes', dots: 'Polka dots', flowers: 'Daisies' } as const
export const FLOORS = { original: 'Original', oak: 'Honey oak', checker: 'Checker tile', cork: 'Cork', lilac: 'Lilac boards' } as const

export const DECOR_DESIGNS = ['original', 'alternate'] as const
// Keep the old 'alternate' tint intact in existing rooms. Illustrated designs
// have their own IDs and only belong to the corresponding catalog entry.
const wallDesigns = {
  sofa: { original: 'Blush sofa', id: 'teal-corduroy', label: 'Teal corduroy' },
  'living-curtains': { original: 'Sage linen', id: 'butter-gingham', label: 'Butter gingham' },
  fireplace: { original: 'Warm stone', id: 'moss-tile', label: 'Moss tile' },
  'mantel-mirror': { original: 'Brass mirror', id: 'daisy-frame', label: 'Daisy mirror' },
  'cuckoo-clock': { original: 'Cottage clock', id: 'bluebell-clock', label: 'Bluebell clock' },
  'willow-herb-shelf': { original: 'Seed jars', id: 'herb-garden', label: 'Herb garden' },
} as const
type WallDesign = typeof wallDesigns[keyof typeof wallDesigns]
export type DecorDesign = typeof DECOR_DESIGNS[number] | WallDesign['id']

export function wallDesign(id: string): WallDesign | undefined {
  const source = copySource(id) ?? id
  return Object.hasOwn(wallDesigns, source) ? wallDesigns[source as keyof typeof wallDesigns] : undefined
}

export const DECOR_TYPES = {
  seating: ['Seating', 'Berry velvet'], storage: ['Storage', 'Lagoon enamel'], bed: ['Beds', 'Rose linen'],
  table: ['Tables', 'Deep walnut'], rug: ['Rugs and mats', 'Indigo weave'], lamp: ['Lamps', 'Apricot glass'],
  curtain: ['Curtains', 'Mulberry cotton'], picture: ['Wall art and frames', 'Night garden'], mirror: ['Mirrors', 'Blue china'],
  plant: ['Plants', 'Blue clay'], clock: ['Clocks', 'Blue enamel'], basket: ['Baskets', 'Honey weave'],
  ornaments: ['Shelf ornaments', 'Carnival glass'], lights: ['Decorative lights', 'Party lanterns'],
  fireplace: ['Fireplaces', 'Blue slate'], radio: ['Radios', 'Cherry red'], camera: ['Cameras', 'Mint camera'],
  bath: ['Baths', 'Lilac enamel'], shower: ['Showers', 'Sea-glass shower'], rack: ['Racks and shelves', 'Painted maple'],
  counter: ['Counters and vanities', 'Sage cabinetry'], stove: ['Cooking stations', 'Ink and brass'], fridge: ['Refrigerators', 'Rose enamel'],
  sink: ['Sink stations', 'Blue ceramic'], blender: ['Blenders', 'Rose glass'],
  textile: ['Cushions and linens', 'Wildberry textile'],
} as const
export type DecorKind = keyof typeof DECOR_TYPES
export type DecorSurface = 'floor' | 'wall' | 'ceiling' | 'fitted'
export type DecorBox = readonly [left: number, top: number, width: number, height: number]
export interface DecorItem {
  id: string
  label: string
  kind: DecorKind
  box: DecorBox
  surface: DecorSurface
  parent?: string
}

export interface ItemAppearance {
  x: number; y: number; design: DecorDesign
  // Earlier saves use scale for both axes. Only a stretched item needs a height override.
  scale?: number
  scaleY?: number
  removed?: true
  detached?: true
}
export type ExtraKind = keyof typeof EXTRA_CATALOG
export interface ExtraDecor { id: string; kind: ExtraKind; appearance: ItemAppearance }

type FurnitureId = 'bookcase' | 'sofa' | 'wardrobe' | 'dresser' | 'bath-rug' | 'wooden-mat' | 'serving-table' | 'kitchen-stool'
export interface FurniturePiece {
  id: FurnitureId
  label: string
  x: number
  y: number
  width: number
  height: number
}

// Furniture keeps its floor line. Bounds are in the same coordinates as the original room art.
export const FURNITURE = {
  'living-room': [
    { id: 'bookcase', label: 'Bookcase', x: 156, y: 116, width: 264, height: 297 },
    { id: 'sofa', label: 'Sofa', x: 910, y: 261, width: 344, height: 152 },
  ],
  bedroom: [
    { id: 'wardrobe', label: 'Wardrobe', x: 168, y: 105, width: 234, height: 309 },
    { id: 'dresser', label: 'Dresser', x: 406, y: 131, width: 174, height: 283 },
  ],
  bathroom: [
    { id: 'bath-rug', label: 'Bath rug', x: 654, y: 428, width: 266, height: 41 },
    { id: 'wooden-mat', label: 'Wooden mat', x: 1370, y: 431, width: 174, height: 28 },
  ],
  kitchen: [
    { id: 'kitchen-stool', label: 'Kitchen stool', x: 422, y: 419, width: 98, height: 60 },
    { id: 'serving-table', label: 'Serving table', x: 1386, y: 427, width: 172, height: 54 },
  ],
} as const satisfies Record<DecoratableRoom, readonly [FurniturePiece, FurniturePiece]>

const FURNITURE_BOUNDS: Record<DecoratableRoom, readonly [number, number]> = {
  'living-room': [15, 1100], bedroom: [14, 523], bathroom: [304, 1507], kitchen: [303, 1509],
}

// A starter accessory follows its furnishing until the player places the accessory separately.
function item(id: string, label: string, kind: DecorKind, box: DecorBox, surface: DecorSurface,
  options?: Pick<DecorItem, 'parent'>): DecorItem {
  return { id, label, kind, box, surface, ...options }
}

export const ROOM_CATALOG = {
  'living-room': [
    item('bookcase', 'Bookcase', 'storage', [24, 75, 274, 342], 'floor'),
    item('sofa', 'Sofa', 'seating', [738, 261, 344, 155], 'floor'),
    item('sofa-cushions', 'Sofa cushions and throw', 'textile', [790, 285, 294, 113], 'fitted', { parent: 'sofa' }),
    item('window-seat', 'Window seat', 'seating', [407, 285, 247, 131], 'floor'),
    item('window-cushions', 'Window seat cushions', 'textile', [414, 285, 233, 56], 'fitted', { parent: 'window-seat' }),
    item('side-table', 'Side table', 'table', [1089, 309, 93, 107], 'floor'),
    item('floor-plant', 'Floor plant', 'plant', [662, 216, 80, 202], 'floor'),
    item('music-rug', 'Musical rug', 'rug', [396, 440, 746, 73], 'floor'),
    item('hearth-rug', 'Hearth rug', 'rug', [1200, 473, 244, 32], 'floor'),
    item('living-curtains', 'Living room curtains', 'curtain', [373, 62, 313, 339], 'fitted'),
    item('gallery', 'Gallery wall', 'picture', [788, 83, 249, 146], 'wall'),
    item('shelf-pictures', 'Bookcase pictures', 'picture', [54, 49, 143, 65], 'wall'),
    item('toy-picture', 'Botanical print', 'picture', [1458, 109, 51, 76], 'wall'),
    item('fireplace', 'Fireplace and mantel', 'fireplace', [1194, 15, 253, 437], 'floor'),
    item('mantel-mirror', 'Mantel mirror', 'mirror', [1261, 57, 120, 133], 'wall', { parent: 'fireplace' }),
    item('mantel-photo', 'Mantel photo', 'picture', [1380, 176, 53, 59], 'fitted', { parent: 'fireplace' }),
    item('mantel-ornaments', 'Candles and vase', 'ornaments', [1293, 181, 84, 53], 'fitted', { parent: 'fireplace' }),
    item('toy-basket', 'Toy basket', 'basket', [1445, 362, 72, 55], 'floor'),
    item('living-string-lights', 'String lights', 'lights', [0, 15, 1520, 36], 'fitted'),
    item('floor', 'Floor lamp', 'lamp', [282, 140, 88, 278], 'floor'),
    item('side-table-lamp', 'Table lamp', 'lamp', [1109, 244, 55, 79], 'fitted', { parent: 'side-table' }),
    item('cuckoo-clock', 'Cuckoo clock', 'clock', [682, 33, 100, 164], 'wall'),
    item('radio', 'Radio', 'radio', [1218, 179, 63, 54], 'fitted', { parent: 'fireplace' }),
    item('camera', 'Camera on tripod', 'camera', [343, 278, 47, 135], 'floor'),
    item('living-window-plants', 'Windowsill plants', 'plant', [435, 230, 194, 39], 'fitted'),
  ],
  bedroom: [
    item('wardrobe', 'Wardrobe', 'storage', [51, 103, 234, 313], 'floor'),
    item('dresser', 'Dresser and mirror', 'storage', [319, 131, 174, 284], 'floor'),
    item('bed', 'Canopy bed', 'bed', [525, 19, 361, 418], 'floor'),
    item('bed-linens', 'Bed pillows and quilt', 'textile', [545, 264, 324, 129], 'fitted', { parent: 'bed' }),
    item('bedside-table', 'Bedside table', 'table', [889, 303, 114, 116], 'floor'),
    item('bedroom-rug', 'Bedroom rug', 'rug', [506, 429, 410, 53], 'floor'),
    item('story-bench', 'Story bench and drawers', 'seating', [1040, 275, 280, 143], 'floor'),
    item('bedroom-bookcase', 'Bedroom bookcase', 'storage', [1338, 230, 154, 185], 'floor'),
    item('bedroom-curtains', 'Bedroom curtains', 'curtain', [1038, 87, 280, 151], 'fitted'),
    item('bedroom-picture', 'Mountain picture', 'picture', [1375, 92, 68, 65], 'wall'),
    item('bedroom-plant', 'Bookcase plant', 'plant', [1387, 157, 45, 75], 'fitted', { parent: 'bedroom-bookcase' }),
    item('canopy-lights', 'Canopy fairy lights', 'lights', [533, 108, 353, 37], 'fitted', { parent: 'bed' }),
    item('bedside', 'Bedside lamp', 'lamp', [916, 239, 56, 67], 'fitted', { parent: 'bedside-table' }),
    item('slippers', 'Slippers', 'ornaments', [287, 403, 52, 42], 'floor'),
  ],
  kitchen: [
    item('kitchen-hutch', 'Kitchen hutch', 'storage', [53, 122, 165, 298], 'floor'),
    item('stove', 'Stove and work counter', 'stove', [236, 251, 401, 167], 'floor'),
    item('pantry-shelf', 'Pantry shelf', 'rack', [418, 113, 254, 138], 'wall'),
    item('fridge', 'Fridge and freezer', 'fridge', [837, 88, 223, 328], 'floor'),
    item('kitchen-sink', 'Kitchen sink and counter', 'sink', [1075, 250, 405, 168], 'floor'),
    item('island', 'Breakfast island', 'counter', [500, 312, 357, 138], 'floor'),
    item('blender', 'Blender', 'blender', [782, 238, 71, 101], 'fitted', { parent: 'island' }),
    item('kitchen-stool', 'Kitchen stool', 'seating', [373, 419, 98, 62], 'floor'),
    item('serving-table', 'Serving table', 'table', [1299, 425, 174, 59], 'floor'),
    item('kitchen-rug', 'Kitchen runner', 'rug', [1084, 444, 368, 35], 'floor'),
    item('pendant', 'Pendant lamp', 'lamp', [705, 0, 70, 68], 'ceiling'),
    item('kitchen-clock', 'Kitchen clock', 'clock', [297, 74, 77, 81], 'wall'),
    item('hutch-herbs', 'Hutch herb pot', 'plant', [130, 70, 50, 54], 'fitted', { parent: 'kitchen-hutch' }),
    item('window-herbs', 'Windowsill herb pot', 'plant', [760, 179, 50, 54], 'fitted'),
  ],
  bathroom: [
    item('linen-cupboard', 'Linen cupboard', 'storage', [56, 94, 247, 323], 'floor'),
    item('bath-picture', 'Capy wall picture', 'picture', [350, 84, 110, 102], 'wall'),
    item('towel-rack', 'Towel rack', 'rack', [329, 215, 155, 125], 'wall'),
    item('bath-window-curtain', 'Café curtain', 'curtain', [587, 166, 177, 31], 'fitted'),
    item('bathtub', 'Bathtub', 'bath', [486, 237, 346, 182], 'floor'),
    item('bath-rug', 'Bath rug', 'rug', [521, 427, 266, 43], 'floor'),
    item('vanity-counter', 'Vanity and basin', 'counter', [880, 246, 305, 169], 'floor'),
    item('vanity-mirror', 'Vanity mirror', 'mirror', [954, 64, 156, 184], 'wall'),
    item('styling-rack', 'Wall styling rack', 'rack', [803, 174, 174, 72], 'wall'),
    item('beauty-cabinet', 'Beauty cabinet', 'storage', [1110, 61, 116, 185], 'wall'),
    item('shower', 'Shower stall', 'shower', [1225, 79, 268, 341], 'floor'),
    item('shower-curtain', 'Shower curtain', 'curtain', [1227, 82, 114, 307], 'fitted', { parent: 'shower' }),
    item('wooden-mat', 'Wooden mat', 'rug', [1283, 430, 174, 23], 'floor'),
    item('vanity', 'Mirror lamp', 'lamp', [904, 116, 36, 50], 'wall'),
  ],
} as const satisfies Record<DecoratableRoom, readonly DecorItem[]>

export const EXTRA_CATALOG = {
  picture: item('extra-picture', 'Framed picture', 'picture', [64, 43, 82, 67], 'wall'),
  plant: item('extra-plant', 'Potted plant', 'plant', [26, 310, 73, 107], 'floor'),
  rug: item('extra-rug', 'Accent rug', 'rug', [76, 471, 157, 37], 'floor'),
  loveseat: item('extra-loveseat', 'Petal loveseat', 'seating', [420, 288, 235, 140], 'floor'),
  table: item('extra-table', 'Round oak table', 'table', [750, 332, 138, 96], 'floor'),
  cabinet: item('extra-cabinet', 'Little sideboard', 'storage', [120, 292, 180, 136], 'floor'),
  bed: item('extra-bed', 'Cloud bed', 'bed', [900, 275, 286, 153], 'floor'),
  lamp: item('extra-lamp', 'Tulip floor lamp', 'lamp', [680, 221, 84, 207], 'floor'),
  poster: item('extra-poster', 'Wildflower print', 'picture', [900, 90, 110, 95], 'wall'),
  fern: item('extra-fern', 'Fern in a basket', 'plant', [325, 290, 110, 138], 'floor'),
  cushion: item('extra-cushion', 'Acorn floor cushion', 'seating', [510, 361, 125, 82], 'floor'),
  bunting: item('extra-bunting', 'Petal bunting', 'lights', [140, 61, 235, 60], 'wall'),
  terrarium: item('extra-terrarium', 'Tiny moss garden', 'plant', [300, 307, 110, 115], 'floor'),
}

export const STARTER_DECOR: readonly ExtraKind[] = [
  'loveseat', 'table', 'cabinet', 'bed', 'lamp', 'rug', 'picture', 'plant', 'cushion', 'bunting', 'terrarium',
]
export const GARDEN_DECOR: readonly ExtraKind[] = ['poster', 'fern']

function isExtraKind(kind: unknown): kind is ExtraKind {
  return typeof kind === 'string' && Object.hasOwn(EXTRA_CATALOG, kind)
}

export function loadDecorInventory(storage: StoragePort): ExtraKind[] {
  try {
    const owned = JSON.parse(storage.getItem(WORLD_CATALOG_KEY) ?? '[]')
    return Array.isArray(owned) ? [...new Set([...STARTER_DECOR, ...owned.filter(isExtraKind)])] : [...STARTER_DECOR]
  } catch {
    return [...STARTER_DECOR]
  }
}

export function grantDecorItems(storage: StoragePort, kinds: readonly ExtraKind[]): ExtraKind[] {
  const owned = [...new Set([...loadDecorInventory(storage), ...kinds.filter(isExtraKind)])]
  storage.setItem(WORLD_CATALOG_KEY, JSON.stringify(owned.filter(kind => !STARTER_DECOR.includes(kind))))
  return owned
}

export function roomCatalog(home: string, room: DecoratableRoom) {
  return (home === WILLOW_HOME_ID ? WILLOW_FURNISHINGS : ROOM_CATALOG)[room]
}

// Each tile describes artwork, never an instance. Its source still owns the
// placement limit, attachment points and save IDs shared by the designs.
export interface CatalogEntry {
  key: string
  piece: DecorItem
  design: DecorDesign
  label: string
  extra?: ExtraKind
}

// These extras have a second drawing under the old 'alternate' ID. Don't
// advertise the legacy tint filters as additional furnishings.
const extraDrawings: Partial<Record<ExtraKind, string>> = {
  loveseat: 'Square-back loveseat', bed: 'Diamond quilt bed', lamp: 'Bell shade lamp',
  picture: 'Moonlit hills', plant: 'Heart-leaf plant', rug: 'Diamond rug', bunting: 'Blossom flags',
}

export function decorCatalog(home: string, room: DecoratableRoom, inventory: readonly ExtraKind[]): CatalogEntry[] {
  const entries: CatalogEntry[] = []
  for (const extra of inventory) {
    const piece = EXTRA_CATALOG[extra]
    entries.push({ key: piece.id, piece, extra, design: 'original', label: piece.label })
    const label = extraDrawings[extra]
    if (label) entries.push({ key: piece.id + ':alternate', piece, extra, design: 'alternate', label })
  }
  for (const piece of roomCatalog(home, room)) {
    const option = wallDesign(piece.id)
    if (!option) {
      entries.push({ key: piece.id, piece, design: 'original', label: piece.label })
      continue
    }
    const noun = piece.kind === 'curtain' ? 'curtains' : piece.kind === 'rack' ? 'shelf'
      : piece.kind === 'seating' ? 'sofa' : piece.kind
    const name = (label: string) => label.endsWith(noun) ? label : label + ' ' + noun
    entries.push({ key: piece.id, piece, design: 'original', label: name(option.original) },
      { key: piece.id + ':' + option.id, piece, design: option.id, label: name(option.label) })
  }
  return entries
}

export function extraDecorPiece(kind: ExtraKind, id = EXTRA_CATALOG[kind].id): DecorItem {
  return { ...EXTRA_CATALOG[kind], id }
}
export const MAX_PER_ITEM = 20
export const MAX_EXTRA_DECOR = MAX_PER_ITEM * Object.keys(EXTRA_CATALOG).length
export const MIN_SCALE = .4
export const MAX_SCALE = 2

function validScale(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.max(MIN_SCALE, Math.min(MAX_SCALE, Math.round(value * 1000) / 1000)) : 1
}

const catalogById = new Map([...Object.values(ROOM_CATALOG).flat(), ...Object.values(WILLOW_FURNISHINGS).flat()].map(piece => [piece.id, piece]))
const originalItem: ItemAppearance = { x: 0, y: 0, design: 'original' }

export function decorItem(id: string) {
  return catalogById.get(id)
}

// A copy keeps its own transform, but shares the untransformed artwork of its catalog entry.
export function copySource(id: string) {
  return /^copy-(.+)-[1-9]\d*$/.exec(id)?.[1]
}

export function copiedPieces(decor: RoomDecor): DecorItem[] {
  return Object.keys(decor.items ?? {}).flatMap(id => {
    const source = decorItem(copySource(id) ?? '')
    return source ? [{ ...source, id, parent: undefined }] : []
  })
}

// The shelf shows counts by drawing. Placement always checks the shared limit.
export function decorCount(decor: RoomDecor, piece: DecorItem, kind?: ExtraKind, design?: DecorDesign) {
  if (kind) return decor.extras?.filter(entry => entry.kind === kind && (!design || entry.appearance.design === design)).length ?? 0
  const source = copySource(piece.id) ?? piece.id
  if (!decorItem(source)) return 0
  const matches = (id: string) => !design || itemAppearance(decor, id).design === design
  return Number(!isItemRemoved(decor, source) && matches(source))
    + Object.keys(decor.items ?? {}).filter(id => copySource(id) === source && matches(id)).length
}

export function addDecorCopy(decor: RoomDecor, source: DecorItem, position: { x: number; y: number },
  design = itemAppearance(decor, source.id).design) {
  if (!decorItem(source.id) || decorCount(decor, source) >= MAX_PER_ITEM) return null
  let serial = 1
  while (decor.items?.[`copy-${source.id}-${serial}`]) serial++
  const id = `copy-${source.id}-${serial}`
  const piece = { ...source, id, parent: undefined }
  return { id, decor: editDecorItem(decor, piece, { ...position, design, ...sizeFields(itemScale(decor, source.id), itemScale(decor, source.id, 'y')) }) }
}

export function itemAppearance(decor: RoomDecor | undefined, id: string): ItemAppearance {
  const saved = id.startsWith('extra-') ? decor?.extras?.find(item => item.id === id)?.appearance : decor?.items?.[id]
  if (saved) return saved
  const legacy = Object.values(FURNITURE).flat().find(piece => piece.id === id)
  const x = legacy ? decor?.furniture[legacy.id] : undefined
  return x === undefined || !legacy ? originalItem : { ...originalItem, x: x - legacy.x }
}

export function itemScale(decor: RoomDecor | undefined, id: string, axis: 'x' | 'y' = 'x'): number {
  const appearance = itemAppearance(decor, id)
  const parent = !appearance.detached && decorItem(id)?.parent
  const scale = axis === 'y' ? appearance.scaleY ?? appearance.scale : appearance.scale
  return (scale ?? 1) * (parent ? itemScale(decor, parent, axis) : 1)
}

export function itemCenter(piece: DecorItem) {
  const [x, y, w, h] = piece.box
  return { x: x + w / 2, y: y + h / 2 }
}

export function itemOffset(decor: RoomDecor | undefined, id: string): { x: number; y: number } {
  const appearance = itemAppearance(decor, id)
  const parent = appearance.detached ? undefined : decorItem(id)?.parent
  if (!parent) return { x: appearance.x, y: appearance.y }
  const offset = itemOffset(decor, parent)
  const scaleX = itemScale(decor, parent)
  const scaleY = itemScale(decor, parent, 'y')
  const anchor = itemCenter(decorItem(parent)!)
  const center = itemCenter(decorItem(id)!)
  return { x: appearance.x * scaleX + offset.x + (center.x - anchor.x) * (scaleX - 1),
    y: appearance.y * scaleY + offset.y + (center.y - anchor.y) * (scaleY - 1) }
}

// Shift an authored point on a furnishing (a pillow, shelf slot, or lamp bulb) with its scale.
export function anchorOffset(decor: RoomDecor | undefined, id: string, x: number, y: number) {
  const shift = itemOffset(decor, id)
  const piece = decorItem(copySource(id) ?? id)
  if (!piece) return shift
  const center = itemCenter(piece)
  return {
    x: shift.x + (x - center.x) * (itemScale(decor, id) - 1),
    y: shift.y + (y - center.y) * (itemScale(decor, id, 'y') - 1),
  }
}

export function isItemRemoved(decor: RoomDecor | undefined, id: string): boolean {
  const appearance = itemAppearance(decor, id)
  if (appearance.removed) return true
  const parent = appearance.detached ? undefined : decorItem(id)?.parent
  return parent ? isItemRemoved(decor, parent) : false
}

export function clampItem(piece: DecorItem, { x, y }: { x: number; y: number }) {
  const [originX, originY, width, height] = piece.box
  const centerX = originX + width / 2
  const centerY = originY + height / 2
  // Keep a grab point inside the room, allowing items to overlap and overhang the edges.
  return {
    x: Math.max(Math.ceil(-centerX), Math.min(Math.floor(1520 - centerX), Math.round(x))),
    y: Math.max(Math.ceil(-centerY), Math.min(Math.floor(520 - centerY), Math.round(y))),
  }
}

export function editDecorItem(decor: RoomDecor, piece: DecorItem, changes: Partial<ItemAppearance>) {
  const extra = decor.extras?.find(entry => entry.id === piece.id)
  // Play-only effects (including old disco-ball slots) have no editable source.
  if (!extra && !decorItem(copySource(piece.id) ?? piece.id)) return decor
  const appearance = { ...(extra?.appearance ?? itemAppearance(decor, piece.id)), ...changes }
  const next = { ...appearance, ...clampItem(piece, appearance) }
  if (next.scale !== undefined) next.scale = validScale(next.scale)
  if (next.scaleY !== undefined) next.scaleY = validScale(next.scaleY)
  if (changes.removed && copySource(piece.id)) {
    const items = { ...decor.items }
    delete items[piece.id]
    return { ...decor, items }
  }
  if (extra) return { ...decor, extras: changes.removed ? decor.extras?.filter(entry => entry.id !== piece.id)
    : decor.extras?.map(entry => entry.id === piece.id ? { ...entry, appearance: next } : entry) }
  return { ...decor, items: { ...decor.items, [piece.id]: next } }
}

export function placeDecorItem(decor: RoomDecor, piece: DecorItem, position: { x: number; y: number },
  design = itemAppearance(decor, piece.id).design) {
  return editDecorItem(decor, piece, { x: position.x, y: position.y, design, removed: undefined,
    ...(piece.parent && { detached: true, ...sizeFields(itemScale(decor, piece.id), itemScale(decor, piece.id, 'y')) }) })
}

function sizeFields(width: number, height: number) {
  const scale = validScale(width)
  const scaleY = validScale(height)
  return { scale, scaleY: scaleY === scale ? undefined : scaleY }
}

export function resizeDecorItem(decor: RoomDecor, piece: DecorItem, width: number, height = width) {
  return editDecorItem(decor, piece, { ...sizeFields(width, height),
    ...(piece.parent && { ...itemOffset(decor, piece.id), detached: true }) })
}

export type ResizeDirection = readonly [horizontal: -1 | 0 | 1, vertical: -1 | 0 | 1]

// Deltas are measured from pointer-down in room coordinates. Move the center by
// half the actual size change so the opposite edge stays put even at a size limit.
export function dragDecorHandle(decor: RoomDecor, piece: DecorItem, [horizontal, vertical]: ResizeDirection, dx: number, dy: number) {
  const [, , width, height] = piece.box
  const start = itemOffset(decor, piece.id)
  const oldX = itemScale(decor, piece.id)
  const oldY = itemScale(decor, piece.id, 'y')
  const newX = validScale(oldX + horizontal * dx / width)
  const newY = validScale(oldY + vertical * dy / height)
  if (newX === oldX && newY === oldY) return decor
  return editDecorItem(decor, piece, {
    x: start.x + horizontal * (newX - oldX) * width / 2,
    y: start.y + vertical * (newY - oldY) * height / 2,
    ...sizeFields(newX, newY),
    ...(piece.parent && { detached: true }),
  })
}

export function addExtraDecor(decor: RoomDecor, kind: ExtraKind, design: DecorDesign, position?: { x: number; y: number }) {
  const extras = decor.extras ?? []
  if (extras.filter(item => item.kind === kind).length >= MAX_PER_ITEM || extras.length >= MAX_EXTRA_DECOR) return null
  let number = 1
  while (extras.some(entry => entry.id === `extra-${kind}-${number}`)) number++
  const id = `extra-${kind}-${number}`
  const appearance = { ...clampItem(EXTRA_CATALOG[kind], position ?? { x: 123 + (number - 1) * 96, y: (number - 1) * 6 }), design }
  return { id, decor: { ...decor, extras: [...extras, { id, kind, appearance }] } }
}

export interface RoomDecor {
  paint: keyof typeof PAINTS
  wallpaper: keyof typeof WALLPAPERS
  floor: keyof typeof FLOORS
  furniture: Partial<Record<FurnitureId, number>>
  items?: Record<string, ItemAppearance>
  extras?: ExtraDecor[]
}

export type WorldDecor = Record<string, Partial<Record<DecoratableRoom, RoomDecor>>>
export const ORIGINAL_DECOR: RoomDecor = { paint: 'original', wallpaper: 'original', floor: 'original', furniture: {} }

export function clearHomeDecor(world: WorldDecor, home: string): WorldDecor {
  const rooms = world[home]
  return { ...world, [home]: Object.fromEntries(DECORATABLE_ROOMS.map(room => {
    const decor = rooms?.[room] ?? ORIGINAL_DECOR
    const items = Object.fromEntries(roomCatalog(home, room).map(piece =>
      [piece.id, { ...itemAppearance(decor, piece.id), removed: true as const }]))
    return [room, { ...decor, items, extras: [] }]
  })) }
}

export function furnitureX(decor: RoomDecor | undefined, piece: FurniturePiece) {
  return piece.x + itemAppearance(decor, piece.id).x
}

export function furnitureOffset(room: DecoratableRoom, decor: RoomDecor | undefined, id: FurnitureId) {
  const piece = FURNITURE[room].find(item => item.id === id)
  return piece ? furnitureX(decor, piece) - piece.x : 0
}

export function clampFurnitureX(room: DecoratableRoom, piece: FurniturePiece, x: number) {
  const [left, right] = FURNITURE_BOUNDS[room]
  return Math.round(Math.max(left + piece.width / 2, Math.min(x, right - piece.width / 2)))
}

export function swapFurniture(room: DecoratableRoom, decor: RoomDecor): RoomDecor {
  const [first, second] = FURNITURE[room]
  const [movesLeft, movesRight] = furnitureX(decor, first) < furnitureX(decor, second) ? [second, first] : [first, second]
  let left = clampFurnitureX(room, movesLeft, furnitureX(decor, movesRight))
  let right = clampFurnitureX(room, movesRight, furnitureX(decor, movesLeft))
  const gap = (movesLeft.width + movesRight.width) / 2
  if (right - left < gap) {
    right = clampFurnitureX(room, movesRight, left + gap)
    left = clampFurnitureX(room, movesLeft, right - gap)
  }
  const firstLayout = editDecorItem(decor, catalogById.get(movesLeft.id)!, { x: left - movesLeft.x })
  return editDecorItem(firstLayout, catalogById.get(movesRight.id)!, { x: right - movesRight.x })
}

export function moveFurniture(room: DecoratableRoom, decor: RoomDecor, piece: FurniturePiece, x: number): RoomDecor {
  const other = FURNITURE[room].find(item => item.id !== piece.id)!
  const otherX = furnitureX(decor, other)
  const gap = (piece.width + other.width) / 2
  const nextX = clampFurnitureX(room, piece, x)
  const distance = nextX - otherX
  if (Math.abs(distance) < other.width / 2) return swapFurniture(room, decor)
  const settled = Math.abs(distance) < gap ? otherX + Math.sign(distance) * gap : nextX
  if (clampFurnitureX(room, piece, settled) !== settled) return decor
  return editDecorItem(decor, catalogById.get(piece.id)!, { x: settled - piece.x })
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
}

function option<T extends string>(value: unknown, options: Record<T, string>, fallback: T): T {
  return typeof value === 'string' && Object.hasOwn(options, value) ? value as T : fallback
}

function recoverItem(piece: DecorItem, value: unknown): ItemAppearance {
  const data = record(value)
  const x = typeof data.x === 'number' && Number.isFinite(data.x) ? data.x : 0
  const y = typeof data.y === 'number' && Number.isFinite(data.y) ? data.y : 0
  const illustrated = wallDesign(piece.id)
  const design = illustrated && data.design === illustrated.id ? illustrated.id : data.design === 'alternate' ? 'alternate' : 'original'
  return { ...clampItem(piece, { x, y }), design,
    ...(data.scale !== undefined && { scale: validScale(data.scale) }),
    ...(typeof data.scaleY === 'number' && Number.isFinite(data.scaleY) && { scaleY: validScale(data.scaleY) }),
    ...(data.removed === true && { removed: true as const }),
    ...(piece.parent && data.detached === true && { detached: true as const }) }
}

function recoverExtras(value: unknown): ExtraDecor[] {
  if (!Array.isArray(value)) return []
  const extras = new Map<string, ExtraDecor>()
  for (const entry of value.slice(0, MAX_EXTRA_DECOR)) {
    const { id, kind, appearance } = record(entry)
    if (typeof id !== 'string' || !isExtraKind(kind) || !id.startsWith(`extra-${kind}-`) || !/^extra-\w+-\d+$/.test(id)) continue
    const recovered = recoverItem(EXTRA_CATALOG[kind], appearance)
    if (!recovered.removed) extras.set(id, { id, kind, appearance: recovered })
  }
  return [...extras.values()]
}

export function loadWorldDecor(storage: StoragePort): WorldDecor {
  try {
    const homes = record(JSON.parse(storage.getItem(WORLD_DECOR_KEY) ?? '{}'))
    return Object.fromEntries(Object.entries(homes).map(([id, value]) => {
      const rooms = record(value)
      return [id, Object.fromEntries(DECORATABLE_ROOMS.filter(room => Object.hasOwn(rooms, room)).map(room => {
        const data = record(rooms[room])
        const furniture: RoomDecor['furniture'] = {}
        const positions = record(data.furniture)
        for (const piece of FURNITURE[room]) {
          const x = positions[piece.id]
          if (typeof x === 'number' && Number.isFinite(x)) furniture[piece.id] = clampFurnitureX(room, piece, x)
        }
        const saved = record(data.items)
        const knownItems = id === WILLOW_HOME_ID ? [...ROOM_CATALOG[room], ...WILLOW_FURNISHINGS[room]] : ROOM_CATALOG[room]
        const items = Object.fromEntries(knownItems.filter(piece => Object.hasOwn(saved, piece.id))
          .map(piece => [piece.id, recoverItem(piece, saved[piece.id])]))
        if (id === WILLOW_HOME_ID && WILLOW_FURNISHINGS[room].every(piece => !items[piece.id])
          && ROOM_CATALOG[room].every(piece => items[piece.id]?.removed)) {
          for (const piece of WILLOW_FURNISHINGS[room]) items[piece.id] = { ...originalItem, removed: true }
        }
        const sources = roomCatalog(id, room)
        const counts = new Map<string, number>()
        for (const key of Object.keys(saved)) {
          const source = copySource(key)
          if (!source || !sources.some(piece => piece.id === source)) continue
          const count = counts.get(source) ?? Number(!items[source]?.removed)
          if (count >= MAX_PER_ITEM) continue
          const copy = recoverItem({ ...decorItem(source)!, parent: undefined }, saved[key])
          if (copy.removed) continue
          items[key] = copy
          counts.set(source, count + 1)
        }
        const extras = recoverExtras(data.extras)
        return [room, {
          paint: option(data.paint, PAINTS, 'original'), wallpaper: option(data.wallpaper, WALLPAPERS, 'original'),
          floor: option(data.floor, FLOORS, 'original'), furniture,
          ...(Object.keys(items).length > 0 && { items }), ...(extras.length > 0 && { extras }),
        } satisfies RoomDecor]
      }))]
    }))
  } catch {
    return {}
  }
}

export function saveRoomDecor(storage: StoragePort, home: string, room: DecoratableRoom, decor: RoomDecor): WorldDecor {
  const previous = loadWorldDecor(storage)
  if (!isDecoratableRoom(room)) return previous
  const next = { ...previous, [home]: { ...previous[home], [room]: decor } }
  writeWorldDecor(storage, next)
  return next
}

export function writeWorldDecor(storage: StoragePort, decor: WorldDecor) {
  storage.setItem(WORLD_DECOR_KEY, JSON.stringify(decor))
}
