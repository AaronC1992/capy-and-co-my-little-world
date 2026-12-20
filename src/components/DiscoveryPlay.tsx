import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { DISCOVERIES } from '../game/discoveries'
import type { DiscoveryId } from '../game/discoveries'
import type { Sound } from '../game/audio'
import { PlayIcon } from './DiscoveryArt'
import type { PlayArt } from './DiscoveryArt'
import { useTouchTap } from './useTouchTap'

export type Discover = (id: DiscoveryId, sound?: Sound) => void
export type PlayBox = readonly [x: number, y: number, width: number, height: number]
export const playArea = ([x, y, width, height]: PlayBox): CSSProperties => ({
  left: (x / 15.2) + '%', top: (y / 5.2) + '%', width: (width / 15.2) + '%', height: (height / 5.2) + '%',
})

export function useMoment() {
  const [beat, setBeat] = useState<number | null>(null)
  const sequence = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  return { beat, play: (duration = 2600) => {
    clearTimeout(timer.current)
    setBeat(++sequence.current)
    timer.current = setTimeout(() => setBeat(null), duration)
  } }
}

export function PlayTarget({ box, label, onTap, children, clue, pressed, dropZone, className = '' }: {
  box: PlayBox; label: string; onTap: () => void; children?: ReactNode; clue?: boolean; pressed?: boolean
  dropZone?: string; className?: string
}) {
  const tap = useTouchTap(onTap)
  return <button type="button" className={'discovery-target ' + className} style={playArea(box)} aria-label={label}
    aria-pressed={pressed} data-discovery-zone={dropZone} {...tap}>
    {children}{clue && <svg viewBox="0 0 16 16" className="discovery-clue" aria-hidden="true" focusable="false">
      <path d="M8 1.2Q8.9 7.1 14.8 8 8.9 8.9 8 14.8 7.1 8.9 1.2 8 7.1 7.1 8 1.2Z"
        fill="#fff1c3" stroke="#b59767" strokeWidth=".8" strokeLinejoin="round" />
    </svg>}
  </button>
}

export type PlayMotion = 'hop' | 'peek' | 'float' | 'dash' | 'crawl' | 'scurry' | 'twirl' | 'bounce' | 'flash' | 'loop' | 'fall'

export function PlayMoment({ area, kind, motion = 'peek', tone, travel, drop, children }: {
  area: PlayBox; kind?: PlayArt; motion?: PlayMotion; tone?: string; travel?: number; drop?: number; children?: ReactNode
}) {
  const style = {
    ...playArea(area),
    ...(travel !== undefined && { '--play-travel': travel + '%' }),
    ...(drop !== undefined && { '--play-drop': drop + '%' }),
  } as CSSProperties
  return <div className={'play-moment play-' + motion} style={style} aria-hidden="true">
    {kind && <PlayIcon kind={kind} tone={tone} className={motion === 'scurry' && (travel ?? 0) < 0 ? 'scurry-left' : undefined} />}{children}
  </div>
}

export function SingleSurprise({ id, box, effectBox = box, kind, motion, label, marker, styleTone, discover, sound, onPlay, travel, children }: {
  id: DiscoveryId; box: PlayBox; effectBox?: PlayBox; kind?: PlayArt; motion?: PlayMotion; label?: string; marker?: PlayArt
  styleTone?: string; discover: Discover; sound?: Sound; onPlay?: () => void; travel?: number; children?: ReactNode
}) {
  const moment = useMoment()
  return <>
    <PlayTarget box={box} label={label ?? DISCOVERIES[id]} clue={!marker} onTap={() => {
      discover(id, sound)
      moment.play(motion === 'crawl' ? 4000 : 2650)
      onPlay?.()
    }}>{marker && <PlayIcon kind={marker} />}{children}</PlayTarget>
    {moment.beat !== null && <PlayMoment key={moment.beat} area={effectBox} kind={kind ?? id} motion={motion} tone={styleTone} travel={travel} />}
  </>
}
