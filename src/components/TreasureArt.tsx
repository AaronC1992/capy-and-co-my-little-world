import { useId } from 'react'

import type { Treasure } from '../game/roomSecrets'

function Flower({ x, y, color = '#fc9d90' }: { x: number; y: number; color?: string }) {
  return <g transform={'translate(' + x + ' ' + y + ')'} strokeWidth="1.5">
    {[0,72,144,216,288].map(a => <ellipse key={a} cy="-6" rx="4.4" ry="6" transform={'rotate('+a+')'} fill={color}/>)}
    <circle r="4" fill="#ffde6d" />
  </g>
}

export function TreasureArt({ kind }: { kind: Treasure }) {
  const id = useId()
  const color = kind === 'rose' ? '#f586a0' : kind === 'nectar' ? '#b397dc' : kind === 'mint' ? '#8ad9b9' : '#60c1dd'
  const gold = 'url(#' + id + ')'
  return <svg viewBox="0 0 100 110" stroke="#724739" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
    <defs><linearGradient id={id} x1="0" y1="0" x2=".85" y2=".5"><stop stopColor="#e6a143"/><stop offset=".5" stopColor="#fff3a9"/><stop offset="1" stopColor="#edb55c"/></linearGradient></defs>
    {kind === 'key' && <g transform="rotate(32 50 57)">
      <path d="M43 40h14v37h13v20H43Z" fill={gold}/><path d="M50 47v37" stroke="#bf8145"/>
      <path d="M50 17Q47 7 60 4" strokeWidth="6"/><path d="M26 26q0 23 24 27 24-4 24-27Z" fill={gold}/>
      <path d="M20 27Q25 5 50 13 77 8 80 27Z" fill="#b67a4f"/><path d="m34 20 6 5 9-7 9 7 6-5" stroke="#ffe18a"/>
      <path d="M44 37q6-6 12 0" stroke="#fff9d4"/>
    </g>}
    {kind === 'seed' && <>
      <path d="M45 69Q18 16 85 14 69 68 45 69Z" fill="#95c572"/><path d="M46 65Q37 28 12 32q0 25 34 33" fill="#b9d68b"/>
      <path d="M49 56 70 31" stroke="#699951"/><path d="M47 39Q99 83 55 98 4 99 47 39Z" fill="#ae91dc" />
      <path d="M49 55Q35 78 66 77 47 97 38 78q-5-12 11-23" fill={gold} />
    </>}
    {['rose','nectar','float','mint'].includes(kind) && <>
      <path d="M54 62 68 13l15-4" strokeWidth="11"/><path d="M54 62 68 13l15-4" stroke="#ffad9d" strokeWidth="5"/>
      <path d="M19 32H82L72 95q-17 10-43 0Z" fill="#ffeeda"/>
      <path d="M22 43Q37 34 49 44T80 43L72 95q-17 10-43 0Z" fill={color} />
      <rect x="15" y="29" width="71" height="9" rx="4.5" fill="#fff8df"/>
      <path d="M29 43 36 86" stroke="white" opacity=".73" strokeWidth="5"/>
      <circle cx="55" cy="68" r="17" fill="#fff3c1"/><Flower x={55} y={68} color={color}/>
      <circle cx="28" cy="25" r="15" fill={gold}/><path d="M20 24h15m-8-8v17" stroke="#fff6c9"/>
    </>}
    {kind === 'star' && <>
      <path d="M50 11 65 36 93 42 74 65 77 95 49 84 21 95 26 65 6 42 36 36Z" fill="#d09455"/>
      <path d="M50 16 62 39 87 44 69 62 72 86 50 76 27 86 31 62 14 44 39 39Z" fill={gold}/>
      <path d="M33 48Q40 39 46 46m9 0q5-6 11 1M43 58q7 9 14 0" strokeWidth="4"/>
      <path d="M28 55h6m32 0h6" stroke="#ee8975" strokeWidth="6"/>
    </>}
    {kind === 'cakepop' && <>
      <rect x="46" y="40" width="8" height="63" rx="4" fill="#f5d399"/>
      <circle cx="50" cy="40" r="31" fill={gold}/><path d="M20 39Q25 7 50 9t30 30Q70 58 64 41q-7-8-10 0-3 22-13 3-3-9-9-3t-12-2Z" fill="#fff2d0"/>
      <Flower x={62} y={19}/><path d="M46 76Q13 58 29 91l21-10 21 10q14-25-17-15" fill="#e28a87"/>
    </>}
    {(kind === 'cake' || kind === 'jam') && <>
      <ellipse cx="50" cy="89" rx="46" ry="10" fill="#f8dc9c"/>
      <path d="M14 84V47Q50 19 85 44v40q-38 16-71 0Z" fill="#e7ad67"/>
      <path d="M14 59q35 18 71 0v13q-38 15-71 0Z" fill={kind==='jam'?'#df596d':'#fff5dc'}/>
      <path d="M13 44q30-27 72-3 9 27-15 11-11 19-22 2-14 11-18 0-21 5-17-10Z" fill="#fff1d9"/>
      <path d="M34 38Q19 23 46 25 39 16 51 9 53 23 67 24q15 15-10 17Z" fill="#fff5dd"/>
      {kind==='cake'? <path d="m60 30 12-7 12 7v14l-12 7-12-7Zm-22-8 11-7 11 7v14l-11 7-11-7Z" fill={gold} /> : <Flower x={65} y={33}/>}
    </>}
    {kind === 'tea' && <>
      <path d="M65 44Q99 28 93 60 92 77 66 77" fill={gold}/>
      <path d="M11 34Q9 89 28 93h33q17-7 15-59" fill="#b08dc5"/><ellipse cx="44" cy="34" rx="32" ry="10" fill="#875140"/>
      <rect x="28" y="21" width="17" height="13" rx="5" fill="#fff3dc"/><rect x="48" y="26" width="14" height="12" rx="4" fill="#fff3dc"/>
      <path d="M44 51q-21 16 11 18-15 19-25 0-4-14 14-18Z" fill={gold}/>
    </>}
    {kind === 'lantern' && <>
      <circle cx="50" cy="21" r="15" fill={gold}/><path d="M22 32h56L71 94H29Z" fill="#ffc960"/>
      <path d="M13 38 23 13l16 10q13-6 22 0l16-10 11 25Z" fill="#8171ae"/>
      <path d="M33 39v50m34-50v50" stroke="#936445"/>
      <circle cx="37" cy="47" r="12" fill="#fff3d2"/><circle cx="63" cy="47" r="12" fill="#fff3d2"/>
      <path d="M37 47h1m24 0h1" strokeWidth="6"/><path d="m44 55 6 7 6-7Z" fill="#f89a43"/>
      <rect x="21" y="87" width="58" height="10" rx="4" fill="#9076a9"/><path d="M50 65Q28 88 50 86q14-2 0-21" fill="#fff7c4"/>
    </>}
    {kind === 'whistle' && <g transform="rotate(-27 50 55)">
      <circle cx="24" cy="68" r="15" fill="#f29c7b"/><path d="M40 36h53v22H69Q61 100 23 77 0 51 40 36Z" fill={gold}/>
      <circle cx="44" cy="59" r="17" fill="#e48854"/><path d="M41 67V50l10 4" stroke="#fff4c6" strokeWidth="5"/>
      <path d="M62 44h11" strokeWidth="5"/>
    </g>}
    {kind === 'camera' && <>
      <rect x="17" y="27" width="19" height="11" rx="4" fill="#ce7772"/>
      <rect x="5" y="34" width="90" height="55" rx="11" fill="#7fbfb5"/><path d="M7 53h85v20H7Z" fill="#ffe8be" />
      <circle cx="50" cy="62" r="24" fill={gold}/><circle cx="50" cy="62" r="16" fill="#4a6170"/>
      <circle cx="45" cy="56" r="6" fill="white" stroke="none"/><rect x="74" y="40" width="13" height="8" rx="3" fill="#fff6bc"/>
    </>}
    {kind === 'music' && <>
      {[30,41,52,63,74].map(x=><path key={x} d={'M'+x+' 30v55'} stroke="#bb8145"/>)}
      <path d="M18 91Q77 59 76 18L88 30Q78 78 30 97ZM19 86 10 20Q38 1 53 22q13 9 21-6l12 6Q63 48 47 31 32 22 23 31L30 89Z" fill={gold}/>
      <Flower x={24} y={26}/><rect x="11" y="86" width="47" height="11" rx="4" fill="#cd8759"/>
    </>}
    {kind === 'vinyl' && <>
      <circle cx="50" cy="55" r="42" fill="#4c425c"/>
      {[24,29,36].map(r=><circle key={r} cx="50" cy="55" r={r} stroke="#97789e" strokeWidth="1.5"/>)}
      <circle cx="50" cy="55" r="19" fill="#ff9785"/><path d="M34 62q15-26 32 0Z" fill={gold}/><circle cx="50" cy="55" r="3" fill="#fff4bd"/>
      <path d="m28 31 8 9m29 30 9 9" stroke="#e6d1ef" strokeWidth="5"/>
    </>}
    {kind === 'letter' && <>
      <rect x="6" y="25" width="88" height="60" rx="8" fill="#ffefc5"/>
      <path d="m11 81 39-31 39 31M8 29l42 33 42-33" fill="#ffc9af"/>
      <path d="M51 55Q0 18 16 64l26-2-14 29 20-14 15 13-6-29 22 5Q101 23 51 55Z" fill="#cd7594"/>
      <Flower x={50} y={56}/>
    </>}
    {kind === 'perfume' && <>
      <path d="M40 41V19h20v22M60 24q27-16 28 8" fill={gold}/><ellipse cx="86" cy="45" rx="11" ry="18" fill="#cc7ca5"/>
      <path d="M14 80q-6-46 36-45 34 0 34 46Q75 105 24 96Z" fill="#e394b1"/>
      <path d="M24 68q0-16 15-20" stroke="#fff2dd" strokeWidth="6"/><Flower x={50} y={70} color="#fff2a8"/>
    </>}
    {kind === 'crown' && <>
      <ellipse cx="50" cy="55" rx="43" ry="19" strokeWidth="8" stroke="#5b945f"/>
      {Array.from({length:10},(_,i)=><Flower key={i} x={50+36*Math.cos(i*.628)} y={55+21*Math.sin(i*.628)} color={['#f79d99','#ffdd74','#fff8d8'][i%3]}/>)}
    </>}
    {kind === 'gem' && <g transform="rotate(34 50 55)">
      <rect x="42" y="50" width="16" height="51" rx="8" fill={gold}/>
      <rect x="26" y="7" width="48" height="62" rx="21" fill="#b295db"/>
      {[34,44,54,64].map(x=><path key={x} d={'M'+x+' 21v35'} strokeDasharray="1 7" strokeWidth="4"/>)}
      <circle cx="50" cy="91" r="5" fill="#e999ac"/>
    </g>}
    {kind === 'shell' && <>
      <path d="M26 72Q-4 42 14 30 11 12 34 19 49 3 65 19 86 9 86 32 104 48 74 72Z" fill="#e798ae"/>
      <path d="M15 30 40 68m-5-48 11 49m19-49L55 67m31-35L60 68" stroke="#fff1c4"/>
      <path d="M11 76Q50 51 89 76L74 93H26Z" fill={gold}/><circle cx="50" cy="61" r="18" fill="#fff7f8"/>
      <path d="M41 58q3-7 10-7" stroke="#ecc0dd"/>
    </>}
  </svg>
}
