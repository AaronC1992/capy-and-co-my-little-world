import { useId } from 'react'
import type { ReactNode } from 'react'
import { anchorOffset, copiedPieces, copySource, itemCenter, itemScale, decorItem, EXTRA_CATALOG, isItemRemoved, itemAppearance, itemOffset } from '../game/worldDecor'
import type { DecorBox, DecorDesign, DecorItem, DecorKind, ExtraKind, RoomDecor } from '../game/worldDecor'
import { Petal } from './WillowFurnitureArt'
import { CuckooClockArt } from './CuckooClockArt'
import { DaisyMirror, HerbGarden } from './WallDecorArt'
import { ButterGinghamCurtains } from './ButterGinghamCurtains'
import { FireplaceSurround } from './FireplaceSurround'
import { TealCorduroySofa } from './TealCorduroySofa'

const tones = {
  blue: ['#264e68', '#d9edf3'], rose: ['#792d54', '#fee5dd'], green: ['#2a564a', '#e0ecbe'],
  plum: ['#4c386c', '#e6d7f2'], amber: ['#774521', '#fff0b4'], walnut: ['#4c2928', '#dcb497'],
} as const
const alternateTone: Record<DecorKind, keyof typeof tones> = {
  seating: 'rose', storage: 'blue', bed: 'rose', table: 'walnut', rug: 'plum', lamp: 'amber', curtain: 'plum',
  picture: 'blue', mirror: 'blue', plant: 'blue', clock: 'blue', basket: 'amber', ornaments: 'rose', lights: 'plum',
  fireplace: 'blue', radio: 'rose', camera: 'green', bath: 'plum', shower: 'green', rack: 'amber', counter: 'green',
  stove: 'walnut', fridge: 'rose', sink: 'blue', blender: 'rose', textile: 'plum',
}

export function decorFilter(kind: DecorKind, design: DecorDesign) {
  return design === 'alternate' ? `url(#decor-tone-${alternateTone[kind]})` : undefined
}

export function DecorFilters() {
  return <defs>{Object.entries(tones).map(([tone, [dark, light]]) => {
    const channels = (hex: string) => [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16) / 255)
    const low = channels(dark)
    const high = channels(light)
    const matrix = low.map((channel, index) => {
      const range = (high[index] - channel) * .68
      return [...[.24, .68, .08].map((weight, component) => weight * range + (index === component ? .32 : 0)), 0, .68 * channel].join(' ')
    }).join(' ')
    return <filter key={tone} id={`decor-tone-${tone}`} colorInterpolationFilters="sRGB" x="-10%" y="-10%" width="120%" height="120%">
      <feColorMatrix type="matrix" values={`${matrix} 0 0 0 1 0`} />
    </filter>
  })}</defs>
}

const sourceId = (id: string) => `decor-source-${id}`

function DesignInlay({ piece }: { piece: DecorItem }) {
  const mask = useId()
  if (!['seating', 'bed', 'rug', 'curtain', 'textile'].includes(piece.kind)) return null
  const [x, y, width, height] = piece.box
  const band = y + height * (piece.kind === 'rug' ? .68 : .80)
  return <g aria-hidden="true" pointerEvents="none">
    <mask id={mask} maskUnits="userSpaceOnUse" x={x} y={y} width={width} height={height} style={{ maskType: 'alpha' }}>
      <use href={`#${sourceId(piece.id)}`} />
    </mask>
    <g mask={`url(#${mask})`} fill="none" stroke="#fff4dc" opacity=".56" strokeWidth={Math.max(1, Math.min(2.4, height / 40))}>
      <path d={`M${x} ${band}q${width * .5} ${height * .075} ${width} 0`} strokeDasharray="3 3" strokeLinecap="round" />
    </g>
  </g>
}

function transformFor(decor: RoomDecor | undefined, piece: DecorItem) {
  const { x, y } = itemOffset(decor, piece.id)
  const scaleX = itemScale(decor, piece.id)
  const scaleY = itemScale(decor, piece.id, 'y')
  const center = itemCenter(piece)
  const move = `translate(${x} ${y})`
  return scaleX === 1 && scaleY === 1 ? move : `${move} translate(${center.x} ${center.y}) scale(${scaleX} ${scaleY}) translate(${-center.x} ${-center.y})`
}

// Catalog previews and copies must always be able to reference the original
// drawing, even when the placed source is wearing its illustrated design.
function CatalogArt({ piece, design, children }: { piece: DecorItem; design: DecorDesign; children?: ReactNode }) {
  // The fireplace source is just the working firebox and hearth. Keep it live
  // in the room and reference it from either surround's preview and copies.
  if (piece.id === 'fireplace') return <g filter={decorFilter(piece.kind, design)}>
    <FireplaceSurround moss={design === 'moss-tile'} />
    {children ?? <use href={`#${sourceId(piece.id)}`} />}
  </g>
  if (design === 'original' || design === 'alternate') {
    if (children) return <g filter={decorFilter(piece.kind, design)}>{children}</g>
    return <use href={`#${sourceId(piece.id)}`} filter={decorFilter(piece.kind, design)} />
  }
  const [x, y] = piece.box
  return <>
    {children && <defs>{children}</defs>}
    <g transform={`translate(${x} ${y})`}>
      {design === 'teal-corduroy' && <TealCorduroySofa />}
      {design === 'butter-gingham' && <ButterGinghamCurtains />}
      {design === 'daisy-frame' && <DaisyMirror />}
      {design === 'bluebell-clock' && <CuckooClockArt bluebell />}
      {design === 'herb-garden' && <HerbGarden />}
    </g>
  </>
}

export function DecorArt({ id, decor, children, layer = false }: { id: string; decor?: RoomDecor; children: ReactNode; layer?: boolean }) {
  const piece = decorItem(id)
  if (!piece) return children
  const appearance = itemAppearance(decor, id)
  if (isItemRemoved(decor, id)) return layer ? null : <defs><g id={sourceId(id)}>{children}</g></defs>
  return <g data-furniture={id} data-decor-design={appearance.design} transform={transformFor(decor, piece)}>
    <CatalogArt piece={piece} design={appearance.design}><g id={layer ? undefined : sourceId(id)}>{children}</g></CatalogArt>
    {!layer && appearance.design === 'alternate' && <DesignInlay piece={piece} />}
  </g>
}

export function decorBox(decor: RoomDecor | undefined, id: string, [x, y, width, height]: DecorBox): DecorBox {
  const shift = anchorOffset(decor, id, x, y)
  return [x + shift.x, y + shift.y, width * itemScale(decor, id), height * itemScale(decor, id, 'y')]
}

// Full-room play overlays keep their authored coordinates inside this shifted frame.
export function MovedDecor({ id, decor, children }: { id: string; decor?: RoomDecor; children: ReactNode }) {
  if (isItemRemoved(decor, id)) return null
  const shift = itemOffset(decor, id)
  const scale = itemScale(decor, id)
  const scaleY = itemScale(decor, id, 'y')
  const resized = scale !== 1 || scaleY !== 1
  if (!shift.x && !shift.y && !resized) return children
  const piece = decorItem(id)
  const center = piece && itemCenter(piece)
  return <div data-world-part={id} className="moved-decor" style={{ left: `${shift.x / 15.2}%`, top: `${shift.y / 5.2}%`,
    transform: resized ? `scale(${scale}, ${scaleY})` : undefined, transformOrigin: center && `${center.x / 15.2}% ${center.y / 5.2}%` }}>{children}</div>
}

function ExtraArt({ kind, design }: { kind: ExtraKind; design: DecorDesign }) {
  const id = useId()
  const alternate = design === 'alternate'
  const finish = (name: string) => `url(#${id}-${name})`
  const palette = {
    fabric: alternate ? ['#dfb4bf', '#bc8da9'] : ['#c6d4ad', '#8fa783'],
    timber: alternate ? ['#bf9789', '#986e66'] : ['#dfb891', '#b08666'],
    glaze: alternate ? ['#c7dcd9', '#8baaae'] : ['#f4d7ae', '#c9967c'],
    leaf: alternate ? ['#a8c9b6', '#6d9e98'] : ['#b5c391', '#789667'],
    cloth: alternate ? ['#dfcbdc', '#b298ba'] : ['#f0d6ad', '#c39b76'],
  }
  return <g>
    <defs>
      {Object.entries(palette).map(([name, [light, dark]]) => <linearGradient key={name} id={`${id}-${name}`} x2="0" y2="1">
        <stop stopColor={light} /><stop offset="1" stopColor={dark} />
      </linearGradient>)}
    </defs>
    <ExtraShape kind={kind} alternate={alternate} finish={finish} />
  </g>
}

function ExtraShape({ kind, alternate, finish }: { kind: ExtraKind; alternate: boolean; finish: (name: string) => string }) {
  if (kind === 'cushion') return <g>
    <ellipse cx="63" cy="77" rx="57" ry="5" fill="#806c5d" opacity=".24" />
    <path d="M12 49Q12 19 64 19t50 30q4 23-34 26H46Q6 72 12 49Z" fill={finish('cloth')} stroke="#9f806e" strokeWidth="2" />
    <path d="M16 43q17-24 46-24t48 24q-52 21-94 0Z" fill={finish('timber')} />
    <path d="M55 18q0-9 14-12" fill="none" stroke="#8b6a59" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M23 55q41 16 79 0m-83-13q39 17 87 0" fill="none" stroke="#f5e4ca" strokeWidth="1.5" strokeDasharray="3 2" />
    <path d="m31 37 11 13m2-22 17 26m4-30 16 26m0-23 15 19m-65 1 18-19m-1 23 26-25m-6 29 23-20" fill="none" stroke="#f9dbb1" opacity=".5" />
  </g>
  if (kind === 'bunting') return <g>
    <path d="M5 13Q118 61 230 13" fill="none" stroke="#a68570" strokeWidth="2.4" />
    <circle cx="5" cy="13" r="3.5" fill="#be9a78" /><circle cx="230" cy="13" r="3.5" fill="#be9a78" />
    {[29, 70, 117, 163, 204].map((x, i) => {
      const color = (alternate ? ['#a0bac8', '#dbc59a', '#aa9bbd'] : ['#de9bae', '#e5c28a', '#aab989'])[i % 3]
      return <g key={x} transform={`translate(${x} ${38 - (x - 117) ** 2 * .0021}) rotate(${(117 - x) * .17})`}>
        <path d={alternate ? 'M-14-5H14L10 14 0 21-10 14Z' : 'M-14-5H14L0 22Z'} fill={color} stroke="#a28d7c" strokeWidth="1" />
        <path d="M-10-2h20m-17 4 7 13 7-13" fill="none" stroke="#fff4da" strokeWidth=".8" strokeDasharray="2 1.5" />
        {alternate && <g transform="translate(0 7) scale(.45)"><Petal color="#f6e6bd" /></g>}
      </g>
    })}
  </g>
  if (kind === 'terrarium') return <g>
    <path d="M13 82V45Q13 16 55 16t42 29v37Z" fill={alternate ? '#bbc8dc' : '#c9e0c7'} stroke="#8d9c88" strokeWidth="3" />
    <path d="M23 49q1-17 22-22M23 58v9" fill="none" stroke="#fff6dd" strokeWidth="3" />
    <path d="M19 83q15-29 36-12 15-14 34 12Z" fill={finish('leaf')} />
    <path d="M26 80q9-11 23-4m17 2 10 1m-37-8v-9m36 3 1-13" fill="none" stroke="#739170" strokeWidth="1.5" />
    <Petal x={50} y={60} color={alternate ? '#b2a2cc' : '#dda4ac'} />
    <g transform="translate(77 55) scale(.6)"><Petal color="#f4e3ae" /></g>
    <path d="M9 84h92l-7 19H16Z" fill={finish('timber')} stroke="#957466" strokeWidth="1.8" />
    <path d="M15 88h80m-74 9q33-3 68 0" stroke="#e9cdb0" strokeWidth="1.3" opacity=".8" />
    <ellipse cx="55" cy="11" rx="7" ry="6" fill="#dbc292" stroke="#aa9170" strokeWidth="1.2" />
  </g>
  if (kind === 'loveseat' || kind === 'table' || kind === 'cabinet' || kind === 'bed' || kind === 'lamp') {
    const [, , width, height] = EXTRA_CATALOG[kind].box
    const wood = finish('timber')
    const fabric = finish('fabric')
    const light = alternate ? '#e6c2c7' : '#d9dfb8'
    return <g transform={`scale(${width / 100} ${height / 100})`} stroke="#9c7a69" strokeWidth="1.05" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="50" cy="96" rx="44" ry="3.5" fill="#745444" opacity=".2" stroke="none" />
      {kind === 'loveseat' ? <>
        <path d="M15 77l3 17h6l3-17m46 0 3 17h6l3-17" fill={wood} />
        <rect x="12" y="13" width="76" height="67" rx={alternate ? 9 : 23} fill={fabric} />
        <path d="M50 18v46M20 59q11-26 24-3m13 0q11-23 22 3" fill="none" opacity=".6" />
        <path d="M19 46Q21 19 47 20m7 0q26 0 28 26" fill="none" stroke="#f7e8c8" strokeDasharray="1.2 1.35" opacity=".87" />
        <path d="M23 51q1-8 10-11 8 3 9 12-4 8-11 8-7-1-8-9Z" fill={finish('cloth')} />
        <path d="M57 54q1-10 13-13 9 4 8 14-7 6-20 3Z" fill={alternate ? '#dcc2a6' : '#d6b3bd'} />
        <path d="M13 79V57q3-14 13-4l4 16h40l4-16q10-10 13 4v22q0 10-11 10H24q-11 0-11-10Z" fill={light} />
        <path d="M19 71q0 12 9 13h44q9 0 9-13M34 72h32" fill="none" stroke="#fff1d4" strokeDasharray="2 1.5" />
        <path d="M20 58q1-5 4-1m52 0q4-4 5 1" fill="none" stroke="#fff1d4" />
      </> : kind === 'table' ? <>
        <path d="M20 35 14 93h8l13-58m30 0 13 58h8l-6-58M45 43h10l-1 43h-8Z" fill={wood} />
        <ellipse cx="50" cy="36" rx="46" ry="22" fill={wood} />
        <ellipse cx="50" cy="28" rx="46" ry="21" fill={wood} />
        <ellipse cx="50" cy="28" rx="40" ry="16.5" fill="none" stroke="#f3d9ad" opacity=".77" />
        <path d="M18 25q28-13 64 2m-60 6q20-6 49 3m-35-8q6-4 18 0-6 4-14 2m-18 27-3 26m60-27 3 29" fill="none" opacity=".62" />
        {alternate && <path d="M59 15q12 2 22 7m-61 12q14 7 33 6" fill="none" stroke="#efd2bb" strokeWidth="1.6" />}
      </> : kind === 'cabinet' ? <>
        <path d="M12 79h12l-4 16h-7Zm64 0h12l-1 16h-7Z" fill={wood} />
        <rect x="6" y="13" width="88" height="71" rx="5" fill={alternate ? '#91adb5' : '#cfad87'} />
        <rect x="3" y="12" width="94" height="9" rx="2.8" fill={wood} />
        <path d="M12 25h76v15H12Zm0 20h36v33H12Zm40 0h36v33H52Z" fill={finish('glaze')} />
        <path d="M16 74V50q13-7 27 0v24Zm41 0V50q13-7 27 0v24Z" fill="none" stroke="#fff2d5" opacity=".78" />
        <path d="M44 31q6 5 12 0" fill="none" stroke="#a7845d" strokeWidth="1.6" />
        <circle cx="41" cy="62" r="1.75" fill="#e8ca8c" /><circle cx="59" cy="62" r="1.75" fill="#e8ca8c" />
      </> : kind === 'bed' ? <>
        <path d="M9 82v13h5l4-13m69 0-4 13h7l4-13" fill={wood} />
        <path d="M7 76V31Q7 9 20 9h21v67Z" fill={wood} />
        <path d="M11 51V31q0-17 12-17h14v36" fill="none" stroke="#f4d6ac" strokeWidth="1.4" />
        <path d="M11 58h64q10 0 19 13v12H7V65Z" fill="#f8ecd8" />
        <path d="M13 57q1-13 22-13l11 12-4 11H15Z" fill={light} />
        <path d="M38 57h42l14 13v11H36Z" fill={fabric} />
        <path d="M40 70h54M49 59l-2 21m14-21 1 21m10-21 4 21m8-18 5 18M16 58q10-7 21 0" fill="none" stroke="#fff0d4" strokeDasharray="1.7 1.4" />
        {alternate ? <path d="m52 63 4 3-4 3-4-3m18 9 4 3-4 3-4-3m15-15 4 3-4 3-4-3" fill="#f8d8c8" stroke="none" />
          : <path d="M47 75q5-6 10 0m11-12q5-6 10 0" fill="none" stroke="#ededd0" />}
      </> : <>
        <ellipse cx="50" cy="94" rx="34" ry="4" fill={wood} />
        <path d="M50 94V28" stroke="#a98969" strokeWidth="5.5" /><path d="M48 90V39" stroke="#eed3a3" strokeWidth="1.3" />
        <ellipse cx="50" cy="35" rx="15" ry="4.5" fill="#e6c776" />
        <path d={alternate ? 'M18 13q16-6 32-2 16-4 32 2l8 21q-40 12-80 0Z' : 'M14 12q16-3 25 6l11-9 11 9q9-9 25-6l-13 21q-23 8-46 0Z'} fill={finish('cloth')} />
        <path d="M30 18l8 15m32-15-8 15m-12-19v20m-24-3q24 7 48 0" fill="none" stroke="#fff0cb" opacity=".87" />
        <path d="M63 38v14" stroke="#a28b6b" /><ellipse cx="63" cy="53" rx="2.4" ry="1.7" fill="#dbbd82" />
      </>}
    </g>
  }
  if (kind === 'poster') return <g transform="scale(1.34 1.4)" stroke="#9a8172" strokeWidth="1.2">
    <rect x="3" y="5" width="76" height="57" rx={alternate ? 9 : 4} fill={alternate ? '#a2b5ae' : '#caa17e'} />
    <rect x="7" y="9" width="68" height="49" rx={alternate ? 6 : 2} fill="#f2ddba" stroke="#f7e5c4" />
    <rect x="11" y="13" width="60" height="41" rx={alternate ? 4 : 2} fill={alternate ? '#d3ddd1' : '#fbefd3'} />
    {[25, 40, 54].map((x, i) => <g key={x}>
      <path d={`M${x} ${23 + i % 2 * 6}v20m0-8q-6-2-7-7 6 0 7 7m0 4q2-6 7-7-1 6-7 7`} stroke="#789373" fill="#a6b383" />
      <g transform={`translate(${x} ${23 + i % 2 * 6}) scale(.48)`}><Petal color={alternate ? '#a195b8' : '#d8a1aa'} /></g>
    </g>)}
    <path d="M34 49h13m-25-32h3m32 0h3" stroke="#ae9b82" strokeWidth=".8" />
  </g>
  if (kind === 'fern') return <g transform="scale(1.48 1.28)">
    {[[-5, 14], [7, 7], [20, 15]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>
      <path d="M35 63Q18 33 19 7q32 9 16 56Z" fill={finish('leaf')} stroke="#75916f" strokeWidth="1.3" />
      <path d="M34 56 21 12m6 14 7-5m-5 16 9-7m-6 15 8-6m-12-10-7-3m10 13-8-3" stroke="#e1e9ba" strokeWidth=".9" fill="none" />
    </g>)}
    <ellipse cx="36" cy="105" rx="30" ry="2.6" fill="#8f7764" opacity=".18" />
    <path d="M13 69h47l-6 33q-16 5-34 0Z" fill={finish('cloth')} stroke="#9c806b" strokeWidth="1.5" />
    <ellipse cx="36" cy="70" rx="24" ry="5" fill="#998272" stroke="#be9f7c" strokeWidth="2" />
    <path d="M16 78q20 4 41 0m-40 7q19 4 39 0m-37 7q18 4 36 0m-34-15 4 22m5-22 2 24m11-25-2 25m10-24-3 22" fill="none" stroke="#f2dfb9" opacity=".77" />
  </g>
  if (kind === 'picture') return <>
    <path d="M14 16 40 3 67 16" fill="none" stroke="#8d705d" strokeWidth="2" />
    <circle cx="40" cy="4" r="2.6" fill="#8d705d" />
    <rect x="2" y="15" width="78" height="50" rx={alternate ? 12 : 5} fill={alternate ? '#91aab1' : finish('timber')} stroke="#9b8272" strokeWidth="1.6" />
    <rect x="6" y="19" width="70" height="42" rx={alternate ? 9 : 3} fill="#f0dcb9" />
    <rect x="10" y="23" width="62" height="34" rx={alternate ? 5 : 2} fill={alternate ? '#657995' : '#f6e7c4'} />
    <circle cx={alternate ? 48 : 53} cy="33" r="6.3" fill={alternate ? '#e7d4ad' : '#e2b57a'} />
    {alternate ? <><circle cx="52" cy="29" r="5.5" fill="#657995" />
      <path d="M13 55q13-24 25-10 14-9 30 10Z" fill="#729387" /><path d="M26 56q21-16 35 0Z" fill="#a1b9a4" />
      <path d="M20 32h6m-3-3v6m13 0h2m23-4h3" stroke="#f5e4c8" strokeWidth="1.25" /></>
      : <><path d="M11 54q13-25 28-9 14-8 32-9v20H11Z" fill="#a4b68d" />
        <path d="M33 56q5-6 17-7t11-11l4-1q5 12-15 17l-4 2Z" fill="#c7d9cd" /><path d="M18 38h10m7-5h8" stroke="#fff7dd" strokeWidth="2" /></>}
  </>
  if (kind === 'plant') return <>
    <ellipse cx="36" cy="103" rx="28" ry="4" fill="#806a5a" opacity=".2" />
    <path d={alternate ? 'M34 78V20m0 35 24-16m-25 4L15 22' : 'M36 78q-9-35 9-62m-10 50L13 43m27 23 19-25'} fill="none" stroke="#587967" strokeWidth="4" strokeLinecap="round" />
    {(alternate ? [[18, 29], [33, 17], [54, 37], [29, 52]] : [[14, 45], [46, 18], [55, 44], [28, 56]]).map(([x, y]) =>
      <g key={x} transform={`translate(${x} ${y}) rotate(${x < 35 ? -38 : 30})`}>
        <path d={alternate ? 'M0 10q-22-9-10-16 6-5 10 1 4-6 10-1 12 7-10 16Z' : 'M0 13q-15-10-3-27 16 8 3 27Z'} fill={finish('leaf')} stroke="#7c9a73" strokeWidth=".9" />
        <path d="M0 8-1-7" stroke="#d3e2ae" strokeWidth="1.1" />
      </g>)}
    <path d="M13 72h47l-7 28q-16 7-34 0Z" fill={finish('glaze')} stroke="#9e8272" strokeWidth="1.5" />
    <ellipse cx="36" cy="72" rx="24" ry="5" fill="#947d66" stroke="#d4b192" strokeWidth="1.6" />
    <path d="M17 81q19 5 39 0m-32 13q12 4 25 0" fill="none" stroke="#f5e4c2" strokeWidth="1.8" opacity=".84" />
  </>
  return <>
    <path d={alternate ? 'M17 3h123l15 31H2Z' : 'M78 2a77 17 0 1 1 0 34 77 17 0 1 1 0-34Z'} fill={finish('cloth')} stroke={alternate ? '#8d7c9f' : '#ae896f'} strokeWidth="1.5" />
    <path d={alternate ? 'M23 8h111l11 21H12Z' : 'M78 7a65 12 0 1 1 0 24 65 12 0 1 1 0-24Z'} fill="none" stroke="#f9e9cd" strokeWidth="1.15" strokeDasharray="2 2" />
    {[48, 63, 78, 93, 108].map((x, i) => <path key={x} d={alternate ? `M${x - 6} 18l6-6 6 6-6 6Z` : `M${x - 5} 21q5-10 10 0-5 5-10 0Z`}
      fill={i % 2 ? '#f3dabc' : alternate ? '#cab3c8' : '#e9b9a2'} stroke="#f8e6cb" strokeWidth=".65" />)}
  </>
}

export function AddedDecorArt({ decor, layer }: { decor?: RoomDecor; layer?: 'rugs' | 'objects' }) {
  if (!decor) return null
  return <>
    {copiedPieces(decor).filter(piece => !layer || (piece.kind === 'rug') === (layer === 'rugs')).map(piece => {
      const source = decorItem(copySource(piece.id)!)!
      const { design } = itemAppearance(decor, piece.id)
      return <g key={piece.id} data-furniture={piece.id} data-decor-design={design} transform={transformFor(decor, piece)}>
        <CatalogArt piece={source} design={design} />
        {design === 'alternate' && <DesignInlay piece={source} />}
      </g>
    })}
    {decor.extras?.filter(({ kind }) => !layer || (kind === 'rug') === (layer === 'rugs')).map(({ id, kind, appearance }) => {
      const [x, y, w, h] = EXTRA_CATALOG[kind].box
      const scale = appearance.scale ?? 1
      const scaleY = appearance.scaleY ?? scale
      return <g key={id} data-furniture={id} data-decor-design={appearance.design} transform={`translate(${x + appearance.x + w * (1 - scale) / 2} ${y + appearance.y + h * (1 - scaleY) / 2}) scale(${scale} ${scaleY})`}>
        <ExtraArt kind={kind} design={appearance.design} />
      </g>
    })}
  </>
}

export function DecorThumbnail({ piece, design, extra, preview }: { piece: DecorItem; design: DecorDesign; extra?: ExtraKind; preview?: boolean }) {
  const [x, y, width, height] = piece.box
  const pad = preview ? 0 : 5
  return <svg className="decor-thumbnail" preserveAspectRatio={preview ? 'none' : undefined}
    viewBox={`${(extra ? 0 : x) - pad} ${(extra ? 0 : y) - pad} ${width + pad * 2} ${height + pad * 2}`} aria-hidden="true">
    {extra ? <ExtraArt kind={extra} design={design} /> : <>
      <CatalogArt piece={piece} design={design} />
      {design === 'alternate' && <DesignInlay piece={piece} />}
    </>}
  </svg>
}
