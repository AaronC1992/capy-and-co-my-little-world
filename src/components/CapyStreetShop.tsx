import { PottingHouse, AirMailDepot, ListeningLounge } from './ShopScenes'
import { useId, useState } from 'react'
import type { ReactNode, Ref } from 'react'
import { CAPY_STREET_SHOPS } from '../game/globe'
import { mapCharacters } from '../game/model'
import type { CharacterId, Looks, Spot } from '../game/model'
import type { OutsideConditions } from '../game/weather'
import type { StoragePort } from '../game/storage'
import type { Workshop } from '../game/workshops'
import { RoomWindow, WoodFloor, WallPanels } from './RoomMillwork'
import { ShopStage } from './ShopStage'
import { RoomResidents } from './RoomResidents'
import { CharacterRoster, CharacterSelectButton } from './CharacterRoster'
import { ROOM_LABELS } from './HouseholdHome'
import { Modal } from './Modal'
import { Blossom, Leaf, Star, TreasureStage } from './WorkshopArt'
import { Florist, MusicStudio, PostOffice, useDiscoveries } from './WorkshopPlay'
import './workshop.css'

type Shop = Exclude<Workshop, 'salon'>

const palette = {
  'flower-shop': ['#cfeee0', '#fff4d7', '#268D83', '#99d9bc', '#49332F'],
  'post-office': ['#9ab7c6', '#f5e0bf', '#587e91', '#90b0b7', '#886559'],
  'music-shop': ['#907ca5', '#edc1aa', '#715570', '#b07b87', '#694650'],
}

function Lights({ shop }: { shop: Shop }) {
  return <g>
    {[-1,1].map(s => <g key={s} transform={`translate(1100 0) scale(${s} 1)`}>
      <path d="M0 4Q447 158 1100 2" stroke="#776150" strokeWidth="4" fill="none" />
      {Array.from({ length: 17 }, (_,i) => {
        const t = (i+.4) / 17
        return <g key={i} transform={`translate(${894*t+206*t*t} ${4+307*t*(1-t)})`}>
          <path d="M0 0v12" strokeWidth="5" />
          {shop === 'music-shop' && i%2 ? <Star y={22} scale={.82} color="#fbd487" /> : <>
            <circle cy="18" r="23" fill="#fff8bc" opacity=".19" stroke="none" />
            <circle cy="18" r="9" fill="#fff4b7" stroke="#ba9059" />
          </>}
        </g>
      })}
    </g>)}
  </g>
}

function FloristCounter() {
  return <g stroke="#49332F" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    <rect x="474" y="468" width="572" height="122" rx="16" fill="#268D83" />
    <path d="M480 469h560v19H480Z" fill="#104543" opacity=".32" stroke="none" />
    {[489,629,769,909].map(x => <g key={x} transform={`translate(${x} 490)`}>
      <rect y="5" width="122" height="82" rx="15" fill="#185858" stroke="none" />
      <rect width="122" height="82" rx="15" fill="#54b7a2" />
      <rect x="8" y="8" width="106" height="66" rx="11" fill="#268D83" stroke="#88d7bb" />
      <path d="M33 54q16-1 23 8-15 1-23-8m32 8q10-10 24-8-9 9-24 8Z" fill="#92dfbf" stroke="none" />
      <path d="M61 58v-9" stroke="#92dfbf" />
      <circle cx="61" cy="36" r="15" fill="#155f5e" stroke="none" />
      <g transform="translate(61 32)">
        <path d="M-5-6C-7-20 8-20 6-6 21-13 20 5 8 4 19 15 2 21 0 9-3 21-19 14-8 4-21 5-20-13-5-6Z" fill="#fff2c4" strokeWidth="2.4" />
        <circle r="6" fill="#ffbe45" strokeWidth="1.8" />
      </g>
    </g>)}
    <path d="M448 450l32-35h560l32 35Z" fill="#ffd49b" />
    <rect x="448" y="450" width="624" height="24" rx="9" fill="#ffbc71" />
    <path d="M459 456h602" stroke="#fff1c9" strokeWidth="5" />
    <path d="M481 467h99m18 0h32m317 0h75" stroke="#da864e" />
  </g>
}

function Interior({ shop, outside }: { shop: Shop; outside: OutsideConditions }) {
  const [wall, lower, wood, panel, line] = palette[shop]
  const id = useId()
  return <g stroke="none">
    <defs>
      <linearGradient id={id} x2="0" y2="1"><stop stopColor={wall} /><stop offset="1" stopColor={lower} /></linearGradient>
      <pattern id={id+'print'} width="96" height="87" patternUnits="userSpaceOnUse">
        {shop === 'post-office' ? <path d="M6 0v87M13 0v87" stroke={wood} strokeWidth="2" />
          : shop === 'music-shop' ? <><path d="M23 20 47 4v32ZM71 67 47 51v32Z" fill={lower} /><circle cx="58" cy="21" r="5" fill={lower}/></>
          : <path d="M39 53Q23 40 29 33q13 4 10 20 4-20 17-20 2 13-17 20Z" fill={wood} />}
      </pattern>
    </defs>
    <rect width="2200" height="590" fill={`url(#${id})`} />
    <rect width="2200" height="448" fill={`url(#${id}print)`} opacity={shop === 'flower-shop' ? .09 : .17} />
    <WallPanels width={2200} top={405} base={571} panel={wood} inset={panel} trim={line} />
    <g transform="translate(0 -243) scale(1 2)"><WoodFloor width={2200} top={407} light={shop === 'music-shop' ? '#d3a682' : '#f5d9ad'} shade="#ce9b77" seam="#a57a63" /></g>
    <path d="M0 0h2200v22H0Z" fill={wood} /><path d="M0 24h2200" stroke={line} strokeWidth="6" />
    <ellipse cx="748" cy="680" rx="545" ry="88" fill="#865648" opacity=".19" />
    <ellipse cx="748" cy="672" rx="532" ry="85" fill={shop === 'flower-shop' ? '#387f76' : wood} stroke={line} strokeWidth="3" />
    {[508,482,447].map((rx,i)=><ellipse key={rx} cx="748" cy="672" rx={rx} ry={77-i*6} fill="none"
      stroke={i===1 ? panel : lower} strokeWidth={i===1 ? 8 : 2.5} strokeDasharray={i===1 ? '6 9' : undefined} />)}
    <g stroke={line} strokeWidth="3">
      {shop === 'flower-shop' && <>
        {[-1,1].map(side => <g key={side} transform={`translate(748 672) scale(${side} 1)`}>
          {[0,1,2].map(i => <g key={i} transform={`translate(${296+i*56} ${i%2 ? -9 : 5}) scale(1 .52)`}>
            <Blossom florist kind={i===1 ? 1 : 3} size={i===1 ? .87 : .55} />
          </g>)}
        </g>)}
        <g stroke="none">
          <RoomWindow x={48} y={108} width={389} height={347} outside={outside} arch trim="#47aa96" />
          <RoomWindow x={1742} y={108} width={386} height={347} outside={outside} arch trim="#47aa96" />
        </g>
        <PottingHouse />
        {[0,1].map(side => <g key={side} transform={`translate(${side?2190:10} 0) scale(${side?-1:1} 1)`}>
          <path d="M3 0q25 128 13 231M18 21q117 65 310 44" stroke="#53755c" strokeWidth="5" fill="none" />
          {Array.from({length: 15},(_,i)=><Leaf key={i} x={19+i*20} y={29+6*i-.23*i*i} angle={i%2?132:198} scale={.74+i%3*.17} />)}
          {Array.from({length: 6},(_,i)=><Leaf key={i} x={14} y={64+i*32} angle={115+i%2*45} scale={1.2} />)}
          {[34,136,244].map((x,i)=><g key={x} transform={`translate(${x} ${52+i*18})`}><Blossom florist kind={i} size={.65} /></g>)}
        </g>)}
      </>}
      {shop === 'post-office' && <>
        <RoomWindow x={1632} y={113} width={462} height={245} outside={outside} trim="#9a7262" />
        <path d="M0 138H368q88 0 88 95v93Q456 359 502 359h515q39 0 39-43V183q0-95 91-95h373" stroke="#895e49" strokeWidth="27" fill="none" />
        <path d="M0 136H368q88 0 88 95v93Q456 357 502 357h515q39 0 39-43V183q0-95 91-95h373" stroke="#d6a676" strokeWidth="19" fill="none" />
        <path d="M0 130H368q88 0 88 95v93Q456 351 502 351h515q39 0 39-43V183q0-95 91-95h373" stroke="#fce2ac" strokeWidth="4" fill="none" />
        <AirMailDepot />
        {[196,315,1160,1240].map(x=><rect key={x} x={x} y={x<400?119:69} width="17" height="34" rx="5" fill="#c78d64" />)}
      </>}
      {shop === 'music-shop' && <>
        {[-1,1].map(s => <g key={s} transform={`translate(${s<0?760:1440} 0) scale(${s} 1)`}>
          <path d="M0 0H768v525Q611 495 572 325Q313 280 290 96Q55 125 0 0Z" fill="#ae5668" stroke="#76495c" />
          <path d="M752 0Q673 202 587 302L732 519M674 0Q637 223 560 289Q342 236 338 0" fill="none" stroke="#913e57" strokeWidth="16" opacity=".53" />
          <path d="M322 94q14 159 251 217l104-11" fill="none" stroke="#f7c889" strokeWidth="7" />
          <path d="M316 97q126 58 239 12" fill="none" stroke="#e8a476" strokeWidth="3" strokeDasharray="6 8" />
        </g>)}
        <ListeningLounge />
        {[53, 2066].map(x => <g key={x} transform={`translate(${x} 194)`}>
          <rect width="81" height="332" rx="18" fill="#574058" /><path d="M9 19v290" stroke="#956b7a" />
          {[57,165,272].map(y => <g key={y} transform={`translate(41 ${y})`}><circle r="32" fill="#382f45" stroke="#c9957e" />
            <circle r="23" fill="#675474" /><circle r="11" fill="#dfae84" /></g>)}
        </g>)}
      </>}
      <Lights shop={shop} />
      <ellipse cx="760" cy="591" rx="325" ry="26" fill="#6f463e" opacity=".21" stroke="none" />
      {shop === 'flower-shop' ? <FloristCounter /> : <>
        <rect x="474" y="468" width="572" height="122" rx="16" fill={wood} />
        {Array.from({length: 4},(_,i)=><g key={i} transform={`translate(${489+i*140} 490)`}>
          <rect width="122" height="82" rx="10" fill={panel} />
          <path d="M9 66V12h101" fill="none" stroke="#f6d9af" opacity=".54" />
          <path d="M45 24h30" stroke="#ffe1a0" strokeWidth="7" />
        </g>)}
        <path d="M448 450l32-35h560l32 35v24H448Z" fill="#d09670" />
        <path d="M448 450h624" stroke="#95644e" /><path d="M461 456h598" stroke="#ffe1b5" />
      </>}
    </g>
  </g>
}

function ShopFriends({ shop, children, label, traveler, looks }: { shop: Shop; children: ReactNode; label: string; traveler: CharacterId; looks: Looks }) {
  const [guests, setGuests] = useState([traveler])
  const [active, setActive] = useState<CharacterId | null>(traveler)
  const [positions, setPositions] = useState<Partial<Record<CharacterId, Spot>>>({ [traveler]: { x: .34, y: .91 } })
  const [open, setOpen] = useState(false)
  return <>
    <ShopStage shop={shop}>
      {children}
      <RoomResidents looks={looks} residents={guests} positions={positions} active={active} movable={!open}
        onSelect={setActive} onMove={(id, spot) => setPositions(previous => ({ ...previous, [id]: spot }))} />
    </ShopStage>
    <CharacterSelectButton onOpen={() => setOpen(true)} />
    {open && <Modal title={label + ' friends'} onClose={() => setOpen(false)}>
      <CharacterRoster room="living-room" roomLabels={{ ...ROOM_LABELS, 'living-room': label }} active={active} looks={looks}
        locations={mapCharacters(id => guests.includes(id) ? ['living-room'] : [])}
        onChoose={id => {
          if (!guests.includes(id)) {
            setGuests([...guests, id])
            setPositions({ ...positions, [id]: { x: [.34,.16,.65,.51,.8,.09,.91][guests.length], y: .9 } })
          }
          setActive(id)
          setOpen(false)
        }}
        onRemove={id => {
          const others = guests.filter(guest => guest !== id)
          setGuests(others)
          if (id === active) setActive(others[0] ?? null)
        }} />
    </Modal>}
  </>
}

export function CapyStreetShop({ shop, looks, traveler, outside, headingRef, storage, onPop, onNotes }: {
  shop: Shop; looks: Looks; traveler: CharacterId; outside: OutsideConditions; headingRef: Ref<HTMLHeadingElement>
  storage: StoragePort; onPop: () => void; onNotes: (notes: readonly number[], soft?: boolean) => void
}) {
  const label = CAPY_STREET_SHOPS.find(place => place.id === shop)!.label
  const discovery = useDiscoveries(shop, storage, () => onNotes([659, 784, 988, 1318], true))
  const props = { ...discovery, onPop, onNotes }
  return <section className="world-visit capy-shop" data-shop={shop} aria-labelledby="visit-title">
    <h1 className="shop-title" id="visit-title" ref={headingRef} tabIndex={-1}>{label}</h1>
    <ShopFriends shop={shop} label={label} traveler={traveler} looks={looks}>
      <svg className="workshop-art" viewBox="0 0 2200 800" stroke="#815e50" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <Interior shop={shop} outside={outside} />
        <g transform="translate(760 207)"><TreasureStage shop={shop} found={discovery.found} open={discovery.open} toggle={discovery.toggle} /></g>
        {shop === 'flower-shop' ? <Florist {...props} /> : shop === 'post-office' ? <PostOffice {...props} /> : <MusicStudio {...props} />}
      </svg>
    </ShopFriends>
    {discovery.message && <p className="scene-caption shop-caption" role="status">{discovery.message}</p>}
  </section>
}
