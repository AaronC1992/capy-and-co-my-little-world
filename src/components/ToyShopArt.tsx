import { memo, useId } from 'react'
import type { OutsideConditions } from '../game/weather'
import { TOY_CAR_SHELVES } from '../game/toyShop'
import type { ToyShopBox } from '../game/toyShop'
import { TOY_TRAIN_TRACK } from '../game/toyTrain'
import type { ToyTrainCar } from '../game/toyTrain'
import { RoomWindow, WallPanels, WoodFloor } from './RoomMillwork'
import { ToyTrain } from './ToyTrain'
import { ToyTrainScenery } from './ToyTrainScenery'
import { FLAGS, Illustration } from './PortableToyPlay'

const EDGE = '#987b72'

function Theater({ open }: { open: boolean }) {
  const id = useId()
  return <g transform="translate(1146 202) scale(.94 .83)" strokeLinecap="round" strokeLinejoin="round">
    <defs><clipPath id={id}><rect x="45" y="106" width="245" height="173" /></clipPath></defs>
    <ellipse cx="184" cy="334" rx="187" ry="21" fill="#867061" opacity=".19" />
    <path d="M20 299V81L47 65h238l63 27v200l-40 23Z" fill="#b08091" stroke="#946d87" strokeWidth="3" />
    <path d="M37 283V99h260v184Z" fill="#846782" stroke="#a1728e" strokeWidth="5" />
    <path d="M49 241q52-46 112-18 70-48 124-13v71H49Z" fill="#c3bd9a" />
    <path d="M56 255q57-22 116-2 40-32 110-19" fill="none" stroke="#e5d8b0" strokeWidth="4" opacity=".77" />
    <g clipPath={`url(#${id})`} data-stage-open={open}>
      {open && <g transform="translate(171 219)">
        <g className="toy-puppet" data-world-item="fox-puppet" data-world-label="Fox puppet">
          <path className="toy-fox-wave" d="M25 27q24 10 32-4 4-8 1-18" fill="none" stroke="#bd846e" strokeWidth="12" />
          <path d="M-35 53q-4-28 11-40l48-2q20 16 16 42Z" fill="#c88c70" stroke="#a67568" strokeWidth="2.9" />
          <path d="M-32 0-43-43l30 13q14-5 28 0l29-15L33 1q-6 28-31 29Q-23 27-32 0Z" fill="#d89776" stroke="#a77564" strokeWidth="3" />
          <path d="M-31-11q12 10 32 14 18-4 33-15-5 29-34 32-25-5-31-31Z" fill="#f5dfb8" />
          <path d="M-13-9h.1m27 0h.1M-3 3h6m-13 7q10 5 20 0" stroke="#735867" strokeWidth="3" fill="none" />
          <path d="M-10 28 2 35l11-7 4 16-16-5-13 6Z" fill="#ad7292" stroke="#916681" strokeWidth="1.7" />
        </g>
      </g>}
      <g className="toy-curtain-left">
        <path d="M47 103h124l-5 174H46Z" fill="#c284a0" stroke="#9b6d89" strokeWidth="3.1" />
        <path d="M61 118q24 69 8 139m42-139q15 69 4 139m39-139v139" fill="none" stroke="#e7adbb" strokeWidth="3.4" opacity=".8" />
        <path d="M52 270h111" stroke="#e7bc94" strokeWidth="2.5" />
      </g>
      <g className="toy-curtain-right">
        <path d="M167 103h123v174H169Z" fill="#c284a0" stroke="#9b6d89" strokeWidth="3.1" />
        <path d="M184 118v139m43-139q-15 69-4 139m41-139q-24 69-8 139" fill="none" stroke="#e7adbb" strokeWidth="3.4" opacity=".8" />
        <path d="M174 270h108" stroke="#e7bc94" strokeWidth="2.5" />
      </g>
    </g>
    <path d="M13 94V72q36-30 72-31 16-26 78-27 65 0 84 27 39 2 76 32v24Z" fill="#d4a4b7" stroke="#966b85" strokeWidth="3.6" />
    <path d="M29 79q29-23 68-30 23-20 66-21 45 1 69 20 40 8 74 31" fill="none" stroke="#f4d0c8" strokeWidth="4" />
    <g transform="translate(165 60) scale(.7)"><Illustration kind="star" /></g>
    <path d="M17 278h306v35H17Z" fill="#d6a2b6" stroke="#a2788e" strokeWidth="3.2" />
    <path d="M28 286h283m-273 14h264m-220-11v8m84-8v8m85-8v8" stroke="#edd1c3" strokeWidth="2.6" opacity=".86" />
    <path d="M37 313h270l11 13H25Z" fill="#b78898" stroke="#9b7186" strokeWidth="2.4" />
    <path d="M33 317h278m-266 7h250" stroke="#e3b8b9" strokeWidth="2" opacity=".7" />
  </g>
}

function DisplayLedge({ box }: { box: ToyShopBox }) {
  const [x, y, width, height] = box
  const span = width + 16
  return <g transform={`translate(${x - 8} ${y + height * .80})`} stroke="#a68672" strokeWidth="2" strokeLinejoin="round">
    <path d={`M8 0h${span - 16}l8 7H0Z`} fill="#f0cfa5" />
    <path d={`M0 7h${span}v8H0Z`} fill="#ba9680" />
    <path d={`M10 10h${span - 20}`} fill="none" stroke="#e3b995" strokeLinecap="round" />
    <path d={`M16 15h9l-6 12h-3Zm${span - 41} 0h9v12h-3Z`} fill="#ac9181" />
  </g>
}

function TrainTable({ running, cars, active, fps }: { running: boolean; cars: readonly ToyTrainCar[]; active: boolean; fps: number }) {
  return <g strokeLinejoin="round">
    <ellipse cx="782" cy="548" rx="294" ry="24" fill="#8b7361" opacity=".2" />
    <path d="M535 464h497v76l-23 17H558l-23-17Z" fill="#c9ae8a" stroke="#a68471" strokeWidth="3.2" />
    <path d="M551 488h467v41H551Z" fill="#dfc4a0" stroke="#b29176" strokeWidth="2.4" />
    <path d="M569 496h432m-432 23h432m-427 15v17m423-17v17" fill="none" stroke="#f1dcb3" strokeWidth="2.5" />
    <path d="M490 447q13-89 125-93h310q102 1 133 46h40q22 0 24 21 0 19-21 31l-33 4q-31 24-113 25H606q-98 0-116-34Z"
      fill="#bb9777" stroke="#9d7e6a" strokeWidth="3.4" />
    <path d="M491 441q13-76 124-82h310q93 1 132 43h39q20 0 23 15-3 15-23 22l-35 7q-27 15-93 18H603q-92 0-112-23Z"
      fill="#d9ddb3" stroke="#b0b189" strokeWidth="2.6" />
    <path d="M1045 420q17-9 58-6m-50 19q25 3 51-7" fill="none" stroke="#b7c097" strokeWidth="2" strokeLinecap="round" />
    <ToyTrainScenery />
    <path data-toy-rail d={TOY_TRAIN_TRACK} fill="none" stroke="#987b67" strokeWidth="15" strokeDasharray="2 9" />
    <path d={TOY_TRAIN_TRACK} fill="none" stroke="#7d7870" strokeWidth="8" />
    <path d={TOY_TRAIN_TRACK} fill="none" stroke="#d3c6ad" strokeWidth="4" />
    <path d="M503 449q31 17 106 17h349q77-2 110-23" fill="none" stroke="#f0d5a9" strokeWidth="2.3" opacity=".74" />
    <ToyTrain running={running} cars={cars} active={active} fps={fps} />
  </g>
}

export const ToyShopRoomArt = memo(function ToyShopRoomArt({ outside, running, cars, curtainOpen, active, fps }: {
  outside: OutsideConditions; running: boolean; cars: readonly ToyTrainCar[]; curtainOpen: boolean; active: boolean; fps: number
}) {
  const id = useId()
  return <svg className="toy-shop-scenery" viewBox="0 0 1520 720" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-wall`} x2="0" y2="1"><stop stopColor="#f0e3d8" /><stop offset="1" stopColor="#d8c3d1" /></linearGradient>
      <linearGradient id={`${id}-case`} x2="0" y2="1"><stop stopColor="#dcc2a4" /><stop offset="1" stopColor="#bf987f" /></linearGradient>
      <linearGradient id={`${id}-shelf-back`} x2="0" y2="1"><stop stopColor="#c8a994" /><stop offset="1" stopColor="#e4c8ae" /></linearGradient>
      <pattern id={`${id}-paper`} width="82" height="74" patternUnits="userSpaceOnUse">
        <path d="M41 22l3 10 10 5-10 4-3 11-3-11-10-4 10-5Z" fill="#fff0d6" stroke="#b89cac" strokeWidth="1.2" opacity=".58" />
        <circle cx="13" cy="15" r="2" fill="#f9eed7" /><circle cx="67" cy="58" r="2" fill="#f9eed7" />
      </pattern>
    </defs>
    <rect width="1520" height="720" fill={`url(#${id}-wall)`} />
    <rect y="32" width="1520" height="424" fill={`url(#${id}-paper)`} />
    <path d="M0 37h1520M0 47h1520" stroke="#a8899e" strokeWidth="3" opacity=".49" />
    <g transform="scale(1 1.385)">
      <WallPanels top={311} base={371} panel="#bcaab7" inset="#d9c4cb" trim="#aa8da3" />
      <WoodFloor top={371} light="#ead4b5" shade="#c8a38b" seam="#af8c77" />
      <RoomWindow x={600} y={60} width={367} height={149} outside={outside} arch panes={3} trim="#c8a78e" />
    </g>
    <path d="M62 69q169 104 372 20m692-14q150 65 333-2" fill="none" stroke="#a68679" strokeWidth="2.5" />
    {[[112, 95], [166, 111], [220, 120], [274, 123], [328, 116], [382, 104],
      [1155, 86], [1206, 98], [1257, 104], [1308, 104], [1359, 96], [1410, 85]].map(([x, y], i) =>
      <path key={x} d={`M${x} ${y}h30l-14 25Z`} fill={FLAGS[i % FLAGS.length]} stroke="#b5928a" strokeWidth="1.5" />)}
    <ellipse cx="218" cy="499" rx="169" ry="22" fill="#8c7169" opacity=".2" />
    <path d="M66 497V181q4-27 26-29h237q28 3 29 32v313Z" fill={`url(#${id}-case)`} stroke={EDGE} strokeWidth="3.7" />
    <rect x="82" y="169" width="259" height="283" rx="17" fill="#947a7d" stroke="#967175" strokeWidth="2.8" />
    <rect x="91" y="176" width="241" height="267" rx="12" fill={`url(#${id}-shelf-back)`} />
    <path d="M208 181v60m0 32v68m0 27v68M94 187h233m-233 90h233m-233 94h233" stroke="#9d8277" strokeWidth="2" opacity=".34" />
    {[259, 352, 448].map(y => <g key={y}>
      <path d={`M84 ${y - 13}h253l9 13H76Z`} fill="#e4c7a2" stroke="#ac886f" strokeWidth="1.8" />
      <path d={`M76 ${y}h270v13H76Z`} fill="#c69d80" stroke="#a58470" strokeWidth="1.8" />
      <path d={`M81 ${y + 3}h259`} stroke="#f4deba" strokeWidth="2" opacity=".72" />
    </g>)}
    <path d="M62 154h301v13H62Zm9 334h282v11H71Z" fill="#d0a98e" stroke="#aa8876" strokeWidth="2.7" />
    <path d="M77 159h268m-250 30v245m231-246v244" stroke="#f5e2bc" strokeWidth="2.7" opacity=".65" />
    <path d="M88 467h246m-210 8h30m40 0h30m40 0h31" stroke="#f4d7b3" strokeWidth="2.6" strokeLinecap="round" />
    <g data-world-item="toy-kite-frame" data-world-label="Framed kite picture" transform="translate(244 274) rotate(4 33 38)" stroke="#a7847f" strokeWidth="2">
      <rect width="68" height="73" rx="7" fill="#bb90a8" />
      <rect x="6" y="6" width="56" height="60" rx="5" fill="#ebd9bc" />
      <path d="M12 49q20-16 44 2v10H12Z" fill="#b2bca1" stroke="none" />
      <path d="M34 12 47 25 34 45 20 25Zm0 3v29m0 1q-7 10 9 13" fill="#dba7ad" stroke="#ac817f" strokeWidth="1.8" />
      <path d="M23 25h22m-12 21 5 5m-4 2 7-1" stroke="#ecdbc1" fill="none" />
    </g>
    <g data-world-item="toy-star-frame" data-world-label="Framed star picture" transform="translate(1049 176) rotate(4)" stroke="#9e8877" strokeWidth="2">
      <path d="M9 8 30-5 52 8" fill="none" />
      <rect y="7" width="62" height="79" rx="8" fill="#aaa5bc" />
      <rect x="7" y="14" width="48" height="64" rx="6" fill="#e2ddc3" />
      <path d="M12 63q13-11 22-5l15 2v12H12Z" fill="#adc5b2" stroke="none" />
      <g transform="translate(32 42) scale(.64)"><Illustration kind="star" /></g>
    </g>
    <g stroke="#ab8674" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M381 363v-80q0-39 52-39t52 39v80Z" fill="#cfa6a2" />
      <path d="M389 357v-73q0-30 44-30t44 30v73Z" fill="#f0d6be" />
      <path d="M392 353q40-17 81 0l11 9H382Z" fill="#dcb395" />
      <path d="M380 362h107v12H380Z" fill="#bd9281" /><path d="M388 368h91" stroke="#f6d5b2" />
      <path d="M400 288l2-6 3 5 5 2-5 2-3 5-2-5-5-2Zm55-5 2-4 2 4 6 2-6 2-2 5-2-5-5-2Z" fill="#dcac79" stroke="none" />
      <path d="M502 285h42l7 7h-56Z" fill="#e5c1a1" strokeWidth="1.9" />
      <path d="M497 293h52v6h-52Zm10 6h7l-3 8h-4Zm23 0h7v8h-4Z" fill="#b8917d" strokeWidth="1.7" />
    </g>
    <DisplayLedge box={TOY_CAR_SHELVES.caboose} />
    <DisplayLedge box={TOY_CAR_SHELVES.cargo} />
    <path d="M346 549q222-30 376-18 221 30 408 10l62 149q-183 35-449 20-263-22-432-4Z"
      fill="#b3bca2" stroke="#94a58c" strokeWidth="3.2" />
    <path d="M359 558q220-29 360-17 231 30 405 9l56 133q-175 31-437 19-246-18-420-4Z"
      fill="none" stroke="#ede8c9" strokeWidth="2.4" strokeDasharray="7 7" />
    {[[416, 658], [609, 659], [820, 680], [1033, 661]].map(([x, y]) =>
      <g key={x} transform={`translate(${x} ${y}) scale(.57)`} opacity=".65"><Illustration kind="star" /></g>)}
    <TrainTable running={running} cars={cars} active={active} fps={fps} />
    <Theater open={curtainOpen} />
    <g stroke="#a98175" strokeWidth="2.3" strokeLinejoin="round">
      <path d="M1069 527h101l10 14H1059Z" fill="#eac6a5" />
      <path d="M1063 541h113v13h-113Z" fill="#bda17f" />
      <path d="M1075 550v12m89-12v12m-96-17h100" stroke="#e8ccaa" />
      <path d="M1259 538h101l12 11h-125Z" fill="#dbabae" />
      <path d="M1250 549h120v18h-120Z" fill="#bc8f98" />
      <path d="M1260 552h99m-87 6h13m50 0h13" stroke="#e9c5be" />
      <path d="M1430 514h64l11 11h-87Z" fill="#dbaf94" />
      <path d="M1421 525h80v11h-80Z" fill="#bd927d" />
      <path d="M1434 533v24m54-24v24m-57-27h61" stroke="#e8c7a3" />
    </g>
    <g stroke="#af8f93" strokeWidth="2.4" strokeLinejoin="round">
      <path d="M65 625q92-15 189 0l20 32q-119 14-230-1Z" fill="#d1b1ba" />
      <path d="M68 631q93-10 181 0l14 21q-108 12-207 0Z" fill="none" stroke="#f0d4c4" strokeDasharray="5 5" />
      <path d="M1231 644q109-11 230 1l19 24q-137 21-271 3Z" fill="#d5ae8e" stroke="#ae8978" />
      <path d="M1233 652q103-11 226 0l11 14q-124 17-249 2Z" fill="none" stroke="#f4d7ad" strokeDasharray="5 5" />
    </g>
  </svg>
})

export function ToyTrainSwitchArt({ running }: { running: boolean }) {
  return <svg viewBox="0 0 78 61" aria-hidden="true">
    <ellipse cx="40" cy="53" rx="32" ry="5" fill="#755d58" opacity=".2" />
    <path d="m7 40 11-13h43l11 13-5 13H10Z" fill="#b3937b" stroke="#947664" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="m7 39 11-14h43l11 14H7Z" fill="#e0c6a4" stroke="#a58670" strokeWidth="2.1" strokeLinejoin="round" />
    <path d="M13 45h53" stroke="#d8b28b" strokeWidth="2" strokeLinecap="round" />
    <rect x="20" y="30" width="27" height="7" rx="3" fill="#af9685" stroke="#a18572" strokeWidth="1.4" />
    <path d={running ? 'M34 32l12-19' : 'M34 32 22 14'} fill="none" stroke="#836f73" strokeWidth="5.5" strokeLinecap="round" />
    <circle cx={running ? 46 : 22} cy={running ? 13 : 14} r="7" fill={running ? '#9fbd91' : '#c693a2'} stroke="#8f7884" strokeWidth="1.9" />
    <circle cx="56" cy="33" r="4" fill={running ? '#e7d997' : '#a78088'} stroke="#927967" strokeWidth="1.2" />
  </svg>
}
