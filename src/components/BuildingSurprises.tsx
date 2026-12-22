import { useContext, useState } from 'react'
import { companions, edible, lostBooks, pearls, treasures } from '../game/roomSecrets'
import type { Collection, Treasure } from '../game/roomSecrets'
import { TravelHands } from './TravelHands'
import { PrizeDoll } from './SecretArt'
import { Slot, Volume } from './SecretPuzzles'
import { TreasureArt } from './TreasureArt'

function at(x: number, y: number) {
  return { left: x + '%', top: y + '%' }
}

export function Prize({ collection, kind, x, y }: {
  collection?: Collection; kind?: Treasure; x: number; y: number
}) {
  const doll = collection && companions[collection]
  if (doll && collection) return <button type="button" data-world-item={'hideaway-' + doll.id} aria-label={doll.name}
    data-world-grab="" data-world-doll="" className="story-prop story-prize" style={at(x,y)}>
    <PrizeDoll doll={doll} collection={collection}/>
  </button>
  if (kind) return <button type="button" data-world-item={'treasure-' + kind} aria-label={treasures[kind]}
    data-world-grab="" data-world-food={edible(kind) || undefined} className="story-prop story-treat" style={at(x,y)}>
    <TreasureArt kind={kind}/>
  </button>
  return null
}

function Pearl({ i, empty }: { i: number; empty?: boolean }) {
  return <svg viewBox="0 0 64 64" fill="none" stroke="#6b5363" strokeWidth="2.8" aria-hidden="true">
    <circle cx="32" cy="32" r="27" fill={empty?'#386075':['#f798bd','#ffd471','#80dafa'][i]} stroke={empty?'#fff6cc':'#695369'} strokeDasharray={empty?'4 4':undefined}/>
    <path d="M13 24q3-10 14-11" stroke="#fff4de" strokeWidth="5" strokeLinecap="round"/>
    <path d={['M32 44q-22-15-12-23 6-5 12 3 7-8 12-3 10 8-12 23Z','M32 16 36 27 48 27 39 35 43 47 32 40 21 47 25 35 16 27 28 27Z','M32 14 46 33 32 50 18 33Z'][i]} fill="#fffbe7"/>
  </svg>
}

export function PondShell({ pads, hops, pad, onChime }: {
  pads: readonly (readonly [number, number])[]; hops: number; pad: number; onChime: () => void
}) {
  const { items } = useContext(TravelHands)!
  const [showHint,hint] = useState(false)
  const open = pearls.every(id => items.installed?.includes(id))
  return <>
    {pearls.map((id,i)=>i < hops && i !== pad && !items.installed?.includes(id) &&
      <button key={id} type="button" className="story-prop pond-pearl" style={at(pads[i][0],pads[i][1]-1.8)}
        data-world-grab="" data-world-item={id} aria-label={id.replace('-', ' ')}><Pearl i={i}/></button>)}
    <div className="pearl-shell" data-open={open}>
      <svg viewBox="0 0 180 102" aria-hidden="true" fill="#58b5b3" stroke="#325e70" strokeWidth="3">
        <path d="M37 83Q-5 48 22 38 12 14 49 21 61 0 90 14 120 0 131 21 168 14 158 38 185 48 143 83Z"/>
        <path d="M23 38 70 80M48 20l32 60M90 14v66m41-60L99 80m58-42-48 42" stroke="#b4f5da"/>
        <path d="M12 68Q89 50 168 68L147 94H33Z" fill="#beeab8"/>
      </svg>
      {!open && <div className="pearl-hollows">{pearls.map((id,i)=><Slot key={id} id={id} room="pond-garden"
        label={id.replace('-', ' ') + ' hollow'} onChime={onChime} hint={()=>hint(true)}>
        <Pearl i={i} empty={!items.installed?.includes(id)}/>
      </Slot>)}</div>}
      {open && <><Prize collection="pond" x={32} y={54}/><Prize kind="float" x={72} y={58}/></>}
    </div>
    {showHint && !open && <span className="frog-spark" style={at(pads[pad][0],pads[pad][1]-6)} aria-hidden="true">&#10023;</span>}
  </>
}

function CottageCache({ willow, onChime }: { willow: boolean; onChime: () => void }) {
  const {items} = useContext(TravelHands)!
  const id = willow ? 'moon-seed' : 'acorn-key'
  const open = items.installed?.includes(id)
  const [hint,setHint] = useState(false)
  return <div className={'cottage-cache ' + (willow ? 'moon-planter':'honey-house')} data-open={!!open}>
    <svg viewBox="0 0 180 142" aria-hidden="true" stroke="#80533e" strokeWidth="3" strokeLinejoin="round" fill="none">
      {willow ? <>
        <path d="M89 106Q-10 96 14 51q45 4 75 55Q129 49 166 53 173 99 89 106Z" fill="#83b779"/>
        <path d="M21 58q33 13 48 34m89-31q-25 8-47 31" stroke="#476d48"/>
        {open && <g className="moon-bloom">
          {[0,45,90,135,180,225,270,315].map(a=><ellipse key={a} transform={'rotate('+a+' 89 54)'} cx="89" cy="29" rx="18" ry="27" fill={a%90?'#ffeaab':'#ffe0ee'}/>)}
          <circle cx="89" cy="54" r="24" fill="#ffbd70"/>
        </g>}
        <path d="M27 92H153L138 133H42Z" fill="#b7776c"/>
        <rect x="19" y="84" width="142" height="17" rx="7" fill="#e7a575"/>
        <path d="M47 111q10 18 21 0 10 18 21 0 10 18 21 0 10 18 21 0" stroke="#fff0bb"/>
      </> : <>
        <rect x="21" y="40" width="138" height="91" rx="9" fill="#b87851"/>
        <path d="M31 122V53H149v69Z" fill="#613b41"/>
        <path d="M5 56 90 7l85 49-9 12H14Z" fill="#df9956"/>
        <path d="M21 55 90 17l69 38M68 41h44" stroke="#ffdc90" strokeWidth="5"/>
        {!open && <><path d="M32 59H148V121H32Z" fill="#f5c76f"/>
          <path d="M45 65v47m88-47v47m-43-47v47" stroke="#c98148"/></>}
        <rect x="12" y="122" width="156" height="12" rx="5" fill="#f7bd74"/>
      </>}
    </svg>
    {open ? <>
      <Prize collection={willow?'willow':'capy'} x={32} y={willow?41:61}/>
      <Prize kind={willow?'nectar':'cake'} x={72} y={willow?47:65}/>
    </> : <Slot id={id} room={willow?'willow-cottage/living-room':'capy-cottage/living-room'}
      label={willow?'Plant the moonflower seed':'Acorn keyhole'} onChime={onChime} hint={()=>setHint(!hint)}>
      <TreasureArt kind={willow?'seed':'key'}/>
    </Slot>}
    {hint && !open && <div className="cache-hint">
      <svg viewBox="0 0 80 60" aria-hidden="true" fill="#ffc290" stroke="#7b4a37" strokeWidth="3" strokeLinejoin="round">
        {willow ? <><path d="M40 28Q1-10 10 25q0 14 12 11-17 28 18 6 35 22 18-6 12 3 12-11 9-35-30 3Z" fill="#c39add"/><path d="M40 48V25l-7-10m7 10 7-10" fill="none"/></> :
          <><path d="M5 50V9h10v26h50V22h10v28H65v-7H15v7Z"/><path d="M15 21h19v14H15Z" fill="white"/><path d="M34 18h29v17H34Z" fill="#bda8d6"/></>}
      </svg>
      <TreasureArt kind={willow?'seed':'key'}/>
    </div>}
  </div>
}

export default function BuildingSurprises({room,onChime}: { room: string; onChime: () => void }) {
  const {items} = useContext(TravelHands)!
  const book = lostBooks.find(book=>book.shop===room)
  if (book && !items.installed?.includes(book.id)) return <button type="button" data-world-item={book.id}
    aria-label={book.name + ' library book'} className="story-prop wandering-book" data-world-grab="" style={at(book.shop === 'flower-shop' ? 62.7 : book.shop === 'music-shop' ? 85 : 16.5, book.shop === 'flower-shop' ? 27 : book.y)}>
    <Volume book={book}/>
  </button>
  if (room.endsWith('/living-room')) return <CottageCache willow={room.startsWith('willow-')} onChime={onChime}/>
  const willow = room === 'willow-cottage/backyard'
  const id = willow ? 'moon-seed' : 'acorn-key'
  if ((!willow && room !== 'capy-cottage/bedroom') || items.installed?.includes(id)) return null
  return <button type="button" className="story-prop cottage-token" style={willow ? at(59.2,32) : at(37,34)}
    aria-label={willow?'Moonflower seed':'Acorn key'} data-world-item={id} data-world-grab="">
    <TreasureArt kind={willow?'seed':'key'}/>
  </button>
}
