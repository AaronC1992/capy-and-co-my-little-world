import { useId, useState } from 'react'
import type { Dispatch, ReactNode, SetStateAction } from 'react'
import type { HomeRoomId } from '../game/home'
import type { CharacterId } from '../game/model'
import { CHARACTERS } from '../game/model'
import { decorItem, isDecoratableRoom, isItemRemoved, roomCatalog, WILLOW_HOME_ID } from '../game/worldDecor'
import type { RoomDecor } from '../game/worldDecor'
import type { OutsideConditions } from '../game/weather'
import { WILLOW_ROOMS } from '../game/willow'
import type { WillowPlayState } from '../game/willow'
import { AddedDecorArt, DecorArt, decorBox, DecorFilters } from './DecorArtwork'
import { WeatherWindow } from './OutsideArt'
import { FloorFinish, WallFinish } from './RoomFinishes'
import { GardenFlower, ShadeTree } from './BackyardRoom'
import { RoomWindow, WallPanels, WoodFloor } from './RoomMillwork'
import { RoomView } from './RoomView'
import { CottageDetails } from './WillowLaneArt'
import { Petal, WillowFurnitureArt, WillowMaterials } from './WillowFurnitureArt'

const INKS = [
  { name: 'Mulberry', color: '#c67fa5' }, { name: 'Sunflower', color: '#e4ad57' },
  { name: 'Leaf green', color: '#75a782' }, { name: 'Bluebell', color: '#829bc8' },
] as const
const SEEDS = ['Daisy', 'Pink cosmos', 'Bluebell'] as const
const TEAS = ['Mint', 'Berry', 'Honey'] as const
const TEA_COLOR = ['#a0bc81', '#ce8da6', '#e4bc71']

function CottageShell({ room, outside, decor }: { room: HomeRoomId; outside: OutsideConditions; decor?: RoomDecor }) {
  const grain = useId()
  const paper = useId()
  const { window: [x, y, width, height], wall, trim, floor } = WILLOW_ROOMS[room]
  if (room === 'backyard') return <PatioShell outside={outside} />
  const panelTop = room === 'living-room' ? 315 : room === 'kitchen' ? 308 : room === 'bedroom' ? 291 : 317
  return <>
    <defs>
      <linearGradient id={grain} x2="0" y2="1"><stop stopColor={wall} /><stop offset="1" stopColor={trim} stopOpacity=".47" /></linearGradient>
      <pattern id={paper} width={room === 'living-room' ? 62 : 58} height="46" patternUnits="userSpaceOnUse">
        {room === 'living-room' ? <path d="M13 29q5-13 18-12-2 11-18 12Zm14 1q16-2 19-12-13-2-19 12Z" fill="#8da982" opacity=".21" />
          : room === 'kitchen' ? <path d="M13 14h.1m25 17h.1M14 40h.1" stroke="#fff1d5" strokeLinecap="round" strokeWidth="4" opacity=".59" />
            : room === 'bedroom' ? <path d="M13 14h10m-5-5v10m23 15h8m-4-4v8" stroke="#fbf0e4" strokeLinecap="round" strokeWidth="1.7" opacity=".7" />
              : <path d="M0 0h29v23H0Zm29 23h29v23H29Z" fill="#fff4d5" opacity=".32" />}
      </pattern>
    </defs>
    <rect width="1520" height="520" fill={wall} />
    <rect width="1520" height="410" fill={`url(#${grain})`} />
    <rect width="1520" height={panelTop} fill={`url(#${paper})`} />
    <WallFinish decor={decor} originalPaint={wall} height={410} />
    <WallPanels top={panelTop} base={410} panel={trim} inset={room === 'bedroom' ? '#c6b7c7' : room === 'kitchen' ? '#ddb3a2' : '#bcc5a2'} trim="#a1907d" />
    <WoodFloor top={410} light={room === 'bedroom' ? '#dfc9b9' : '#e4c9a8'} shade={floor} seam="#b0977e" />
    <FloorFinish decor={decor} top={410} />
    <path d={`M${x + 20} 413h${width * .75}l110 107h-${width * .74}Z`} fill="#fff4c9" opacity={outside.phase === 'night' ? '0' : '.16'} />
    <rect y="7" width="1520" height="14" rx="2" fill={room === 'bedroom' ? '#c9b4c3' : '#dcc1a0'} stroke="#b19a86" strokeWidth="1.7" />
    <path d="M0 11h1520" stroke="#f6ddbd" opacity=".75" strokeWidth="2.7" />
    {room === 'living-room' && <>
      <path d="M0 18 237 102l8-13L51 13m1469 5-237 84-8-13 194-76" fill="#a9ab87" stroke="#969877" strokeWidth="2" />
      <path d="M12 15 234 94m1274-79-222 79m-651-74v27m257-27v27" fill="none" stroke="#d7cfa6" strokeWidth="4" />
      <path d="M0 383V25h21v358m1478 0V25h21v358" fill="#afb493" stroke="#989c83" strokeWidth="2.5" />
      {[455, 1048].map((cx, i) => <g key={cx} transform={`translate(${cx} 0)`}>
        <path d="M0 19v35m-20 3h40l-7 19h-26Z" fill="#cba186" stroke="#aa826b" strokeWidth="2" />
        <path d={i ? 'M1 55q-23-29-40-18 15 18 27 14 6-30 23-32 3 19-10 36 15-17 31-12-8 15-32 12Z' : 'M-4 57q-20-24-36-15 10 17 32 15 0-31 11-32 15 14 5 32 15-14 28-9-4 12-29 9Z'} fill="#98b184" />
        <path d="M-15 61h29" stroke="#ead2ac" strokeWidth="2" /><path d="M12 78q23 15 13 54-4 17 10 27m-11-48 10-10" fill="none" stroke="#87a47a" strokeWidth="3" />
      </g>)}
    </>}
    {room === 'kitchen' && <>
      <path d="M46 23h146m1157 0h128" stroke="#cfad8b" strokeWidth="3" strokeLinecap="round" />
      <path d="M113 20v50m-10 0h20v15h-20Zm-18 15h57l13 31q-43 13-82 0Z" fill="#d4ad87" stroke="#a98471" strokeWidth="2" />
      <path d="M86 115q28 11 55 0m-49-23h45" fill="none" stroke="#efd6a9" strokeWidth="3" />
    </>}
    {room === 'bedroom' && <>
      <path d="M0 119 421 7h39L0 143Zm1520 0L1099 7h-39l460 136Z" fill="#b7a5b4" stroke="#a48ea0" strokeWidth="2" />
      <path d="M0 127 437 13m1083 114L1083 13" stroke="#e3cdd2" strokeWidth="4" />
      <path d="M57 111v123m1402-123v123" stroke="#c9b4bd" strokeWidth="5" strokeLinecap="round" opacity=".57" />
    </>}
    {room === 'bathroom' && <>
      <path d="M745 23v67m577-67v67" stroke="#aa8f70" strokeWidth="2.5" />
      {[745, 1322].map(cx => <g key={cx} transform={`translate(${cx} 90)`}>
        <path d="M-11 0h22v14h-22Z" fill="#b58e6e" stroke="#aa8567" strokeWidth="2" />
        <path d="M-20 14h40l14 31q-33 10-68 0Z" fill="#e5c993" stroke="#ba9b73" strokeWidth="2" />
        <path d="M-15 20-23 41m38-21 8 21" fill="none" stroke="#fae4b7" strokeWidth="2.5" />
        <ellipse cy="44" rx="23" ry="5" fill="#f8e7b4" />
      </g>)}
    </>}
    <RoomWindow x={x} y={y} width={width} height={height} outside={outside} arch={room !== 'living-room' && room !== 'kitchen'}
      panes={room === 'living-room' ? 4 : room === 'bathroom' ? 3 : 2} trim={room === 'bedroom' ? '#c1a8b6' : '#c6a586'} />
  </>
}

function PatioShell({ outside }: { outside: OutsideConditions }) {
  return <>
    <WeatherWindow x={0} y={0} width={1520} height={430} conditions={outside} showBird={false} />
    <path d="M0 334q130-108 377-42t420 3q262-61 723 23v133H0Z" fill="#a9bc8e" />
    <path d="M0 391q339-64 688-12t832-12v153H0Z" fill="#b7c394" />
    <ShadeTree x={91} y={394} scale={.96} season={outside.season} /><ShadeTree x={1435} y={391} scale={.96} season={outside.season} />
    <g stroke="#ad987b" strokeWidth="2">
      <path d="M0 303h1520v10H0Zm0 27h1520v8H0Z" fill="#e2c7a0" />
      {Array.from({ length: 36 }, (_, i) => <path key={i} d={`M${i * 45 + 4} 344v-47l9-8 9 8v47Z`} fill={i % 3 ? '#e9d5ae' : '#dbc7a1'} />)}
    </g>
    <path d="M0 449q730-78 1520-9v80H0Z" fill="#d8bca0" stroke="#b49b82" strokeWidth="2.6" />
    <path d="M0 466q720-63 1520-11M0 493q686-66 1520-12M171 436l39 17m143-32 37 19m133-29 43 20m226-22-8 16m259-13-30 18m238-13-49 23m188-12-40 24"
      fill="none" stroke="#b49d85" strokeWidth="2.4" opacity=".73" />
    <path d="M161 435V134q0-45 52-45h1094q52 0 52 45v287M335 98V47m836 51V47" fill="none" stroke="#9a7f67" strokeWidth="22" />
    <path d="M166 430V143q0-46 55-46h1078q55 0 55 46v275" fill="none" stroke="#cfad8a" strokeWidth="13" />
    <path d="M135 100h1249m-1184-56h1113" stroke="#bc987a" strokeWidth="19" strokeLinecap="round" />
    <path d="M139 95h1240m-1171-55h1098" stroke="#e2bf96" strokeWidth="4" strokeLinecap="round" />
    <path d="M196 51q129 133 254 0 127 141 256 0 127 141 256 0 127 141 259 0" fill="none" stroke="#7b9b72" strokeWidth="5" />
    {Array.from({ length: 18 }, (_, i) => {
      const x = 223 + i * 56
      const y = 58 + Math.sin((x - 195) / 255 * Math.PI) ** 2 * 57
      return <g key={x} transform={`translate(${x} ${y}) rotate(${i % 2 ? -25 : 25})`}>
        <path d="M0 1q-25-13-30 1 18 11 30-1Zm1 2q14-22 29-15-9 17-29 15Z" fill="#9eb584" stroke="#89a379" strokeWidth="1.2" />
        {i % 2 === 0 && <g transform="translate(5 4) scale(.72)"><GardenFlower petal={i % 4 ? '#e9d3a1' : '#dab0b9'} /></g>}
      </g>
    })}
    <path d="M1217 99v29m-19 1h39m-31 2v20m8-20v32m10-32v24m9-24v14" fill="none" stroke="#a7896b" strokeWidth="2.3" />
    <path d="M1206 141v23m8-21v36m10-41v24m9-25v18" stroke="#d8b88a" strokeWidth="5" strokeLinecap="round" />
    {[302, 426, 512, 1081, 1184, 1297].map((cx, i) => <g key={cx} transform={`translate(${cx} ${i < 3 ? 432 : 414})`}>
      <ellipse cy="21" rx="27" ry="5" fill="#8f735f" opacity=".24" />
      <path d="M-19-5h38l-5 26h-28Z" fill={i % 2 ? '#c5a6ab' : '#c99881'} stroke="#a28271" strokeWidth="2" />
      <rect x="-21" y="-9" width="42" height="10" rx="3" fill={i % 2 ? '#d8bbbf' : '#dab39a'} />
      <path d="M0-7v-37m0 25-14-10m14 8 14-14" fill="none" stroke="#7c9c74" strokeWidth="3" strokeLinecap="round" />
      <path d="M-3-14q-17-1-19-14 18-1 19 14Zm7-8q4-17 20-16-3 15-20 16Z" fill="#9cb486" />
      <g transform="translate(1 -43) scale(.73)"><GardenFlower petal={i % 2 ? '#ead297' : '#d9a2ba'} /></g>
    </g>)}
  </>
}

function PlayFurnishingArt({ id, play }: { id: string; play: WillowPlayState }) {
  if (id === 'willow-planter' && play.growth > 0) {
    const color = ['#f8f1cc', '#df94ad', '#a6a8d5'][play.seed]
    return <g data-growth={play.growth} className="willow-plant-growth">
      {[682, 763, 844].map((x, i) => {
        const y = 316 - play.growth * 22 + i % 2 * 14
        return <g key={x}><path d={`M${x} 323q-18-28 0 ${y - 323}`} stroke="#628759" strokeWidth="5" fill="none" />
          <ellipse cx={x - 12} cy={y + 32} rx="12" ry="6" fill="#87ad75" transform={`rotate(24 ${x - 12} ${y + 32})`} />
          {play.growth === 3 && <g transform={`translate(${x} ${y}) scale(1.6)`}><Petal color={color} /></g>}</g>
      })}
    </g>
  }
  if (id === 'willow-easel') return <g data-willow-stamps={play.stamps.length}>
    {play.stamps.map(({ x, y, color }, i) => <Petal key={i} x={743 + x * 125} y={159 + y * 129} color={color} />)}
  </g>
  if (id === 'willow-moon-lantern' && play.lantern) return <g data-night-light="on">
    <ellipse cx="1127" cy="238" rx="56" ry="56" fill="#ffe5a1" opacity=".27" />
    <circle cx="1127" cy="234" r="22" fill="#ffe3a0" opacity=".46" />
    <path d="M1127 205v8m-25 16h7m38 3h7m-30 19v8" stroke="#fff3b6" strokeWidth="4" strokeLinecap="round" />
  </g>
  if (id === 'willow-camp-trunk' && play.trunk) return <g data-camp-chest="open">
    <path d="M648 366v-40q81-36 165 0v40Z" fill="#899b82" stroke="#82695f" strokeWidth="4" />
    <path d="M648 367q79-26 165 0-87 35-165 0Z" fill="#76655d" />
    <path d="m729 337 9 17 22 2-16 13 6 19-21-10-19 10 4-19-14-13 20-2Z" fill="#f6d28f" stroke="#c0956e" strokeWidth="3" />
  </g>
  if (id === 'willow-tea-table' && play.poured) return <g data-tea-poured={TEAS[play.tea]}>
    {[706, 790, 875].map(x => <g key={x}>
      <path d={`M${x - 13} 345h26l-4 18h-18Z`} fill="#faf0da" stroke="#a18677" strokeWidth="2" />
      <ellipse cx={x} cy="345" rx="13" ry="5" fill={TEA_COLOR[play.tea]} />
    </g>)}
  </g>
  return null
}

export function WillowRoomArt({ room, outside, decor, play }: { room: HomeRoomId; outside: OutsideConditions; decor?: RoomDecor; play?: WillowPlayState }) {
  return <svg className="salon-room willow-room-art" data-willow-room={WILLOW_ROOMS[room].id} viewBox="0 0 1520 520" aria-hidden="true">
    <DecorFilters />
    <WillowMaterials />
    <CottageShell room={room} outside={outside} decor={decor} />
    <CottageDetails room={room} />
    {isDecoratableRoom(room) && <>
      <AddedDecorArt decor={decor} layer="rugs" />
      {[...roomCatalog(WILLOW_HOME_ID, room)].sort((a, b) => Number(b.kind === 'rug') - Number(a.kind === 'rug')).map(piece => <DecorArt key={piece.id} id={piece.id} decor={decor}>
        <WillowFurnitureArt piece={piece} />
        {play && <PlayFurnishingArt id={piece.id} play={play} />}
      </DecorArt>)}
      <AddedDecorArt decor={decor} layer="objects" />
    </>}
    {room === 'backyard' && play && Array.from({ length: play.butterflies }, (_, i) => <g key={i}
      className="willow-butterfly" style={{ animationDelay: `${i * -1.6}s` }} transform={`translate(${430 + i * 152} ${210 + i % 2 * 45})`}>
      <path d="M0 4q-39-29-24-36 24-6 24 29 5-34 25-28 17 12-25 35Z" fill={i % 2 ? '#e6bc8d' : '#dfa7bf'} stroke="#8d706e" strokeWidth="2" />
      <path d="M0 8v-17" stroke="#785e59" strokeWidth="3" />
    </g>)}
  </svg>
}

type WillowRoomProps = {
  room: HomeRoomId; decor?: RoomDecor; outside: OutsideConditions; active: CharacterId | null
  play: WillowPlayState; setPlay: Dispatch<SetStateAction<WillowPlayState>>; children: ReactNode; onChime: () => void
}

export function WillowCottagePlay({ room, outside, decor, active, play, setPlay, children, onChime }: WillowRoomProps) {
  const [ink, setInk] = useState(0)
  const [message, setMessage] = useState('')
  const friend = CHARACTERS.find(character => character.id === active)?.name ?? null
  const available = (id: string) => !isItemRemoved(decor, id)
  function update(change: Partial<WillowPlayState>, note = '') {
    setPlay(previous => ({ ...previous, ...change }))
    setMessage(note)
    onChime()
  }
  function action(id: string, label: string, onClick: () => void, pressed?: boolean) {
    const piece = decorItem(id)
    if (!piece || !available(id)) return null
    const [x, y, width, height] = decorBox(decor, id, piece.box)
    return <button className="willow-object-action" style={{ left: `${(x + width / 2) / 15.2}%`, top: `${(y + height * .73) / 5.2}%` }}
      type="button" aria-pressed={pressed} onClick={onClick}>{label}</button>
  }

  const [paperX, paperY, paperW, paperH] = decorBox(decor, 'willow-easel', [735, 148, 147, 152])
  return <section className="willow-play" aria-label={WILLOW_ROOMS[room].label}>
    <div className="studio-panel willow-play-stage">
      <RoomView room={room} scenery={<WillowRoomArt room={room} outside={outside} decor={decor} play={play} />}>
        {children}
        {room === 'living-room' && action('willow-planter', play.growth === 3 ? 'Plant again' : play.growth ? 'Water the planter' : 'Plant seeds', () => {
          if (play.growth === 3) update({ growth: 1 }, 'Fresh seeds are planted.')
          else update({ growth: play.growth + 1 }, ['Seeds planted.', 'Look, little sprouts!', `${SEEDS[play.seed]} flowers are blooming.`][play.growth])
        })}
        {room === 'kitchen' && available('willow-easel') && <button type="button" className="willow-paint-paper" aria-label="Stamp a flower on the easel"
          style={{ left: `${paperX / 15.2}%`, top: `${paperY / 5.2}%`, width: `${paperW / 15.2}%`, height: `${paperH / 5.2}%` }}
          onClick={event => {
            const bounds = event.currentTarget.getBoundingClientRect()
            const x = event.detail ? Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)) : .2 + (play.stamps.length % 4) * .2
            const y = event.detail ? Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)) : .35 + (play.stamps.length % 2) * .3
            update({ stamps: [...play.stamps.slice(-31), { x, y, color: INKS[ink].color }] }, 'A flower stamp was added.')
          }}>Stamp</button>}
        {room === 'bedroom' && <>
          {action('willow-moon-lantern', 'Moon light', () => update({ lantern: !play.lantern }, play.lantern ? 'The moon light is off.' : 'The moon light is glowing.'), play.lantern)}
          {action('willow-camp-trunk', play.trunk ? 'Close camping chest' : 'Open camping chest',
            () => update({ trunk: !play.trunk }, play.trunk ? '' : 'There’s a soft little star inside.'))}
        </>}
        {room === 'bathroom' && action('willow-tea-table', play.poured && friend ? `Serve ${friend}` : 'Pour tea',
          () => play.poured && friend ? update({ poured: false }, `${friend} had some ${TEAS[play.tea].toLowerCase()} tea.`)
            : update({ poured: true }, `${TEAS[play.tea]} tea is ready.`))}
      </RoomView>
    </div>
    <div className="willow-play-controls">
      {room === 'living-room' && available('willow-planter') && <div className="world-modes" role="group" aria-label="Choose flower seeds">
        {SEEDS.map((name, i) => <button key={name} className="world-button" type="button" aria-pressed={play.seed === i}
          onClick={() => { if (play.seed !== i) update({ seed: i, growth: 0 }, `${name} seeds ready.`) }}>{name}</button>)}
      </div>}
      {room === 'kitchen' && available('willow-easel') && <>
        <div className="world-modes" role="group" aria-label="Choose stamp paint">
          {INKS.map(({ name, color }, i) => <button key={name} type="button" className="world-button willow-swatch" aria-label={name}
            style={{ backgroundColor: color }} aria-pressed={ink === i} onClick={() => setInk(i)} />)}
        </div>
        <button className="world-button" type="button" disabled={!play.stamps.length} onClick={() => update({ stamps: [] }, 'A clean sheet is ready.')}>New paper</button>
      </>}
      {room === 'bathroom' && available('willow-tea-table') && <div className="world-modes" role="group" aria-label="Choose tea">
        {TEAS.map((name, i) => <button key={name} className="world-button" type="button" aria-pressed={play.tea === i}
          onClick={() => update({ tea: i, poured: false })}>{name}</button>)}
      </div>}
      {room === 'backyard' && <>
        <button className="world-button" type="button" onClick={() => update({ butterflies: play.butterflies % 4 + 1 }, 'Butterflies flutter near the flowers.')}>Invite butterflies</button>
        <button className="world-button" type="button" onClick={() => { onChime(); setMessage('The willow chimes ring softly.') }}>Ring the wind chimes</button>
      </>}
      {message && <p className="scene-caption" role="status">{message}</p>}
    </div>
  </section>
}
