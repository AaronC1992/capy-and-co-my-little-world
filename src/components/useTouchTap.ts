import { useRef } from 'react'
import type { DOMAttributes } from 'react'

type TapHandlers<T extends Element> = Pick<DOMAttributes<T>, 'onPointerDown' | 'onPointerUp' | 'onPointerCancel' | 'onClick'>

// After a drag to a kitchen station, touch can deliver the next tap without a generated click.
export function useTouchTap<T extends Element = HTMLButtonElement>(activate: () => void, waitForClick = false): TapHandlers<T> {
  const touch = useRef<{ id: number; x: number; y: number } | null>(null)
  const handled = useRef(false)
  const fallback = useRef<number | undefined>(undefined)
  return {
    onPointerDown: event => {
      if (!event.isPrimary) return
      window.clearTimeout(fallback.current)
      handled.current = false
      if (event.pointerType === 'touch') touch.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    },
    onPointerUp: event => {
      const start = touch.current
      if (start?.id !== event.pointerId) return
      touch.current = null
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) >= 6
        || !event.currentTarget.contains(document.elementFromPoint(event.clientX, event.clientY))) return
      if (waitForClick) {
        // A control that rearranges the screen must let the native click finish on the old layout.
        const target = event.currentTarget
        fallback.current = window.setTimeout(() => {
          if (target.isConnected) activate()
        }, 350)
        return
      }
      handled.current = true
      activate()
    },
    onPointerCancel: event => { if (touch.current?.id === event.pointerId) touch.current = null },
    onClick: event => {
      window.clearTimeout(fallback.current)
      if (event.detail === 0 || !handled.current) activate()
      handled.current = false
    },
  }
}
