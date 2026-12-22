import { PuppetWing } from './ShopScenes'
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

const EDGE = '#49332f'

function Theater({ open }: { open: boolean }) {
  const id = useId()
  return <g transform="translate(1146 202) scale(.94 .83)" strokeLinecap="round" strokeLinejoin="round">
    <defs><clipPath id={id}><rect x="45" y="106" width="245" height="173" /></clipPath></defs>
    <ellipse cx="172" cy="321" rx="152" ry="9" fill="#30182c" opacity=".27" />
    <path d="M20 299V81L47 65h238l63 27v200l-40 23Z" fill="#bd514c" stroke="#49332f" strokeWidth="3" />
    <path d="M37 283V99h260v184Z" fill="#254263" stroke="#603552" strokeWidth="5" />
    <path d="M49 241q52-46 112-18 70-48 124-13v71H49Z" fill="#61a67f" />
    <path d="M56 255q57-22 116-2 40-32 110-19" fill="none" stroke="#d9f3a0" strokeWidth="4" opacity=".77" />
    <path d="M73 157l4-10 4 10 11 3-11 3-4 10-4-10-11-3Zm167 19 3-8 3 8 9 3-9 3-3 9-3-9-9-3Z" fill="#ffdd71"/>
    <g clipPath={`url(#${id})`} data-stage-open={open}>
      {open && <g transform="translate(171 219)">
        <g className="toy-puppet" data-world-item="fox-puppet" data-world-label="Fox puppet">
          <path className="toy-fox-wave" d="M25 27q24 10 32-4 4-8 1-18" fill="none" stroke="#e77233" strokeWidth="12" />
          <path d="M-35 53q-4-28 11-40l48-2q20 16 16 42Z" fill="#f1893e" stroke="#49332f" strokeWidth="2.9" />
          <path d="M-32 0-43-43l30 13q14-5 28 0l29-15L33 1q-6 28-31 29Q-23 27-32 0Z" fill="#ff9541" stroke="#49332f" strokeWidth="3" />
          <path d="m-36-35 16 9-11 10Zm71 0-16 9 11 10Z" fill="#ffb49b"/>
          <path d="M-31-11q12 10 32 14 18-4 33-15-5 29-34 32-25-5-31-31Z" fill="#fff3ce" />
          <path d="M-13-9h.1m27 0h.1" stroke="#49332f" strokeWidth="6" />
          <path d="M-5 2Q1-2 6 2L1 8Z" fill="#49332f" />
          <path d="M1 8v3m-8 0q4 5 8 0 4 5 8 0" stroke="#49332f" strokeWidth="2" fill="none" />
          <path d="M-10 28 2 35l11-7 4 16-16-5-13 6Z" fill="#1e978c" stroke="#49332f" strokeWidth="1.7" />
        </g>
      </g>}
      <g className="toy-curtain-left">
        <path d="M47 103h124l-5 174H46Z" fill="#e84c60" stroke="#882e46" strokeWidth="3.1" />
        <path d="M79 110q32 63 13 165H72q19-89 7-165M129 105q15 55 15 170h-22q16-87 7-170" fill="#be354e" />
        <path d="M61 118q24 69 8 139m42-139q15 69 4 139m39-139v139" fill="none" stroke="#ff9b80" strokeWidth="3.4" opacity=".8" />
        <path d="M52 270h111" stroke="#ffce56" strokeWidth="2.5" />
      </g>
      <g className="toy-curtain-right">
        <path d="M167 103h123v174H169Z" fill="#e84c60" stroke="#882e46" strokeWidth="3.1" />
        <path d="M260 110q-32 63-13 165h20q-19-89-7-165M211 105q-15 55-15 170h22q-16-87-7-170" fill="#be354e" />
        <path d="M184 118v139m43-139q-15 69-4 139m41-139q-24 69-8 139" fill="none" stroke="#ff9b80" strokeWidth="3.4" opacity=".8" />
        <path d="M174 270h108" stroke="#ffce56" strokeWidth="2.5" />
      </g>
    </g>
    <path d="M40 91h260v23q-27 33-61 5-29 32-70 2-37 30-66-2-34 28-63-5Z" fill="#a62c4c" stroke="#5d3036" strokeWidth="3"/>
    <path d="M44 112q27 26 60 0 31 28 65 2 37 26 69-2 33 26 57 0" fill="none" stroke="#ffd158" strokeWidth="5"/>
    {[32,305].map(x => <g key={x}>
      <rect x={x-14} y="90" width="28" height="194" rx="9" fill="#f9ae40" stroke={EDGE} strokeWidth="3"/>
      <path d={`M${x-6} 112v146`} stroke="#ffe699" strokeWidth="5"/>
      {[108,254].map(y => <rect key={y} x={x-18} y={y} width="36" height="11" rx="4" fill="#268d83" stroke={EDGE} strokeWidth="2.5"/>)}
    </g>)}
    <path d="M13 94V72q36-30 72-31 16-26 78-27 65 0 84 27 39 2 76 32v24Z" fill="#f26655" stroke="#49332f" strokeWidth="3.6" />
    <path d="M29 79q29-23 68-30 23-20 66-21 45 1 69 20 40 8 74 31" fill="none" stroke="#ffbf83" strokeWidth="4" />
    {[0,1].map(i => <g key={i} transform={i ? 'translate(330 0) scale(-1 1)' : undefined}>
      <path d="M57 83q21-21 61-21-17 14-61 21" fill="#ffe694"/>
      {[87,115].map(x => <circle key={x} cx={x} cy="82" r="4" fill="#ffdb69"/>)}
    </g>)}
    <g transform="translate(165 60) scale(.7)"><Illustration kind="star" /></g>
    <path d="M17 278h306v35H17Z" fill="#e56e4e" stroke="#49332f" strokeWidth="3.2" />
    <path d="M28 286h283m-273 14h264m-220-11v8m84-8v8m85-8v8" stroke="#ffcf75" strokeWidth="2.6" opacity=".86" />
    <path d="M37 313h270l11 13H25Z" fill="#994448" stroke="#49332f" strokeWidth="2.4" />
    <path d="M33 317h278m-266 7h250" stroke="#ed9a64" strokeWidth="2" opacity=".7" />
  </g>
}

function DisplayLedge({ box }: { box: ToyShopBox }) {
  const [x, y, width, height] = box
  const span = width + 16
  return <g transform={`translate(${x - 8} ${y + height * .80})`} stroke="#654034" strokeWidth="2" strokeLinejoin="round">
    <path d={`M8 0h${span - 16}l8 7H0Z`} fill="#ffdf99" />
    <path d={`M0 7h${span}v8H0Z`} fill="#c07b46" />
    <path d={`M10 10h${span - 20}`} fill="none" stroke="#f8b964" strokeLinecap="round" />
    <path d={`M16 15h9l-6 12h-3Zm${span - 41} 0h9v12h-3Z`} fill="#996142" />
  </g>
}

function TrainTable({ running, cars, active, fps }: { running: boolean; cars: readonly ToyTrainCar[]; active: boolean; fps: number }) {
  return <g strokeLinejoin="round">
    <ellipse cx="782" cy="548" rx="294" ry="24" fill="#613932" opacity=".2" />
    <path d="M535 464h497v76l-23 17H558l-23-17Z" fill="#268d83" stroke="#49332f" strokeWidth="3.2" />
    <rect x="551" y="488" width="467" height="41" rx="10" fill="#fff1d6" stroke="#54382c" strokeWidth="2.4"/>
    {[574,994].map(x => <g key={x}>
      <circle cx={x} cy="508" r="7" fill="#eea53b" stroke="#84512b" strokeWidth="2"/>
      <path d={`M${x-3} 506l3-2`} stroke="#fff7ae" strokeWidth="2.5" strokeLinecap="round"/>
    </g>)}
    {[596,838].map(x => <path key={x} d={`M${x} 507h135m-119 6h104`} stroke="#bf7643" strokeWidth="2.7" strokeLinecap="round"/>)}
    <g transform="translate(784 508)">
      <path d="M-44-6h88L35 6h-70Z" fill="#ea6950" stroke={EDGE} strokeWidth="2"/>
      <circle r="19" fill="#288c84" stroke={EDGE} strokeWidth="2.5"/>
      <path d="M-12-5q-5-9 3-8l4 3q5-2 10 0l4-3q8-1 3 8Q21 12 0 12T-12-5Z" fill="#dc8e52" stroke={EDGE} strokeWidth="2"/>
      <ellipse cy="5" rx="8" ry="5.3" fill="#ffdd9c"/>
      <path d="M-6-2h.1m12 0h.1M-1 3h2" fill="none" stroke={EDGE} strokeLinecap="round" strokeWidth="3"/>
      <path d="M0 4v2m-4 0q2 2 4 0 2 2 4 0" fill="none" stroke={EDGE} strokeWidth="1.4"/>
    </g>
    <path d="M564 494h188m64 0h190M564 523h188m64 0h190M574 534v17m423-17v17" fill="none" stroke="#e9bb7d" strokeWidth="1.8" />
    <path d="M490 447q13-89 125-93h310q102 1 133 46h40q22 0 24 21 0 19-21 31l-33 4q-31 24-113 25H606q-98 0-116-34Z"
      fill="#be6939" stroke="#49332f" strokeWidth="3.4" />
    <path d="M491 441q13-76 124-82h310q93 1 132 43h39q20 0 23 15-3 15-23 22l-35 7q-27 15-93 18H603q-92 0-112-23Z"
      fill="#b4dc86" stroke="#607d46" strokeWidth="2.6" />
    <path d="M1045 420q17-9 58-6m-50 19q25 3 51-7" fill="none" stroke="#799d54" strokeWidth="2" strokeLinecap="round" />
    <ToyTrainScenery />
    <path data-toy-rail d={TOY_TRAIN_TRACK} fill="none" stroke="#865036" strokeWidth="15" strokeDasharray="2 9" />
    <path d={TOY_TRAIN_TRACK} fill="none" stroke="#49332f" strokeWidth="8" />
    <path d={TOY_TRAIN_TRACK} fill="none" stroke="#ffe6a5" strokeWidth="4" />
    <path d="M503 449q31 17 106 17h349q77-2 110-23" fill="none" stroke="#ffde92" strokeWidth="2.3" opacity=".74" />
    <ToyTrain running={running} cars={cars} active={active} fps={fps} />
  </g>
}

export const ToyShopRoomArt = memo(function ToyShopRoomArt({ outside, running, cars, curtainOpen, active, fps }: {
  outside: OutsideConditions; running: boolean; cars: readonly ToyTrainCar[]; curtainOpen: boolean; active: boolean; fps: number
}) {
  const id = useId()
  return <svg className="toy-shop-scenery" viewBox="0 0 2020 720" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-wall`} x2="0" y2="1"><stop stopColor="#fff5d9" /><stop offset="1" stopColor="#ffe0bb" /></linearGradient>
      <linearGradient id={`${id}-case`} x2="0" y2="1"><stop stopColor="#ffd486" /><stop offset="1" stopColor="#c98450" /></linearGradient>
      <linearGradient id={`${id}-shelf-back`} x2="0" y2="1">
        <stop stopColor="#e6b379"/><stop offset=".2" stopColor="#fff1d6"/><stop offset="1" stopColor="#fff7e4"/>
      </linearGradient>
      <pattern id={`${id}-paper`} width="82" height="74" patternUnits="userSpaceOnUse">
        <rect width="41" height="74" fill="#fffdf1" opacity=".21" />
        <path d="M41 22l3 10 10 5-10 4-3 11-3-11-10-4 10-5Z" fill="#fff0d6" stroke="#e4ac66" strokeWidth="1.2" opacity=".42" />
        <circle cx="13" cy="15" r="2" fill="#fffcde" /><circle cx="67" cy="58" r="2" fill="#fffcde" />
      </pattern>
    </defs>
    <rect width="2020" height="720" fill={`url(#${id}-wall)`} />
    <rect y="32" width="2020" height="424" fill={`url(#${id}-paper)`} />
    <path d="M0 0h2020v32H0Z" fill="#3b988c" />
    <path d="M0 27h2020v13H0Z" fill="#ffd28a" stroke="#6a4231" strokeWidth="2.6"/>
    <path d="M0 32h2020" stroke="#fff1bf" strokeWidth="3"/>
    <g transform="scale(1 1.385)">
      <WallPanels width={2020} top={311} base={371} panel="#419e91" inset="#82ccae" trim="#27695f" />
      <WoodFloor width={2020} top={371} light="#f8d5a4" shade="#e6aa79" seam="#c18156" />
      <RoomWindow x={600} y={60} width={367} height={149} outside={outside} arch panes={3} trim="#b56d43" />
    </g>
    <path d="M62 69q169 104 372 20m692-14q150 65 333-2" fill="none" stroke="#805942" strokeWidth="2.5" />
    {[[112, 95], [166, 111], [220, 120], [274, 123], [328, 116], [382, 104],
      [1155, 86], [1206, 98], [1257, 104], [1308, 104], [1359, 96], [1410, 85]].map(([x, y], i) =>
      <path key={x} d={`M${x} ${y}h30l-14 25Z`} fill={FLAGS[i % FLAGS.length]} stroke="#714031" strokeWidth="1.5" />)}
    <ellipse cx="218" cy="499" rx="169" ry="22" fill="#613932" opacity=".2" />
    <path d="M66 497V181q4-27 26-29h237q28 3 29 32v313Z" fill={`url(#${id}-case)`} stroke={EDGE} strokeWidth="3.7" />
    <rect x="82" y="169" width="259" height="283" rx="17" fill="#8d4c30" stroke="#49332f" strokeWidth="2.8" />
    {[176,268,362].map(y => <rect key={y} x="91" y={y} width="241" height="81" rx="9" fill={`url(#${id}-shelf-back)`} />)}
    <path d="M208 181v60m0 32v68m0 27v68M94 187h233m-233 90h233m-233 94h233" stroke="#b8764b" strokeWidth="2" opacity=".34" />
    {[259, 352, 448].map(y => <g key={y}>
      <path d={`M84 ${y - 13}h253l9 13H76Z`} fill="#fff1d6" stroke="#654034" strokeWidth="1.8" />
      <path d={`M76 ${y}h270v13H76Z`} fill="#d9904e" stroke="#654034" strokeWidth="1.8" />
      <path d={`M81 ${y + 3}h259`} stroke="#ffecab" strokeWidth="2" opacity=".72" />
    </g>)}
    <path d="M69 158h287v11q-16 23-32 0-16 23-32 0-16 23-32 0-16 23-32 0-16 23-32 0-16 23-32 0-16 23-32 0-16 23-32 0-16 23-31 0Z"
      fill="#319d94" stroke="#49332f" strokeWidth="2.5"/>
    <path d="M62 154h301v13H62Zm9 334h282v11H71Z" fill="#ffcf7e" stroke="#49332f" strokeWidth="2.7" />
    <path d="M77 159h268m-250 30v245m231-246v244" stroke="#fff4ce" strokeWidth="2.7" opacity=".65" />
    <path d="M87 467h248m-221 12h58m79 0h58" stroke="#ffe3a1" strokeWidth="2.6" strokeLinecap="round" />
    {[91,211,331].map(x => <g key={x} transform={`translate(${x} 475)`}>
      <path d="M-5-4q5-9 10 0 10 0 5 8-1 6-10 3-8 3-10-3-5-8 5-8" fill="#ffebae" stroke="#774529" strokeWidth="1.6"/>
      <circle r="3.6" fill="#ee8057"/>
    </g>)}
    <g data-world-item="toy-kite-frame" data-world-label="Framed kite picture" transform="translate(244 274) rotate(4 33 38)" stroke="#654034" strokeWidth="2">
      <rect width="68" height="73" rx="7" fill="#ec7860" />
      <rect x="6" y="6" width="56" height="60" rx="5" fill="#fff6df" />
      <path d="M12 49q20-16 44 2v10H12Z" fill="#85c680" stroke="none" />
      <path d="M34 12 47 25 34 45 20 25Zm0 3v29m0 1q-7 10 9 13" fill="#ffba3f" stroke="#6d3a2a" strokeWidth="1.8" />
      <path d="M23 25h22m-12 21 5 5m-4 2 7-1" stroke="#ea6547" fill="none" />
    </g>
    <g data-world-item="toy-star-frame" data-world-label="Framed star picture" transform="translate(1049 176) rotate(4)" stroke="#654034" strokeWidth="2">
      <path d="M9 8 30-5 52 8" fill="none" />
      <rect y="7" width="62" height="79" rx="8" fill="#328b86" />
      <rect x="7" y="14" width="48" height="64" rx="6" fill="#fff4ce" />
      <path d="M12 63q13-11 22-5l15 2v12H12Z" fill="#8ac597" stroke="none" />
      <g transform="translate(32 42) scale(.64)"><Illustration kind="star" /></g>
    </g>
    <g stroke="#49332f" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M381 363v-80q0-39 52-39t52 39v80Z" fill="#2c948d" />
      <path d="M389 357v-73q0-30 44-30t44 30v73Z" fill="#22546c" />
      <path d="M392 353q40-17 81 0l11 9H382Z" fill="#ffdb8b" />
      <path d="M380 362h107v12H380Z" fill="#c37545" /><path d="M388 368h91" stroke="#ffecab" />
      <path d="M400 288l2-6 3 5 5 2-5 2-3 5-2-5-5-2Zm55-5 2-4 2 4 6 2-6 2-2 5-2-5-5-2Z" fill="#ffd452" stroke="none" />
      <path d="M502 285h42l7 7h-56Z" fill="#fff1d6" strokeWidth="1.9" />
      <path d="M497 293h52v6h-52Zm10 6h7l-3 8h-4Zm23 0h7v8h-4Z" fill="#ce8144" strokeWidth="1.7" />
    </g>
    <DisplayLedge box={TOY_CAR_SHELVES.caboose} />
    <DisplayLedge box={TOY_CAR_SHELVES.cargo} />
    <path d="M346 549q222-30 376-18 221 30 408 10l62 149q-183 35-449 20-263-22-432-4Z"
      fill="#74bea7" stroke="#306d63" strokeWidth="3.2" />
    <path d="M350 554q222-30 370-18 227 30 407 10l59 141q-183 31-446 18-253-19-422-3Z" stroke="#358f83" strokeWidth="7" fill="none" />
    <path d="M359 558q220-29 360-17 231 30 405 9l56 133q-175 31-437 19-246-18-420-4Z"
      fill="none" stroke="#ffedaf" strokeWidth="2.4" strokeDasharray="7 7" />
    {[[416, 658], [609, 659], [820, 680], [1033, 661]].map(([x, y]) =>
      <g key={x} transform={`translate(${x} ${y}) scale(.57)`} opacity=".8"><Illustration kind="star" /></g>)}
    <TrainTable running={running} cars={cars} active={active} fps={fps} />
    <PuppetWing />
    <g transform="translate(500 0)"><Theater open={curtainOpen} /></g>
    <g stroke="#49332f" strokeWidth="2.3" strokeLinejoin="round">
      <path d="M1069 527h101l10 14H1059Z" fill="#ffe6ab" />
      <path d="M1063 541h113v13h-113Z" fill="#c07842" />
      <path d="M1075 554h12l-5 9h-7Zm77 0h12v9h-7Z" fill="#975432"/>
      <path d="M1068 545h100" stroke="#ffdf85" />
      <g transform="translate(500 0)">
        <path d="M1259 538h101l12 11h-125Z" fill="#ffe396" />
        <path d="M1250 549h120v18h-120Z" fill="#c07e40" />
        <path d="M1260 552h99m-87 6h13m50 0h13" stroke="#ffdc89" />
        <path d="M1430 514h64l11 11h-87Z" fill="#ffdfa7" />
        <path d="M1421 525h80v11h-80Z" fill="#a96442" />
        <path d="M1432 536h9l-3 18h-6Zm49 0h9v18h-6Z" fill="#96502c"/>
        <path d="M1431 530h61" stroke="#ffdf9a" />
      </g>
    </g>
    <g stroke="#844038" strokeWidth="2.4" strokeLinejoin="round">
      <path d="M65 625q92-15 189 0l20 32q-119 14-230-1Z" fill="#e77968" />
      <path d="M68 631q93-10 181 0l14 21q-108 12-207 0Z" fill="none" stroke="#ffde99" strokeDasharray="5 5" />
      <path d="M1231 644q109-11 230 1l19 24q-137 21-271 3Z" fill="#ed8b52" stroke="#844038" />
      <path d="M1233 652q103-11 226 0l11 14q-124 17-249 2Z" fill="none" stroke="#ffedb0" strokeDasharray="5 5" />
    </g>
  </svg>
})

export function ToyTrainSwitchArt({ running }: { running: boolean }) {
  return <svg viewBox="0 0 78 61" aria-hidden="true">
    <ellipse cx="40" cy="53" rx="32" ry="5" fill="#755d58" opacity=".2" />
    <path d="m7 40 11-13h43l11 13-5 13H10Z" fill="#226660" stroke="#49332f" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="m7 39 11-14h43l11 14H7Z" fill="#ffbf40" stroke="#633c2c" strokeWidth="2.1" strokeLinejoin="round" />
    <path d="M13 45h53" stroke="#64d7b9" strokeWidth="2" strokeLinecap="round" />
    <rect x="20" y="30" width="27" height="7" rx="3" fill="#6e4231" stroke="#49332f" strokeWidth="1.4" />
    <path d={running ? 'M34 32l12-19' : 'M34 32 22 14'} fill="none" stroke="#49332f" strokeWidth="5.5" strokeLinecap="round" />
    <circle cx={running ? 46 : 22} cy={running ? 13 : 14} r="7" fill={running ? '#42cd92' : '#ff534c'} stroke="#49332f" strokeWidth="1.9" />
    <path d={running ? 'M44 11l1-1' : 'M19 12l2-1'} stroke="#fff3d1" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="56" cy="33" r="4" fill={running ? '#fff796' : '#8e5848'} stroke="#49332f" strokeWidth="1.2" />
  </svg>
}
