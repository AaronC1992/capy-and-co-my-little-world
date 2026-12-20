import type { DecorItem } from '../game/worldDecor'
import { GardenFlower } from './BackyardRoom'

export function Petal({ x = 0, y = 0, color = '#db98ac' }: { x?: number; y?: number; color?: string }) {
  return <g transform={`translate(${x} ${y}) scale(.67)`}><GardenFlower petal={color} /></g>
}

const TIMBER = 'url(#willow-timber)'
const BIRCH = 'url(#willow-birch)'
const MOSS = 'url(#willow-moss)'
const QUARTZ = 'url(#willow-glass)'
const LINEN = 'url(#willow-linen)'
const ROSE = 'url(#willow-rose)'

export function WillowMaterials() {
  return <defs>
    <linearGradient id="willow-timber" x2="0" y2="1"><stop stopColor="#d4b18d" /><stop offset=".41" stopColor="#bd987d" /><stop offset="1" stopColor="#ac866f" /></linearGradient>
    <linearGradient id="willow-birch" x2="0" y2="1"><stop stopColor="#eed3a9" /><stop offset="1" stopColor="#cba782" /></linearGradient>
    <linearGradient id="willow-moss" x2="0" y2="1"><stop stopColor="#c6cba4" /><stop offset="1" stopColor="#9eb38b" /></linearGradient>
    <linearGradient id="willow-glass" x2="1" y2="1"><stop stopColor="#e3ead2" stopOpacity=".74" /><stop offset=".55" stopColor="#d8e8cb" stopOpacity=".29" /><stop offset="1" stopColor="#a9c9c1" stopOpacity=".87" /></linearGradient>
    <linearGradient id="willow-linen" x2="0" y2="1"><stop stopColor="#f7e8d0" /><stop offset="1" stopColor="#dac4b6" /></linearGradient>
    <linearGradient id="willow-rose" x2="0" y2="1"><stop stopColor="#dfbec5" /><stop offset="1" stopColor="#c49dab" /></linearGradient>
    <pattern id="willow-weave" width="6" height="5" patternUnits="userSpaceOnUse">
      <path d="M0 1q2 1 3 0t3 0M0 4q2-1 3 0t3 0" fill="none" stroke="#e5c79f" strokeWidth=".65" />
      <path d="M3 2v1" stroke="#aa8669" strokeWidth=".55" />
    </pattern>
    <pattern id="willow-needlework" width="10" height="9" patternUnits="userSpaceOnUse">
      <path d="M5 1v7M2 4h6" fill="none" stroke="#fff4d9" strokeWidth=".65" opacity=".72" />
    </pattern>
  </defs>
}

export function WillowFurnitureArt({ piece }: { piece: DecorItem }) {
  const [x, y, w, h] = piece.box
  const wicker = '#c3a07a', dark = '#9e7e68', wood = TIMBER
  return <g transform={`translate(${x} ${y}) scale(${w / 100} ${h / 100})`}
    stroke="#a28573" strokeWidth=".85" strokeLinejoin="round" strokeLinecap="round">
    {piece.surface === 'floor' && <ellipse cx="50" cy="97" rx="46" ry="2.6" fill="#8f735f" opacity=".21" stroke="none" />}
    <FurnitureShape id={piece.id} wicker={wicker} dark={dark} wood={wood} />
  </g>
}

function FurnitureShape({ id, wicker, dark, wood }: { id: string; wicker: string; dark: string; wood: string }) {
  switch (id) {
    case 'willow-potting-bench': return <>
      <path d="M9 49h8l-2 47H9Zm74 0h8v47h-6ZM13 78h74v7H13Z" fill={wood} />
      <path d="M13 64h74l3 8q-7 7-40 8-31 0-39-8Z" fill={MOSS} />
      <path d="M13 69h74m-72 15 2-34m69 1 2 43" stroke="#d9bb99" fill="none" />
      <rect x="5" y="42" width="90" height="11" rx="2.5" fill={BIRCH} />
      <path d="M8 52h84v6H8Z" fill="#b59074" /><path d="M12 55h76" stroke="#d2ac89" opacity=".7" />
      <path d="M10 40V7h5v26h71V7h5v34Z" fill={wood} /><path d="M15 36h72" stroke="#ead0a0" strokeWidth="1.4" />
      {[23, 43, 63].map((cx, i) => <g key={cx} transform={`translate(${cx} 0)`}>
        <path d="M-6 23h12l-2 11H-4Z" fill={['#c69b88', '#acbb99', '#b6a7bb'][i]} />
        <rect x="-7" y="21" width="14" height="4" rx="1" fill={['#ddb6a0', '#cbd0a8', '#d0becc'][i]} />
        <path d="M0 21v-9m0 6-4-4m4 4 5-5" fill="none" stroke="#7e9b73" /><path d="M0 14q-2-8-6-8 0 5 6 8Zm2 2q3-7 7-6-2 6-7 6Z" fill="#99b685" stroke="none" />
      </g>)}
      <path d="M76 24h7v10h-7Z" fill="#d7ae8d" /><path d="M78 24v-8m3 8 4-8" stroke="#927d68" />
      <path d="M42 47h18m-33 24h16m13 0h16" fill="none" stroke="#f0d8ad" />
    </>
    case 'willow-planter': return <>
      <path d="M14 57h71l-4 36H19Z" fill="#a3856f" /><path d="M16 78h68M21 91v8m59-8v8" fill="none" strokeWidth="2" />
      <path d="M6 36h88l-4 31q-1 9-12 9H22q-10 0-11-9Z" fill={MOSS} />
      <path d="M9 46h82M19 54v13m15-13v13m16-13v13m16-13v13m15-13v13" fill="none" stroke="#91a480" />
      <ellipse cx="50" cy="36" rx="45" ry="7.5" fill="#967d67" />
      <path d="M6 39q42 10 88 0" fill="none" stroke="#d1d5ae" strokeWidth="2.6" />
      <path d="M9 48Q51 56 91 48M14 69Q50 76 86 69" stroke="#e5dba4" strokeWidth="1.4" fill="none" />
      {[16, 31, 44, 60, 69, 83].map((cx, i) => <ellipse key={cx} cx={cx} cy={34 + i%2*4} rx="1.3" ry=".9" fill="#d7ae7d" stroke="none"/>)}
      {[25, 50, 75].map((cx, i) => <g key={cx} transform={`translate(${cx} 0)`}>
        <path d="M-8 59q3 10 8 6 6 4 9-6-6 0-9 6-1-5-8-6Z" fill="#638861" stroke="none" />
        <g transform="translate(0 58) scale(.54 1.14)"><Petal color={i===1?'#eaa3a5':'#fff1bd'}/></g>
        <path d="M0 37Q-1 25 0 13m0 17-8-8m8 7 8-9" fill="none" stroke="#799970" />
        <path d={i % 2 ? 'M-1 24Q-9 13-14 17t13 7Zm2 4q4-14 13-11-1 8-13 11Z' : 'M-1 27q-9-10-14-5 4 6 14 5Zm1-4q6-13 10-10t-10 10Z'} fill="#a7bd88" stroke="none" />
        <path d="M1 18Q-5 7 0 5q7 7 1 13Z" fill="#8fae79" stroke="none" />
      </g>)}
    </>
    case 'willow-glass-terrarium': return <>
      <path d="M15 74V44Q15 11 50 11t35 33v30Z" fill={QUARTZ} stroke="#9eaea0" />
      <ellipse cx="50" cy="75" rx="33" ry="7" fill="#9baa85" />
      <path d="M22 75q9-23 28-12 16-13 27 12Z" fill="#99af83" />
      <path d="M32 73V52m9 16V48m13 19V49m10 21V55" fill="none" stroke="#799777" />
      <path d="M32 62q-8-11-12-6 2 7 12 6Zm8 0q10-13 13-6-3 5-13 6Zm17 2q8-11 11-7-2 7-11 7Z" fill="#8fad7d" stroke="none" />
      <Petal x={54} y={51} color="#d9a9b4" />
      <path d="M15 77h70l-7 18H22Z" fill={BIRCH} /><path d="M19 82h61m-57 9h54" stroke="#b4987c" strokeWidth="1.1" />
      <path d="M24 48q4-20 21-25m-19 34 5-12m47 2v9" fill="none" stroke="#fff6dd" strokeWidth="2.4" opacity=".78" />
      <circle cx="50" cy="8" r="6" fill="#ede0b9" />
    </>
    case 'willow-rattan-chair': return <>
      <path d="m30 80-9 17m49-17 9 17" stroke={dark} strokeWidth="5" />
      <path d="M16 65Q3 21 32 8t50 26q10 25-6 43-27 24-60-12Z" fill={wicker} />
      <path d="M19 64Q7 24 33 12t45 24q8 25-6 39-26 18-53-11Z" fill="url(#willow-weave)" />
      <path d="M24 57Q12 25 37 17t41 26l-6 18m-42-33 9 34m10-41 6 42m8-37 3 34" fill="none" stroke="#e7cba1" strokeWidth="1.4" />
      <path d="M22 67q7-12 30-12t29 12q-6 18-31 18T22 67Z" fill={ROSE} />
      <path d="M24 71q29 10 55-1m-45 5q16 5 35 0" stroke="#eed6c9" fill="none" />
      <path d="M35 56q-4-14 14-18 12 7 5 20Z" fill={LINEN} /><Petal x={46} y={49} color="#d4a3ae" />
    </>
    case 'willow-herb-shelf': return <>
      <path d="M13 20h74v39H13Z" fill="#b89e83" opacity=".33" />
      <path d="M11 19h9v69l-9 8Zm69 0h9v69l-9 8Z" fill={wood} />
      <rect x="6" y="11" width="88" height="10" rx="2.7" fill={BIRCH} />
      <path d="M7 58h86v11H7Z" fill={BIRCH} /><path d="M9 62h82m-6 5h-69" stroke="#eed1ab" />
      {[26, 50, 74].map((cx, i) => <g key={cx} transform={`translate(${cx} 0)`}>
        <path d="M-8 32q0-6 4-7h8q4 1 4 7v23q-8 6-16 0Z" fill={i % 2 ? '#b9b2c4' : '#dcc499'} />
        <rect x="-7" y="23" width="14" height="5" rx="1.2" fill="#c7a086" />
        <rect x="-5" y="36" width="10" height="13" rx="1" fill="#f1e2c9" stroke="none" />
        <path d="M0 47v-8m0 3q3-3 4-1-1 3-4 4" fill="none" stroke="#85a27c" />
      </g>)}
    </>
    case 'willow-seed-chart': return <>
      <path d="m19 16 31-13 31 13" fill="none" />
      <rect x="8" y="15" width="86" height="82" rx="5" fill="#8f735f" opacity=".2" stroke="none" />
      <rect x="7" y="13" width="86" height="81" rx="5" fill={BIRCH} />
      <rect x="14" y="20" width="72" height="66" rx="2" fill="#f5eacb" /><rect x="18" y="24" width="64" height="57" rx="2" fill="#eee0be" stroke="#d0b99a" />
      <path d="M50 76V41m0 18-18-13m18 15 18-15m-18 18-14-3m14 8 15-5" fill="none" stroke="#81a27b" />
      <path d="M32 46q-15-2-13-13 14 0 13 13Zm36 0q13-4 14-14-14 0-14 14Z" fill="#a4ba8e" /><Petal x={50} y={39} />
      <path d="M24 76h18m13 0h19" stroke="#c0a98b" strokeWidth=".7" />
    </>
    case 'willow-easel': return <>
      <path d="M47 6h9l9 76-3 14h-7l-8-62-17 61h-8l13-38Z" fill={TIMBER} />
      <path d="M61 60l17 35 6-1-13-38" fill={wood} /><path d="M33 75h41v5H33Z" fill={BIRCH} />
      <rect x="16" y="19" width="68" height="50" rx="2" fill="#b69377" />
      <path d="M20 18h60v46H20Z" fill="#fbf1da" /><path d="M24 22h52v38H24Z" fill="#fff6e1" stroke="#e8d5b3" />
      <rect x="17" y="64" width="67" height="6" rx="1.6" fill={BIRCH} />
      <path d="M32 67h41m-40 17-4 9m31-16 2 14" fill="none" stroke="#d4b391" />
      {['#cb7a92','#dda751','#7dac91','#8a9cc2'].map((color,i)=><g key={color} transform={`translate(${25+i*9} 66)`}>
        <rect x="-3.5" y="-4" width="7" height="6" rx="1.4" fill={color} strokeWidth=".48"/>
        <ellipse rx="3.5" ry=".9" cy="-4" fill="#f8dda6" strokeWidth=".6"/>
        <path d="M-2-2v2" stroke="#fff1cd" strokeWidth=".7"/>
      </g>)}
      <g transform="translate(84 65) rotate(7)">
        <path d="M-3-4-8-15M0-3v-16m3 15 4-12" fill="none" strokeWidth="1.2"/>
        {[-8,0,7].map((x,i)=><path key={x} transform={`translate(${x} ${i===1?-18:-14})`} d="M0 0q-3-2 0-6 3 4 0 6" fill={['#9e82ab','#77a684','#dd986f'][i]} strokeWidth=".5"/>)}
        <path d="M-6-7H6L4 3h-8Z" fill="#87b9b4"/><path d="M-5-4H5m-10 4H5" stroke="#fff2ca"/>
      </g>
      <path d="M44 10h15v6H44Z" fill="#c4aa90" /><circle cx="52" cy="13" r="1.7" fill="#e6c8a2" />
    </>
    case 'willow-craft-desk': return <>
      <path d="M10 44h9l-2 51h-6Zm72 0h8l-1 51h-6ZM18 82h64v4H18Z" fill={wood} />
      <path d="M18 61q13-1 16-11m48 10q-11-1-15-10" fill="none" stroke="#c3a082" strokeWidth="2.4" />
      <rect x="12" y="49" width="76" height="20" rx="3" fill={MOSS} />
      <path d="M48 51v14m-33-4h72" stroke="#91a284" strokeWidth=".7" />
      <path d="M29 56h9m25 0h9" stroke="#bea481" strokeWidth="1.7" />
      <path d="M3 44 9 35h82l6 9-4 8H7Z" fill={BIRCH} /><path d="M8 44q42 2 84 0" fill="none" stroke="#f1d6ae" />
      <path d="M15 35V13q7-3 14 0v22Z" fill={ROSE} /><path d="M17 20h10m-10 5h10m-10 5h10" stroke="#f3d1c8" />
      <path d="M35 36q-8-19 3-23t16 22Z" fill="#b2c2a2" /><path d="M37 23q8-8 15 4m-14 3 14-7m-11-5 1 15" fill="none" stroke="#dbddaf" />
      <path d="M52 34q12-10 23-1m-5 1 12-11m-11 11 15-6" fill="none" stroke="#948172" />
      <ellipse cx="79" cy="30" rx="10" ry="5.5" fill="#e7c99d" /><path d="M74 31h9" fill="none" />
    </>
    case 'willow-craft-stool': return <>
      <path d="M28 43l-9 51m52-51 10 51m-31-50v46m-26-10 53 1" stroke={dark} strokeWidth="5.5" />
      <path d="M25 85l4-19m45 1 5 18" fill="none" stroke="#d0ae8e" strokeWidth="1.7" />
      <path d="M12 35q4-15 38-15t38 15v13q-9 14-38 14T12 48Z" fill="#ae96ae" />
      <ellipse cx="50" cy="34" rx="38" ry="16" fill={ROSE} />
      <ellipse cx="50" cy="34" rx="29" ry="11" fill="none" stroke="#efdbc8" strokeWidth="1.2" strokeDasharray="3 2" />
      <path d="M42 29h1m13 0h1m-15 8h1m13 0h1" stroke="#a0839a" strokeWidth="2.5" />
    </>
    case 'willow-art-cart': return <>
      <path d="M13 14h7v74h-7Zm67 0h7v74h-7Z" fill="#9fb69f" />
      <path d="M91 13V7q0-4-4-4H74" fill="none" stroke="#99ab98" strokeWidth="3" />
      {[25, 50, 75].map((row, i) => <g key={row}>
        <ellipse cx="50" cy={row} rx="39" ry="5" fill="#b3bf9a" />
        {[28, 49, 72].map((cx, j) => <g key={cx} transform={`translate(${cx} ${row})`}>
          <rect x="-7" y={-12 - j * 2} width="14" height={13 + j * 2} rx="2" fill={['#dfc195', '#cba6b5', '#adbcca'][(i + j) % 3]} />
          <path d="M-5-8h10m-7 4h4" stroke="#f3e3c9" strokeWidth="1.2" />
        </g>)}
        <path d={`M9 ${row}q41 9 82 0v8q-41 13-82 0Z`} fill={MOSS} />
        <path d={`M14 ${row + 6}q35 8 71 0`} fill="none" stroke="#dae2bb" strokeWidth="1.4" />
      </g>)}
      {[18, 82].map(cx => <g key={cx}><circle cx={cx} cy="93" r="5.7" fill="#827880" /><circle cx={cx} cy="93" r="2.1" fill="#d9c7aa" /></g>)}
    </>
    case 'willow-garland': return <>
      <path d="M3 13q47 56 94 0" stroke="#a28a77" fill="none" strokeWidth="1.6" />
      {[16, 33, 50, 67, 84].map((cx, i) => {
        const cy = 35 - Math.abs(cx - 50) * .52
        return <g key={cx} transform={`translate(${cx} ${cy}) rotate(${(cx - 50) * .18})`}>
          <path d="M-6 0H6L1 43q-1 5-2 0Z" fill={['#ce9eae', '#dec08e', '#a0baa8', '#b0a8c5', '#d2a891'][i]} />
          <path d="M-4 4 0 33 4 4" stroke="#f0dcbf" strokeWidth="1" fill="none" strokeDasharray="2 2" />
          <circle cy="12" r="1.4" fill="#f2ddbf" stroke="none" />
        </g>
      })}
    </>
    case 'willow-patchwork-rug': return <>
      <path d="M11 15q37-5 78 0l8 71q-47 7-94 0Z" fill="#c393a1" />
      <path d="M8 74H2m6-11H2m90 10h6m-7-10h5" fill="none" stroke="#c393a1" />
      {[0, 1, 2, 3, 4, 5].map(n => <g key={n} transform={`translate(${12 + n % 3 * 26} ${21 + Math.floor(n / 3) * 30})`}>
        <rect width="24" height="27" rx="2" fill={['#dfbb8c', '#cca0b4', '#b2c29d', '#b5b0ca', '#e3cba9', '#b1c5ad'][n]} stroke="#e9d1bb" strokeWidth=".9" />
        <path d="M2 13 12 3l10 10-10 11Z" fill="#e9d1bb" opacity=".53" stroke="none" />
        <path d="M3 2h18v23H3Z" fill="none" stroke="#fff1d8" strokeDasharray="2 2" strokeWidth=".7" />
      </g>)}
    </>
    case 'willow-bunk': return <>
      <path d="M12 13h7v82h-7Zm69 0h7v82h-7Z" fill={wood} />
      <path d="M20 18Q50 5 80 18v5H20Z" fill={BIRCH} /><path d="M19 59h62" fill="none" stroke="#ab8c78" strokeWidth="2" />
      {[24, 65].map((cy, i) => <g key={cy}>
        <path d={`M16 ${cy + 2}q0-4 6-4h56q6 0 6 4v17H16Z`} fill={LINEN} />
        <path d={`M20 ${cy + 11}q-2-11 5-11h9q6 2 4 11Z`} fill="#f5e8d2" />
        <path d={`M38 ${cy + 3}q22-3 42 0v15H37Z`} fill={i ? MOSS : '#b7a4c0'} />
        <path d={`M38 ${cy + 3}q22-3 42 0v15H37Z`} fill="url(#willow-needlework)" stroke="none" />
        <path d={`M41 ${cy + 14}h36m-43-12 3 10`} stroke="#f1decb" strokeDasharray="3 2" fill="none" />
        <path d={`M21 ${cy+9}q7-9 15 0`} fill="none" stroke="#e4b6a1" strokeWidth=".7" strokeDasharray="1 1"/>
        {[43,55,67].map(x=><path key={x} transform={`translate(${x} ${cy+9})`} d="M0-4 1-1 4-1 2 1 3 4 0 2-3 4-2 1-4-1-1-1Z" fill="#f8d692" stroke="#d4a475" strokeWidth=".45"/>)}
        <rect x="12" y={cy + 17} width="76" height="5" rx="1" fill={BIRCH} />
      </g>)}
      <path d="M66 43v53m10-53v53M66 53h10m-10 11h10m-10 11h10m-10 11h10" fill="none" stroke="#a17f69" strokeWidth="2.5" />
      <path d="M68 43v53m10-53v53" fill="none" stroke="#ddbd95" strokeWidth=".8" />
      <circle cx="15" cy="12" r="4.5" fill={BIRCH} /><circle cx="85" cy="12" r="4.5" fill={BIRCH} />
    </>
    case 'willow-camp-trunk': return <>
      <path d="M8 35q3-23 22-23h40q19 0 22 23v50q0 6-8 6H15q-7 0-7-6Z" fill={MOSS} />
      <path d="M10 36q38-9 80 0M9 45h82" fill="none" stroke="#8c9a74" strokeWidth="1.4" />
      <path d="M18 17v68m64-68v68" fill="none" stroke="#c9a985" strokeWidth="4" />
      <path d="M19 19v64m64-64v64" fill="none" stroke="#e6cda7" strokeWidth="1.2" />
      <rect x="45" y="38" width="11" height="17" rx="3" fill="#d6b880" /><circle cx="50.5" cy="47" r="1.5" fill="#9d8266" />
      <path d="m28 73 11-16 11 16m-12 0 15-22 15 22Z" fill="#e5d8b6" stroke="#aba180" />
      <path d="M25 78h44m-54 7h70" fill="none" stroke="#bdc19a" />
    </>
    case 'willow-moon-lantern': return <>
      <path d="M49 39h5v52h-5Z" fill={BIRCH} />
      <path d="M25 95q3-9 27-9t25 9Z" fill={TIMBER} /><ellipse cx="51" cy="91" rx="21" ry="3" fill="#dfbc8a" />
      <path d="M60 8Q39 12 41 27q4 16 30 10Q58 57 32 45 10 32 22 16q11-13 38-8Z" fill="#e6bc7e" />
      <path d="M55 9Q33 18 39 30q5 13 25 11Q43 53 29 39 14 24 29 15q10-8 26-6Z" fill="#f4db9c" stroke="none" />
      <path d="M26 27q4-10 13-13m-8 22q4 8 16 9" fill="none" stroke="#faedbd" strokeWidth="1.9" />
      <path d="m75 12 3 7 8 2-8 2-3 7-3-7-8-2 8-2Z" fill="#ecdb9f" />
      <circle cx="65" cy="18" r="1.8" fill="#f4e3b5" stroke="none" />
    </>
    case 'willow-tent': return <>
      <path d="M46 11 42 2m9 10 4-10" fill="none" stroke="#a8886b" strokeWidth="2.1" />
      <path d="M50 10Q71 38 95 91 51 102 5 91 27 38 50 10Z" fill={ROSE} />
      <path d="M50 12q12 24 25 79-25 7-53 0 17-57 28-79Z" fill="#9f8a9d" />
      <path d="M50 14Q44 55 23 91l-16-1q22-42 43-76Z" fill={LINEN} />
      <path d="M51 14q8 38 24 77l19-1Q70 47 51 14Z" fill="#e1bec5" />
      <path d="M10 84q9 3 16 1m47 1q10 0 16-2M49 20q-9 44-20 60m24-53q10 26 19 51"
        stroke="#fff0d6" fill="none" strokeDasharray="2 2" />
      <ellipse cx="50" cy="87" rx="18" ry="6.4" fill={MOSS} />
      <path d="M37 89q15 5 29-1" fill="none" stroke="#d1d8a7" />
      <path d="M43 15q6 4 14-1" fill="none" stroke="#f1d6ac" strokeWidth="2" />
      <Petal x={74} y={69} color="#dbacb8" />
    </>
    case 'willow-star-mobile': return <>
      <path d="M50 1v21M9 28q41 10 82 0M19 30v31m30-28v43m30-44v26" fill="none" stroke="#ad9ba7" strokeWidth="1.4" />
      <ellipse cx="50" cy="26" rx="31" ry="7" fill="none" stroke="#cdb4bc" strokeWidth="1.6" />
      <path d="M7 27q43 8 86 0" fill="none" stroke="#e1cbbe" strokeWidth="2.1" />
      {[[19, 62], [49, 77], [79, 57]].map(([cx, cy], i) => <g key={cx} transform={`translate(${cx} ${cy})`}>
        <path d="M0-8l3 5 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1Z" fill={['#e7d1a3', '#c8bfd3', '#efdbad'][i]} />
        <path d="M0-5v10m-5-6 5 2 5-2" fill="none" stroke="#f8ebca" strokeWidth=".75" />
      </g>)}
    </>
    case 'willow-cloud-mat': return <>
      <path d="M6 72Q0 45 18 38 20 14 37 26 45 5 59 23 76 8 82 37q19 2 12 35-42 24-88 0Z" fill="#b4afc8" />
      <path d="M7 61q-1-20 15-21 3-22 16-9 8-17 21-3 16-13 21 12 15 1 14 20Q52 83 7 61Z" fill="#cec7d9" />
      <path d="M14 65q34 16 75 0m-73 7q35 17 69 1" fill="none" stroke="#f3e8d6" strokeDasharray="2 2" />
      <path d="M34 44h7m-3.5-7v14m20-11h8m-4-7v14m13 8h6" fill="none" stroke="#f7eed8" strokeWidth="1.4" />
    </>
    case 'willow-tea-cabinet': return <>
      <path d="M11 91V13q39-16 78 0v78Z" fill={MOSS} />
      <path d="M10 15q40-17 80 0m-75 6q35-14 70 0" fill="none" stroke="#d9d2ab" strokeWidth="1.8" />
      <path d="M19 23q31-9 62 0v45H19Z" fill={BIRCH} />
      <path d="M20 39h60m-60 16h60" stroke="#a98970" strokeWidth="3" /><path d="M21 38h58m-58 16h58" stroke="#ecd0a3" strokeWidth=".9" />
      {[26, 45, 63].map((cx, i) => <g key={cx} transform={`translate(${cx} 0)`}>
        <path d="M0 30q7-2 13 0l-2 7H2Z" fill={['#bf9fb1', '#b9c5ad', '#dcbc96'][i]} />
        <path d="M13 31q6-2 0 4m-11-3h8" fill="none" stroke="#f1dec4" />
        <path d="M0 47h13l-2 6H2Z" fill="#eeccaa" /><path d="M2 49h9" stroke="#f0dfbc" />
      </g>)}
      <path d="M20 62h60v6H20Z" fill={TIMBER} />
      <rect x="19" y="73" width="29" height="15" rx="2" fill="#bcc3a0" /><rect x="52" y="73" width="29" height="15" rx="2" fill="#bcc3a0" />
      <path d="M22 84v-9h22m11 9v-9h23" fill="none" stroke="#d9d2ad" /><path d="M43 80h2m10 0h2" stroke="#9c8166" strokeWidth="1.8" />
      <rect x="8" y="90" width="84" height="6" rx="2" fill={TIMBER} />
    </>
    case 'willow-tea-table': return <>
      <path d="M16 51 11 95h8l9-43m44-1 10 44h8l-6-45M39 68h24v7H39Z" fill={TIMBER} />
      <path d="M5 44q45-36 90 0v16q-44 25-90 0Z" fill={ROSE} />
      <path d="M8 44q40-31 84 0-42 21-84 0Z" fill={LINEN} />
      <path d="M12 55q38 18 76 0M11 61q39 17 76 0" fill="none" stroke="#f6dfca" strokeDasharray="2 2" />
      <path d="M18 42q15-12 31-11t31 11q-31 12-62 0Z" fill="#ccb9a6" /><path d="M22 43q28 8 54 0" fill="none" stroke="#f2dec6" />
      <path d="M35 29q1-8 12-9t17 9l-3 12H38Z" fill="#aec5b5" /><path d="m36 32-10-4 6 11h5m25-10q14-5 12 4-2 7-12 5" fill="none" stroke="#92a994" strokeWidth="1.6" />
      <path d="M44 20q5-6 11 0m-17 11q12 4 24-1" fill="none" stroke="#e0e8be" /><ellipse cx="49" cy="17" rx="2" ry="2.5" fill="#d1c29a" />
      <path d="M41 26Q33 29 29 22l-4 3q4 13 14 12M61 26Q80 18 74 34q-4 8-13 6l1-3q12-3 8-9l-8 2" fill="#a7c2ae" strokeWidth=".68"/>
      <path d="M36 27q12-9 27 0m-24 12h21" fill="none" stroke="#fff0b9" strokeWidth="1.1"/>
      <path d="M38 31q7 1 11 6 6-6 12-6-4 9-12 6-8 3-11-6Z" fill="#6c997a" stroke="none"/>
      <g transform="translate(49 32) scale(.61 1.25)"><Petal color="#e78b91"/></g>
      {[19,79].map((x,i)=><g key={x} transform={`translate(${x} 42)`}>
        <ellipse rx="7.3" ry="2.5" fill="#f8edcd" strokeWidth=".6"/>
        <path d="M-5-6H5Q6 1 0 1t-5-7M5-5q6-1 1 4" fill="#f8e8cb" strokeWidth=".65"/>
        <ellipse cy="-6" rx="5" ry="1.6" fill={i?'#d59274':'#c0976c'} strokeWidth=".4"/>
        <path d="M-4-3h8" stroke="#d695a2"/>
      </g>)}
      {[24,37,50,63,76].map(x=><g transform={`translate(${x} ${x===50?64:60-Math.abs(x-50)*.12}) scale(.4 .79)`} key={x}><Petal color="#fff0c7"/></g>)}
    </>
    case 'willow-tea-chair': return <>
      <path d="M25 66 17 95h7l12-28m31 0 9 28h7l-7-29m-51 18h48" fill={wood} />
      <path d="M27 64V27q0-22 23-22t23 22v37m-39-4V29q0-15 16-15t16 15v31m-16-42v40" fill="none" stroke="#af8b74" strokeWidth="4.8" />
      <path d="M27 29q0-23 23-23t22 23m-33 2q2-15 12-15" fill="none" stroke="#dfbb95" strokeWidth="1.2" />
      <path d="M20 65q5-10 30-10t30 10v9q-7 11-30 11T20 74Z" fill={ROSE} />
      <path d="M25 67q25 9 50 0m-43 9q16 6 37 0" fill="none" stroke="#e9d4c4" strokeDasharray="2 1.5" />
    </>
    case 'willow-cake-stand': return <>
      <path d="M12 56h76v28H12Z" fill={TIMBER} /><path d="M16 64h68v11H16Z" fill={BIRCH} />
      <path d="M19 83v10m62-10v10" stroke={dark} strokeWidth="5" />
      {[19, 81].map(x => <g key={x}><circle cx={x} cy="94" r="5" fill="#8d7b79" /><circle cx={x} cy="94" r="2" fill="#d9bf9e" /></g>)}
      <rect x="8" y="11" width="84" height="48" rx="14" fill={QUARTZ} stroke="#9daf9e" />
      <path d="M18 27q0-10 11-10m-8 16 6-8m52 0 5 7" fill="none" stroke="#fff0dc" strokeWidth="1.8" />
      <ellipse cx="50" cy="53" rx="29" ry="4" fill="#ebe1c7" />
      <path d="M32 51V37l6-5h24l7 6v13Z" fill={ROSE} /><path d="M33 40q13 6 34-1m-31 9h28" fill="none" stroke="#f5daca" />
      <path d="M15 54h70" stroke="#e3e8cf" strokeWidth="1.4" /><Petal x={50} y={32} color="#d79fae" />
    </>
    case 'willow-tea-clock': return <>
      <path d="M39 11q9-11 21 0 14-5 20 8 13 2 13 16 10 10 3 23 3 12-10 19-2 13-15 14-9 10-21 5-12 5-21-5-13-1-16-14Q0 69 4 57-3 44 7 35 7 21 20 19q7-13 19-8Z" fill={BIRCH} />
      <circle cx="50" cy="50" r="35" fill="#f2e2bc" /><circle cx="50" cy="50" r="30" fill="none" stroke="#ddc59d" strokeWidth="1.3" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M50 23v3" transform={`rotate(${i * 30} 50 50)`} stroke="#bea284" strokeWidth={i % 3 ? '.8' : '1.9'} />)}
      <path d="M50 33v17l15 7" fill="none" stroke="#9b7e76" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="2.7" fill="#b18388" /><path d="M25 35q9-17 27-17" fill="none" stroke="#fff0ce" strokeWidth="1.6" opacity=".82" />
    </>
    case 'willow-oval-rug': return <>
      <ellipse cx="50" cy="53" rx="49" ry="38" fill="#be9f89" />
      <ellipse cx="50" cy="51" rx="44" ry="32" fill="#dfc6a2" />
      <ellipse cx="50" cy="51" rx="38" ry="25" fill="none" stroke="#b49691" strokeWidth="1.5" strokeDasharray="2 1.5" />
      <ellipse cx="50" cy="51" rx="32" ry="20" fill="#dac2a0" stroke="#f1dab5" strokeWidth="1" />
      <path d="M26 51 41 40l9 5 9-5 15 11-15 11-9-5-9 5Z" fill="#bf9ea9" opacity=".68" />
      <path d="M44 50l6-5 6 5-6 6Z" fill="#edd3a9" stroke="none" />
    </>
    default: return null
  }
}
