import { itemScale } from '../game/shopLayout'
import { roomViewOf, trackRoomEdge } from './RoomView'
import { lazy, Suspense, useContext, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, RefObject } from 'react'
import { createPortal } from 'react-dom'
import type { Sound } from '../game/audio'
import type { StoragePort } from '../game/storage'
import type { CharacterId, Spot } from '../game/model'
import { eatWorldItem, holdWorldItem, isFoodItem, isPortableBall, isPortableBlock, keepItem, returnOneItem, returnRoomItems, saveWorldItems, worldItemKey } from '../game/worldItems'
import type { RoomItem } from '../game/worldItems'
import { captureWorldItem } from './WorldItemArt'
import { TravelHands } from './TravelHands'
import { Modal } from './Modal'
import { SalonPlay } from './WorkshopPlay'
import { canInstall, install, locks } from '../game/roomSecrets'
import { useTouchTap } from './useTouchTap'
import './world-items.css'

const SOURCES = '[data-world-item], [data-furniture], [data-floor-toy], [data-loose-car], [data-vehicle], button[data-item]:not(.decor-piece), .shop-item'
const STAGES = '.toy-shop-floor, .bakery-stage, .workshop-stage, .room-stage, .street-panorama'
const PLAY_SOURCES = '[data-world-grab], [data-carried-key]'
const BuildingSurprises = lazy(() => import('./BuildingSurprises'))
const PortableToyPlay = lazy(() => import('./PortableToyPlay'))
const canGrabInPlay = (item: RoomItem) => item.grab || item.doll || item.holder || isFoodItem(item)
const TOY_SOUNDS = { teddy: 'giggle', duck: 'quack', robot: 'chime', rocket: 'boing', plane: 'shake', jack: 'boing' } as const

function isToyShopToy(item: RoomItem): item is RoomItem & { item: keyof typeof TOY_SOUNDS } {
  return item.origin === 'toy-shop' && Object.hasOwn(TOY_SOUNDS, item.item)
}

function fitsInHand(item: RoomItem) {
  // Room props past this width are furniture-sized. Some toys have generous empty space in their SVG.
  return item.doll || item.grab || item.width <= .14 || isToyShopToy(item) || isPortableBall(item)
}

function identity(node: Element) {
  if (node.hasAttribute('data-loose-car')) return `train-${node.getAttribute('data-loose-car')}`
  if (node.hasAttribute('data-vehicle')) return `train-${node.getAttribute('data-vehicle')}`
  if (node.hasAttribute('data-floor-toy')) return `floor-${node.getAttribute('data-floor-toy')}`
  return node.getAttribute('data-world-item') ?? node.getAttribute('data-furniture') ?? node.getAttribute('data-item')
    ?? node.querySelector('span')?.textContent?.trim().toLowerCase().replaceAll(' ', '-')
}

function labelFor(node: Element, id: string) {
  if (/^floor-\d+$/.test(id)) return `Wooden block ${Number(id.slice(6)) + 1}`
  const name = node.getAttribute('data-world-label') ?? node.getAttribute('aria-label') ?? node.querySelector('span')?.textContent?.trim()
  if (node.hasAttribute('data-loose-car')) return (name ?? id).replace(/^Hitch the /i, '')
  if (node.hasAttribute('data-furniture')) return id.replaceAll('-', ' ')
  return name || id.replace(/^(floor|train)-/, '').replaceAll('-', ' ')
}

function pointAt(stage: HTMLElement, x: number, y: number): Spot {
  const frame = stage.getBoundingClientRect()
  return {
    x: Math.max(.02, Math.min(.98, (x - frame.left) / frame.width)),
    y: Math.max(.04, Math.min(.94, (y - frame.top) / frame.height)),
  }
}

interface Dragged {
  pointer: number
  item: RoomItem
  start: Spot
  client: Spot
  stopPan?: () => void
}

export interface WorldItemOffer { item: RoomItem; accepted?: boolean }

function ItemControl({ activate, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { activate: () => void }) {
  const tap = useTouchTap(activate)
  return <button type="button" {...props} {...tap} />
}

export function WorldItemTransfer({ scene, room, paused, storage, onReset, onSound, onEat, resetStamp, playing = true }: {
  scene: RefObject<HTMLElement | null>
  room: string | null
  paused: boolean
  storage: StoragePort
  onReset: (room: string) => void
  onSound: (sound: Sound) => void
  onEat: () => void
  resetStamp: number
  playing?: boolean
}) {
  const { items: state, update: setState, onTraveler } = useContext(TravelHands)!
  const [stage, setStage] = useState<HTMLElement | null>(null)
  const [moving, setMoving] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [message, setMessage] = useState('')
  const [preview, setPreview] = useState<{ item: RoomItem; point: Spot; width: number } | null>(null)
  const [motion, setMotion] = useState<{ room: string; impulses: Record<string, Spot> } | null>(null)
  const [toyPlays, setToyPlays] = useState<Record<string, number>>({})
  const [bite, setBite] = useState<{ room: string; spot: Spot; key: number } | null>(null)
  const drag = useRef<Dragged | null>(null)
  const stopPhysics = useRef<(() => void) | null>(null)
  const lastMotion = useRef<typeof motion>(null)
  const hidden = useRef<Element[]>([])
  // The room tracks the last stop for Reset Room. Ownership follows the friend even while off screen.
  useLayoutEffect(() => {
    if (!room || !stage || !scene.current?.contains(stage)) return
    const guests = new Set(Array.from(stage.querySelectorAll<HTMLElement>('[data-resident]'), node => node.dataset.resident))
    if (!Object.values(state.items).some(item => item.holder && guests.has(item.holder) && item.room !== room)) return
    setState(previous => ({ ...previous, items: Object.fromEntries(Object.entries(previous.items).map(([key, item]) =>
      [key, item.holder && guests.has(item.holder) ? { ...item, room } : item])) }))
  }, [room, stage, state.items, scene, setState])

  const held = state.held ? state.items[state.held] : undefined
  const playSound = useEffectEvent(onSound)
  const playBite = useEffectEvent(onEat)

  useEffect(() => {
    if (!bite) return
    const timer = window.setTimeout(() => setBite(null), 1150)
    return () => window.clearTimeout(timer)
  }, [bite])

  useEffect(() => {
    if (!saveWorldItems(storage, state)) setMessage('Items will stay here while this game is open.')
  }, [state, storage])

  useLayoutEffect(() => {
    if (!room && !held) setMoving(false)
  }, [room, held])

  useLayoutEffect(() => setToyPlays({}), [room, resetStamp])

  const startPhysics = useEffectEvent((surface: HTMLElement, impulses: Record<string, Spot>) => {
    const snapshot = state.items
    let cancelled = false
    let stop: (() => void) | undefined
    void import('./PortableToyPhysics').then(({ animatePortableToys }) => {
      if (cancelled) return
      stop = animatePortableToys(surface, snapshot, impulses, positions => {
        setState(previous => {
          const items = { ...previous.items }
          for (const [key, placement] of Object.entries(positions)) {
            if (items[key] === snapshot[key]) items[key] = { ...items[key], ...placement }
          }
          return { ...previous, items }
        })
      })
    }).catch(() => {})
    return () => { cancelled = true; stop?.() }
  })

  useLayoutEffect(() => {
    if (!stage || !motion || motion === lastMotion.current || motion.room !== room || paused || !playing) return
    lastMotion.current = motion
    stopPhysics.current = startPhysics(stage, motion.impulses)
    return () => {
      stopPhysics.current?.()
      stopPhysics.current = null
    }
  }, [stage, motion, room, playing, paused])

  useLayoutEffect(() => {
    const root = scene.current
    return () => {
      const gesture = drag.current
      gesture?.stopPan?.()
      drag.current = null
      if (gesture && root?.hasPointerCapture(gesture.pointer)) root.releasePointerCapture(gesture.pointer)
      setPreview(null)
    }
  }, [scene, stage, room, playing, paused])

  useLayoutEffect(() => {
    const root = scene.current
    if (!root || !room) {
      setStage(null)
      return
    }
    function update() {
      const surface = root!.querySelector<HTMLElement>(STAGES) ?? root!.querySelector<HTMLElement>('.world-visit-scene')
      setStage(surface)
      for (const node of hidden.current) node.removeAttribute('data-world-away')
      const taken = Object.values(state.items).filter(item => item.origin === room).map(item => item.item)
      hidden.current = taken.length ? Array.from(root!.querySelectorAll(`${SOURCES}, [data-world-part]`))
        .filter(node => taken.includes(node.getAttribute('data-world-part') ?? identity(node) ?? '')) : []
      for (const node of hidden.current) node.setAttribute('data-world-away', '')
    }
    update()
    const observer = new MutationObserver(update)
    observer.observe(root, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      for (const node of hidden.current) node.removeAttribute('data-world-away')
      hidden.current = []
    }
  }, [scene, room, state.items])

  function recordItem(source: Element): RoomItem | undefined {
    if (!room || !stage) return
    const previous = source.getAttribute('data-carried-key')
    if (previous) return state.items[previous]
    const id = identity(source)
    if (!id || source.closest('[data-world-away]')) return
    const art = captureWorldItem(source, stage)
    if (!art) return
    const frame = source.getBoundingClientRect()
    const spot = pointAt(stage, frame.left + frame.width * .5, frame.top + frame.height * .5)
    const packed = id === 'block-box' ? Array.from(stage.querySelectorAll('[data-block]')).flatMap(node => {
      const block = captureWorldItem(node, stage)
      const item = identity(node)
      return block && item ? [{ ...block, item, label: labelFor(node, item) }] : []
    }) : undefined
    return { ...art, item: id, label: labelFor(source, id), origin: room, room, spot, packed,
      ...(source.hasAttribute('data-world-food') && { food: true }),
      ...(source.hasAttribute('data-world-doll') && { doll: true }),
      ...(source.hasAttribute('data-world-grab') && { grab: true }),
      ...(source.hasAttribute('data-world-made') && { returnSpot: spot }) }
  }

  function offerItem(item: RoomItem, target: Element) {
    if (!stage || !room || !stage.contains(target)) return false
    const slot = target.closest<HTMLElement>('[data-secret-slot]')?.dataset.secretSlot
    if (slot) {
      if (canInstall(room, slot, item)) {
        setState(previous => install(previous, room, slot, item))
        playSound('chime')
      } else playSound('shake')
      return true
    }
    const receiver = target.closest('[data-world-drop]')
    const resident = target.closest<HTMLElement>('[data-resident]')
    if (receiver) {
      const detail: WorldItemOffer = { item }
      receiver.dispatchEvent(new CustomEvent('world-item-offer', { bubbles: true, detail }))
      if (detail.accepted && !(resident && isFoodItem(item))) {
        setState(previous => eatWorldItem(previous, item))
        return true
      }
    }
    if (!resident) return false
    const hand = resident.querySelector<SVGGElement>('[data-world-grip]')
    const matrix = hand?.getScreenCTM()
    if (!isFoodItem(item) && matrix && fitsInHand(item) && resident.dataset.resident) {
      const friend = resident.dataset.resident as CharacterId
      const point = new DOMPoint().matrixTransform(matrix)
      const floor = resident.querySelector('.resident-tag')?.getBoundingClientRect().top ?? point.y
      setState(previous => holdWorldItem(previous, item, room, pointAt(stage, point.x, floor), friend))
      onTraveler(friend)
      if (item.doll) playSound('giggle')
      return true
    }
    if (!isFoodItem(item)) return false
    const bounds = (resident.querySelector('.resident-art') ?? resident).getBoundingClientRect()
    const spot = pointAt(stage, bounds.left + bounds.width * .5, bounds.top + bounds.height * .6)
    setState(previous => eatWorldItem(previous, item))
    resident.dispatchEvent(new CustomEvent('world-snack', { detail: item.image }))
    setBite({ room, spot, key: performance.now() })
    playBite()
    setMessage(`A friend ate the ${item.label.toLowerCase()}.`)
    return true
  }

  function playCarriedItem(item: RoomItem, surface: HTMLElement) {
    const key = worldItemKey(item.origin, item.item)
    if (isToyShopToy(item)) {
      const plays = (toyPlays[key] ?? 0) + 1
      setToyPlays(previous => ({ ...previous, [key]: plays }))
      playSound(item.item === 'jack' ? (plays % 4 === 3 ? 'boing' : 'shake') : TOY_SOUNDS[item.item])
      return
    }
    const target = Array.from(surface.querySelectorAll<HTMLElement>('[data-carried-key]')).find(element =>
      element.getAttribute('data-carried-key') === key)
    if (item.packed?.length && item.room) {
      const impulses: Record<string, Spot> = {}
      for (const [index, block] of item.packed.entries()) {
        const blockKey = worldItemKey(item.origin, block.item)
        if (!(blockKey in state.items)) impulses[blockKey] = { x: (index % 8 - 3.5) * .7, y: -2 - index % 3 }
      }
      setState(previous => {
        let next = previous
        for (const [index, block] of item.packed!.entries()) {
          if (worldItemKey(item.origin, block.item) in next.items) continue
          const spot = {
            x: Math.max(.05, Math.min(.95, item.spot.x + (index % 8 - 3.5) * .041)),
            y: Math.min(.91, item.spot.y + .095 + Math.floor(index / 8) * .065),
          }
          next = keepItem(next, { ...block, origin: item.origin, room: item.room, spot }, item.room, spot)
        }
        return next
      })
      if (Object.keys(impulses).length) setMotion({ room: item.room, impulses })
    }
    const spin = item.item === 'floor-top'
    const ball = isPortableBall(item)
    const block = isPortableBlock(item)
    if (item.room && (ball || block)) {
      setMotion({ room: item.room, impulses: { [key]: ball ? { x: item.spot.x < .7 ? 5 : -5, y: -7 } : { x: 0, y: -2 } } })
      playSound(ball ? 'boing' : 'pop')
      return
    }
    const glide = spin || item.item.startsWith('train-')
    const drift = glide ? (item.spot.x < .7 ? 1 : -1) * Math.min(78, surface.offsetWidth * .065) : 0
    if (target && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const animation = target.animate(spin ? [{ transform: 'rotate(0deg)' }, { transform: `translateX(${drift}px) rotate(720deg)` }]
        : [{ transform: 'translate(0)' }, { transform: `translate(${drift * .55}px, -14px)` }, { transform: `translateX(${drift}px)` }],
      { duration: spin ? 820 : glide ? 590 : 340, easing: 'ease-out' })
      if (drift) void animation.finished.then(() => {
        const spot = { ...item.spot, x: Math.max(.04, Math.min(.96, item.spot.x + drift / surface.offsetWidth)) }
        setState(previous => previous.items[key] === item ? keepItem(previous, item, item.room, spot) : previous)
      }).catch(() => {})
    }
    playSound(spin || item.packed?.length ? 'shake' : 'pop')
  }

  useEffect(() => {
    const root = scene.current
    if (!root || !room || !stage || !playing || paused) return
    root.toggleAttribute('data-item-mode', moving)
    const view = stage.dataset.shopWidth ? roomViewOf(stage) : null
    // On a wide shop floor a held item is placed by a tap, never by the start of a swipe.
    let placement: { pointer: number; x: number; y: number; scroll: number } | undefined
    function start(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0 || drag.current || !(event.target instanceof Element)
        || event.target.closest('.world-item-controls, .modal-backdrop')) return
      if (held && offerItem(held, event.target)) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      const source = event.target.closest(moving ? `${SOURCES}, ${PLAY_SOURCES}` : PLAY_SOURCES)
      if (!source) {
        if (held && (moving || isFoodItem(held)) && stage!.contains(event.target) && !event.target.closest('button, .room-resident')) {
          if (view) {
            placement = { pointer: event.pointerId, x: event.clientX, y: event.clientY, scroll: view.scrollLeft }
            return
          }
          setState(previous => keepItem(previous, held, room, pointAt(stage!, event.clientX, event.clientY)))
          setMessage(`Set down ${held.label}.`)
        }
        return
      }
      if (held) return
      const item = recordItem(source)
      if (!item) return
      stopPhysics.current?.()
      event.preventDefault()
      event.stopPropagation()
      const start = { x: event.clientX, y: event.clientY }
      drag.current = { item, pointer: event.pointerId, start, client: start }
      root!.setPointerCapture(event.pointerId)
    }

    function move(event: PointerEvent) {
      if (placement?.pointer === event.pointerId && Math.hypot(event.clientX - placement.x, event.clientY - placement.y) >= 5) placement = undefined
      const gesture = drag.current
      if (!gesture || gesture.pointer !== event.pointerId) return
      if (Math.hypot(event.clientX - gesture.start.x, event.clientY - gesture.start.y) < 5) return
      gesture.client = { x: event.clientX, y: event.clientY }
      if (view && !gesture.stopPan) gesture.stopPan = trackRoomEdge(view, () => drag.current)
      setPreview({ item: gesture.item, point: { x: event.clientX, y: event.clientY },
        width: Math.max(38, Math.min(250, gesture.item.width * stage!.getBoundingClientRect().width * itemScale(stage))) })
    }

    function finish(event: PointerEvent, cancelled = false) {
      if (placement?.pointer === event.pointerId) {
        if (!cancelled && held && view?.scrollLeft === placement.scroll && Math.hypot(event.clientX - placement.x, event.clientY - placement.y) < 5) {
          setState(previous => keepItem(previous, held, room, pointAt(stage!, event.clientX, event.clientY)))
          setMessage(`Set down ${held.label}.`)
        }
        placement = undefined
      }
      const gesture = drag.current
      if (!gesture || gesture.pointer !== event.pointerId) return
      gesture.stopPan?.()
      drag.current = null
      setPreview(null)
      if (cancelled) return
      const { item, start } = gesture
      const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y) >= 5
      const portable = canGrabInPlay(item)
      if (!moved && !moving && !portable) {
        playCarriedItem(item, stage!)
        return
      }
      if (moved) {
        const frame = root!.getBoundingClientRect()
        if (event.clientX < frame.left || event.clientX > frame.right || event.clientY < frame.top || event.clientY > frame.bottom) return
        const target = document.elementFromPoint(event.clientX, event.clientY)
        if (target && offerItem(item, target)) return
        setState(previous => keepItem(previous, item, room, pointAt(stage!, event.clientX, event.clientY)))
        const ball = isPortableBall(item)
        if (room && !moving && (ball || isPortableBlock(item))) {
          const velocity = ball ? { x: Math.max(-16, Math.min(16, (event.clientX - start.x) / 18)),
            y: Math.max(-11, Math.min(0, (event.clientY - start.y) / 17)) } : { x: 0, y: 0 }
          setMotion({ room, impulses: { [worldItemKey(item.origin, item.item)]: velocity } })
          if (ball) playSound('boing')
        }
      } else {
        setState(previous => keepItem(previous, item, null, item.spot))
        setMessage(`Carrying ${item.label}.`)
      }
    }

    function key(event: KeyboardEvent) {
      if ((event.key !== 'Enter' && event.key !== ' ') || event.repeat || !(event.target instanceof Element)) return
      if (held) {
        if (offerItem(held, event.target)) {
          event.preventDefault()
          event.stopPropagation()
        }
        return
      }
      const source = event.target.closest(moving ? `${SOURCES}, ${PLAY_SOURCES}` : PLAY_SOURCES)
      if (!source) return
      const item = recordItem(source)
      if (!item) return
      event.preventDefault()
      event.stopPropagation()
      if (moving || canGrabInPlay(item)) {
        setState(previous => keepItem(previous, item, null, item.spot))
        setMessage(`Carrying ${item.label}.`)
      } else playCarriedItem(item, stage!)
    }
    const cancel = (event: PointerEvent) => finish(event, true)
    root.addEventListener('pointerdown', start, true)
    root.addEventListener('pointermove', move, true)
    root.addEventListener('pointerup', finish, true)
    root.addEventListener('pointercancel', cancel, true)
    root.addEventListener('lostpointercapture', cancel, true)
    root.addEventListener('keydown', key, true)
    return () => {
      root.removeAttribute('data-item-mode')
      root.removeEventListener('pointerdown', start, true)
      root.removeEventListener('pointermove', move, true)
      root.removeEventListener('pointerup', finish, true)
      root.removeEventListener('pointercancel', cancel, true)
      root.removeEventListener('lostpointercapture', cancel, true)
      root.removeEventListener('keydown', key, true)
    }
  }, [scene, room, stage, paused, moving, state.items, held, playing, toyPlays])

  function putDown() {
    if (!held || !stage || !room) return
    const frame = scene.current!.getBoundingClientRect()
    setState(previous => keepItem(previous, held, room, pointAt(stage, frame.left + frame.width * .5, frame.top + frame.height * .72)))
    setMessage(`Set down ${held.label}.`)
  }

  const hasSecret = locks.some(lock => lock.from === room || lock.to === room)
  const here = Object.entries(state.items).filter(([, item]) => item.room === room && !item.eaten && !item.holder)
  return <>
    {stage && room && playing && createPortal(<>
      {room === 'salon' && <SalonPlay key={resetStamp} storage={storage} chime={() => onSound('chime')} pop={() => onSound('pop')} />}
      {hasSecret && room !== 'little-library' && room !== 'pond-garden' && <Suspense fallback={null}>
        <BuildingSurprises key={room + resetStamp} room={room} onChime={() => onSound('chime')} />
      </Suspense>}
      <div className="world-placed-items">
      {here.map(([key, item]) => <button type="button" key={key}
        className="world-placed-item" data-carried-key={key} aria-label={item.label}
        style={{ left: `${item.spot.x * 100}%`, top: `${item.spot.y * 100}%`, width: `${item.width * itemScale(stage) * 100}%`, aspectRatio: item.ratio,
          rotate: typeof item.rotation === 'number' ? `${item.rotation}deg` : undefined }}>
        {isToyShopToy(item) && toyPlays[key] ? <Suspense fallback={<img src={item.image} alt="" draggable={false} />}>
          <PortableToyPlay toy={item.item} plays={toyPlays[key]} />
        </Suspense> : <img src={item.image} alt="" draggable={false} />}
      </button>)}
      {bite?.room === room && <span key={bite.key} className="world-bite" style={{ left: `${bite.spot.x * 100}%`, top: `${bite.spot.y * 100}%` }} aria-hidden="true">
        <i /><i /><i /><i /><i />
      </span>}
    </div></>, stage)}
    {preview && createPortal(<img aria-hidden="true" className="world-item-drag" src={preview.item.image} alt=""
      style={{ left: preview.point.x, top: preview.point.y, width: preview.width, aspectRatio: preview.item.ratio }} />, document.body)}
    {playing && (room || held) && <div className="world-item-controls">
      {room && <ItemControl className="world-button" aria-pressed={moving} activate={() => setMoving(!moving)}>{moving ? 'Done Moving' : 'Move Items'}</ItemControl>}
      {held && <div className="world-held-item">
        <img src={held.image} alt="" />
        <span>{held.label}</span>
        {room && <ItemControl className="world-button" activate={putDown}>Put Down</ItemControl>}
      </div>}
      {room && <ItemControl className="world-button world-reset-room" activate={() => setConfirm(true)}>Reset Room</ItemControl>}
      <span className="sr-only" role="status">{moving && !held ? 'Tap an item to carry it, or drag it to another spot.' : message}</span>
    </div>}
    {confirm && room && <Modal title="Reset this room?" onClose={() => setConfirm(false)}>
      <p>Items go back to their rooms. Your friends and pets stay in Character Select.</p>
      <div className="world-menu-actions">
        <ItemControl className="world-button" activate={() => setConfirm(false)}>Keep Playing</ItemControl>
        <ItemControl className="world-button world-primary" activate={() => {
          setState(previous => returnRoomItems(previous, room))
          onReset(room)
          setMoving(false)
          setConfirm(false)
          setMessage('Room reset.')
        }}>Reset Items</ItemControl>
      </div>
    </Modal>}
    {!room && held && state.held && <ItemControl className="world-button world-return-held" activate={() => {
      setState(previous => previous.held ? returnOneItem(previous, previous.held) : previous)
    }}>Return Item</ItemControl>}
  </>
}
