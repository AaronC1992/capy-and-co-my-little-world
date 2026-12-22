import type { CSSProperties, ReactNode, Ref } from 'react'
import { shopLayout } from '../game/shopLayout'
import { RoomViewport } from './RoomView'
import './shop-stage.css'

type Interior = 'bakery' | 'pantry' | 'toy-shop' | 'flower-shop' | 'post-office' | 'music-shop'

export function ShopStage({ shop, children, stageRef }: {
  shop: Interior; children: ReactNode; stageRef?: Ref<HTMLDivElement>
}) {
  const toy = shop === 'toy-shop'
  const bakery = shop === 'bakery' || shop === 'pantry'
  const { width, height } = shop === 'pantry' ? { width: 1520, height: 720 }
    : toy ? shopLayout['toy-shop'] : bakery ? shopLayout.bakery : shopLayout.workshop
  // On 4:3 screens leave the edge of the next station in sight. Wider views clamp at the left wall.
  const entry = shop === 'bakery' ? 555 : toy || shop === 'pantry' ? 430 : 576
  const stage = toy ? 'toy-shop-floor' : bakery ? 'bakery-stage' : 'workshop-stage'
  return <RoomViewport room={shop} className={toy ? 'toy-shop-viewport' : 'shop-viewport'}>
    <div ref={stageRef} className={stage + ' shop-stage'} data-shop-width={width}
      style={{ '--shop-width': width, width: `max(100cqw, calc(100cqh * ${width} / ${height}))`, aspectRatio: `${width} / ${height}` } as CSSProperties}>
      <div className="shop-scenery" data-pan-surface="" aria-hidden="true" />
      <span data-room-entry="" className="shop-entry" style={{ left: `${100*entry/width}%` }} aria-hidden="true" />
      {children}
    </div>
  </RoomViewport>
}
