import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { Sound } from '../game/audio'
import type { StoragePort } from '../game/storage'
import { loadToyShopFinds, saveToyShopFind, toyShopBoxStyle } from '../game/toyShop'
import type { ToyShopBox, ToyShopFind } from '../game/toyShop'
import { useTouchTap } from './useTouchTap'
import type { WorldItemOffer } from './WorldItems'

function Prop({ box, name, onTap, item, target, doll, grab, children }: {
  box: ToyShopBox; name: string; onTap: () => void; item?: string; target?: string; doll?: boolean; grab?: boolean; children: ReactNode
}) {
  const tap = useTouchTap(onTap)
  return <button className="toy-target toy-secret-prop" aria-label={name} type="button" data-world-item={item} data-world-drop={target}
    data-world-grab={grab || doll || undefined} data-world-doll={doll || undefined}
    style={toyShopBoxStyle(box)}
    {...tap}><span className="toy-picture">{children}</span></button>
}

function Piece({ kind }: { kind: 'gear' | 'bell' | Exclude<ToyShopFind, 'pip'> }) {
  const owl = kind === 'owl'
  return <svg viewBox="-44 -48 88 96" aria-hidden="true" stroke="#917464" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cy="34" rx="31" ry="6" fill="#83665d" opacity=".2" stroke="none" />
    {kind === 'gear' ? <>
      <path d="m-8-27 16 0 3 9 8 3 9-3 8 14-8 7-1 8 6 6-8 13-10-3-8 3-3 8H-9l-3-8-9-4-8 4-8-14 7-7v-9l-7-7 8-13 9 3 9-4Z" fill="#d5ac72" />
      <circle cy="5" r="13" fill="#f2cd91" /><rect x="-5" y="0" width="10" height="10" rx="2" fill="#9e7a62" />
    </> : kind === 'telescope' ? <>
      <path d="M-22 38 0 8l23 30M0 8v31" fill="none" strokeWidth="5" />
      <path d="m-28 8 52-35 13 17-54 34Z" fill="#8eaaa1" /><path d="m-27 7 10 16-9 6-12-15Zm49-36 8-4 13 18-8 6Z" fill="#d7b183" />
      <path d="m-13 8 35-24" fill="none" stroke="#c6d0b5" strokeWidth="3.8" />
    </> : kind === 'bell' ? <>
      <path d="M-25 16q8-5 9-18 0-15 16-15T16-2q1 13 9 18Z" fill="#d8aa75" />
      <path d="M-10 2q2-11 11-12M-25 16h50" fill="none" stroke="#fbe0ac" strokeWidth="3" /><circle cy="-18" r="4" fill="#e2be8b" /><circle cy="22" r="6" fill="#a27962" />
    </> : <>
      <path d="M-22 9q-15 19-2 26 7 5 14-2h20q7 7 14 2 13-7-2-26Z" fill={owl ? '#ad8fa4' : '#97afa2'} />
      <path d={owl ? 'M-27-22v-16l15 7q14-8 24 0l15-7v17q7 28-26 31-35-2-28-32Z'
        : 'M-29-21q0-20 30-19 28 0 29 20 4 25-30 26-33-1-29-27Z'} fill={owl ? '#c8a6b1' : '#deb78e'} />
      {owl ? <g fill="#f4d8c3"><circle cx="-11" cy="-15" r="11" /><circle cx="11" cy="-15" r="11" /><path d="M-5-8H5L0-2Z" fill="#d4a470" /></g>
        : <path d="M-24-30q24-6 48 0l-7-12h-34Zm9 48 15 4 15-4-6 13H-9Z" fill={kind === 'conductor' ? '#b58899' : '#dbb480'} />}
      <path d="M-9-15h.1m18 0h.1" strokeWidth="3.8" /><path d="M-4-3q4 4 8 0" fill="none" />
      <path d="M0 16v16" stroke="#ead2ad" /><circle cy="24" r="3" fill="#edd29e" />
    </>}
  </svg>
}

export function ToyShopSecrets({ storage, running, caboose, curtain, onPet, onSound, onMessage }: {
  storage: StoragePort; running: boolean; caboose: boolean; curtain: boolean; onPet: () => void
  onSound: (sound: Sound) => void; onMessage: (text: string) => void
}) {
  const room = useRef<HTMLDivElement>(null)
  const [finds, setFinds] = useState(() => loadToyShopFinds(storage))
  const [lamps, setLamps] = useState<number[]>([])
  const [pinwheel, setPinwheel] = useState(false)
  const [turns, setTurns] = useState(0)
  const pet = finds.includes('pip')
  const robot = finds.includes('button')

  function reveal(find: ToyShopFind, line: string) {
    setFinds(saveToyShopFind(storage, finds, find))
    onSound('chime')
    onMessage(line)
  }

  useEffect(() => {
    if (lamps.length === 3 && !finds.includes('telescope')) reveal('telescope', 'The three lamps light up the star shelf!')
  }, [lamps, finds])
  useEffect(() => {
    if (!running || !caboose || finds.includes('conductor')) return
    const timer = window.setTimeout(() => reveal('conductor', 'The gold caboose has a special delivery.'), 2200)
    return () => window.clearTimeout(timer)
  }, [running, caboose, finds])
  useEffect(() => {
    const layer = room.current
    function offer(event: Event) {
      const { detail } = event as CustomEvent<WorldItemOffer>
      if (robot || !(event.target instanceof Element) || event.target.getAttribute('data-world-drop') !== 'toy-robot-socket'
        || detail.item.origin !== 'toy-shop' || detail.item.item !== 'secret-brass-gear') return
      detail.accepted = true
      reveal('button', 'The clockwork cabinet opens. Button was tucked inside!')
    }
    layer?.addEventListener('world-item-offer', offer)
    return () => layer?.removeEventListener('world-item-offer', offer)
  }, [finds, robot, storage, onSound])

  function wind() {
    if (pet) return
    setTurns(turns + 1)
    if (turns === 2) {
      reveal('pip', 'Pip was hiding in the wind-up cupboard!')
      onPet()
    } else onSound('shake')
  }

  return <div ref={room} className="toy-secret-layer">
    <Prop box={[1247, 115, 118, 91]} name="Wind the cupboard crank" onTap={wind}>
      <svg viewBox="0 0 120 95" aria-hidden="true" stroke="#947b75" strokeWidth="2.8" strokeLinejoin="round">
        <rect x="3" y="8" width="114" height="83" rx="13" fill="#b7a2b3" /><path d="M13 83V45q0-28 35-28 35 0 35 28v38Z" fill={pet ? '#68676b' : '#dcc0c0'} />
        {!pet && <path d="M18 76h60M29 48q21-21 40 0m-34 14h29" stroke="#edd0af" fill="none" />}
        <g transform={'rotate(' + turns * 65 + ' 97 56)'}><circle cx="97" cy="56" r="10" fill="#ceae8a" />
          <path d="M97 56h11v-10" fill="none" strokeWidth="3.5" /><circle cx="109" cy="45" r="4" fill="#f0cf9b" /></g>
      </svg>
    </Prop>
    {([[10, 290, 47, 54], [1007, 104, 48, 56], [1457, 205, 49, 53]] as const).map((box, index) => <Prop key={index} box={box}
      name={['Touch the ribbon lamp', 'Touch the window lamp', 'Touch the theater lamp'][index]} onTap={() => {
        setLamps(previous => previous.includes(index) ? previous : [...previous, index])
        onSound('pop')
      }}>
      <svg viewBox="0 0 50 60" aria-hidden="true" stroke="#a08474" strokeWidth="2.4">
        <rect x="7" y="16" width="36" height="37" rx="14" fill="#b4a8b8" />
        <path d="M15 34q0-14 10-14 11 0 11 14 0 14-11 14-10 0-10-14Z" fill={lamps.includes(index) || finds.includes('telescope') ? '#ffe3a1' : '#d2b6b4'} />
        <path d="M21 27q-3 5 0 9" fill="none" stroke="#f8dcc0" />
      </svg>
    </Prop>)}
    {finds.includes('telescope') && <Prop box={[243, 362, 85, 84]} name="Miniature brass telescope" item="secret-telescope" onTap={() => onSound('chime')}>
      <Piece kind="telescope" />
    </Prop>}
    <Prop box={[381, 130, 70, 70]} name="Turn the pinwheel plaque" onTap={() => { setPinwheel(!pinwheel); onSound('shake') }}>
      <svg viewBox="-37 -38 74 76" aria-hidden="true" stroke="#a4867e" strokeWidth="2.3">
        <rect x="-31" y="-31" width="62" height="62" rx="13" fill="#ede0c5" />
        <g transform={pinwheel ? 'rotate(72)' : undefined}><path d="M0 0Q-3-30-20-21-27-9 0 0ZM0 0Q30-3 21-20 9-27 0 0ZM0 0Q3 30 20 21 27 9 0 0ZM0 0Q-30 3-21 20-9 27 0 0Z" fill="#b798bc" /><circle r="4" fill="#eccd93" /></g>
      </svg>
    </Prop>
    {pinwheel && !robot && <Prop box={[493, 239, 57, 62]} name="Brass gear" item="secret-brass-gear" grab onTap={() => {}}><Piece kind="gear" /></Prop>}
    <Prop box={[112, 357, 117, 90]} name={robot ? 'Open clockwork cabinet' : 'Clockwork gear socket'}
      target={robot ? undefined : 'toy-robot-socket'} onTap={() => onMessage(robot ? 'The clockwork cabinet is open.' : 'Something round is missing from this slot.')}>
      <svg viewBox="0 0 115 94" aria-hidden="true" stroke="#91756a" strokeWidth="2.6">
        <rect x="4" y="6" width="107" height="82" rx="12" fill={robot ? '#7b797a' : '#a2b7a7'} />
        <rect x="12" y="15" width="91" height="63" rx="10" fill={robot ? '#8d9c90' : '#c6c9a7'} />
        {!robot && <><circle cx="57" cy="48" r="18" fill="#8f847d" /><rect x="51" y="42" width="12" height="12" fill="#ccaf88" /></>}
      </svg>
    </Prop>
    {robot && <Prop box={[136, 363, 66, 78]} name="Button, the clockwork doll" item="secret-button-doll" doll onTap={() => {}}><Piece kind="button" /></Prop>}
    <Prop box={[1431, 475, 62, 65]} name="Ring the theater bell" onTap={() => {
      if (curtain && !finds.includes('owl')) reveal('owl', 'Someone steps onto the stage after the bell!')
      else { onSound('chime'); if (!curtain) onMessage('The bell rings behind the curtain.') }
    }}><Piece kind="bell" /></Prop>
    {finds.includes('owl') && <Prop box={[1275, 485, 69, 77]} name="Hush, the owl doll" item="secret-owl-doll" doll onTap={() => {}}><Piece kind="owl" /></Prop>}
    {finds.includes('conductor') && <Prop box={[1076, 471, 76, 80]} name="The conductor doll" item="secret-conductor-doll" doll
      onTap={() => {}}><Piece kind="conductor" /></Prop>}
  </div>
}
