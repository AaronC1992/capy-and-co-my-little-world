import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { addDecorCopy, copiedPieces, copySource, decorCatalog, decorCount, dragDecorHandle, itemScale, MAX_PER_ITEM, MIN_SCALE, MAX_SCALE, resizeDecorItem, addExtraDecor, clampItem, editDecorItem, extraDecorPiece, EXTRA_CATALOG, FLOORS, FURNITURE, GARDEN_DECOR, isItemRemoved, itemAppearance, itemOffset, PAINTS, placeDecorItem, roomCatalog, swapFurniture, wallDesign, WALLPAPERS, WILLOW_HOME_ID } from '../game/worldDecor'
import type { CatalogEntry, DecoratableRoom, DecorDesign, DecorItem, ExtraKind, ResizeDirection, RoomDecor } from '../game/worldDecor'
import type { OutsideConditions } from '../game/weather'
import { Icon } from './Icon'
import { FLOOR_COLORS, PAINT_COLORS } from './RoomFinishes'
import { revealInRoom, RoomView, roomViewOf, trackRoomEdge } from './RoomView'
import { SalonRoom } from './SalonRoom'
import { useTouchTap } from './useTouchTap'
import { DecorThumbnail } from './DecorArtwork'
import { WillowRoomArt } from './WillowCottage'

type FinishField = 'paint' | 'wallpaper' | 'floor'
type Point = { x: number; y: number }
interface Drag {
  piece: DecorItem
  handle?: ResizeDirection
  id: number
  client: Point
  latest: Point
  start: Point
  scale: number
  view: HTMLElement
  scroll: number
  stopEdge?: () => void
}
type Placement = CatalogEntry & { copy: boolean; position: Point; direct?: boolean }
type PlacementDrag = { start: Point; client: Point; stop?: () => void }
const HANDLES = [
  ['top left', -1, -1], ['top', 0, -1], ['top right', 1, -1],
  ['left', -1, 0], ['right', 1, 0],
  ['bottom left', -1, 1], ['bottom', 0, 1], ['bottom right', 1, 1],
] as const

function inside(box: DOMRect, point: Point) {
  return point.x >= box.left && point.x <= box.right && point.y >= box.top && point.y <= box.bottom
}

const NUDGES: Record<string, [number, number]> = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }
function FinishPicker<T extends FinishField>({ label, options, value, color, onPick }: {
  label: string; options: Record<RoomDecor[T], string>; value: RoomDecor[T]; color?: string; onPick: (value: RoomDecor[T]) => void
}) {
  const id = useId()
  return <div className="decor-picker"><label htmlFor={id}>{label}</label>
    <span className="decor-select">
      {color && <i aria-hidden="true" style={{ background: color }} />}
      <select id={id} value={value} onChange={event => onPick(event.target.value as RoomDecor[T])}>
        {Object.entries(options).map(([id, name]) => <option key={id} value={id}>{String(name)}</option>)}
      </select>
    </span>
  </div>
}

export function DecorateRoom({ room, homeId, decor, outside, inventory, onChange, onClearHouse, onUndoClear, onClaimGarden }: {
  room: DecoratableRoom; homeId: string; decor: RoomDecor; outside: OutsideConditions; inventory: readonly ExtraKind[]
  onChange: (decor: RoomDecor) => void; onClearHouse: () => void; onUndoClear?: () => void; onClaimGarden: () => void
}) {
  const originals = roomCatalog(homeId, room)
  const pieces = [...originals, ...copiedPieces(decor), ...(decor.extras ?? []).map(({ id, kind }) => extraDecorPiece(kind, id))]
  const catalog = useMemo(() => decorCatalog(homeId, room, inventory), [homeId, room, inventory])
  const [selectedId, setSelected] = useState<string | null>(null)
  const [preview, setPreview] = useState<RoomDecor | null>(null)
  const [placement, setPlacement] = useState<Placement | null>(null)
  const [catalogOpen, setCatalogOpen] = useState(true)
  const catalogId = useId()
  const [confirmClear, setConfirmClear] = useState(false)
  const [message, setMessage] = useState('')
  const scene = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const ghost = useRef<HTMLDivElement>(null)
  const placeTarget = useRef<HTMLButtonElement>(null)
  const drag = useRef<Drag | null>(null)
  const suppressClick = useRef(false)
  const placementDrag = useRef<PlacementDrag | null>(null)
  useEffect(() => () => {
    drag.current?.stopEdge?.()
    stopPlacing()
  }, [])
  const visible = pieces.filter(piece => !isItemRemoved(decor, piece.id))
  const selected = pieces.find(piece => piece.id === selectedId)
  const selectedKind = decor.extras?.find(extra => extra.id === selectedId)?.kind
  const sourceId = selectedKind ? EXTRA_CATALOG[selectedKind].id : selectedId && (copySource(selectedId) ?? selectedId)
  const selectedDesign = selected && itemAppearance(decor, selected.id).design
  const selectedEntry = catalog.find(entry => entry.piece.id === sourceId && entry.design === selectedDesign)
  const sourceEntry = selectedEntry ?? catalog.find(entry => entry.piece.id === sourceId)
  const selectedSource = sourceEntry?.piece
  const offset = (layout: RoomDecor, piece: DecorItem) => itemOffset(layout, piece.id)
  const wallOption = selectedSource && wallDesign(selectedSource.id)
  const selectedCount = selected ? decorCount(decor, selected, selectedKind) : 0
  const liveDecor = preview ?? decor
  // Moving a catalog preview should only redraw the preview, not the whole illustrated room.
  const artwork = useMemo(() => homeId === WILLOW_HOME_ID
    ? <WillowRoomArt room={room} outside={outside} decor={liveDecor} />
    : <SalonRoom room={room} outside={outside} decor={liveDecor} preview />, [homeId, room, outside, liveDecor])
  const widthScale = selected ? itemScale(liveDecor, selected.id) : 1
  const heightScale = selected ? itemScale(liveDecor, selected.id, 'y') : 1
  const scale = Math.max(widthScale, heightScale)
  const smallest = Math.min(widthScale, heightScale)
  const widthLabel = Math.round(widthScale * 100) + '%'
  const heightLabel = Math.round(heightScale * 100) + '%'
  const placed = selected && !isItemRemoved(decor, selected.id)
  const toggleCatalog = useTouchTap(() => {
    suppressClick.current = true
    stopPlacing()
    setPlacement(null)
    setCatalogOpen(open => !open)
  })
  const addAnother = useTouchTap(() => {
    if (sourceEntry && selectedDesign && selectedCount < MAX_PER_ITEM) {
      chooseCatalogItem({ ...sourceEntry, design: selectedDesign }, true)
    }
  })
  const shrink = useTouchTap(() => resize(scale - .1))
  const enlarge = useTouchTap(() => resize(scale + .1))
  const swap = useTouchTap(() => {
    onChange(swapFurniture(room, decor))
    setMessage('Furniture swapped.')
  })
  const remove = useTouchTap(() => {
    if (!selected) return
    suppressClick.current = true
    onChange(editDecorItem(decor, selected, { removed: true }))
    setSelected(null)
    setMessage(`${selected.label} put away.`)
  })

  function select(piece: DecorItem) {
    setPlacement(null)
    setSelected(piece.id)
    setMessage('Drag a corner or side to resize.')
  }

  function start(event: PointerEvent<HTMLButtonElement>, piece: DecorItem, handle?: ResizeDirection) {
    const view = roomViewOf(event.currentTarget)
    if (!scene.current || !view || !event.isPrimary || event.button !== 0 || drag.current || placementDrag.current) return
    select(piece)
    const client = { x: event.clientX, y: event.clientY }
    const current: Drag = {
      piece, handle, id: event.pointerId, client, latest: client, start: offset(decor, piece),
      scale: 1520 / scene.current.getBoundingClientRect().width, view, scroll: view.scrollLeft,
    }
    drag.current = current
    event.currentTarget.setPointerCapture(event.pointerId)
    if (!handle || handle[0]) {
      current.stopEdge = trackRoomEdge(view, () => drag.current === current ? { start: client, client: current.latest } : null,
        () => previewDrag(current))
    }
  }

  function dragLayout(drag: Drag) {
    const x = drag.latest.x - drag.client.x + drag.view.scrollLeft - drag.scroll
    const y = drag.latest.y - drag.client.y
    if (Math.hypot(x, y) < (drag.handle ? 3 : 7)) return null
    if (drag.handle) return dragDecorHandle(decor, drag.piece, drag.handle, x * drag.scale, y * drag.scale)
    return placeDecorItem(decor, drag.piece, { x: drag.start.x + x * drag.scale, y: drag.start.y + y * drag.scale })
  }

  function previewDrag(drag: Drag) {
    setPreview(dragLayout(drag))
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const current = drag.current
    if (!current || event.pointerId !== current.id) return
    current.latest = { x: event.clientX, y: event.clientY }
    previewDrag(current)
  }

  function finish(event: PointerEvent<HTMLButtonElement>, commit: boolean) {
    const current = drag.current
    if (!current || event.pointerId !== current.id) return
    drag.current = null
    current.stopEdge?.()
    setPreview(null)
    current.latest = { x: event.clientX, y: event.clientY }
    const next = commit ? dragLayout(current) : null
    if (next && next !== decor) {
      suppressClick.current = true
      onChange(next)
      setMessage(current.piece.label + (current.handle ? ' resized.' : ' moved.'))
    }
  }

  function place(piece: DecorItem, position: Point) {
    const previous = offset(decor, piece)
    const next = clampItem(piece, position)
    if (next.x === previous.x && next.y === previous.y) return
    onChange(placeDecorItem(decor, piece, next))
    setMessage(`${piece.label} moved.`)
  }

  function nudge(piece: DecorItem, x: number, y: number) {
    const current = offset(decor, piece)
    place(piece, { x: current.x + x, y: current.y + y })
  }

  function chooseCatalogItem(entry: CatalogEntry, another = false) {
    suppressClick.current = true
    const { piece, extra, design } = entry
    const copy = !extra && !isItemRemoved(decor, piece.id)
    if (copy && !another && itemAppearance(decor, piece.id).design === design) {
      select(piece)
      // A placed item may be on screen but hidden under the catalog. Leave room for its grips.
      requestAnimationFrame(() => {
        const view = roomViewOf(scene.current)
        const outline = scene.current?.querySelector('.decor-outline')?.getBoundingClientRect()
        const shelf = panel.current?.getBoundingClientRect()
        if (!view || !outline || !shelf) return
        const frame = view.getBoundingClientRect()
        const right = outline.bottom > shelf.top && outline.top < shelf.bottom ? shelf.left : frame.right
        if (outline.right > right - 26 || outline.left < frame.left + 26) {
          view.scrollLeft += (outline.left + outline.right - frame.left - right) / 2
        }
      })
      return
    }
    if (decorCount(decor, piece, extra) >= MAX_PER_ITEM) {
      setMessage(`All ${MAX_PER_ITEM} are here! Put one away to add another.`)
      return
    }
    const view = roomViewOf(scene.current)?.getBoundingClientRect()
    const position = (extra || copy) && view ? atPointer(piece, view.left + view.width / 2,
      view.top + view.height * (piece.surface === 'floor' ? .66 : .32))
      : clampItem(piece, offset(decor, piece))
    setPlacement({ ...entry, copy, position })
    setCatalogOpen(false)
    requestAnimationFrame(() => {
      placeTarget.current?.focus({ preventScroll: true })
      revealInRoom(ghost.current)
    })
  }

  function atPointer(piece: DecorItem, clientX: number, clientY: number) {
    const bounds = scene.current!.getBoundingClientRect()
    const [x, y, width, height] = piece.box
    return clampItem(piece, {
      x: (clientX - bounds.left) / bounds.width * 1520 - width / 2 - x,
      y: (clientY - bounds.top) / bounds.height * 520 - height / 2 - y,
    })
  }

  function placeFromCatalog(target: Placement, position = target.position) {
    if (target.extra || target.copy) {
      const added = target.extra ? addExtraDecor(decor, target.extra, target.design, position)
        : addDecorCopy(decor, target.piece, position, target.design)
      if (!added) return
      onChange(added.decor)
      setSelected(added.id)
    } else {
      onChange(placeDecorItem(decor, target.piece, position, target.design))
      setSelected(target.piece.id)
    }
    setPlacement(null)
    setCatalogOpen(true)
    setMessage(`${target.label} placed.`)
  }

  function cancelPlacement() {
    stopPlacing()
    setPlacement(null)
    setCatalogOpen(true)
  }

  function boxStyle(piece: DecorItem, offset: Point) {
    const [x, y, width, height] = piece.box
    const scaleX = itemScale(liveDecor, piece.id)
    const scaleY = itemScale(liveDecor, piece.id, 'y')
    return { left: `${(x + width / 2 + offset.x) / 15.2}%`, top: `${(y + height / 2 + offset.y) / 5.2}%`,
      width: `${width * scaleX / 15.2}%`, height: `${height * scaleY / 5.2}%` }
  }

  function resize(value: number) {
    if (!selected) return
    const factor = Math.max(MIN_SCALE / smallest, Math.min(MAX_SCALE / scale, value / scale))
    onChange(resizeDecorItem(decor, selected, widthScale * factor, heightScale * factor))
  }

  function beginCatalogDrag(entry: CatalogEntry, start: Point): CatalogDrag | null {
    const view = roomViewOf(scene.current)
    const bounds = panel.current?.getBoundingClientRect()
    if (!view || !bounds || drag.current || placementDrag.current) return null
    const { piece, extra } = entry
    const copy = !extra && !isItemRemoved(decor, piece.id)
    if (decorCount(decor, piece, extra) >= MAX_PER_ITEM) {
      setMessage(`All ${MAX_PER_ITEM} are here! Put one away to add another.`)
      return null
    }
    const current: PlacementDrag = { start, client: start }
    placementDrag.current = current
    const target = (point: Point) => ({
      ...entry, copy, direct: true, position: atPointer(piece, point.x, point.y),
    })
    const canDrop = (point: Point) => !inside(bounds, point) && inside(view.getBoundingClientRect(), point)
    function update(point: Point) {
      if (placementDrag.current !== current) return
      current.client = point
      setPlacement(target(point))
    }
    current.stop = trackRoomEdge(view, () => placementDrag.current === current ? current : null,
      () => update(current.client), canDrop)
    return {
      move: update,
      finish(point) {
        if (placementDrag.current !== current) return
        stopPlacing()
        suppressClick.current = true
        if (point && canDrop(point)) placeFromCatalog(target(point))
        else setPlacement(null)
      },
    }
  }

  function aim(event: PointerEvent<HTMLButtonElement>) {
    if (!placement || !event.isPrimary) return
    if (placementDrag.current) placementDrag.current.client = { x: event.clientX, y: event.clientY }
    setPlacement({ ...placement, position: atPointer(placement.piece, event.clientX, event.clientY) })
  }

  function stopPlacing() {
    placementDrag.current?.stop?.()
    placementDrag.current = null
  }

  function beginPlacement(event: PointerEvent<HTMLButtonElement>) {
    const view = roomViewOf(event.currentTarget)
    if (!placement || !view || !event.isPrimary || event.button !== 0) return
    const start = { x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
    placementDrag.current = { start, client: start }
    placementDrag.current.stop = trackRoomEdge(view, () => placementDrag.current, () => {
      const point = placementDrag.current?.client
      if (point) setPlacement({ ...placement, position: atPointer(placement.piece, point.x, point.y) })
    })
    aim(event)
  }

  const canSwap = selected && homeId !== WILLOW_HOME_ID && FURNITURE[room].some(piece => piece.id === selected.id)
    && FURNITURE[room].every(piece => !isItemRemoved(decor, piece.id))
  return <section className="world-decor" aria-label="Decorate room"
    onKeyDownCapture={event => {
      if (event.key !== 'Escape') return
      if (drag.current) {
        drag.current.stopEdge?.()
        drag.current = null
        setPreview(null)
      } else if (placement) {
        cancelPlacement()
      } else setSelected(null)
      event.stopPropagation()
    }}
    onPointerDownCapture={() => { suppressClick.current = false }}
    onClickCapture={event => {
      // Act on touch release even when a drag swallowed the next native click.
      // Discard any follow-up click on the control that just appeared under the finger.
      if (event.detail && suppressClick.current) {
        event.preventDefault()
        event.stopPropagation()
      }
    }}>
    <RoomView room={room} scenery={<div ref={scene} className="decor-scene">
      {artwork}
      {visible.map(piece => <button key={piece.id} type="button" className="decor-piece" data-item={piece.id} aria-label={`Select ${piece.label.toLowerCase()}`}
          aria-pressed={selected?.id === piece.id} style={boxStyle(piece, offset(liveDecor, piece))}
          onClick={() => select(piece)} onPointerDown={event => start(event, piece)} onPointerMove={move}
          onPointerUp={event => finish(event, true)} onPointerCancel={event => finish(event, false)} onLostPointerCapture={event => finish(event, false)}
          onKeyDown={event => {
            const step = NUDGES[event.key]
            if (step) { event.preventDefault(); nudge(piece, ...step) }
          }} />)}
      {selected && placed && !placement && <div className="decor-outline" style={boxStyle(selected, offset(liveDecor, selected))}>
        {HANDLES.map(([side, x, y]) => <button key={side} type="button" className="decor-handle"
          aria-label={'Resize ' + selected.label.toLowerCase() + ' ' + side}
          data-handle={side} data-direction={x && y ? (x === y ? 'nwse' : 'nesw') : x ? 'ew' : 'ns'}
          style={{ left: (x + 1) * 50 + '%', top: (y + 1) * 50 + '%' }}
          onPointerDown={event => start(event, selected, [x, y])} onPointerMove={move}
          onPointerUp={event => finish(event, true)} onPointerCancel={event => finish(event, false)}
          onLostPointerCapture={event => finish(event, false)}
          onKeyDown={event => {
            const step = NUDGES[event.key]
            if (!step) return
            event.preventDefault()
            const delta = event.shiftKey ? 1 : .25
            const next = dragDecorHandle(decor, selected, [x, y], step[0] * delta, step[1] * delta)
            if (next !== decor) onChange(next)
          }} />)}
      </div>}
      {placement && <>
        <div ref={ghost} className="decor-ghost" aria-hidden="true" style={boxStyle(placement.piece, placement.position)}>
          <DecorThumbnail preview piece={placement.piece} design={placement.design} extra={placement.extra} />
        </div>
        {!placement.direct && <button ref={placeTarget} className="decor-place-target" aria-label={`Place ${placement.label.toLowerCase()} here`}
          aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Enter Escape" type="button"
          onPointerDown={beginPlacement}
          onPointerCancel={stopPlacing}
          onLostPointerCapture={stopPlacing}
          onPointerMove={aim}
          onPointerUp={event => {
            if (event.isPrimary && event.currentTarget.hasPointerCapture(event.pointerId)) {
              stopPlacing()
              suppressClick.current = true
              placeFromCatalog(placement, atPointer(placement.piece, event.clientX, event.clientY))
            }
          }}
          onClick={event => { if (!event.detail) placeFromCatalog(placement) }}
          onKeyDown={event => {
            const step = NUDGES[event.key]
            if (!step) return
            event.preventDefault()
            setPlacement({ ...placement, position: clampItem(placement.piece, { x: placement.position.x + step[0], y: placement.position.y + step[1] }) })
            requestAnimationFrame(() => revealInRoom(ghost.current))
          }} />}
      </>}
    </div>} />
    <div className="decor-placement-info">
      <p className="scene-caption decor-status" role="status">
        {placement?.direct ? 'Drop in the room' : placement ? `Tap the room to place ${placement.label.toLowerCase()}.`
          : preview && drag.current?.handle ? `${widthLabel} × ${heightLabel}` : message}
      </p>
      {placement && !placement.direct && <button className="world-button" type="button" onClick={cancelPlacement}>Cancel placement</button>}
    </div>
    <button className="world-button decor-catalog-toggle" type="button" aria-expanded={catalogOpen} aria-controls={catalogId} {...toggleCatalog}>
      {catalogOpen ? 'Hide catalog' : 'Catalog'}
    </button>
    <div ref={panel} className="decor-catalog" data-dragging={Boolean(preview)} data-pulling={Boolean(placement?.direct)} id={catalogId} hidden={!catalogOpen}>
      <div className="decor-catalog-heading"><h2 className="decor-catalog-title">Catalog</h2><span>Drag or tap to place</span></div>
      <div className="decor-shelf" role="group" aria-label="Catalog items">
        {catalog.map(entry => {
          const { piece, design, extra } = entry
          const note = extra || itemAppearance(decor, piece.id).design !== design ? undefined
            : isItemRemoved(decor, piece.id) ? 'Stored' : 'Placed'
          return <CatalogCard key={entry.key} entry={entry} selected={selectedEntry === entry}
            count={decorCount(decor, piece, extra, design)} note={note}
            onPick={() => chooseCatalogItem(entry)} onDragStart={point => beginCatalogDrag(entry, point)} />
        })}
      </div>
      {selected && placed && <section className="decor-controls" aria-label={`Edit ${selected.label.toLowerCase()}`}>
        {selectedSource && wallOption && <div className="decor-designs" role="group" aria-label={selected.label + ' design'}>
          {[{ id: 'original', label: wallOption.original } as const, wallOption].map(option =>
            <DesignButton key={option.id} piece={selectedSource} design={option.id} label={option.label}
              active={selectedDesign === option.id}
              onPick={() => onChange(editDecorItem(decor, selected, { design: option.id }))} />)}
        </div>}
        <div className="decor-selection">
          <h3>{selectedEntry?.label ?? selected.label}</h3>
          <div className="decor-size" role="group" aria-label="Size">
            <button className="world-button" type="button" aria-label="Make smaller" disabled={smallest <= MIN_SCALE} {...shrink}>−</button>
            <input type="range" aria-label="Item size" min={Math.min(MAX_SCALE, MIN_SCALE * scale / smallest)} max={MAX_SCALE} step=".001" value={scale}
              aria-valuetext={`Width ${widthLabel}, height ${heightLabel}`} onChange={event => resize(event.currentTarget.valueAsNumber)} />
            <button className="world-button" type="button" aria-label="Make bigger" disabled={scale >= MAX_SCALE} {...enlarge}>+</button>
            <output>{widthLabel === heightLabel ? widthLabel : <>↔ {widthLabel}<br />↕ {heightLabel}</>}</output>
          </div>
          <div className="decor-actions">
            {selectedSource && <button className="world-button world-primary" type="button" disabled={selectedCount >= MAX_PER_ITEM}
              {...addAnother}>Add another</button>}
            {canSwap && <button className="world-button" type="button" {...swap}>Swap furniture</button>}
            <button className="world-button decor-remove" type="button" {...remove}>Put away</button>
          </div>
        </div>
      </section>}
      <details className="decor-options decor-room-options" onToggle={event => {
        if (!event.currentTarget.open) setConfirmClear(false)
      }}>
        <summary>Room settings</summary>
        <div className="decor-finishes">
          <FinishPicker<'paint'> label="Wall paint" options={PAINTS} value={decor.paint} color={PAINT_COLORS[decor.paint]} onPick={paint => onChange({ ...decor, paint })} />
          <FinishPicker<'wallpaper'> label="Wallpaper" options={WALLPAPERS} value={decor.wallpaper} onPick={wallpaper => onChange({ ...decor, wallpaper })} />
          <FinishPicker<'floor'> label="Flooring" options={FLOORS} value={decor.floor} color={FLOOR_COLORS[decor.floor]} onPick={floor => onChange({ ...decor, floor })} />
        </div>
        <div className="decor-house-actions">
          {GARDEN_DECOR.some(kind => !inventory.includes(kind)) && <button className="world-button" type="button" onClick={onClaimGarden}>Claim free Garden Pack</button>}
          <button className="world-button decor-clear" type="button" onClick={() => setConfirmClear(true)}><Icon name="trash" size={19} /> Clear house</button>
          {onUndoClear && <button className="world-button" type="button" onClick={() => { onUndoClear(); setMessage('House furnishings restored.') }}>Undo clear</button>}
          {confirmClear && <div className="decor-clear-prompt" role="group" aria-label="Confirm clearing the house">
            <p>Put away every furnishing in all four rooms?</p>
            <button className="world-button" type="button" onClick={() => setConfirmClear(false)}>Cancel</button>
            <button className="world-button decor-clear" type="button" onClick={() => {
              onClearHouse()
              setConfirmClear(false)
              setPlacement(null)
              setSelected(null)
              setMessage('The house is cleared.')
            }}>Clear all four rooms</button>
          </div>}
        </div>
      </details>
    </div>
  </section>
}

type CatalogDrag = { move: (point: Point) => void; finish: (point: Point | null) => void }

function DesignButton({ piece, design, label, active, onPick }: {
  piece: DecorItem; design: DecorDesign; label: string; active: boolean; onPick: () => void
}) {
  const tap = useTouchTap(onPick)
  return <button type="button" aria-pressed={active} {...tap}>
    <DecorThumbnail piece={piece} design={design} />
    {label}
  </button>
}

function CatalogCard({ entry, selected, note, count, onPick, onDragStart }: {
  entry: CatalogEntry; selected: boolean; note?: string; count: number
  onPick: () => void; onDragStart: (point: Point) => CatalogDrag | null
}) {
  const { piece, design, extra, label } = entry
  const tap = useTouchTap(onPick)
  const gesture = useRef<{ id: number; start: Point; grip: boolean; drag?: CatalogDrag | null } | null>(null)
  const suppressTap = useRef(false)

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || gesture.current) return
    tap.onPointerDown?.(event)
    suppressTap.current = false
    gesture.current = { id: event.pointerId, start: { x: event.clientX, y: event.clientY },
      grip: event.target instanceof Element && Boolean(event.target.closest('.decor-card-grip')) }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const current = gesture.current
    if (!current || current.id !== event.pointerId) return
    if (current.drag === undefined) {
      const dx = event.clientX - current.start.x
      const dy = event.clientY - current.start.y
      if (Math.hypot(dx, dy) < 7) return
      // Vertical swipes scroll the shelf. The dotted grip can be pulled in any direction.
      if (event.pointerType === 'touch' && !current.grip && Math.abs(dy) > Math.abs(dx)) return
      suppressTap.current = true
      tap.onPointerCancel?.(event)
      current.drag = onDragStart(current.start)
    }
    current.drag?.move({ x: event.clientX, y: event.clientY })
  }

  function end(event: PointerEvent<HTMLButtonElement>, commit: boolean) {
    const current = gesture.current
    if (!current || current.id !== event.pointerId) return
    gesture.current = null
    if (!commit) {
      suppressTap.current = true
      tap.onPointerCancel?.(event)
    }
    if (current.drag) current.drag.finish(commit ? { x: event.clientX, y: event.clientY } : null)
    else if (!suppressTap.current) tap.onPointerUp?.(event)
  }

  return <button className="decor-card" type="button" aria-pressed={selected} data-catalog-item={entry.key}
    data-catalog-source={piece.id} data-catalog-design={design}
    aria-label={`${note === 'Placed' ? 'Select' : 'Place'} ${label.toLowerCase()}${note ? `, ${note.toLowerCase()}` : ''}`}
    onPointerDown={start} onPointerMove={move} onPointerUp={event => end(event, true)}
    onPointerCancel={event => end(event, false)} onLostPointerCapture={event => end(event, false)}
    onClick={event => { if (!event.detail || !suppressTap.current) tap.onClick?.(event) }}>
    <i className="decor-card-grip" aria-hidden="true" />
    <DecorThumbnail piece={piece} design={design} extra={extra} />
    <span>{label}</span>{count > 0 ? <small>{count} / {MAX_PER_ITEM}</small> : note && <small>{note}</small>}
  </button>
}

