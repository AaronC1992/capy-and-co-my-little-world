import { useContext, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, CSSProperties, Ref } from 'react'
import { PlayDrawing } from './DiscoveryArt'
import { Icon } from './Icon'
import { STORY_PAGES, StorybookArt } from './StorybookArt'
import { CHARACTERS, mapCharacters } from '../game/model'
import type { CharacterId, Looks, Spot } from '../game/model'
import type { OutsideConditions } from '../game/weather'
import { CharacterRoster, CharacterSelectButton } from './CharacterRoster'
import { ROOM_LABELS } from './HouseholdHome'
import type { FriendPlays } from './HouseDiscoveries'
import { Modal } from './Modal'
import { TravelHands } from './TravelHands'
import { captureWorldItem } from './WorldItemArt'
import { holdWorldItem, returnOneItem, worldItemKey } from '../game/worldItems'
import { RoomResidents } from './RoomResidents'
import { RoomView } from './RoomView'
import { ShelfItem } from './ShelfItems'
import { useTouchTap } from './useTouchTap'
import { PondGardenArt, PondLilyArt } from './NeighborhoodArt'
import { LibraryRoomArt } from './RoomMillwork'
import { OwlBookcase, PictureClue } from './SecretPuzzles'
import { OwlStoryRoom } from './OwlStoryRoom'
import { PondShell } from './BuildingSurprises'

const STORIES = [
  { title: 'A Meadow Morning', cover: '#9eb48a', pages: [
    'A little rabbit found a daisy beside the meadow path.',
    'A friend was waiting at the tall grass, so the rabbit brought the daisy along.',
    'They planted it beside the gate so the whole meadow could share it.',
  ] },
  { title: 'The Pond Parade', cover: '#8cabb9', pages: [
    'One tiny fish flicked its tail and made a ripple on the pond.',
    'The water beetles followed, paddling in a wiggly line around the lily pads.',
    'At last the frogs joined in, and the pond held a little parade.',
  ] },
  { title: 'Moon Garden', cover: '#ac93b0', pages: [
    'When the moon came out, the garden opened its silver flowers.',
    'Two friends took their lanterns outside and counted the flowers along the fence.',
    'They left one lantern by the gate to light the way for a late moth.',
  ] },
  { title: 'The Button Boat', cover: '#d8997f', pages: [
    'After the rain, a puddle was big enough to be an ocean.',
    'The friends folded a paper boat and tied on a spare button for an anchor.',
    'They watched it drift to the other side, waving like sailors from the shore.',
  ] },
  { title: 'A Cup for Two', cover: '#d6af72', pages: [
    'One friend brought the mint. The other brought two little cups.',
    'They set the cups on a sunny step and took turns pouring.',
    'By the time the tea cooled, they had decided to do it again tomorrow.',
  ] },
  { title: 'The Lost Ribbon', cover: '#87a998', pages: [
    'A long pink ribbon slipped off a basket and went sailing in the wind.',
    'The friends followed it past three round bushes and a wobbly fence.',
    'They found it on a branch and tied a bow there for everyone to see.',
  ] },
]

const BOOK_SPOTS = [
  { x: 308, y: 410 }, { x: 397, y: 416 }, { x: 486, y: 410 },
  { x: 998, y: 410 }, { x: 1087, y: 416 }, { x: 1176, y: 410 },
]
type LibraryBook = { spot: Spot }
const LIBRARY_LABELS = { ...ROOM_LABELS, 'living-room': 'Little Library' }

function BookProp({ book }: { book: number }) {
  return <svg viewBox="0 0 82 65" aria-hidden="true">
    <ellipse cx="40" cy="57" rx="33" ry="4" fill="#8f735f" opacity=".22" />
    <path d="M14 46h55v12H13q-6-3 1-12Z" fill="#f4e5c5" stroke="#977f72" strokeWidth="1.8" />
    <path d="M16 53h50m-39-3h32" stroke="#c9ab8c" strokeWidth="1" />
    <path d="M12 46 21 9h52l-8 40H12Z" fill={STORIES[book].cover} stroke="#977f72" strokeWidth="2" strokeLinejoin="round" />
    <path d="m25 13-7 30h40l6-30Z" fill="none" stroke="#fff0d1" strokeWidth="1.5" />
    <path d="M17 47 26 10" stroke="#fff1d1" strokeWidth="1.8" opacity=".47" />
    <g fill="#f2dab4" stroke="#a78b78" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round">
      {book === 0 && <path d="M43 29q-9-6-4-11 7-4 7 6 9-7 12-2 1 6-8 9 6 7 0 10-7 1-8-8-7 6-10 1-1-5 11-5Z" />}
      {book === 1 && <path d="M39 22q12-3 18 6-7 8-18 5l-9 3 3-8-3-6Z" />}
      {book === 2 && <path d="M49 17q-13 5-10 14 1 6 12 5-17 9-23-3-2-12 21-16Z" />}
      {book === 3 && <path d="M27 30h31l-7 8H34Zm14 0V17l13 13Z" />}
      {book === 4 && <path d="M29 26h24l-4 13H33Zm24 1q12-2 8 5-3 4-9 4" />}
      {book === 5 && <path d="M43 29q-18-2-12-9 7-4 13 9 9-15 16-7 3 7-16 7l-8 12m8-12 13 12" fill="none" stroke="#f3ddb9" strokeWidth="3" />}
    </g>
    {book === 2 && <g fill="#ffce5e" stroke="#79483b" strokeWidth="1.5">
      <path d="M53 49v15l5-4 6 4V49Z"/>
      <path className="story-twinkle" d="M68 1q1 9 10 11-9 2-10 11-2-9-11-11Q66 10 68 1Z" />
    </g>}
  </svg>
}

function LibraryIllustration({ book }: { book: number }) {
  if (book === 3) return <g stroke="#84766c">
    <path d="M25 81q30-11 61-5t61 1v13l-61 9-61-11Z" fill="#c0d9d7" />
    <path d="m51 66 43-9 36 8-19 19H70Z" fill="#e6b8a6" />
    <path d="M84 62V33l28 24Z" fill="#fff0cb" /><path d="M80 50 63 61l17 3Z" fill="#abc1ab" />
    <path d="M108 77h12l-5 13" fill="none" /><circle cx="114" cy="90" r="4" fill="#c49587" />
  </g>
  if (book === 4) return <g stroke="#96796a">
    <path d="M19 82q65-13 134 0v9l-67 8-67-8Z" fill="#d9b48c" />
    {[62, 104].map((x, i) => <g key={x} transform={`translate(${x} 0)`}>
      <path d="M-13 63h26l-4 19H-9Z" fill={i ? '#9ab6a5' : '#d8a1b6'} />
      <path d="M13 66q14-3 10 6-4 6-13 4" fill="none" />
      <ellipse cy="63" rx="13" ry="4" fill="#d8ba79" />
      <path d="M0 56q-8-10 0-17m8 16q-5-8 1-12" fill="none" stroke="#d2b7a2" strokeWidth="1.9" strokeLinecap="round" />
    </g>)}
  </g>
  if (book === 5) return <g stroke="#7c836d">
    <path d="M25 82q14-25 43-15 14-24 42-15 24-10 40 28l-64 18Z" fill="#a7bf94" />
    <path d="M104 84V39m0 21-15-18m15 15 19-17" fill="none" stroke="#927361" strokeWidth="5" />
    <path d="M105 56Q76 35 76 49q-1 14 29 7 23-21 29-7 5 16-29 7l-14 19m14-19 17 21" fill="#d99ab1" stroke="#a27490" strokeWidth="2" />
    <path d="M45 74q-3-14 13-12m-7 18q11-3 13-10" fill="none" stroke="#dbe6bb" strokeWidth="2" />
  </g>
  return null
}

function LibraryButton({ onActivate, ...props }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> & { onActivate: () => void }) {
  const tap = useTouchTap(onActivate, true)
  return <button type="button" {...props} {...tap} />
}

export function LittleLibrary({ inside, onInside, headingRef, looks, outside, traveler = 'mochi', onChime }: {
  inside: boolean; onInside: (value: boolean) => void
  headingRef: Ref<HTMLHeadingElement>; looks: Looks; outside: OutsideConditions; traveler?: CharacterId; onChime: () => void
}) {
  const [guests, setGuests] = useState<CharacterId[]>(() => [...new Set<CharacterId>(['mochi', 'biscuit', traveler])])
  const [active, setActive] = useState<CharacterId | null>(traveler)
  const [positions, setPositions] = useState<Partial<Record<CharacterId, Spot>>>({ mochi: { x: .51, y: .86 }, biscuit: { x: .65, y: .88 } })
  const [books, setBooks] = useState<LibraryBook[]>(() => BOOK_SPOTS.map(spot => ({ spot })))
  const [reading, setReading] = useState<{ book: number; page: number } | null>(null)
  const [roster, setRoster] = useState(false)
  const [reaction, setReaction] = useState<FriendPlays>({})
  const [bell, setBell] = useState(0)
  const [puppet, setPuppet] = useState(0)
  const [message, setMessage] = useState('')
  const activeName = CHARACTERS.find(friend => friend.id === active)?.name
  const travel = useContext(TravelHands)!
  const shelves = useRef<HTMLDivElement>(null)
  const bookKey = (i: number) => worldItemKey('little-library', 'library-book-' + i)
  const heldBook = active ? books.findIndex((_, i) => travel.items.items[bookKey(i)]?.holder === active) : -1

  function react(ids: readonly CharacterId[]) {
    setReaction(previous => ({ ...previous, ...Object.fromEntries(ids.map(id => [id, { kind: 'greetings', beat: Date.now() }])) }))
  }

  function openBook(book: number) {
    setReading({ book, page: book === 2 ? -1 : 0 })
  }

  function giveBook(book: number, id: CharacterId) {
    const source = shelves.current?.querySelector('[data-item="library-book-' + book + '"]')
    if (!source || !shelves.current) return
    const art = captureWorldItem(source, shelves.current)
    if (!art) return
    const spot = positions[id] ?? { x: .5, y: .85 }
    travel.update(previous => holdWorldItem(previous, { ...art, item: 'library-book-' + book, label: STORIES[book].title,
      origin: 'little-library', room: 'little-library', spot, grab: true }, 'little-library', spot, id))
    travel.onTraveler(id)
    setActive(id)
    react([id])
    onChime()
    setMessage(`${CHARACTERS.find(friend => friend.id === id)?.name} is holding ${STORIES[book].title}.`)
  }

  function returnBook(id: CharacterId) {
    const index = books.findIndex((_, i) => travel.items.items[bookKey(i)]?.holder === id)
    if (index >= 0) travel.update(previous => returnOneItem(previous, bookKey(index)))
  }

  function moveFriend(id: CharacterId, spot: Spot) {
    const neighbor = guests.find(friend => {
      const nearby = positions[friend]
      return friend !== id && nearby && Math.abs(nearby.x - spot.x) < .17 && Math.abs(nearby.y - spot.y) < .22
    })
    if (neighbor) react([id, neighbor])
    setPositions(previous => ({ ...previous, [id]: spot }))
  }

  return <section className="world-visit" aria-labelledby="visit-title">
    <h1 className="sr-only" id="visit-title" ref={headingRef} tabIndex={-1}>Little Library</h1>
    <CharacterSelectButton onOpen={() => setRoster(true)} />
    {inside ? <OwlStoryRoom guests={guests} active={active} looks={looks} select={setActive} onChime={onChime} leave={() => onInside(false)}/> :
    <div className="world-visit-scene library-scene">
      <RoomView room="living-room" scenery={<LibraryRoomArt outside={outside} />}>
        <RoomResidents active={active} residents={guests} looks={looks} positions={positions} movable
          onSelect={setActive} onMove={moveFriend} friendPlays={reaction} />
        <OwlBookcase hint={() => openBook(2)} enter={() => { onChime(); onInside(true) }} onChime={onChime} />
        <LibraryButton className="owl-bookmark" aria-label="Look inside the owl book" onActivate={() => openBook(2)}>
          <svg viewBox="0 0 70 48" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
            <g className="owl-book-page">
              <path d="M36 17Q50 6 65 11L61 27Q49 24 36 31Z" fill="#fff4d6" stroke="#774639" strokeWidth="1.6"/>
              <path d="M40 19Q49 12 60 14M40 23Q48 17 58 18" fill="none" stroke="#d9a474" strokeWidth="1.5"/>
            </g>
            <path d="M45 16V44L53 38L61 44V16" fill="none" stroke="#fff7dc" strokeWidth="5"/>
            <path d="M45 16Q53 13 61 16V44L53 38L45 44Z" fill="#ffb43f" stroke="#49332f" strokeWidth="2.4"/>
            <path d="M48 20V37M58 20V37" stroke="#ffe58c" strokeWidth="1.6"/>
            <path d="M53 8Q55 17 64 19Q55 21 53 31Q51 21 42 19Q51 17 53 8Z" fill="#fff5ab" stroke="#74402b" strokeWidth="1.8"/>
          </svg>
        </LibraryButton>
        <div ref={shelves} className="shelf-stock library-props">
          {books.map(({ spot }, i) => <ShelfItem key={STORIES[i].title} id={`library-book-${i}`}
            label={STORIES[i].title} base={[spot.x, spot.y]} active={active} enabled className="library-book-prop"
            onToggle={() => openBook(i)} onDrop={(position, recipient) => {
              if (recipient) giveBook(i, recipient)
              else setBooks(previous => previous.map((entry, book) => book === i ? { spot: {
                x: Math.max(40, Math.min(1480, position.x)), y: Math.max(258, Math.min(495, position.y)),
              } } : entry))
            }}><BookProp book={i} /></ShelfItem>)}
        </div>
        <LibraryButton className="library-feature library-bell" aria-label="Ring the desk bell" data-world-item="desk-bell" data-world-label="Desk bell" onActivate={() => {
          setBell(count => count + 1)
          react(guests)
          onChime()
          setMessage('The desk bell rings and the friends wave.')
        }}>
          <svg key={bell} data-bell={bell} viewBox="0 0 58 55" aria-hidden="true">
            <ellipse cx="29" cy="50" rx="23" ry="4" fill="#8f735f" opacity=".25" />
            <path d="M7 42h44v8H7Z" fill="#b38e71" stroke="#94765f" strokeWidth="1.6" />
            <path d="M12 41q0-23 17-23t17 23Z" fill="#dfbd79" stroke="#a58161" strokeWidth="2" />
            <circle cx="29" cy="13" r="4" fill="#e4bd76" stroke="#a58161" strokeWidth="2" />
            <path d="M19 32q3-9 8-9m-10 15h25" fill="none" stroke="#f6dfa8" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M3 19l5 4m47-4-5 4" fill="none" stroke="#fae5b0" strokeWidth="3" />
          </svg>
          <span>Desk bell</span>
        </LibraryButton>
        <LibraryButton className="library-feature library-puppet" aria-label="Play the owl puppet" data-world-item="owl-puppet" data-world-label="Owl puppet" onActivate={() => {
          setPuppet(count => count + 1)
          if (active) react([active])
          onChime()
          setMessage('The owl puppet pops up to say hello.')
        }}>
          <svg viewBox="-32 -30 64 64" aria-hidden="true">
            <rect x="-29" y="-27" width="58" height="52" rx="7" fill="#ae8ea3" stroke="#927687" strokeWidth="2" />
            <path d="M-24-22h48v41h-48Z" fill="#e7c89f" />
            <g key={puppet} data-puppet={puppet} transform="translate(0 3) scale(.78)" stroke="#765d66" strokeWidth="2"><PlayDrawing kind="owl" /></g>
            <path d="M-24-21h48v5q-6 4-10 0-5 4-10 0-4 4-9 0-5 4-10 0-5 4-9 0Z" fill="#d2a7ba" stroke="#ab849a" strokeWidth="1" />
            <path d="M-28 17h56v8h-56Z" fill="#b28875" />
          </svg>
          <span>Owl puppet</span>
        </LibraryButton>
      </RoomView>
    </div>}
    {!inside && <div className="library-controls">
      {active && activeName && heldBook >= 0 && <>
        <LibraryButton className="world-button world-primary" onActivate={() => { openBook(heldBook); react(guests) }}>Read with {activeName}</LibraryButton>
        <LibraryButton className="world-button" onActivate={() => { returnBook(active); setMessage('The book is back on the table.') }}>Return book</LibraryButton>
      </>}
      <p className="scene-caption" role="status">{message || 'Tap a book to read, or drag it to a friend.'}</p>
    </div>}
    {reading && <Modal title={STORIES[reading.book].title} closeLabel="Close book" onClose={() => setReading(null)}>
      <div className="library-reader">
        {reading.page === -1 ? <PictureClue/> : <svg viewBox="0 8 172 109" aria-hidden="true"><StorybookArt page={STORY_PAGES[reading.book % STORY_PAGES.length]}
          illustration={reading.book >= STORY_PAGES.length ? <LibraryIllustration book={reading.book} /> : undefined} play={reading.page} animated /></svg>}
        <div className="library-page-controls">
          <LibraryButton className="world-button library-previous" disabled={reading.page === (reading.book === 2 ? -1 : 0)}
            aria-label="Previous page" onActivate={() => setReading({ ...reading, page: reading.page - 1 })}><Icon name="arrow" size={21} /></LibraryButton>
          <p role="status">{STORIES[reading.book].pages[reading.page]}</p>
          <LibraryButton className="world-button" disabled={reading.page === STORIES[reading.book].pages.length - 1}
            aria-label="Next page" onActivate={() => setReading({ ...reading, page: reading.page + 1 })}><Icon name="arrow" size={21} /></LibraryButton>
        </div>
        {active && activeName && heldBook !== reading.book && <LibraryButton className="world-button"
          onActivate={() => giveBook(reading.book, active)}>Give book to {activeName}</LibraryButton>}
      </div>
    </Modal>}
    {roster && <Modal title="Library friends" onClose={() => setRoster(false)}>
      <CharacterRoster room="living-room" roomLabels={LIBRARY_LABELS} active={active} looks={looks}
        locations={mapCharacters(id => guests.includes(id) ? ['living-room'] : [])}
        onChoose={id => {
          if (!guests.includes(id)) {
            setGuests([...guests, id])
            setPositions(previous => ({ ...previous, [id]: { x: .28 + .1 * (guests.length % 5), y: .7 + .09 * (guests.length % 3) } }))
          }
          setActive(id)
          setRoster(false)
        }}
        onRemove={id => {
          const remaining = guests.filter(friend => friend !== id)
          setGuests(remaining)
          if (id === active) setActive(remaining[0] ?? null)
        }} />
    </Modal>}
  </section>
}

const LILY_PADS = [[31, 63], [51, 54], [67, 65], [52, 73]] as const

export function PondGarden({ headingRef, looks, traveler, phase, onChime }: { onChime: () => void; phase: OutsideConditions['phase']; headingRef: Ref<HTMLHeadingElement>; looks: Looks; traveler: CharacterId }) {
  const [position, setPosition] = useState({ x: .18, y: .83 })
  const [pad, setPad] = useState(0)
  const [hops, setHops] = useState(0)
  const [ripple, setRipple] = useState<{ x: number; y: number; count: number } | null>(null)
  function splash(x: number, y: number) {
    setRipple(previous => ({ x, y, count: (previous?.count ?? 0) + 1 }))
  }

  return <section className="world-visit" aria-labelledby="visit-title">
    <h1 className="sr-only" id="visit-title" ref={headingRef} tabIndex={-1}>Pond Garden</h1>
    <p className="scene-caption pond-caption">Tap the water or help the frog hop.</p>
    <div className="world-visit-scene pond-scene room-view">
      <PondGardenArt phase={phase} />
      <button className="pond-water" type="button" aria-label="Make ripples in the pond" onClick={event => {
        const box = event.currentTarget.parentElement!.getBoundingClientRect()
        splash(event.detail ? (event.clientX - box.left) / box.width * 100 : 50,
          event.detail ? (event.clientY - box.top) / box.height * 100 : 63)
      }} />
      {LILY_PADS.map(([x, y], index) => <span key={index} aria-hidden="true" className="pond-lily-pad" data-world-item={`lily-pad-${index}`}
        data-world-label="Lily pad" style={{ left: `${x}%`, top: `${y}%` }}><PondLilyArt /></span>)}
      <LibraryButton className="pond-frog" aria-label="Help the frog hop" data-pad={pad}
        data-world-item="pond-frog" data-world-label="Pond frog"
        style={{ left: `${LILY_PADS[pad][0]}%`, top: `${LILY_PADS[pad][1]}%` } as CSSProperties} onActivate={() => {
          const next = (pad + 1) % LILY_PADS.length
          setHops(n => Math.min(3, n + 1))
          setPad(next)
          const [x, y] = LILY_PADS[next]
          splash(x, y)
        }}>
        <svg viewBox="-25 -19 50 42" aria-hidden="true"><PlayDrawing kind="frog" /></svg>
      </LibraryButton>
      <PondShell pads={LILY_PADS} hops={hops} pad={pad} onChime={onChime}/>
      <RoomResidents looks={looks} residents={[traveler]} active={traveler} positions={{ [traveler]: position }}
        movable onMove={(_, spot) => setPosition(spot)} onSelect={() => {}} />
      {ripple && <span key={ripple.count} className="pond-ripple" aria-hidden="true" style={{ left: `${ripple.x}%`, top: `${ripple.y}%` }} />}
    </div>
  </section>
}
