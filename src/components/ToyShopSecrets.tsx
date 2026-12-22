import { TreasureArt } from './TreasureArt'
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
  return <svg viewBox="-44 -48 88 96" aria-hidden="true" stroke="#49332f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cy="34" rx="31" ry="6" fill="#633e32" opacity=".2" stroke="none" />
    {kind === 'gear' ? <>
      <path d="m-8-27 16 0 3 9 8 3 9-3 8 14-8 7-1 8 6 6-8 13-10-3-8 3-3 8H-9l-3-8-9-4-8 4-8-14 7-7v-9l-7-7 8-13 9 3 9-4Z" fill="#ffad23" />
      <path d="M-22 0Q-19-13-6-14m14 1 7 4" fill="none" stroke="#fff38b" strokeWidth="3"/>
      <circle cy="5" r="13" fill="#ffde6b" /><rect x="-5" y="0" width="10" height="10" rx="2" fill="#804734" />
    </> : kind === 'telescope' ? <>
      <path d="M-22 38 0 8l23 30M0 8v31" fill="none" strokeWidth="5" />
      <path d="m-28 8 52-35 13 17-54 34Z" fill="#208b86" /><path d="m-27 7 10 16-9 6-12-15Zm49-36 8-4 13 18-8 6Z" fill="#ffbf40" />
      <path d="m-13 8 35-24" fill="none" stroke="#9aecde" strokeWidth="3.8" />
    </> : kind === 'bell' ? <>
      <path d="M-25 16q8-5 9-18 0-15 16-15T16-2q1 13 9 18Z" fill="#ffba2b" />
      <path d="M-17 8q17 5 34 0" stroke="#c76718" fill="none" strokeWidth="3"/>
      <path d="M-10 2q2-11 11-12M-25 16h50" fill="none" stroke="#fff9c9" strokeWidth="3" /><circle cy="-18" r="4" fill="#ffdd5a" /><circle cy="22" r="6" fill="#d97521" />
    </> : <>
      <path d="M-22 9q-15 19-2 26 7 5 14-2h20q7 7 14 2 13-7-2-26Z" fill={owl ? '#8c5aaa' : '#209e94'} />
      <path d={owl ? 'M-27-22v-16l15 7q14-8 24 0l15-7v17q7 28-26 31-35-2-28-32Z'
        : 'M-29-21q0-20 30-19 28 0 29 20 4 25-30 26-33-1-29-27Z'} fill={owl ? '#c287bf' : '#f2aa68'} />
      {owl ? <g fill="#ffe8bd"><circle cx="-11" cy="-15" r="11" /><circle cx="11" cy="-15" r="11" /><path d="M-5-8H5L0-2Z" fill="#ffa331" /></g>
        : <path d="M-24-30q24-6 48 0l-7-12h-34Zm9 48 15 4 15-4-6 13H-9Z" fill={kind === 'conductor' ? '#e85456' : '#ffc950'} />}
      <path d="M-9-15h.1m18 0h.1" strokeWidth="3.8" /><path d="M-4-3q4 4 8 0" fill="none" />
      <path d="M-16-8h3m26 0h3" stroke="#e87663" strokeWidth="4"/>
      <path d="M0 16v16" stroke="#fff0a6" /><circle cy="24" r="3" fill="#ffd14c" />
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
    <Prop box={[1263, 115, 118, 91]} name="Wind the cupboard crank" onTap={wind}>
      <svg viewBox="0 0 120 95" aria-hidden="true" stroke="#49332f" strokeWidth="2.8" strokeLinejoin="round">
        <rect x="3" y="8" width="114" height="83" rx="13" fill="#dd7744" /><path d="M13 83V45q0-28 35-28 35 0 35 28v38Z" fill={pet ? '#4a3b50' : '#38958d'} />
        {!pet && <path d="M18 76h60M29 48q21-21 40 0m-34 14h29" stroke="#ffe89e" fill="none" />}
        {!pet && <path d="M38 33q11-12 21 0l-5 4H43Z" fill="#ffbc3b" stroke="#543626" strokeWidth="1.6"/>}
        <path d="M90 20h12m-12 55h12" stroke="#9e482d" strokeWidth="4" strokeLinecap="round"/>
        <g transform={'rotate(' + turns * 65 + ' 97 56)'}><circle cx="97" cy="56" r="10" fill="#ffac24" />
          <path d="M97 56h11v-10" fill="none" strokeWidth="3.5" /><circle cx="109" cy="45" r="4" fill="#ffda5f" /></g>
      </svg>
    </Prop>
    {([[10, 290, 47, 54], [1007, 104, 48, 56], [1957, 205, 49, 53]] as const).map((box, index) => <Prop key={index} box={box}
      name={['Touch the ribbon lamp', 'Touch the window lamp', 'Touch the theater lamp'][index]} onTap={() => {
        setLamps(previous => previous.includes(index) ? previous : [...previous, index])
        onSound('pop')
      }}>
      <svg viewBox="0 0 50 60" aria-hidden="true" stroke="#49332f" strokeWidth="2.4">
        <path d="M21 14V9a4 4 0 0 1 8 0v5" fill="#ffd267"/>
        <rect x="7" y="16" width="36" height="37" rx="14" fill="#358d82" />
        <path d="M5 20 17 11h16l12 9ZM12 53h26l-4 4H16Z" fill="#ffb734" strokeLinejoin="round"/>
        <path d="M15 34q0-14 10-14 11 0 11 14 0 14-11 14-10 0-10-14Z" fill={lamps.includes(index) || finds.includes('telescope') ? '#fff965' : '#cdf6ef'} />
        <path d="M21 27q-3 5 0 9" strokeWidth="3.6" strokeLinecap="round" fill="none" stroke="#ffffff" />
      </svg>
    </Prop>)}
    {finds.includes('telescope') && <Prop box={[243, 362, 85, 84]} name="Miniature brass telescope" item="secret-telescope" onTap={() => onSound('chime')}>
      <Piece kind="telescope" />
    </Prop>}
    <Prop box={[381, 130, 70, 70]} name="Turn the pinwheel plaque" onTap={() => { setPinwheel(!pinwheel); onSound('shake') }}>
      <svg viewBox="-37 -38 74 76" aria-hidden="true" stroke="#49332f" strokeWidth="2.3">
        <rect x="-31" y="-31" width="62" height="62" rx="13" fill="#fff1d6" />
        <g transform={pinwheel ? 'rotate(72)' : undefined}>
          {['#ef6760','#38ae99','#ffb32f','#62b4e2'].map((color,i) => <g key={color} transform={`rotate(${i*90})`}>
            <path d="M0 0Q-3-30-20-21-27-9 0 0Z" fill={color}/>
            <path d="M-18-17q5-4 9 2" fill="none" stroke="#fff0b4" strokeWidth="1.7"/>
          </g>)}
          <circle r="5" fill="#ffcd43" />
        </g>
      </svg>
    </Prop>
    {pinwheel && !robot && <Prop box={[493, 239, 57, 62]} name="Brass gear" item="secret-brass-gear" grab onTap={() => {}}><Piece kind="gear" /></Prop>}
    <Prop box={[112, 357, 117, 90]} name={robot ? 'Open clockwork cabinet' : 'Clockwork gear socket'}
      target={robot ? undefined : 'toy-robot-socket'} onTap={() => onMessage(robot ? 'The clockwork cabinet is open.' : 'Something round is missing from this slot.')}>
      <svg viewBox="0 0 115 94" aria-hidden="true" stroke="#49332f" strokeWidth="2.6">
        <rect x="4" y="6" width="107" height="82" rx="12" fill={robot ? '#4f3f3b' : '#309b91'} />
        <rect x="12" y="15" width="91" height="63" rx="10" fill={robot ? '#665056' : '#a9e2ba'} />
        {[[19,23],[96,23],[19,69],[96,69]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="3" fill="#ffd65b" strokeWidth="1.5"/>)}
        {!robot && <><circle cx="57" cy="48" r="24" fill="#ffd070" stroke="#a15c26" strokeDasharray="4 5" strokeWidth="5"/><circle cx="57" cy="48" r="18" fill="#6e4534" /><rect x="51" y="42" width="12" height="12" fill="#ffc14b" /></>}
      </svg>
    </Prop>
    {robot && <Prop box={[136, 363, 66, 78]} name="Button, the clockwork doll" item="secret-button-doll" doll onTap={() => {}}><Piece kind="button" /></Prop>}
    <Prop box={[1931, 475, 62, 65]} name="Ring the theater bell" onTap={() => {
      if (curtain && !finds.includes('owl')) reveal('owl', 'The owl lantern lights the stage!')
      else { onSound('chime'); if (!curtain) onMessage('The bell rings behind the curtain.') }
    }}><Piece kind="bell" /></Prop>
    {finds.includes('owl') && <Prop box={[1775, 485, 69, 77]} name="Owl lantern" item="secret-owl-lantern" grab onTap={() => {}}><TreasureArt kind="lantern" /></Prop>}
    {finds.includes('conductor') && <Prop box={[1076, 471, 76, 80]} name="Brass train whistle" item="secret-whistle" grab
      onTap={() => {}}><TreasureArt kind="whistle" /></Prop>}
  </div>
}
