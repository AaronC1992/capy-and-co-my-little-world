import { describe, expect, it } from 'vitest'
import { dragDecorHandle, anchorOffset, addDecorCopy, copiedPieces, decorCount, itemScale, MAX_PER_ITEM, resizeDecorItem, addExtraDecor, clampItem, clearHomeDecor, DECOR_DESIGNS, DECOR_TYPES, DECORATABLE_ROOMS, editDecorItem, extraDecorPiece, EXTRA_CATALOG, FURNITURE, furnitureX, GARDEN_DECOR, grantDecorItems, isItemRemoved, itemAppearance, itemOffset, loadDecorInventory, loadWorldDecor, moveFurniture, ORIGINAL_DECOR, placeDecorItem, ROOM_CATALOG, roomCatalog, saveRoomDecor, STARTER_DECOR, swapFurniture, wallDesign, WILLOW_HOME_ID, WORLD_DECOR_KEY, WORLD_HOME_ID, writeWorldDecor } from './worldDecor'
import { decorCatalog, decorItem } from './worldDecor'
import type { DecoratableRoom, DecorItem, RoomDecor } from './worldDecor'

describe('Catalog designs and play-only props', () => {
  it.each([
    [WORLD_HOME_ID, 'sofa', 'teal-corduroy'], [WORLD_HOME_ID, 'fireplace', 'moss-tile'],
    [WORLD_HOME_ID, 'living-curtains', 'butter-gingham'], [WORLD_HOME_ID, 'mantel-mirror', 'daisy-frame'],
    [WORLD_HOME_ID, 'cuckoo-clock', 'bluebell-clock'], [WILLOW_HOME_ID, 'willow-herb-shelf', 'herb-garden'],
  ] as const)('keeps %s / %s tiles independent of the placed design', (home, source, design) => {
    const entries = decorCatalog(home, 'living-room', STARTER_DECOR).filter(entry => entry.piece.id === source)
    expect(entries.map(entry => entry.design)).toEqual(['original', design])
    const [first, second] = entries
    expect(first.key).not.toBe(second.key)
    expect(first.label).not.toBe(second.label)
    const piece = first.piece
    const stored = editDecorItem(ORIGINAL_DECOR, piece, { removed: true, scale: .8, scaleY: 1.2 })
    const restored = placeDecorItem(stored, piece, { x: 15, y: 6 }, second.design)
    const copy = addDecorCopy(restored, piece, { x: -40, y: 11 }, first.design)!
    expect(itemAppearance(copy.decor, source)).toEqual({
      x: 15, y: 6, scale: .8, scaleY: 1.2, design, ...(piece.parent && { detached: true }),
    })
    expect(itemAppearance(copy.decor, copy.id)).toEqual({ x: -40, y: 11, scale: .8, scaleY: 1.2, design: 'original' })
    expect(decorCount(copy.decor, piece, undefined, design)).toBe(1)
    expect(decorCount(copy.decor, piece, undefined, 'original')).toBe(1)
    expect(decorCount(copy.decor, piece)).toBe(2)
  })

  it('only lists owned drawings and shares limits across their designs', () => {
    const entries = decorCatalog(WORLD_HOME_ID, 'bedroom', ['picture', 'cabinet']).filter(entry => entry.extra)
    expect(entries.map(entry => entry.label)).toEqual(['Framed picture', 'Moonlit hills', 'Little sideboard'])
    let room = ORIGINAL_DECOR
    for (let i = 0; i < MAX_PER_ITEM; i++) room = addExtraDecor(room, 'picture', entries[i % 2].design)!.decor
    expect(decorCount(room, EXTRA_CATALOG.picture, 'picture', 'alternate')).toBe(10)
    expect(addExtraDecor(room, 'picture', 'alternate')).toBeNull()
  })

  it('discards legacy disco overrides and copies, leaving the radio and room finishes intact', () => {
    const ball: DecorItem = { id: 'disco-ball', label: 'Disco ball', kind: 'lights', surface: 'ceiling', box: [1066, 52, 69, 66] }
    const radio = { x: 78, y: -20, design: 'alternate', detached: true }
    const saved = JSON.stringify({ [WORLD_HOME_ID]: { 'living-room': { paint: 'rose', items: {
      radio, 'disco-ball': { removed: true, x: 242, scale: .5 }, 'copy-disco-ball-1': { x: 100, y: 33 },
    } } } })
    const world = loadWorldDecor({ getItem: () => saved, setItem: () => {} })
    const room = world[WORLD_HOME_ID]['living-room']!
    expect(room.paint).toBe('rose')
    expect(room.items).toEqual({ radio })
    expect(decorItem(ball.id)).toBeUndefined()
    expect(decorCatalog(WORLD_HOME_ID, 'living-room', STARTER_DECOR).some(entry => entry.piece.id === ball.id)).toBe(false)
    expect(placeDecorItem(room, ball, { x: 3, y: 4 })).toBe(room)
    expect(editDecorItem(room, ball, { removed: true })).toBe(room)
    expect(addDecorCopy(room, ball, { x: 30, y: 60 })).toBeNull()
    expect(clearHomeDecor(world, WORLD_HOME_ID)[WORLD_HOME_ID]['living-room']?.items).not.toHaveProperty(ball.id)
  })
})

describe('Illustrated wall designs', () => {
  it.each([
    [WORLD_HOME_ID, 'sofa', 'teal-corduroy', 'floor'],
    [WORLD_HOME_ID, 'living-curtains', 'butter-gingham', 'fitted'],
    [WORLD_HOME_ID, 'fireplace', 'moss-tile', 'floor'],
    [WORLD_HOME_ID, 'mantel-mirror', 'daisy-frame', 'wall'],
    [WORLD_HOME_ID, 'cuckoo-clock', 'bluebell-clock', 'wall'],
    [WILLOW_HOME_ID, 'willow-herb-shelf', 'herb-garden', 'wall'],
  ] as const)('keeps %s / %s and its copies independent through reload', (home, id, design, surface) => {
    const piece = roomCatalog(home, 'living-room').find(entry => entry.id === id)!
    expect(piece.surface).toBe(surface)
    expect(wallDesign(id)?.id).toBe(design)
    expect(itemAppearance(ORIGINAL_DECOR, id).design).toBe('original')
    const moved = placeDecorItem(ORIGINAL_DECOR, piece, { x: -26, y: 17 })
    const restyled = editDecorItem(moved, piece, { design })
    expect(itemAppearance(restyled, id)).toEqual({ ...itemAppearance(moved, id), design })
    const copy = addDecorCopy(restyled, piece, { x: 13, y: 33 })!
    expect(wallDesign(copy.id)).toEqual(wallDesign(id))
    const restored = editDecorItem(copy.decor, piece, { design: 'original' })
    let saved = '{}'
    const storage = { getItem: () => saved, setItem: (_: string, value: string) => { saved = value } }
    saveRoomDecor(storage, home, 'living-room', restored)
    const room = loadWorldDecor(storage)[home]['living-room']!
    expect(itemAppearance(room, id)).toEqual(itemAppearance(moved, id))
    expect(itemAppearance(room, copy.id)).toMatchObject({ x: 13, y: 33, design })
  })

  it('keeps old tints and ignores a design on a mismatched item', () => {
    const items = {
      'living-curtains': { design: 'alternate', x: -12, y: 16, scale: .9, scaleY: 1.12 },
      'mantel-mirror': { design: 'alternate', x: 15, y: 26, detached: true, scale: .75 },
      'cuckoo-clock': { design: 'herb-garden', x: 23, y: 10 },
    }
    const saved = JSON.stringify({ [WORLD_HOME_ID]: { 'living-room': { items } } })
    const room = loadWorldDecor({ getItem: () => saved, setItem: () => {} })[WORLD_HOME_ID]['living-room']
    expect(room?.items?.['living-curtains']).toEqual(items['living-curtains'])
    expect(wallDesign('bedroom-curtains')).toBeUndefined()
    expect(room?.items?.['mantel-mirror']).toEqual(items['mantel-mirror'])
    expect(room?.items?.['cuckoo-clock']).toEqual({ design: 'original', x: 23, y: 10 })
    expect(roomCatalog(WORLD_HOME_ID, 'living-room').filter(piece => wallDesign(piece.id)).map(piece => piece.id))
      .toEqual(['sofa', 'living-curtains', 'fireplace', 'mantel-mirror', 'cuckoo-clock'])
    expect(roomCatalog(WILLOW_HOME_ID, 'living-room').filter(piece => wallDesign(piece.id)).map(piece => piece.id))
      .toEqual(['willow-herb-shelf'])
  })

  it('keeps the old blue fireplace and its scaled mantel attachments when restyling and restoring', () => {
    const fireplace = { x: -94, y: 14, scale: .85, scaleY: .95, design: 'alternate' }
    let saved = JSON.stringify({ [WORLD_HOME_ID]: { 'living-room': { items: { fireplace } } } })
    const storage = { getItem: () => saved, setItem: (_: string, value: string) => { saved = value } }
    const load = () => loadWorldDecor(storage)[WORLD_HOME_ID]['living-room']!
    const before = load()
    expect(itemAppearance(before, 'fireplace')).toEqual(fireplace)
    const piece = ROOM_CATALOG['living-room'].find(item => item.id === 'fireplace')!
    const tiled = editDecorItem(before, piece, { design: 'moss-tile' })
    const stored = editDecorItem(tiled, piece, { removed: true })
    saveRoomDecor(storage, WORLD_HOME_ID, 'living-room', editDecorItem(stored, piece, { removed: undefined }))
    const after = load()
    expect(itemAppearance(after, 'fireplace')).toEqual({ ...fireplace, design: 'moss-tile' })
    for (const id of ['mantel-mirror', 'mantel-photo', 'mantel-ornaments', 'radio']) {
      expect(isItemRemoved(stored, id)).toBe(true)
      expect(isItemRemoved(after, id)).toBe(false)
      expect(itemOffset(after, id)).toEqual(itemOffset(before, id))
      expect(itemScale(after, id)).toBe(fireplace.scale)
      expect(itemScale(after, id, 'y')).toBe(fireplace.scaleY)
    }
    expect(anchorOffset(after, 'fireplace', 1320, 361)).toEqual(anchorOffset(before, 'fireplace', 1320, 361))
  })
})

describe('World room decoration', () => {
  it('keeps the default furnishings unique to the rooms they came with', () => {
    for (const room of DECORATABLE_ROOMS) {
      const willowIds = roomCatalog(WILLOW_HOME_ID, room).map(piece => piece.id)
      expect(willowIds).toHaveLength(6)
      expect(ROOM_CATALOG[room].every(piece => !willowIds.includes(piece.id))).toBe(true)
    }
  })

  it('keeps Willow wall finishes and a previously cleared layout when upgrading its rooms', () => {
    let saved = JSON.stringify({ [WILLOW_HOME_ID]: { 'living-room': {
      paint: 'rose', wallpaper: 'dots', floor: 'cork', items: Object.fromEntries(ROOM_CATALOG['living-room'].map(piece =>
        [piece.id, { x: 0, y: 0, design: 'original', removed: true }])),
    } } })
    const storage = { getItem: () => saved, setItem: (_: string, value: string) => { saved = value } }
    const room = loadWorldDecor(storage)[WILLOW_HOME_ID]['living-room']!
    expect(room).toMatchObject({ paint: 'rose', wallpaper: 'dots', floor: 'cork' })
    expect(roomCatalog(WILLOW_HOME_ID, 'living-room').every(piece => isItemRemoved(room, piece.id))).toBe(true)
    const seedBench = roomCatalog(WILLOW_HOME_ID, 'living-room')[0]
    saveRoomDecor(storage, WILLOW_HOME_ID, 'living-room', editDecorItem(room, seedBench, { x: 42, y: 21, design: 'alternate', removed: undefined }))
    expect(itemAppearance(loadWorldDecor(storage)[WILLOW_HOME_ID]['living-room'], seedBench.id)).toEqual({ x: 42, y: 21, design: 'alternate' })
  })

  it('saves each home and room independently without changing existing Home storage', () => {
    const data = new Map([['capy-and-co:v1', 'original game']])
    const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value) } }
    const living = { ...ORIGINAL_DECOR, paint: 'sage', floor: 'cork', wallpaper: 'dots' } as const
    const bedroom = swapFurniture('bedroom', { ...ORIGINAL_DECOR, paint: 'rose' })
    saveRoomDecor(storage, WORLD_HOME_ID, 'living-room', living)
    saveRoomDecor(storage, WORLD_HOME_ID, 'bedroom', bedroom)
    saveRoomDecor(storage, 'another-home', 'living-room', ORIGINAL_DECOR)
    expect(loadWorldDecor(storage)).toEqual({
      [WORLD_HOME_ID]: { 'living-room': living, bedroom }, 'another-home': { 'living-room': ORIGINAL_DECOR },
    })
    expect(data.get('capy-and-co:v1')).toBe('original game')
    expect(data.has(WORLD_DECOR_KEY)).toBe(true)
  })

  it('keeps pieces apart when swapping near a wall', () => {
    const room = 'living-room'
    const [bookcase, sofa] = FURNITURE[room]
    const layout = { ...ORIGINAL_DECOR, furniture: { bookcase: 147, sofa: 451 } }
    const swapped = moveFurniture(room, layout, sofa, 147)
    expect(furnitureX(swapped, sofa)).toBeLessThan(furnitureX(swapped, bookcase))
    expect(furnitureX(swapped, bookcase) - furnitureX(swapped, sofa)).toBeGreaterThanOrEqual((bookcase.width + sofa.width) / 2)
  })

  it('keeps old finish choices and moved furniture when saving a new design in the same room', () => {
    let saved = JSON.stringify({ [WORLD_HOME_ID]: { 'living-room': {
      paint: 'rose', wallpaper: 'dots', floor: 'lilac', furniture: { sofa: 757, bookcase: 192 },
    } } })
    const storage = { getItem: () => saved, setItem: (_: string, text: string) => { saved = text } }
    const original = loadWorldDecor(storage)[WORLD_HOME_ID]['living-room']!
    expect(itemOffset(original, 'sofa')).toEqual({ x: -153, y: 0 })
    const piece = ROOM_CATALOG['living-room'].find(item => item.id === 'sofa')!
    saveRoomDecor(storage, WORLD_HOME_ID, 'living-room', editDecorItem(original, piece, { design: 'alternate' }))
    const reloaded = loadWorldDecor(storage)[WORLD_HOME_ID]['living-room']!
    expect(reloaded).toMatchObject({ paint: 'rose', wallpaper: 'dots', floor: 'lilac', furniture: { bookcase: 192 } })
    expect(itemAppearance(reloaded, 'sofa')).toEqual({ x: -153, y: 0, design: 'alternate' })
    expect(itemOffset(reloaded, 'sofa-cushions')).toEqual({ x: -153, y: 0 })
    const teal = editDecorItem(reloaded, piece, { design: 'teal-corduroy' })
    saveRoomDecor(storage, WORLD_HOME_ID, 'living-room', teal)
    const restored = loadWorldDecor(storage)[WORLD_HOME_ID]['living-room']!
    expect(itemAppearance(restored, 'sofa')).toEqual({ x: -153, y: 0, design: 'teal-corduroy' })
    expect(itemOffset(restored, 'sofa-cushions')).toEqual({ x: -153, y: 0 })
  })

  it('keeps the cushion lift points and throw on the resized corduroy sofa unless separately placed', () => {
    const sofa = ROOM_CATALOG['living-room'].find(item => item.id === 'sofa')!
    const cushions = ROOM_CATALOG['living-room'].find(item => item.id === 'sofa-cushions')!
    const layout = editDecorItem(ORIGINAL_DECOR, sofa, { x: -85, y: 23, scale: 1.25, scaleY: .8, design: 'teal-corduroy' })
    const hidden = editDecorItem(layout, sofa, { removed: true })
    expect(isItemRemoved(hidden, cushions.id)).toBe(true)
    const restored = placeDecorItem(hidden, sofa, { x: -50, y: 12 })
    expect(isItemRemoved(restored, cushions.id)).toBe(false)
    for (const [x, y] of [[822, 318], [884, 330], [992, 322], [1030, 316]]) {
      const shift = anchorOffset(restored, cushions.id, x, y)
      const parent = anchorOffset(restored, sofa.id, x, y)
      expect(shift.x).toBeCloseTo(parent.x)
      expect(shift.y).toBeCloseTo(parent.y)
    }
    const detached = placeDecorItem(restored, cushions, { x: 60, y: -30 })
    const switched = editDecorItem(detached, sofa, { design: 'original', x: 25 })
    expect(itemOffset(switched, cushions.id)).toEqual({ x: 60, y: -30 })
    expect(itemScale(switched, cushions.id)).toBe(1.25)
    expect(itemScale(switched, cushions.id, 'y')).toBe(.8)
  })

  it('lets plants sit on tables and pictures overlap windows, including after a reload', () => {
    const lamp = ROOM_CATALOG['living-room'].find(item => item.id === 'floor')!
    expect(clampItem(lamp, { x: -3000, y: -3000 })).toEqual({ x: -326, y: -279 })
    const plant = addExtraDecor(ORIGINAL_DECOR, 'plant', 'original')!
    const tabletop = placeDecorItem(plant.decor, extraDecorPiece('plant', plant.id), { x: 1073, y: -108 })
    const picture = addExtraDecor(tabletop, 'picture', 'alternate')!
    const frame = extraDecorPiece('picture', picture.id)
    const moved = placeDecorItem(picture.decor, frame, { x: 470, y: 82 })
    const storage = { getItem: () => JSON.stringify({ [WORLD_HOME_ID]: { 'living-room': moved } }), setItem: () => {} }
    const reloaded = loadWorldDecor(storage)[WORLD_HOME_ID]['living-room']!
    expect(reloaded.extras?.map(extra => extra.appearance)).toEqual([
      { x: 1073, y: -108, design: 'original' },
      { x: 470, y: 82, design: 'alternate' },
    ])
    expect(editDecorItem(reloaded, frame, { removed: true }).extras?.map(extra => extra.id)).toEqual([plant.id])
    expect(itemAppearance(editDecorItem(ORIGINAL_DECOR, lamp, { removed: true }), 'floor').removed).toBe(true)
  })

  it('lets an accessory be placed on its own while its original furnishing is stored', () => {
    const room = ROOM_CATALOG['living-room']
    const table = room.find(item => item.id === 'side-table')!
    const lamp = room.find(item => item.id === 'side-table-lamp')!
    const moved = placeDecorItem(ORIGINAL_DECOR, table, { x: -150, y: 50 })
    expect(itemOffset(moved, lamp.id)).toEqual({ x: -150, y: 50 })
    const stored = editDecorItem(moved, table, { removed: true })
    expect(isItemRemoved(stored, lamp.id)).toBe(true)
    const placed = placeDecorItem(stored, lamp, { x: -480, y: -54 })
    const storage = { getItem: () => JSON.stringify({ [WORLD_HOME_ID]: { 'living-room': placed } }), setItem: () => {} }
    const reloaded = loadWorldDecor(storage)[WORLD_HOME_ID]['living-room']!
    expect(isItemRemoved(reloaded, lamp.id)).toBe(false)
    expect(itemOffset(reloaded, lamp.id)).toEqual({ x: -480, y: -54 })
  })

  it('clears all rooms in just one home while retaining finishes and starter furnishings for placement', () => {
    const lamp = ROOM_CATALOG['living-room'].find(item => item.id === 'floor')!
    const setAside = addExtraDecor({ ...ORIGINAL_DECOR, paint: 'sky', wallpaper: 'flowers', floor: 'cork' },
      'bed', 'alternate', { x: 95, y: 60 })!
    const other = { 'living-room': ORIGINAL_DECOR }
    let text = ''
    const storage = { getItem: () => text, setItem: (_: string, value: string) => { text = value } }
    const cleared = clearHomeDecor({ [WORLD_HOME_ID]: { 'living-room': setAside.decor }, other }, WORLD_HOME_ID)
    writeWorldDecor(storage, cleared)
    const reloaded = loadWorldDecor(storage)
    expect(reloaded.other).toEqual(other)
    const empty = reloaded[WORLD_HOME_ID]
    for (const room of DECORATABLE_ROOMS) {
      expect(ROOM_CATALOG[room].every(piece => isItemRemoved(empty[room], piece.id))).toBe(true)
      expect(empty[room]?.extras ?? []).toEqual([])
    }
    expect(empty['living-room']).toMatchObject({ paint: 'sky', wallpaper: 'flowers', floor: 'cork' })
    const restored = editDecorItem(empty['living-room']!, lamp, { x: 521, y: 58, removed: undefined })
    expect(itemOffset(restored, 'floor')).toEqual({ x: 521, y: 58 })
    expect(isItemRemoved(restored, 'floor')).toBe(false)
  })

  it('shares both starter sets and reloads an unlocked pack placed in both cottages', () => {
    const data = new Map<string, string>()
    const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value) } }
    expect(loadDecorInventory(storage)).toEqual(STARTER_DECOR)
    expect(loadDecorInventory(storage)).toEqual(expect.arrayContaining(['bed', 'cushion', 'bunting', 'terrarium']))
    grantDecorItems(storage, GARDEN_DECOR)
    grantDecorItems(storage, GARDEN_DECOR)
    expect(loadDecorInventory(storage)).toEqual([...STARTER_DECOR, ...GARDEN_DECOR])
    expect(new Set(loadDecorInventory(storage))).toEqual(new Set(Object.keys(EXTRA_CATALOG)))
    for (const [home, room] of [[WORLD_HOME_ID, 'bedroom'], [WILLOW_HOME_ID, 'kitchen']] as const) {
      const placed = addExtraDecor(ORIGINAL_DECOR, 'fern', 'alternate', { x: 600, y: 35 })!
      saveRoomDecor(storage, home, room, placed.decor)
    }
    const saved = loadWorldDecor(storage)
    const bedroom = saved[WORLD_HOME_ID].bedroom
    const kitchen = saved[WILLOW_HOME_ID].kitchen
    expect(bedroom?.extras).toEqual(kitchen?.extras)
    expect(bedroom?.extras?.[0]).toMatchObject({ kind: 'fern', appearance: { x: 600, y: 35, design: 'alternate' } })
  })

  it('defines two designs per catalog type and ignores salon decor data or writes', () => {
    const types = new Set(Object.values(ROOM_CATALOG).flat().map(item => item.kind))
    expect(types).toEqual(new Set(Object.keys(DECOR_TYPES)))
    expect(DECOR_DESIGNS).toEqual(['original', 'alternate'])
    const stored = JSON.stringify({ [WORLD_HOME_ID]: { salon: { paint: 'rose' }, backyard: { wallpaper: 'flowers' } } })
    let writes = 0
    const storage = { getItem: () => stored, setItem: () => { writes++ } }
    expect(loadWorldDecor(storage)).toEqual({ [WORLD_HOME_ID]: {} })
    saveRoomDecor(storage, WORLD_HOME_ID, 'salon' as DecoratableRoom, ORIGINAL_DECOR)
    expect(writes).toBe(0)
  })
})

describe('catalog quantities and sizes', () => {
  it('allows twenty per catalog entry, including each original, in each cottage', () => {
    expect(MAX_PER_ITEM).toBe(20)
    for (const home of [WILLOW_HOME_ID, WORLD_HOME_ID]) {
      for (const room of DECORATABLE_ROOMS) {
        for (const source of roomCatalog(home, room)) {
          let layout: RoomDecor = ORIGINAL_DECOR
          for (let i = 1; i < 20; i++) {
            layout = addDecorCopy(layout, source, { x: i, y: 0 })!.decor
          }
          expect(decorCount(layout, source)).toBe(20)
          expect(addDecorCopy(layout, source, { x: 0, y: 0 })).toBeNull()
          const removed = editDecorItem(layout, copiedPieces(layout)[5], { removed: true })
          const back = addDecorCopy(removed, source, { x: 10, y: 30 })!.decor
          expect(new Set(copiedPieces(back).map(piece => piece.id)).size).toBe(19)
        }
      }
    }
  })

  it('moves shelf props and fitted details around the same center as the parent', () => {
    const hutch = ROOM_CATALOG.kitchen.find(piece => piece.id === 'kitchen-hutch')!
    const moved = placeDecorItem(ORIGINAL_DECOR, hutch, { x: 80, y: -15 })
    const small = resizeDecorItem(moved, hutch, .5)
    expect(anchorOffset(small, hutch.id, 91, 198)).toEqual({ x: 102.25, y: 21.5 })
    expect(anchorOffset(small, 'hutch-herbs', 155, 97)).toEqual(anchorOffset(small, hutch.id, 155, 97))
    const plant = ROOM_CATALOG.kitchen.find(piece => piece.id === 'hutch-herbs')!
    const detached = placeDecorItem(small, plant, { x: 120, y: 90 })
    expect(itemScale(resizeDecorItem(detached, hutch, 2), plant.id)).toBe(.5)
    expect(itemOffset(detached, plant.id)).toEqual({ x: 120, y: 90 })
  })

  it('allows separate quantities for each inventory entry', () => {
    let layout: RoomDecor = ORIGINAL_DECOR
    for (const kind of [...STARTER_DECOR, ...GARDEN_DECOR]) {
      for (let i = 0; i < 20; i++) layout = addExtraDecor(layout, kind, 'original')!.decor
      expect(addExtraDecor(layout, kind, 'original')).toBeNull()
    }
    expect(layout.extras).toHaveLength(Object.keys(EXTRA_CATALOG).length * 20)
  })

  it('persists separate transforms, sanitizes invalid copies and drops all copies on clear', () => {
    const sofa = ROOM_CATALOG['living-room'].find(piece => piece.id === 'sofa')!
    let layout = resizeDecorItem(ORIGINAL_DECOR, sofa, .6)
    expect(itemScale(layout, 'sofa-cushions')).toBe(.6)
    layout = addDecorCopy(layout, sofa, { x: 50, y: -12 })!.decor
    const copy = copiedPieces(layout)[0]
    layout = resizeDecorItem(layout, copy, 1.7)
    const plant = addExtraDecor(layout, 'plant', 'original')!
    layout = resizeDecorItem(plant.decor, extraDecorPiece('plant', plant.id), .8)
    let raw = ''
    const storage = { getItem: () => raw, setItem: (_: string, value: string) => { raw = value } }
    saveRoomDecor(storage, WORLD_HOME_ID, 'living-room', { ...layout, items: { ...layout.items,
      'copy-willow-easel-1': { x: 8, y: 3, design: 'original' }, 'copy-fridge-2': { x: 8, y: 3, design: 'alternate' } } })
    const saved = loadWorldDecor(storage)
    const room = saved[WORLD_HOME_ID]['living-room']!
    expect(copiedPieces(room)).toEqual([copy])
    expect(itemAppearance(room, copy.id)).toMatchObject({ scale: 1.7, x: 50, y: -12 })
    expect(itemScale(room, 'sofa')).toBe(.6)
    expect(itemScale(room, plant.id)).toBe(.8)
    const empty = clearHomeDecor(saved, WORLD_HOME_ID)[WORLD_HOME_ID]['living-room']!
    expect(copiedPieces(empty)).toEqual([])
    expect(empty.extras).toEqual([])
  })
})

describe('decor resize handles', () => {
  const sofa = ROOM_CATALOG['living-room'].find(piece => piece.id === 'sofa')!
  const [x, y, width, height] = sofa.box

  it('keeps the opposite edge still and ignores motion along a side handle', () => {
    const wide = dragDecorHandle(ORIGINAL_DECOR, sofa, [1, 0], 86, 125)
    expect(itemScale(wide, sofa.id)).toBe(1.25)
    expect(itemScale(wide, sofa.id, 'y')).toBe(1)
    expect(itemOffset(wide, sofa.id)).toEqual({ x: 43, y: 0 })
    expect(anchorOffset(wide, sofa.id, x, y)).toEqual({ x: 0, y: 0 })
    expect(itemScale(wide, 'sofa-cushions')).toBe(1.25)
    expect(itemScale(wide, 'sofa-cushions', 'y')).toBe(1)
    expect(anchorOffset(wide, 'sofa-cushions', 800, 308)).toEqual(anchorOffset(wide, sofa.id, 800, 308))
    const tall = dragDecorHandle(wide, sofa, [0, -1], 30, -62)
    expect(itemScale(tall, sofa.id)).toBe(1.25)
    expect(itemScale(tall, sofa.id, 'y')).toBe(1.4)
    expect(anchorOffset(tall, sofa.id, x, y + height).y).toBeCloseTo(0)
  })

  it('keeps all four opposite corners fixed, including when a dimension reaches its limit', () => {
    for (const sx of [-1, 1] as const) {
      for (const sy of [-1, 1] as const) {
        const corner = dragDecorHandle(ORIGINAL_DECOR, sofa, [sx, sy], sx * 2000, -sy * 62)
        expect(itemScale(corner, sofa.id)).toBe(2)
        expect(itemScale(corner, sofa.id, 'y')).toBe(.6)
        const fixed = anchorOffset(corner, sofa.id, sx === 1 ? x : x + width, sy === 1 ? y : y + height)
        expect(fixed.x).toBeCloseTo(0)
        expect(fixed.y).toBeCloseTo(0)
      }
    }
  })

  it('preserves old uniform sizes, copied dimensions and independent stretched extras on reload', () => {
    let raw = JSON.stringify({ [WORLD_HOME_ID]: { 'living-room': { items: { sofa: { scale: .8, x: 11, y: 25 } } } } })
    const storage = { getItem: () => raw, setItem: (_: string, value: string) => { raw = value } }
    const old = loadWorldDecor(storage)[WORLD_HOME_ID]['living-room']!
    expect(itemScale(old, sofa.id, 'y')).toBe(.8)
    const resized = dragDecorHandle(old, sofa, [1, 0], 86, 0)
    const copy = addDecorCopy(resized, sofa, { x: -30, y: -80 })!
    const plant = addExtraDecor(copy.decor, 'plant', 'original')!
    const piece = extraDecorPiece('plant', plant.id)
    const tall = dragDecorHandle(plant.decor, piece, [0, 1], 0, 107)
    const moved = placeDecorItem(tall, piece, { x: 700, y: -100 })
    saveRoomDecor(storage, WORLD_HOME_ID, 'living-room', moved)
    const saved = loadWorldDecor(storage)[WORLD_HOME_ID]['living-room']!
    expect(itemScale(saved, copy.id)).toBe(1.05)
    expect(itemScale(saved, copy.id, 'y')).toBe(.8)
    expect(itemScale(saved, plant.id)).toBe(1)
    expect(itemScale(saved, plant.id, 'y')).toBe(2)
    expect(itemOffset(saved, plant.id)).toEqual({ x: 700, y: -100 })
    const reset = resizeDecorItem(saved, piece, 1)
    expect(itemScale(reset, plant.id, 'y')).toBe(1)
    expect(itemScale(reset, sofa.id, 'y')).toBe(.8)
  })
})
