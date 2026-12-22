import { useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { canInstall, install, lostBooks } from '../game/roomSecrets'
import type { LostBook } from '../game/roomSecrets'
import { TravelHands } from './TravelHands'
import { LibraryCase } from './RoomMillwork'
import { VillageArt } from './VillageArt'
import './secret-game.css'

// Dragging or carrying an object uses WorldItemTransfer. Tapping the fixture
// also works when a friend in this room already has the right piece in a paw.
export function Slot({ room, id, label, children, onChime, hint }: {
  room: string; id: string; label: string; children: ReactNode; onChime: () => void; hint?: () => void
}) {
  const { items, update } = useContext(TravelHands)!
  const filled = items.installed?.includes(id)
  return <button type="button" className="story-slot" aria-label={label} data-secret-slot={id} disabled={filled}
    onClick={event => {
      if (items.held) return
      const stage = event.currentTarget.closest('.room-stage, .world-visit-scene')
      const match = Object.values(items.items).find(item => item.holder && item.room === room && canInstall(room, id, item)
        && stage?.querySelector('[data-resident="' + item.holder + '"]'))
      if (match) {
        update(previous => install(previous, room, id, match))
        onChime()
      } else hint?.()
    }}>{children}</button>
}

export function Volume({ book, empty = false }: { book: LostBook; empty?: boolean }) {
  return <svg viewBox="0 0 76 94" aria-hidden="true" stroke={book.edge} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
    {!empty && <>
      <path d="M7 79V11q0-6 7-6h54v80H13Q7 85 7 79Z" fill={book.edge}/>
      <path d="M9 82Q8 76 15 75h50v11H16q-7 0-7-4Z" fill="#ffeac5"/>
      <path d="M20 80h43" stroke="#bd8558" strokeWidth="1.5"/>
      <path d="M44 79v14l6-5 6 5V79" fill="#f6b44f"/>
    </>}
    <path d="M7 81V13Q7 6 15 6h53v70H14Q7 76 7 81Z" strokeDasharray={empty ? '4 6' : undefined} fill={empty ? '#7e594b' : book.color} />
    {!empty && <><path d="M17 7v68M8 17h8M8 64h8" /><path d="M22 12h40v58H22Z" stroke="#ffe09b" strokeWidth="1.6"/></>}
    <g transform={empty ? 'translate(-4 0)' : undefined} stroke="#734328" fill="#ffcc66">
      <path d="M42 13 47 21 42 26 37 21Z" fill="#ffe6a7" strokeWidth="1.3"/>
      {book.shop === 'bakery' && <>
        <path d="M25 49Q24 28 42 30 61 30 60 49 60 57 52 57H32q-8-1-7-8Z"/>
        <path d="M32 34l4 8m4-11 4 9m4-9 4 8" stroke="#a3622e"/>
      </>}
      {book.shop === 'flower-shop' && <>
        {[0,72,144,216,288].map(a => <ellipse key={a} cx="42" cy="34" rx="6" ry="9" transform={'rotate('+a+' 42 43)'} fill="#ffc5c7" strokeWidth="1.6"/>)}
        <circle cx="42" cy="43" r="6" />
      </>}
      {book.shop === 'music-shop' && <path d="M36 45V30l20-5v24q-9 11-13 1-1-8 8-7V33l-11 3v16q-7 10-14 2-3-10 10-9Z" fill="#ffe599"/>}
      <path d="M34 64h16" stroke="#fff1bd"/>
    </g>
  </svg>
}

export function PictureClue() {
  const { items } = useContext(TravelHands)!
  return <div className="owl-map" role="img" aria-label="Bring the loaf book from the bakery, the rose book from the flower shop and the song book from the music shop to the right bookcase.">
    {lostBooks.map(book => <div key={book.id} data-found={items.installed?.includes(book.id)}>
      <VillageArt place={book.shop}/>
      <svg viewBox="0 0 40 26" aria-hidden="true"><path d="M20 4v13m-8-6 8 8 8-8" fill="none" stroke="#98533b" strokeWidth="5" strokeLinecap="round"/></svg>
      <Volume book={book}/>
    </div>)}
    <svg className="owl-destination" viewBox="0 0 100 128" aria-hidden="true" stroke="#83513e" strokeWidth="3" fill="none">
      <path d="M6 123V32Q7 8 51 8t43 24v91Z" fill="#d5a071"/>
      <rect x="13" y="30" width="74" height="73" rx="4" fill="#805341"/>
      {Array.from({length:8}, (_,i) => <g key={i} transform={'translate('+(15+i*9)+' 0)'}>
        <path d="M0 50V33h8v17m-8 47V80h8v17" fill={['#88b390','#ffb576','#8fa6cd'][i%3]} strokeWidth="1"/>
      </g>)}
      <path d="M12 52h76m-76 26h76m-76 23h76" stroke="#ffe4a8" strokeWidth="5"/>
      <path d="M17 57h17v17H17ZM42 57h17v17H42ZM66 57h17v17H66Z" strokeDasharray="4 2" stroke="#ffde93" strokeWidth="2"/>
      <path d="M12 111h76"/>
    </svg>
  </div>
}

export function OwlBookcase({ enter, hint, onChime }: { enter: () => void; hint: () => void; onChime: () => void }) {
  const { items } = useContext(TravelHands)!
  const open = lostBooks.every(book => items.installed?.includes(book.id))
  // A touch releases over the new door after the last book goes in. Let the
  // hinge finish before accepting a fresh press, including with reduced motion.
  const [ready, setReady] = useState(open)
  useEffect(() => {
    if (!open || ready) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setReady(true), reduced ? 400 : 1650)
    return () => window.clearTimeout(timer)
  }, [open, ready])
  const returning = lostBooks.some(book => {
    const item = items.items[book.shop + '/' + book.id]
    return item && (item.room === null || item.room === 'little-library' || item.holder)
  })
  return <div className="owl-case" data-open={open} data-room-entry={returning || open || undefined}>
    <button className="owl-door" type="button" aria-label="Enter the owl story room" disabled={!ready} onClick={enter}>
      <svg viewBox="0 0 306 520" stroke="#734336" strokeWidth="3" fill="none" aria-hidden="true">
        <path d="M26 407V151a127 107 0 0 1 254 0v256Z" fill="#674561"/>
        <path d="M44 394V159a109 96 0 0 1 218 0v235Z" stroke="#ffcd78" strokeWidth="6" fill="#463863"/>
        <circle cx="152" cy="158" r="72" fill="#9a718d" stroke="none"/>
        <circle cx="152" cy="158" r="59" fill="#ffde93" stroke="none"/>
        {[0,1,2,3,4,5].map(i=><path key={i} d={'M'+(111-i*14)+' '+(281+i*21)+'h'+(84+i*28)+'l12 21H'+(99-i*14)+'Z'} fill={i%2 ? '#d29377' : '#f3c688'}/>)}
        <path d="M95 137v-32l32 16q22-8 49 0l33-16-2 42q18 72-54 77-75-6-58-87Z" fill="#bb8068"/>
        {[127,178].map(x=><g key={x}><circle cx={x} cy="158" r="24" fill="#fff1ce"/><path d={'M'+(x-9)+' 160q9-13 18 0'} strokeWidth="5"/></g>)}
        <path d="m144 173 9 11 9-11Z" fill="#faaf47"/>
        <path d="M84 241q30-16 69 1 37-17 70-1v29q-32-11-70 5-34-16-69-5Z" fill="#ffefc9"/>
        <path d="M153 244v30m-53-22q16-6 34 1m39 0q16-6 34 0"/>
        <g className="story-twinkle" fill="#fff8ad" stroke="none">{[[70,198],[91,84],[223,205],[239,288],[82,294],[211,94]].map(([x,y])=>
          <path key={x} transform={'translate('+x+' '+y+')'} d="M0-16Q2-3 11 0 2 2 0 16-2 2-11 0-2-3 0-16Z"/>)}</g>
      </svg>
    </button>
    <div className="owl-hinge">
      <svg viewBox="0 0 306 520" aria-hidden="true"><LibraryCase x={0} variant={2} emptyMiddle/></svg>
      <div className="owl-slots">
        {lostBooks.map(book => <Slot key={book.id} room="little-library" label={book.name + ' shelf slot'} id={book.id} onChime={onChime} hint={hint}>
          <Volume book={book} empty={!items.installed?.includes(book.id)}/>
        </Slot>)}
      </div>
    </div>
  </div>
}
