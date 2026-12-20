import { useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { RoomItem } from '../game/worldItems'
import { TravelHands } from './TravelHands'
import { CHARACTERS } from '../game/model'
import type { CharacterId, Look } from '../game/model'
import type { Paw } from '../game/nails'
import { StyledPaws } from './NailArt'
import { PetPaw } from './PetArt'

export type GripSide = 'left' | 'right'

function fingerPaw(side: GripSide): Paw {
  return side === 'left' ? 'Left fingers' : 'Right fingers'
}

export function gripPoint(character: CharacterId, side: GripSide) {
  const paw = character === 'pip' ? { x: 287, y: 437 }
    : character === 'glimmer' ? { x: 309, y: 397 } : { x: 344, y: 424 }
  return { x: side === 'left' ? 500 - paw.x : paw.x, y: paw.y }
}

// ShelfItem is anchored at bottom center. Offset from the point on the prop that the paw closes around.
export function shelfGripPosition(character: CharacterId, side: GripSide, width: number, offset: { x: number; y: number }) {
  const paw = gripPoint(character, side)
  return { left: `${(paw.x + offset.x * width) / 5}%`, top: `${(paw.y + offset.y * width) / 5.2}%` }
}

export function GripPaw({ character, nails, side }: Pick<Look, 'character' | 'nails'> & { side: GripSide }) {
  const { fur, light } = CHARACTERS.find(friend => friend.id === character)!
  const paw = fingerPaw(side)
  if (character === 'pip' || character === 'glimmer') {
    const { x, y } = gripPoint(character, side)
    return <PetPaw paw={paw} x={x} y={y - 4} nails={nails} fur={light} line={character === 'pip' ? '#97839c' : '#ac8082'} />
  }
  return <StyledPaws nails={nails} fur={fur} light={light} only={paw} />
}

function HandItem({ item, itemKey, left }: { item: RoomItem; itemKey: string; left: boolean }) {
  const [hugging, setHugging] = useState(Boolean(item.doll))
  useEffect(() => {
    if (!hugging) return
    const timer = window.setTimeout(() => setHugging(false), 1100)
    return () => window.clearTimeout(timer)
  }, [hugging])
  const size = Math.min(138, Math.max(62, item.width * 1520))
  const width = Math.min(size, size * item.ratio)
  const height = Math.min(size, size / item.ratio)
  const x = left ? -width * .77 : -width * .23
  const y = -height * (item.doll ? .65 : .48)
  const heart = 'M0 6C-19-6-11-17 0-9 11-17 19-6 0 6Z'
  return <g className="world-hand-item" data-carried-key={itemKey} data-gripped-item="" data-hugging={hugging}
    data-held-book={item.item.startsWith('library-book-') ? item.item.slice(13) : undefined}
    role="button" tabIndex={0} aria-label={item.label}>
    <rect className="world-hand-target" x={x - 10} y={y - 10} width={width + 20} height={height + 20} rx="12" fill="transparent" />
    <image href={item.image} x={x} y={y} width={width} height={height} />
    {hugging && <g className="world-doll-hearts" fill="#ca7888" aria-hidden="true">
      <path d={heart} transform={`translate(${x + width * .6} ${y - 5})`} />
      <path d={heart} transform={`translate(${x + width * .2} ${y - 28}) scale(.66)`} fill="#e2a097" />
      <path d={heart} transform={`translate(${x + width * .9} ${y - 32}) scale(.74)`} fill="#d69a74" />
    </g>}
  </g>
}

// Foreground art is inside the same SVG as the body, so it shares every pose and animation.
export function ResidentGrip({ look, side, item }: { look: Look; side: GripSide; item?: ReactNode }) {
  const travel = useContext(TravelHands)
  const carried = travel && !item && Object.entries(travel.items.items).find(([, prop]) => prop.holder === look.character && !prop.eaten)
  const { x, y } = gripPoint(look.character, side)
  return <g className="resident-grip" pointerEvents="none">
    <g transform={`translate(${x} ${y})`} data-world-grip={item ? undefined : side}>
      {carried && <HandItem key={carried[0]} itemKey={carried[0]} item={carried[1]} left={side === 'left'} />}
      {item && <g data-gripped-item="" aria-hidden="true">{item}</g>}
    </g>
    {(item || carried) && <g className="resident-grip-paw" aria-hidden="true"><GripPaw character={look.character} nails={look.nails} side={side} /></g>}
  </g>
}
