import { edible } from '../game/roomSecrets'
import { TreasureArt } from './TreasureArt'
import { useId } from 'react'
import type { ReactNode } from 'react'
import { clue, prizes, prizeKinds } from '../game/workshops'
import type { Workshop } from '../game/workshops'
import { useTouchTap } from './useTouchTap'

export const petals = ['#eb8999', '#f2be5d', '#af96d6', '#f5d5a4', '#79bbb1', '#dd9578']
export const floristPetals = ['#ff507f', '#ffc228', '#af70ff', '#fff2c5', '#35dcbb', '#ff854a']
export const keyColors = ['#db7c80', '#e59d62', '#e7bf64', '#8cb486', '#6eacc0', '#9a98d2', '#bf8cb5', '#d97b9f']
const gold = '#eab568'
const ivory = '#fff2cf'

export function Action({ x, y, label, width, height = width, act, children, item, pressed, doll, food, grab, className, drop }: {
  x: number; y: number; label: string; width: number; height?: number; act?: () => void; children: ReactNode
  item?: string; pressed?: boolean; doll?: boolean; food?: boolean; grab?: boolean; className?: string; drop?: string
}) {
  const tap = useTouchTap<SVGGElement>(() => act?.(), true)
  return <g transform={`translate(${x} ${y})`} role="button" tabIndex={0} aria-label={label} aria-pressed={pressed}
    data-world-label={label} data-world-item={item} data-world-food={food || undefined} data-world-doll={doll || undefined} data-world-grab={doll || grab || undefined}
    data-world-drop={drop} className={`workshop-action ${className ?? ''}`} {...tap}
    onKeyDown={event => {
      if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) {
        event.preventDefault()
        act?.()
      }
    }}>
    <rect className="workshop-hit" x={-width/2} y={-height/2} width={width} height={height} fill="transparent" stroke="none" rx="12" />
    <g className="workshop-object">{children}</g>
  </g>
}

export function Star({ x = 0, y = 0, scale = 1, color = gold }) {
  return <path transform={`translate(${x} ${y}) scale(${scale})`} fill={color} d="M0-19 6-6 19-5 10 5 12 17 0 11-12 17-10 5-19-5-6-6Z" />
}

export function Blossom({ kind, size = 1, florist = false }: { kind: number; size?: number; florist?: boolean }) {
  const color = (florist ? floristPetals : petals)[kind]
  const count = [6, 12, 5, 8, 4, 7][kind]
  return <g transform={`scale(${size})`} stroke={florist ? '#49332F' : '#a37367'} strokeWidth={florist ? 2.1 : 1.6}>
    {Array.from({ length: count }, (_, i) => <g key={i} transform={`rotate(${i * 360 / count})`}>
      <path d={kind === 2 || kind === 4 ? 'M0 0Q-26-16-12-27-4-33 0-24 4-33 12-27 26-16 0 0Z'
        : kind === 1 ? 'M0 0Q-16-22 0-33 16-22 0 0Z' : 'M0 0C-29-21-5-39 7-27Q22-15 0 0Z'} fill={color} />
      {florist && <path d="M-5-10Q-2-25 0-16L4-10" fill="#9b363a" opacity=".23" stroke="none" />}
      <path d="M-3-12q-4-5-1-10" stroke="#fff4de" opacity=".65" strokeWidth="2.7" fill="none" />
    </g>)}
    <circle r="12" fill={florist ? (kind === 1 ? '#904a2f' : '#ffb82e') : (kind === 1 ? '#a57550' : '#f3c674')} />
    <path d="M-6-3q2-5 8-4" fill="none" stroke={ivory} strokeWidth="3" />
    <path d="M-4 3h.1M4 3h.1M0 7h.1" stroke="#a77450" strokeWidth="2.8" />
  </g>
}

export function Leaf({ x, y, angle, scale = 1 }: { x: number; y: number; angle: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`} stroke="#577c62" strokeWidth="2">
    <path d="M0 0Q-21-19-2-48Q22-26 0 0Z" fill={angle > 0 ? '#8cb984' : '#a7c680'} />
    <path d="M0 0-1-34m1 16-6-8m6 2 5-6" fill="none" strokeWidth="1.5" />
  </g>
}

export function BloomStem({ kind }: { kind: number }) {
  return <g>
    <path d="M0 35Q6 14 0-17" stroke="#5e8467" strokeWidth="5" fill="none" />
    <Leaf x={3} y={28} angle={-54} scale={.8} /><Leaf x={2} y={13} angle={57} scale={.68} />
    <g transform="translate(0 -17)"><Blossom florist kind={kind} size={.94} /></g>
  </g>
}

export function Planter({ kind, pot = '#f38966', growth = 3 }: { kind: number; pot?: string; growth?: number }) {
  return <g>
    <ellipse cy="54" rx="44" ry="7" fill="#704938" opacity=".19" stroke="none" />
    <path d="M-35 8h70l-7 38q-1 10-28 10t-28-10Z" fill={pot} />
    <path d="M-33 13h66l-6 34q-1 7-20 7 15-5 15-32l-54-3Z" fill="#8e3524" stroke="none" opacity=".25" />
    <path d="M-22 27l2 10" fill="none" stroke="#fff4dd" opacity=".75" strokeWidth="5" />
    <path d="M-26 21q26 8 52 0M-20 44q20 6 40 0" fill="none" stroke={ivory} opacity=".64" />
    <rect x="-39" y="-1" width="78" height="16" rx="7" fill={pot} />
    <path d="M-30 9h59" stroke="#fff5d9" opacity=".75" />
    <ellipse cy="1" rx="34" ry="6" fill="#694032" />
    {growth > 0 && <g transform={`translate(0 1) scale(${.4 + growth * .19})`}>
      <Leaf x={-2} y={2} angle={-61} /><Leaf x={0} y={2} angle={67} />
      <Leaf x={0} y={2} angle={-18} scale={1.16} />
      {growth >= 2 && <g transform="translate(0 -33)"><BloomStem kind={kind} /></g>}
      {growth === 3 && [-1,1].map((s,i) => <g key={s} transform={`rotate(${s*34}) translate(0 -22) scale(.68)`}><BloomStem kind={(kind+i+2)%6} /></g>)}
    </g>}
    <g transform="translate(0 32)"><Blossom florist kind={3} size={.32} /></g>
  </g>
}

export function Ribbon({ color = '#df8193' }: { color?: string }) {
  return <g strokeWidth="2.3">
    <path d="M-7 2-24 24-12 20-8 30 2 5 13 28 17 18 29 23 6 1" fill={color} />
    <path d="M0 0Q-38-29-34-4t34 7Q35 27 34-2T0 0Z" fill={color} />
    <path d="M-22-5-8 0m17 0 13-5" stroke="#ffebce" fill="none" opacity=".8" />
    <rect x="-8" y="-7" width="16" height="16" rx="5" fill={color} />
  </g>
}

export function Stamp({ index }: { index: number }) {
  return <g strokeWidth="2">
    <rect x="-27" y="-31" width="54" height="62" rx="3" fill="#fff4dc" strokeDasharray="3 3" />
    <rect x="-21" y="-25" width="42" height="50" rx="3" fill={['#92bb9a', '#e19889', '#86b0ca'][index]} />
    <path d="M-16 19h32" stroke={ivory} />
    {index === 0 ? <g transform="translate(0 -4)"><Blossom kind={3} size={.53} /></g>
      : index === 1 ? <Star y={-4} scale={.87} /> : <path d="M-17-4q14 4 14-6 7-10 14-1l7 3-6 3Q9 14-9 8Z" fill={ivory} />}
  </g>
}

export function Envelope({ color, stamp }: { color: string; stamp?: number }) {
  return <g>
    <rect x="-52" y="-32" width="104" height="65" rx="7" fill={color} />
    <path d="M-49 30-8-4Q0-11 8-4L49 30" fill="#fff1d6" fillOpacity=".46" />
    <path d="M-50-26-6 7Q0 12 6 7L50-26" fill={color} />
    <path d="M-41-25-5 2M7 1 42-25" stroke="#fffae7" fill="none" />
    <circle cy="6" r="10" fill="#ba6564" /><Star y={6} scale={.34} />
    {stamp !== undefined && <g transform="translate(31 -16) rotate(8) scale(.46)"><Stamp index={stamp} /></g>}
  </g>
}

export function Parcel({ index }: { index: number }) {
  const color = ['#c28569','#97b5ac','#d6979c'][index%3]
  return <g strokeWidth="2.6">
    <rect x="-47" y="-22" width="94" height="57" rx="6" fill={color} />
    <rect x="-52" y="-30" width="104" height="19" rx="4" fill={color} />
    <path d="M-47-25h93m-87 20v32h28" stroke="#ffebc5" opacity=".6" fill="none" />
    <path d="M-6-30H6v65H-6Z" fill="#f3cd8d" />
    <g transform="translate(0 -29) scale(.85)"><Ribbon color="#f4ce87" /></g>
    <g transform="translate(27 6) rotate(-14) scale(.5)"><Stamp index={index%3} /></g>
  </g>
}

export function RecordDisc({ color }: { color: string }) {
  return <g>
    <circle r="46" fill="#4a4054" />
    {[27, 31, 35, 39, 43].map(r => <circle key={r} r={r} fill="none" stroke="#79627b" strokeWidth="1.2" />)}
    <path d="M-38-18-20-9-8-22-18-39ZM39 14 19 7 12 20 24 35Z" fill="#ddcbd9" opacity=".42" stroke="none" />
    <circle r="20" fill={color} /><Star scale={.78} color={ivory} /><circle r="4" fill="#5c4856" />
  </g>
}

export function Perfume({ index }: { index: number }) {
  const color = ['#ec99ae','#8bbdaf','#eabd68'][index]
  return <g stroke="#94677b" strokeWidth="3.4">
    <path d="M-12-18v-15h24v15q23 7 23 29 1 29-35 29t-35-29q0-22 23-29Z" fill="#fcebdd" />
    <path d="M-28 3q12-8 27-1T29 0q6 34-29 34Q-35 33-28 3Z" fill={color} />
    <rect x="-14" y="-33" width="28" height="11" rx="3" fill={gold} />
    <path d="M-11-34-23-49-14-59h28l9 10-12 15Z" fill={color} />
    <path d="M-19-50h37M-8-54l8 18 8-18M-24 14q1 10 10 12" fill="none" stroke="#fff1e1" strokeWidth="3" />
    <g transform="translate(0 15)"><Blossom kind={[0,4,1][index]} size={.46} /></g>
  </g>
}

function Keepsake({ shop, index }: { shop: Workshop; index: number }) {
  const species = {
    'flower-shop': ['rabbit','bear','butterfly','frog','cat'],
    'post-office': ['mouse','bird','bear','rabbit','cat'],
    'music-shop': ['bird','cat','frog','bear','rabbit'],
    salon: ['mouse','cat','frog','bear','rabbit'],
  }[shop][index]
  const coat = { rabbit: '#fae5ce', bear: '#c78f63', butterfly: '#ffda98', frog: '#9fc89c', cat: '#e7a274', mouse: '#c0accc', bird: '#92b9d2' }[species]
  const outfit = { 'flower-shop': '#85ae85', 'post-office': '#7698b4', 'music-shop': '#a288b8', salon: '#e594ac' }[shop]
  return <g stroke="#79594e" strokeWidth="2.4">
    <ellipse cy="41" rx="30" ry="5" stroke="none" fill="#583e41" opacity=".24" />
    {[-1,1].map(s => <g key={s} transform={`scale(${s} 1)`}>
      {species === 'rabbit' ? <><path d="M6-22Q-1-62 17-57 28-55 18-20" fill={coat} /><path d="M12-32 15-48" stroke="#e799a5" strokeWidth="5" /></>
        : species === 'cat' ? <path d="M3-27 25-43 28-10" fill={coat} />
        : species === 'butterfly' ? <><path d="M17 26Q40 36 32 12 49-19 20-6Z" fill="#eca0af" /><path d="M9-26q8-17 15-15" fill="none" /><circle cx="24" cy="-41" r="4" fill={outfit} /></>
        : species !== 'bird' && <><circle cx="19" cy="-25" r={species === 'mouse' ? 15 : 10} fill={coat} /><circle cx="19" cy="-25" r="6" fill={species === 'frog' ? ivory : '#e59a96'} stroke="none" /></>}
      <ellipse cx="13" cy="35" rx="11" ry="8" fill={coat} />
    </g>)}
    <path d="M-14-1Q-31 14-20 31Q0 39 20 31Q31 14 14-1" fill={outfit} />
    <path d="M-17 28q17 6 34 0M0 8v19" fill="none" stroke={ivory} strokeWidth="1.5" strokeDasharray="3 3" />
    <rect x="-29" y="-30" width="58" height="42" rx="20" fill={coat} />
    {species === 'cat' && <path d="M-10-27v6M0-29v8m10-6v6" stroke="#b2735a" />}
    {[-1,1].map(s => <g key={s} transform={`scale(${s} 1)`}>
      <circle cx="12" cy="-11" r="3.4" fill="#523d3c" stroke="none" /><circle cx="13" cy="-12" r="1" fill="white" stroke="none" />
      <ellipse cx="19" cy="-4" rx="5" ry="3" fill="#ec9387" stroke="none" />
      <ellipse cx="19" cy="19" rx="7" ry="8" fill={coat} />
    </g>)}
    {species === 'bird' ? <path d="M-7-6 0-9 7-6 0 0Z" fill={gold} /> : <><ellipse cy="-3" rx="7" ry="6" fill="#fff1d7" stroke="none" /><path d="M-3-5H3L0-2ZM0-1q-3 4-5 1m5-1q3 4 5 1" fill="none" strokeWidth="1.7" /></>}
    {shop === 'post-office' ? <><path d="M-24-28q16-17 45-6l4 8q-27 7-49-2Z" fill={outfit} /><Star y={-31} scale={.32} />
      <g transform="translate(0 20) scale(.25)"><Envelope color={ivory} /></g></>
      : shop === 'music-shop' ? <><path d="M-29-9q0-31 29-31t29 31" stroke={outfit} strokeWidth="5" fill="none" />
        {[-28,28].map(x => <rect key={x} x={x-5} y="-17" rx="4" width="11" height="19" fill={outfit} />)}<Star y={20} scale={.48} /></>
      : shop === 'flower-shop' ? <g transform="translate(-15 -27)"><Blossom kind={index} size={.42} /></g>
      : <g transform="translate(14 -28) rotate(19) scale(.46)"><Ribbon color={petals[index]} /></g>}
  </g>
}

export function TreasureStage({ shop, found, open, toggle }: {
  shop: Workshop; found: number[]; open: boolean; toggle: () => void
}) {
  const id = useId()
  const color = { 'flower-shop': '#268D83', 'music-shop': '#a45971', 'post-office': '#6686a2', salon: '#bf7d96' }[shop]
  const sky = { 'flower-shop': '#76abb0', 'music-shop': '#58486d', 'post-office': '#83bed0', salon: '#996584' }[shop]
  return <g strokeWidth="3" stroke={shop === 'flower-shop' ? '#49332F' : '#79594f'}>
    {shop === 'flower-shop' && <rect x="-270" y="-88" width="540" height="211" rx="44" fill="#49332F" stroke="none" opacity=".14" />}
    <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor={sky} /><stop offset="1" stopColor="#f7ce9d" /></linearGradient></defs>
    <rect x="-265" y="-96" width="530" height="208" rx="40" fill={color} />
    <rect x="-254" y="-85" width="508" height="185" rx="32" fill={`url(#${id})`} stroke={gold} strokeWidth="5" />
    <path d="M-250 35q70-55 130 0Q0-46 120 35q75-53 130 0v44h-500Z" fill={color} stroke="none" opacity=".68" />
    {Array.from({length: 10}, (_, i) => <Star key={i} x={i*49-222} y={-58+(i%3)*17} scale={.25 + i%2*.13} color={ivory} />)}
    {[-1,1].map(s => <g key={s} transform={`scale(${s} 1)`}>
      <path d="M247-70q-36 97-38 96l31 54h10V-52" fill={color} />
      <path d="M204 26h48" stroke={gold} strokeWidth="6" />
    </g>)}
    <path d="M-250 75h500l19 14h-538Z" fill="#deab78" />
    <path d="M-257 94h514" stroke={ivory} strokeWidth="4" />
    {open && prizes[shop].map((label,i) => {
      const kind = prizeKinds[shop][i]
      return <g key={label} transform={`translate(${(i-2)*93} 19)`}>
      <ellipse cy="54" rx="42" ry="8" fill={gold} />
      {found.includes(i) ? <Action x={0} y={-2} width={89} height={119} label={label} item={'keepsake-' + i} grab doll={!kind} food={!!kind && edible(kind)} className="prize">
        {kind ? <svg x="-43" y="-46" width="86" height="96"><TreasureArt kind={kind} /></svg>
          : <g transform="scale(1.08)"><Keepsake shop={shop} index={i} /></g>}
      </Action> : <Star y={43} scale={.45} color={ivory} />}
    </g>})}
    {!open && <Action x={0} y={3} width={496} height={160} label="Look behind the painted panel" act={toggle}>
      <rect x="-246" y="-81" width="492" height="160" rx="27" fill={color} />
      <rect x="-234" y="-69" width="468" height="137" rx="22" fill="none" stroke={ivory} strokeWidth="2" />
      {[-1,1].map(s => <g key={s} transform={`scale(${s} 1) translate(195 -1)`}>
        <path d="M21 36Q-28 20-13-38" fill="none" stroke={ivory} />
        {[-22,0,22].map((y,i) => <Leaf key={y} x={-13+i*6} y={y} angle={i%2 ? -65 : 44} scale={.68} />)}
        <circle cx="20" cy="37" r="6" fill={gold} />
      </g>)}
      {clue[shop].map((n,i,seq) => <g key={i} transform={`translate(${(i-(seq.length-1)/2)*90} 0)`}>
        <circle r="36" fill="#fff2d5" stroke={gold} strokeWidth="4" />
        {shop === 'flower-shop' ? <Blossom florist kind={n} size={.83} /> : shop === 'salon' ? <g transform="translate(0 6) scale(.55)"><Perfume index={n} /></g>
          : shop === 'post-office' ? <text textAnchor="middle" y="15" fontFamily="Georgia" fontSize="48" fontWeight="bold" stroke="none" fill="#805844">{n+1}</text>
          : <g fill={keyColors[n]}><ellipse cx="-6" cy="13" rx="12" ry="9" /><path d="M4 14v-36l18 7v9L4-12" /></g>}
      </g>)}
    </Action>}
    {found.length > 0 && <Action x={254} y={80} width={64} height={75} label={open ? 'Close the little stage' : 'Open the little stage'} act={toggle}>
      <circle r="25" fill={gold} /><circle r="17" fill="#ffdc8d" /><Star scale={.61} color={ivory} />
    </Action>}
  </g>
}
