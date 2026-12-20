import { useEffect, useRef, useState } from 'react'
import type { ReactNode, Ref } from 'react'
import type { Sound } from '../game/audio'
import { loadBakeryFinds, PANTRY_CODE, pressPantrySymbol, saveBakeryFind } from '../game/bakery'
import type { BakeryFind } from '../game/bakery'
import { mapCharacters } from '../game/model'
import type { CharacterId, Looks, PetId, Spot } from '../game/model'
import { DEFAULT_POSITIONS } from '../game/home'
import type { StoragePort } from '../game/storage'
import type { OutsideConditions } from '../game/weather'
import { isFoodItem } from '../game/worldItems'
import { BakeryMark, BakeryShopArt, PantryArt, SymbolArt, TreatArt, TREATS } from './BakeryArt'
import type { Mark, Treat } from './BakeryArt'
import { CharacterRoster } from './CharacterRoster'
import { ROOM_LABELS } from './HouseholdHome'
import { Icon } from './Icon'
import { Modal } from './Modal'
import { RoomResidents } from './RoomResidents'
import { useTouchTap } from './useTouchTap'
import type { WorldItemOffer } from './WorldItems'
import './bakery.css'

type Box = readonly [x: number, y: number, width: number, height: number]
const ARRIVALS = [{ x: .19, y: .95 }, { x: .37, y: .95 }, { x: .55, y: .95 }, { x: .73, y: .95 }, { x: .89, y: .95 }]
const BAKERY_LABELS = { ...ROOM_LABELS, 'living-room': 'Bakery' }
const MARKS = ['pear', 'moon', 'clover'] as const
const HATCH_MARKS = ['moon', 'clover'] as const
const SHELVES: readonly (readonly Treat[])[] = [
  ['croissant', 'tart', 'honey', 'strawberry', 'muffin', 'macaron', 'pretzel', 'bun'],
  ['honey', 'croissant', 'tart', 'chocolate', 'roll', 'cake', 'sandwich', 'pie'],
  ['pretzel', 'muffin', 'bun', 'marshmallow', 'cake', 'paw', 'tart', 'macaron'],
]
const COUNTER: readonly Treat[] = ['roll', 'strawberry', 'pie', 'cloud']
const PANTRY_TREATS: readonly Treat[] = ['cloud', 'honey', 'paw', 'marshmallow']

function position([x, y, width, height]: Box) {
  return { left: (x / 15.2) + '%', top: (y / 7.2) + '%', width: (width / 15.2) + '%', height: (height / 7.2) + '%' }
}

function Prop({ box, label, item, target, grab, doll, pressed, className = '', activate, children }: {
  box: Box; label: string; item?: string; target?: string; grab?: boolean; doll?: boolean; pressed?: boolean; className?: string
  activate: () => void; children: ReactNode
}) {
  const tap = useTouchTap(activate, true)
  return <button type="button" className={'bakery-prop ' + className} style={position(box)} aria-label={label} aria-pressed={pressed}
    data-world-item={item} data-world-drop={target} data-world-grab={grab || doll || undefined} data-world-doll={doll || undefined}
    {...tap}>{children}</button>
}

function Food({ box, kind, id }: { box: Box; kind: Treat; id: string }) {
  return <button type="button" className="bakery-prop bakery-food" style={position(box)} aria-label={TREATS[kind]}
    data-world-item={id} data-world-food={kind} data-world-grab="" aria-description="Drag to a friend to eat, or tap to carry.">
    <TreatArt kind={kind} />
  </button>
}

function CodePlaque({ revealed }: { revealed: boolean }) {
  return <svg viewBox="0 0 210 80" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
    <path d="M53 20 107 5l50 15" fill="none" stroke="#a37e66" strokeWidth="3" /><circle cx="107" cy="5" r="3.5" fill="#ad886f" />
    <rect x="7" y="19" width="196" height="57" rx="13" fill="#ad8472" stroke="#8f6d5c" strokeWidth="2.6" />
    <rect x="13" y="24" width="184" height="45" rx="10" fill="#f1dcb6" stroke="#e1b98d" strokeWidth="2.6" />
    {revealed ? PANTRY_CODE.map((mark, index) => <g key={mark} transform={'translate(' + (50 + 55 * index) + ' 46) scale(.83)'} strokeWidth="2.4">
      <BakeryMark mark={mark} />
    </g>) : <g transform="translate(105 47)" fill="#cb9b70" stroke="#ab7e61" strokeWidth="2.5">
      <path d="M-64 0h31m65 0h33" stroke="#cfa781" />
      <path d="M-27 6q13-25 29-15 15-12 29 15-9 11-27 9-23 3-31-9Z" /><path d="m-9-2-4 9m18-12-4 11m15-9-3 8" stroke="#f3d4a6" />
    </g>}
  </svg>
}

function WindingKey() {
  return <svg viewBox="-36 -34 72 68" aria-hidden="true" stroke="#9d784f" strokeWidth="2.5" strokeLinejoin="round">
    <path d="m-6 4 22 23 9-8-5-5 6-6-6-6-6 6-13-13Z" fill="#deb878" />
    <path d="M-24-12q-9-14 2-17 10-4 17 10 13-6 20 3 7 13-13 15-3 15-13 11-11-5-9-17Z" fill="#ebc98a" />
    <ellipse cx="-17" cy="-19" rx="5" ry="6" fill="#a77853" /><ellipse cx="4" cy="-11" rx="5" ry="4" fill="#a77853" />
  </svg>
}

function Keepsake({ kind }: { kind: 'clockwork' | 'mouse' }) {
  return <svg viewBox="-49 -51 98 102" aria-hidden="true" className="bakery-keepsake-pop"
    stroke="#876758" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy="42" rx="32" ry="6" fill="#514954" opacity=".2" stroke="none" />
    {kind === 'clockwork' && <>
      <path d="M-27 34Q-32-9 0-10t27 44q-21 17-54 0Z" fill="#cc946d" />
      <path d="M-28 30q21 10 56 0v9q-28 10-56 0Z" fill="#849b86" />
      <circle cx="-22" cy="-30" r="10" fill="#be8a68" /><circle cx="20" cy="-29" r="10" fill="#be8a68" />
      <path d="M-31-18q0-20 31-21 32 1 35 22 7 24-35 23-34 0-31-24Z" fill="#dca97d" />
      <path d="M6-18q12-6 23 0 6 9-5 15-15 6-21-7Z" fill="#edc4a0" />
      <path d="M-15-21h.1m24-1h.1m8 8h6m-3 1v5" strokeWidth="3" />
      <path d="M-29 11q25 9 55-2l-2 8q-28 10-51 3Z" fill="#99b5a0" />
      <circle cx="6" cy="28" r="4" fill="#f3d194" />
    </>}
    {kind === 'mouse' && <>
      <path d="M20 26q28-17 24 2-3 11-14 9" fill="none" stroke="#a98a9c" strokeWidth="4" />
      <ellipse cy="20" rx="24" ry="22" fill="#ab9bb5" />
      <circle cx="-22" cy="-23" r="17" fill="#bdaac2" /><circle cx="22" cy="-23" r="17" fill="#bdaac2" />
      <circle cx="-22" cy="-23" r="10" fill="#ecc1c3" stroke="none" /><circle cx="22" cy="-23" r="10" fill="#ecc1c3" stroke="none" />
      <path d="M-27-7q2-23 27-23T27-7Q25 7 0 14-25 7-27-7Z" fill="#ccbacd" />
      <path d="M-10-7h.1m20 0h.1m-14 11h8l-4 4Z" fill="#d59cae" strokeWidth="3" />
      <path d="M-13 20 0 24l13-4-3 12-10-4-10 4Z" fill="#cfbe86" />
    </>}
  </svg>
}

export function Bakery({ headingRef, outside, looks, traveler, pantry, onPantry, storage, onSound, onPet }: {
  headingRef: Ref<HTMLHeadingElement>; outside: OutsideConditions; looks: Looks; traveler: CharacterId
  pantry: boolean; onPantry: (inside: boolean) => void; storage: StoragePort; onSound: (sound: Sound) => void; onPet: (pet: PetId) => void
}) {
  const stage = useRef<HTMLDivElement>(null)
  const [finds, setFinds] = useState(() => loadBakeryFinds(storage))
  const [clue, setClue] = useState(false)
  const [entries, setEntries] = useState<string[]>([])
  const [drawer, setDrawer] = useState(false)
  const [dark, setDark] = useState(false)
  const [dials, setDials] = useState<readonly Mark[]>(['pear', 'pear'])
  const [message, setMessage] = useState('')
  const [guests, setGuests] = useState<CharacterId[]>(() => pantry && traveler !== 'glimmer' && finds.includes('moth') ? [traveler, 'glimmer'] : [traveler])
  const [selected, setSelected] = useState<CharacterId | null>(traveler)
  const [positions, setPositions] = useState<Partial<Record<CharacterId, Spot>>>({ glimmer: { x: .83, y: .53 }, [traveler]: ARRIVALS[0] })
  const [roster, setRoster] = useState(false)
  const rosterTap = useTouchTap(() => setRoster(true), true)

  const unlocked = finds.includes('pantry')
  const nursery = finds.includes('nursery')
  const hasMoth = finds.includes('moth')
  const honeyOpen = finds.includes('honey-drawer')
  const hasDoll = finds.includes('clockwork')

  function reveal(find: BakeryFind, text: string) {
    setFinds(saveBakeryFind(storage, finds, find))
    setMessage(text)
    onSound('chime')
  }

  useEffect(() => {
    const surface = stage.current
    if (!pantry || !surface) return
    function receive(event: Event) {
      const { detail } = event as CustomEvent<WorldItemOffer>
      if (!(event.target instanceof Element)) return
      const target = event.target.getAttribute('data-world-drop')
      if (target === 'pantry-clockwork' && !hasDoll && detail.item.origin === 'bakery/pantry' && detail.item.item === 'pantry-winding-key') {
        detail.accepted = true
        reveal('clockwork', 'The clockwork doll wakes up!')
      } else if (target === 'pantry-moth' && isFoodItem(detail.item)) {
        if (!/honey/i.test(detail.item.label)) {
          setMessage('The moth sniffs the treat and looks at the honeycomb.')
          return
        }
        detail.accepted = true
        if (honeyOpen) setMessage('Glimmer munches the honey treat.')
        else reveal('honey-drawer', 'Glimmer opens the honeycomb drawer!')
      }
    }
    surface.addEventListener('world-item-offer', receive)
    return () => surface.removeEventListener('world-item-offer', receive)
  }, [pantry, finds, hasDoll, honeyOpen, storage, onSound])

  function press(mark: Mark) {
    const step = pressPantrySymbol(entries, mark)
    setEntries(step.entries)
    if (step.opened) reveal('pantry', 'The wall slides open!')
    else onSound(step.entries.length ? 'pop' : 'shake')
  }

  useEffect(() => {
    if (!nursery && dials.every((mark, dial) => mark === HATCH_MARKS[dial])) reveal('nursery', 'A drawer opens. A little mouse was tucked inside.')
  }, [dials, nursery])

  function turnDial(index: number) {
    setDials(previous => previous.map((mark, dial) => index === dial ? MARKS[(MARKS.indexOf(mark) + 1) % MARKS.length] : mark))
    onSound('pop')
  }

  function moveFriend(id: CharacterId, spot: Spot) {
    setPositions(previous => ({ ...previous, [id]: spot }))
  }

  return <section className="world-visit bakery" data-shop="bakery" data-pantry={pantry} aria-labelledby="visit-title">
    <div className="bakery-stage room-view" ref={stage}>
      {!pantry ? <>
        <BakeryShopArt outside={outside} unlocked={unlocked} />
        {SHELVES.flatMap((row, y) => row.map((kind, x) => <Food key={y * 8 + x} kind={kind}
          box={[86 + x % 4 * 99 + (x > 3 ? 481 : 0), 205 + y * 100, 87, 77]}
          id={y < 2 && x < 3 ? 'display-pastry-' + (y * 3 + x) : 'shelf-' + y + '-' + x} />))}
        {COUNTER.map((kind, index) => <Food key={kind} kind={kind} id={'counter-' + kind} box={[627 + index * 77, 475, 78, 70]} />)}
        <Prop box={[1165, 61, 199, 77]} label={clue ? 'Clue: clover, pear, moon' : 'Turn the picture plaque'} className="bakery-plaque"
          pressed={clue} activate={() => { setClue(!clue); onSound('pop') }}><CodePlaque revealed={clue} /></Prop>
        {!unlocked && <div className="bakery-panel" style={position([1006, 225, 78, 222])} aria-label="Wall code panel" role="group">
          <div className="bakery-panel-lights" aria-hidden="true">{MARKS.map((mark, index) => <i key={mark} data-lit={index < entries.length} />)}</div>
          {MARKS.map(mark => <PanelKey key={mark} mark={mark} onPress={() => press(mark)} />)}
        </div>}
        {unlocked && <Prop box={[1187, 287, 153, 223]} label="Enter hidden pantry" className="bakery-pantry-entrance"
          activate={() => onPantry(true)}>
          <svg viewBox="0 0 88 85" aria-hidden="true"><path d="M44 77V35m-13 12 13-14 13 14" fill="none" stroke="#f0d39d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Prop>}
      </> : <>
        <PantryArt dark={dark} dialOpen={nursery} honeyOpen={honeyOpen} />
        {PANTRY_TREATS.map((kind, index) => <Food key={kind} kind={kind} id={'pantry-' + kind} box={[102 + index * 83, 212, 81, 73]} />)}
        <Prop box={[167, 487, 189, 55]} label={drawer ? 'Close the ribbon drawer' : 'Open the ribbon drawer'} pressed={drawer}
          activate={() => { setDrawer(!drawer); onSound('pop') }}>
          <svg viewBox="0 0 180 53" aria-hidden="true" stroke="#896b63" strokeWidth="2.6">
            <rect x="4" y="6" width="172" height="40" rx="7" fill={drawer ? '#746f65' : '#ac8d83'} />
            <path d={drawer ? 'M4 46 16 30h148l12 16Z' : 'M12 12h156v26H12Z'} fill="#d9a79d" />
            <path d="M75 26q-16-19-23-7l25 9 6-3 25-5q-8-14-25 5l-2 12-5-9-6 10" fill="none" stroke="#f5d4ad" />
          </svg>
        </Prop>
        {drawer && !hasDoll && <Prop box={[219, 430, 80, 72]} label="Brass winding key" item="pantry-winding-key" grab
          activate={() => {}}><WindingKey /></Prop>}
        <Prop box={[128, 312, 243, 79]} label={hasDoll ? 'Clockwork stand' : 'Winding socket'} target={hasDoll ? undefined : 'pantry-clockwork'}
          activate={() => { if (!hasDoll) setMessage('The clockwork stand is missing its winding key.') }}>
          <svg viewBox="0 0 190 75" aria-hidden="true" stroke="#8a7262" strokeWidth="2.5">
            <path d="M8 47 21 36h142l18 11v18H8Z" fill="#c4a085" /><path d="M8 47h173v8H8Z" fill="#e4b993" />
            <circle cx="151" cy="51" r="11" fill="#e4bd83" /><path d="M147 47h8v8h-8Z" fill="#846951" />
            <path d="M33 43h59m-47 8h38" stroke="#f5d7a9" />
          </svg>
        </Prop>
        {hasDoll && <Prop box={[185, 294, 88, 98]} label="Peach, the clockwork capy doll" item="pantry-clockwork-doll" doll
          activate={() => {}}><Keepsake kind="clockwork" /></Prop>}
        <Prop box={[800, 162, 66, 75]} label={dark ? 'Turn the pantry lantern on' : 'Turn the pantry lantern off'} pressed={dark}
          className="bakery-lantern-control" activate={() => {
            setDark(!dark)
            if (!dark && !hasMoth) {
              reveal('moth', 'Glimmer wakes up when the lantern goes out.')
              onPet('glimmer')
              setGuests(previous => previous.includes('glimmer') ? previous : [...previous, 'glimmer'])
            }
            else onSound('pop')
          }}>
          <svg viewBox="0 0 50 65" aria-hidden="true"><path d="M25 0v33" stroke="#e6cb9f" strokeWidth="3" />
            <circle cx="25" cy="40" r="8" fill="#dfbc87" stroke="#968170" strokeWidth="2" /></svg>
        </Prop>
        <div className="bakery-moth-perch" style={position([1153, 344, 193, 96])} aria-hidden="true">
          <svg viewBox="0 0 180 94">
            <path d="M18 63q65-20 146 0l-24 19H35Z" fill="#ac8876" stroke="#886b5d" strokeWidth="3" />
            <path d="M71 19l12-7 12 7v14l-12 7-12-7Zm23-1 12-7 12 7v14l-12 7-12-7Z" fill="#dcb779" stroke="#ac8759" strokeWidth="2" opacity=".85" />
          </svg>
        </div>
        {honeyOpen && <Food box={[1202, 454, 95, 77]} kind="honeycomb" id="pantry-golden-cake" />}
        <div className="bakery-hatch-clue" style={position([723, 236, 122, 66])} aria-label="Hatch engraving: moon, clover">
          <SymbolArt mark="moon" /><SymbolArt mark="clover" />
        </div>
        {!nursery && dials.map((mark, index) => <Prop key={index} box={[676 + index * 143, 456, 72, 64]}
          label={(index ? 'Right' : 'Left') + ' hatch dial: ' + mark} className="bakery-dial" activate={() => turnDial(index)}>
          <SymbolArt mark={mark} />
        </Prop>)}
        {nursery && <Prop box={[736, 348, 99, 104]} label="Moss, the mouse plush" item="pantry-mouse-plush" doll
          activate={() => {}}><Keepsake kind="mouse" /></Prop>}
      </>}
      <RoomResidents active={selected} residents={guests} looks={looks} positions={positions} movable={!roster}
        onSelect={setSelected} onMove={moveFriend} />
    </div>
    <h1 className="shop-title" id="visit-title" ref={headingRef} tabIndex={-1}>{pantry ? 'Hidden Pantry' : 'Bakery'}</h1>
    <button type="button" className="world-button character-select bakery-roster" aria-haspopup="dialog" {...rosterTap}>
      <Icon name="friends" size={22} /> <span>Character Select</span>
    </button>
    {pantry && <PantryBack activate={() => onPantry(false)} />}
    <p className="scene-caption shop-caption" role="status">{message || (!pantry ? 'Drag a treat to a friend to share it.' : '')}</p>
    {roster && <Modal title="Bakery friends" onClose={() => setRoster(false)}>
      <CharacterRoster room="living-room" roomLabels={BAKERY_LABELS} active={selected} looks={looks}
        locations={mapCharacters(id => guests.includes(id) ? ['living-room'] : [])}
        onChoose={id => {
          if (!guests.includes(id)) {
            moveFriend(id, ARRIVALS.find(spot => guests.every(guest => {
              const occupied = positions[guest]
              return !occupied || Math.abs(occupied.x - spot.x) > .12
            })) ?? DEFAULT_POSITIONS[id])
            setGuests([...guests, id])
          }
          setSelected(id)
          setRoster(false)
        }} onRemove={id => {
          const remaining = guests.filter(guest => guest !== id)
          setGuests(remaining)
          if (selected === id) setSelected(remaining[0] ?? null)
        }} />
    </Modal>}
  </section>
}

function PanelKey({ mark, onPress }: { mark: Mark; onPress: () => void }) {
  const tap = useTouchTap(onPress, true)
  return <button type="button" aria-label={'Press ' + mark} {...tap}><SymbolArt mark={mark} /></button>
}

function PantryBack({ activate }: { activate: () => void }) {
  const tap = useTouchTap(activate, true)
  return <button type="button" className="world-button bakery-back" {...tap}>Back to Bakery</button>
}
