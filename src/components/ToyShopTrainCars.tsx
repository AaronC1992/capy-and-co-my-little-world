import { shopLayout } from '../game/shopLayout'
import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import type { Spot } from '../game/model'
import { TOY_CAR_SHELVES, toyShopBoxStyle } from '../game/toyShop'
import { isToyTrainDrop, TOY_TRAIN_CARS, TOY_TRAIN_TRACK } from '../game/toyTrain'
import type { ToyTrainCar } from '../game/toyTrain'
import { trackRoomEdge } from './RoomView'
import { LooseTrainCarArt } from './ToyTrain'

interface Pickup {
  car: ToyTrainCar
  pointer: number
  start: Spot
  client: Spot
  scroll: number
  view: HTMLElement
  moved: boolean
  stopPan?: () => void
}

export function ToyShopTrainCars({ attached, onAttach, onHint }: {
  attached: readonly ToyTrainCar[]
  onAttach: (car: ToyTrainCar) => void
  onHint: (message: string) => void
}) {
  const layer = useRef<HTMLDivElement>(null)
  const pickup = useRef<Pickup | null>(null)
  const [held, setHeld] = useState<{ car: ToyTrainCar; offset: Spot; overRail: boolean } | null>(null)

  useEffect(() => () => pickup.current?.stopPan?.(), [])

  function overRail(x: number, y: number, view: HTMLElement) {
    const frame = view.getBoundingClientRect()
    if (x < frame.left || x > frame.right || y < frame.top || y > frame.bottom) return false
    const room = layer.current!.getBoundingClientRect()
    return isToyTrainDrop((x - room.left) * shopLayout['toy-shop'].width / room.width, (y - room.top) * 720 / room.height)
  }

  function showPickup(drag: Pickup) {
    setHeld({
      car: drag.car,
      offset: { x: drag.client.x - drag.start.x + drag.view.scrollLeft - drag.scroll, y: drag.client.y - drag.start.y },
      overRail: overRail(drag.client.x, drag.client.y, drag.view),
    })
  }

  function grab(event: PointerEvent<HTMLButtonElement>, car: ToyTrainCar) {
    const view = layer.current?.closest<HTMLElement>('.toy-shop-viewport')
    if (!view || !event.isPrimary || event.button !== 0 || pickup.current) return
    const start = { x: event.clientX, y: event.clientY }
    const drag: Pickup = { car, pointer: event.pointerId, start, client: start, scroll: view.scrollLeft, view, moved: false }
    pickup.current = drag
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.stopPan = trackRoomEdge(view, () => pickup.current === drag ? { start, client: drag.client } : null,
      () => { if (drag.moved) showPickup(drag) })
  }

  function carry(event: PointerEvent<HTMLButtonElement>) {
    const drag = pickup.current
    if (!drag || drag.pointer !== event.pointerId) return
    drag.client = { x: event.clientX, y: event.clientY }
    if (!drag.moved && Math.hypot(drag.client.x - drag.start.x, drag.client.y - drag.start.y) < 5) return
    drag.moved = true
    showPickup(drag)
  }

  function release(event: PointerEvent<HTMLButtonElement>, cancelled = false) {
    const drag = pickup.current
    if (!drag || drag.pointer !== event.pointerId) return
    pickup.current = null
    drag.stopPan?.()
    setHeld(null)
    if (cancelled) return
    if (drag.moved && overRail(event.clientX, event.clientY, drag.view)) onAttach(drag.car)
    else onHint(drag.moved ? 'Try dropping the car near the rails.' : 'Drag a car onto the rails to hitch it to the train.')
  }

  function hitchWithKeyboard(car: ToyTrainCar) {
    onAttach(car)
    requestAnimationFrame(() => {
      const next = layer.current?.querySelector('button') ?? layer.current?.parentElement?.querySelector<HTMLButtonElement>('[data-toy="train-switch"]')
      next?.focus()
    })
  }

  return <div ref={layer} className="toy-car-layer">
    {held && <svg className="toy-rail-guide" viewBox={`0 0 ${shopLayout['toy-shop'].width} 720`} data-ready={held.overRail} aria-hidden="true">
      <path d={TOY_TRAIN_TRACK} fill="none" />
    </svg>}
    {TOY_TRAIN_CARS.filter(({ id }) => !attached.includes(id)).map(({ id, label }) => {
      const offset = held?.car === id ? held.offset : undefined
      return <button key={id} type="button" className="toy-target toy-loose-car" data-loose-car={id} data-held={offset !== undefined}
        aria-label={`Hitch the ${label.toLowerCase()}`} title={`Drag the ${label.toLowerCase()} onto the rails`}
        style={{
          ...toyShopBoxStyle(TOY_CAR_SHELVES[id]),
          translate: offset ? `${offset.x}px ${offset.y}px` : undefined,
        }}
        onPointerDown={event => grab(event, id)} onPointerMove={carry} onPointerUp={release}
        onPointerCancel={event => release(event, true)} onLostPointerCapture={event => release(event, true)}
        onClick={event => { if (event.detail === 0) hitchWithKeyboard(id) }}>
        <LooseTrainCarArt car={id} />
      </button>
    })}
  </div>
}
