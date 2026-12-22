import type { OutsideConditions } from '../game/weather'
import { RoomWindow } from './RoomMillwork'
import { BakeryAwning } from './ShopTrim'

const ink = '#49332F'
const cream = '#FFF1D6'

// All scenery is drawn in the same coordinates as the live objects in each room.
function ButtonTufts({ count, step, y }: { count: number; step: number; y: number }) {
  return <g strokeWidth="2">
    {Array.from({ length: count }, (_, i) => <g key={i} transform={`translate(${(i-(count-1)/2)*step} ${y})`}>
      <path d="M-11-10 10 10m-21 0 21-20" opacity=".3" />
      <circle r="5" fill="#ffe4b6" />
    </g>)}
  </g>
}

function PinLights({ x, y, count, step }: { x: number; y: number; count: number; step: number }) {
  return <g stroke="#a35e40" strokeWidth="1.8">
    {Array.from({length: count}, (_,i) => <g key={i} transform={`translate(${x+i*step} ${y})`}>
      <circle r="12" fill="#fff695" stroke="none" opacity=".24" />
      <circle r="6" fill="#fff6be" /><circle r="2.4" cx="-2" cy="-2" fill="white" stroke="none" />
    </g>)}
  </g>
}

export function BakeryCafe({ outside }: { outside: OutsideConditions }) {
  return <g transform="translate(1765 0)" stroke={ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cy="614" rx="230" ry="32" fill="#834433" opacity=".17" stroke="none" />
    <ellipse cy="633" rx="223" ry="45" fill="#ffb3a5" />
    <ellipse cy="633" rx="207" ry="35" fill="none" stroke={cream} strokeDasharray="5 8" />
    <rect x="-208" y="119" width="416" height="333" rx="112" fill="#e85d78" />
    <g stroke="none"><RoomWindow x={-181} y={146} width={362} height={268} arch outside={outside} panes={3} trim="#fff1d6" /></g>
    <BakeryAwning x={-217} y={131} width={434} height={66} stripes={9} inset={30} />
    <path d="M0 183v58" strokeWidth="5" />
    <ellipse cy="284" rx="88" ry="62" fill="#ffe28f" opacity=".23" stroke="none" />
    <circle cy="268" r="24" fill="#fff1a3" />
    <path d="M-64 269q0-26 40-40l8-15h32l9 15q39 13 39 40-12 12-26 0-13 13-26 0-12 13-24 0-13 13-26 0-12 12-26 0Z" fill="#e85d78" />
    <path d="M-44 253q7-10 22-14" fill="none" stroke="#ffccc1" strokeWidth="6" />
    <rect x="-204" y="352" width="408" height="172" rx="56" fill="#2b8a78" />
    <rect x="-190" y="364" width="380" height="117" rx="46" fill="#9bdabd" />
    <ButtonTufts y={402} count={5} step={67} />
    <ButtonTufts y={446} count={4} step={67} />
    <rect x="-220" y="464" width="440" height="65" rx="27" fill="#5eb29d" />
    {[-1,1].map(s => <g key={s} transform={`translate(${s*194} 460) scale(${s} 1)`}>
      <rect x="-13" y="9" width="34" height="81" rx="12" fill="#b87150" />
      <rect x="-33" y="-27" width="73" height="78" rx="29" fill="#98dcc2" />
      <path d="M-14-12q27-9 32 14 3 20-16 21-14-1-7-14" fill="none" stroke="#549781" />
      <g transform="translate(-71 -18) rotate(14)">
        <path d="M-46-39Q-38-53 0-43q60-15 46 28Q39 1 47 33T0 38q-68 16-46-21Z" fill="#ef7082" />
        <path d="M-32-32Q0-22 33-32L28 20Q4 32-31 25Z" fill="none" stroke="#ffeaba" strokeDasharray="4 6" />
        <path d="M0-12C-25-38-36-2 0 18 36-2 25-38 0-12Z" fill={cream} />
      </g>
    </g>)}
  </g>
}

export function PuppetWing() {
  return <g stroke={ink} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="1545" cy="493" rx="423" ry="36" stroke="none" fill="#593047" opacity=".16" />
    <g transform="translate(1340 0)">
      <path d="M-179 482V278L-90 213h160l86 66v203Z" fill="#e97358" />
      <path d="M-144 468V302q0-50 66-50h170q37 2 37 48v168Z" fill="#ffbf43" />
      <path d="M-113 469V337q0-46 110-46t110 46v132Z" fill="#2d666b" />
      <path d="M-91 466V347q0-34 88-34t88 34v119Z" fill="#89d7ed" />
      <path d="M-88 417Q-42 361-17 390 27 349 83 404v55H-88Z" fill="#71bb73" />
      <path d="M-78 360q-2-11 12-11 2-13 18-12 17 1 17 20M9 340q-5-12 9-12 6-17 22-11 10 3 10 19Z" fill="#fffcdd" stroke="none" />
      <path d="M-40 391v-15h13v9h13v-9H0v9h11v-9h15v9h13v-9h11v15Z" fill="#fbce82" strokeWidth="2"/>
      <path d="M-43 456V391h80v65" fill="#ffd189" />
      <path d="M-22 456v-27a16 16 0 0 1 32 0v27" fill="#ce6747" />
      <path d="M-6 416v37m-11-17h7m7 0h9" stroke="#833e30" strokeWidth="2"/>
      <path d="M-13 437h.1m14 0h.1" stroke="#ffd66d" strokeWidth="5"/>
      {[-46,32].map(x => <g key={x} transform={`translate(${x} 0)`}>
        <rect x="-21" y="372" width="42" height="86" fill="#ffc6a4" />
        <path d="M0 329v-25l21 7-20 8" fill="#ec5651" strokeWidth="2.3"/>
        <path d="M-27 374 0 327 27 374Z" fill="#d36079" />
        <path d="M-22 376h44m-44 41h44" stroke="#9d553f" strokeWidth="3"/>
        <path d="M-12 366l9-19" stroke="#ffbc7a" strokeWidth="4"/>
        <path d="M-16 422h6m1 8h10m3 8h9m-27 8h8" stroke="#c68661" strokeWidth="2"/>
        <path d="M-6 404v-10a6 6 0 0 1 12 0v10Z" fill="#634568" />
      </g>)}
      <path d="M-181 241v-27h55l19-125H70l18 125h69v27Z" fill="#2e9889" />
      <rect x="-110" y="99" width="185" height="118" rx="21" fill={cream} />
      <path d="M-140 104Q-92 65-15 62q87 5 121 42Z" fill="#ef6e50" />
      <circle cx="-15" cy="62" r="12" fill="#ffd576" />
      <path d="M-128 103q22-2 38-24m152 24Q47 98 39 80M-55 103l9-25m69 25-9-25" stroke="#ffb268" strokeWidth="6" fill="none"/>
      <path d="M-171 461h339" stroke="#995231" strokeWidth="5"/>
      {[-132,105].map(x => <g key={x} transform={`translate(${x} 376)`}>
        <rect x="-12" y="-56" width="24" height="134" rx="8" fill="#ffdf83" strokeWidth="2"/>
        <path d="M-4-43v105" stroke="#fff3c7" strokeWidth="5"/>
        {[-47,12,67].map(y => <circle key={y} cy={y} r="6" fill="#e56a50" strokeWidth="2"/>)}
      </g>)}
      <PinLights x={-140} y={227} count={10} step={30} />
      <rect x="-193" y="456" width="369" height="35" rx="13" fill="#d07b54" />
      <path d="M-181 465h339" stroke="#ffcf8a" strokeWidth="5" />
    </g>
    <path d="M1490 483V163Q1687 46 1975 142v338Z" fill="#584470" />
    <path d="M1505 467V182Q1694 74 1959 156v311Z" fill="#2c345c" stroke="#d79869" />
    <path d="M1520 179Q1694 78 1948 158" stroke="#ffcb64" strokeWidth="4" fill="none"/>
    {[1688,1736,1796,1901].map((x,i) => <g key={x} transform={`translate(${x} ${[131,124,122,144][i]})`}>
      <path d="M0 0v38" stroke="#f4cb7f" strokeWidth="1.8" />
      <path d="M0 28l4 9 9 4-9 3-4 10-4-10-9-3 9-4Z" fill="#ffe077" strokeWidth="2"/>
    </g>)}
    <path d="M1589 173q-23 57 42 56a41 41 0 1 1-42-56Z" fill="#ffde89" />
    {[1542,1648,1682,1774,1844,1923].map((x,i) => <path key={x} transform={`translate(${x} ${[269,157,211,137,188,164][i]})`}
      d="M0-16 4-5 16 0 4 4 0 16-4 4-16 0-4-5Z" strokeWidth="1.8" fill={i%2 ? '#ffb494' : cream} />)}
    <path d="M1583 201q-1 26 30 32" stroke="#fff1b1" strokeWidth="5" fill="none"/>
    <path d="M1577 425q18-36 41-25 2-39 53-30v89h-94Z" stroke="none" fill="#4e5288"/>
    <path d="M1493 154q13 139 75 178l-18 147h-67V159Z" fill="#c93657" />
    <path d="M1511 206q7 60 43 116m-39 130 19-102" fill="none" stroke="#fe7869" strokeWidth="9" />
    <path d="M1535 259l26 65-14 140m-44-230 7 88-15 140" fill="none" stroke="#8f2651" strokeWidth="9"/>
    <rect x="1480" y="324" width="93" height="19" rx="9" fill="#ffc968" />
    <rect x="1537" y="467" width="450" height="26" rx="12" fill="#e87779" />
    <PinLights x={1550} y={480} count={14} step={32} />
    <ellipse cx="1780" cy="623" rx="202" ry="55" fill="#c34e5c" />
    <ellipse cx="1780" cy="623" rx="185" ry="45" strokeDasharray="7 7" stroke="#ffc782" fill="none" />
    <ellipse cx="1780" cy="623" rx="175" ry="37" stroke="#ed865e" strokeWidth="2" fill="none" />
    <path d="M1731 639l-11-37 36 18 24-25 24 25 36-18-11 37Z" fill="#ffcb43" />
    <path d="M1738 634h84m-88-23 4 13m88 0 4-13" stroke="#fff1ae" strokeWidth="4"/>
    <path d="M1780 608l9 9-9 10-9-10Z" fill="#52bea2" strokeWidth="2.3"/>
    {[1669,1891].map(x=><path key={x} transform={`translate(${x} 623)`} d="M-20 0h11L0-9l9 9h11M-9 0l9 9 9-9" fill="#ffd173" stroke="#ffd173" strokeWidth="3"/> )}
  </g>
}

function Frond({ x, y, tilt }: { x: number; y: number; tilt: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${tilt})`} stroke="#265949" strokeWidth="2.8">
    <path d="M0 0Q-54-48-4-105 42-69 28-41L11-36 26-30Q27-10 0 0Z" fill={tilt<0?'#73be78':'#4bac88'} />
    <path d="M0 12-3-83M0-33l-20-21m18 2 13-13" stroke="#cef297" fill="none" />
  </g>
}

export function PottingHouse() {
  return <g stroke={ink} strokeLinejoin="round" strokeLinecap="round" strokeWidth="3.4">
    <ellipse cx="1660" cy="674" rx="351" ry="64" fill="#df8864" />
    <ellipse cx="1660" cy="674" rx="331" ry="54" stroke={cream} strokeDasharray="9 7" fill="none" />
    {[-1,1].map(s => <path key={s} transform={`translate(1660 674) scale(${s} 1)`} d="M0 0q86-51 170-18-25 45-170 18Zm54 1q105-9 148 20Q90 52 54 1Z" fill="#ffdc93" stroke="none" />)}
    <g transform="translate(1380 0)">
      <ellipse cy="581" rx="275" ry="22" fill="#673c2f" stroke="none" opacity=".17" />
      <path d="M-253 563V205l248-135 246 135v358Z" fill="#268D83" />
      <path d="M-232 426V211l227-115 226 115v215Z" fill="#b4e8d3" />
      <path d="M-198 230 0 136l185 93M-195 265h390M-121 166v103m230-106v106" stroke="#6abc9b" fill="none" strokeWidth="7" />
      <path d="M-274 196-12 58q7-5 16 0l256 138-13 23L-5 87l-254 132Z" fill="#f3af5d" />
      <path d="M-258 198-5 67l246 128" stroke="#fff2bb" strokeWidth="5" fill="none" />
      <rect x="-212" y="290" width="424" height="125" rx="25" fill="#1c635c" />
      {[-135,0,135].map(x=><g key={x}>
        <rect x={x-54} y="304" width="108" height="100" rx="12" fill="#fff1c7" />
        <circle cx={x} cy="309" r="7" fill="#d9935d" />
      </g>)}
      <path d="M-199 280h393" stroke="#49332F" strokeWidth="15" />
      <path d="M-199 279h393" stroke="#ffce86" strokeWidth="9" />
      {[-153,150].map(x=><g key={x} transform={`translate(${x} 266) scale(.66)`}>
        <Frond x={-7} y={-20} tilt={-54} /><Frond x={12} y={-25} tilt={29} />
        <path d="M-49-34h98L35 15h-70Z" fill="#ee9563" /><rect x="-53" y="-40" width="106" height="17" rx="7" fill="#ffc886" />
      </g>)}
      <rect x="-264" y="419" width="515" height="27" rx="11" fill="#ffb86b" />
      {[-121,109].map(x=><g key={x} transform={`translate(${x} 458)`}>
        <rect x="-105" width="210" height="91" rx="14" fill="#58b59a" />
        <rect x="-95" y="9" width="190" height="73" rx="12" fill="#268D83" stroke="#a2e0c4" />
        <rect x="-30" y="20" width="60" height="13" rx="6" fill="#ffd176" />
        <path d="M-52 58h104" stroke="#91d6af" />
      </g>)}
    </g>
    {[-72,-25,16,52].map((a,i)=><Frond key={a} x={1680+i*5} y={471-i%2*49} tilt={a} />)}
    <path d="M1628 449h123l-15 114q-47 16-90 0Z" fill="#eb8459" />
    <rect x="1621" y="442" width="137" height="30" rx="11" fill="#f9b877" />
    <path d="M1652 494l18 9 20-9 20 9 19-9m-72 45h64" stroke="#ffde9a" strokeWidth="6" fill="none" />

  </g>
}

function ParcelStack({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    {['#e3a85f','#efa08a','#7db9ad'].map((fill,i)=><g key={fill} transform={`translate(${i%2*12} ${-74*i}) scale(${1-i*.1} 1)`}>
      <rect x="-85" y="-74" width="170" height="74" rx="9" fill={fill} />
      <path d="M-79-64h158" stroke="#fff5ca" opacity=".65" />
      <path d="M-84-41H84M-21-74V0" stroke="#98563a" strokeWidth="5" />
      <g transform="translate(42 -38) rotate(8)">
        <rect x="-28" y="-17" width="56" height="34" rx="4" fill={cream} />
        <path d="M-19-5H4m-23 10h33" stroke="#ca7559" />
        <circle cx="15" cy="-7" r="6" fill="#bf5462" />
      </g>
    </g>)}
  </g>
}

export function AirMailDepot() {
  return <g stroke={ink} strokeLinejoin="round" strokeLinecap="round" strokeWidth="3.5">
    <ellipse cx="1670" cy="579" rx="508" ry="26" stroke="none" fill="#623d36" opacity=".22" />
    <path d="M1515 557V274Q1515 52 1865 52Q2162 52 2162 280v277h-53V260q0-154-255-154t-277 154v297Z" fill="#49758d" />
    <path d="M1540 487V259Q1552 76 1851 76t286 182v266" fill="none" stroke={cream} strokeWidth="14" />
    <path d="M1540 487V259Q1552 76 1851 76t286 182v266" fill="none" stroke="#d9584d" strokeDasharray="30 35" strokeWidth="14" />
    <path d="M1560 313h587v27h-587Z" fill="#cd8754" />
    <path d="M1575 319h553" stroke="#ffdda1" strokeWidth="4" />
    <PinLights x={1623} y={294} count={11} step={46} />
    <g transform="translate(1458 0)">
      <rect x="-12" y="214" width="24" height="343" rx="11" fill="#cf8757" />
      <circle cy="181" r="65" fill="#be594b" /><circle cy="181" r="53" fill="#fff3c5" />
      {Array.from({length:12},(_,i)=><path key={i} transform={`rotate(${i*30} 0 181)`} d="M0 137v6" />)}
      <path d="M-21 169 0 181 19 151" fill="none" strokeWidth="6" />
      <circle cy="181" r="5" fill="#e46e4f" />
    </g>
    <rect x="1120" y="565" width="338" height="23" rx="10" fill="#bd794d" />
    <path d="M1137 572h294" stroke="#ffdf99" />
    <g transform="translate(1701 0)">
      <path d="M-131 515V391q-2-45-67-39" fill="none" strokeWidth="14" />
      <path d="M-131 515V391q-2-45-67-39" fill="none" stroke="#ce7460" strokeWidth="7" />
      <rect x="-165" y="503" width="352" height="45" rx="16" fill="#557f91" />
      <path d="M-157 514h336" stroke="#9ad5cf" strokeWidth="5" />
      {[-104,126].map(x=><g key={x}><circle cx={x} cy="551" r="29" fill="#51404a" /><circle cx={x} cy="551" r="14" fill="#f5be67" /></g>)}
      <g transform="translate(-34 501) scale(.91)"><ParcelStack x={0} y={0} /></g><g transform="translate(112 500) scale(.68)"><ParcelStack x={0} y={0} /></g>
    </g>
    <path d="M1220 624q150 64 369 38t471 13" stroke="#aa6245" strokeWidth="13" fill="none" strokeDasharray="15 15" opacity=".46" />
    <path d="M1996 672l98-13-67 43-3-22Z" fill={cream} />
  </g>
}

export function ListeningLounge() {
  return <g stroke={ink} strokeLinejoin="round" strokeLinecap="round" strokeWidth="3.6">
    <ellipse cx="1684" cy="644" rx="382" ry="89" fill="#78537e" />
    <ellipse cx="1684" cy="644" rx="361" ry="76" stroke="#ffcc8a" fill="none" strokeDasharray="7 9" />
    <g transform="translate(1406 0)">
      <rect x="-281" y="87" width="568" height="451" rx="154" fill="#9b4662" />
      <rect x="-261" y="105" width="528" height="414" rx="139" fill="#492f56" stroke="#ffc575" strokeWidth="7" />
      {Array.from({length:21},(_,i)=><rect key={i} x={-207+i*20} y={244-39*Math.sin(i*.7)}
        width="12" height={162+39*Math.sin(i*.7)} rx="6" stroke="none" fill={['#ff9476','#efcd77','#55cbb5'][i%3]} opacity=".62" />)}
      <path d="M-38 123v112a27 22 0 1 1-11-18v-86l115-20v98a27 22 0 1 1-12-18v-51l-92 16Z" fill="#ffcd63" />
      {[-1,1].map(s=><g key={s} transform={`scale(${s} 1)`}>
        <path d="M94 172q70-10 95 17m-94 1 64 15" fill="none" stroke="#ffd797" strokeWidth="7" />
        <path d="M249 229q0-72-89-98" stroke="#fff7d7" strokeDasharray="2 19" strokeWidth="9" fill="none" />
      </g>)}
      <ellipse cy="577" rx="292" ry="29" fill="#452837" opacity=".25" stroke="none" />
      <rect x="-239" y="327" width="478" height="215" rx="54" fill="#c5506b" />
      <rect x="-221" y="338" width="442" height="133" rx="43" fill="#ff9093" />
      <ButtonTufts count={6} step={65} y={382} />
      <ButtonTufts count={5} step={65} y={422} />
      {[-1,1].map(s=><g key={s} transform={`scale(${s} 1)`}>
        <rect x="197" y="525" width="40" height="57" rx="11" fill="#995645" />
        <rect x="0" y="449" width="223" height="72" rx="22" fill="#ed6e83" />
        <rect x="202" y="427" width="76" height="117" rx="26" fill="#cf485c" />
        <path d="M12 466H181m40-11q11-19 31-9" stroke="#ffb9b1" strokeWidth="6" fill="none" />
      </g>)}
      <path d="M-252 533h497" stroke="#ffc475" strokeWidth="13" />
    </g>
    <rect x="1724" y="536" width="296" height="43" rx="14" fill="#ac6265" />
    <PinLights x={1741} y={556} count={9} step={32} />
    <rect x="1809" y="114" width="122" height="76" rx="18" fill="#eda169" />
    <rect x="1821" y="123" width="98" height="58" rx="14" fill="#ffdd94" />
    <path d="M1631 641q33-28 69 1-28 30-69-1Zm-63-3q25-15 49 3-24 20-49-3Zm147 3q23-18 49-1-28 22-49 1Z" fill="#f9bd88" stroke="none" />
  </g>
}

export function SalonSpa() {
  return <g transform="translate(1434 0)" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy="453" rx="195" ry="39" fill="#ab617c" />
    <ellipse cy="453" rx="181" ry="32" stroke={cream} strokeDasharray="6 6" fill="none" />
    <path d="M-160 395V182Q-160 38 0 38t160 144v213Z" fill="#ad5c7d" />
    <path d="M-146 388V182Q-146 51 0 51t146 131v206Z" fill="#ef96a6" stroke="#ffd997" strokeWidth="4" />
    <path d="M-123 379V190Q-123 73 0 73t123 117v189Z" fill="#fff0d8" />
    {[-1,1].map(s=><g key={s} transform={`scale(${s} 1)`}>
      <path d="M11 72q87-9 108 84l17 14-42 82 33 128h-27L65 250Q98 148 11 72Z" fill="#f19bac" />
      <path d="M98 133q22 34-14 109m-3 16 32 107" stroke="#ffcbba" strokeWidth="6" fill="none" />
      <rect x="56" y="240" width="50" height="14" rx="7" fill="#ffc565" />
    </g>)}
    <path d="M-101 343V194q0-66 71-66" fill="none" strokeWidth="13" />
    <path d="M-101 343V194q0-66 71-66" fill="none" stroke="#cf8c5a" strokeWidth="7" />
    <path d="M-71 182q0-82 76-82t76 82Z" fill="#50acac" />
    <path d="M-56 158q7-32 42-42" stroke="#bdf5e8" strokeWidth="8" fill="none" />
    <ellipse cx="5" cy="182" rx="77" ry="21" fill="#f5bb6e" /><ellipse cx="5" cy="183" rx="63" ry="13" fill="#755569" />
    <rect x="-19" y="139" width="50" height="22" rx="11" fill={cream} />
    {[0,1,2].map(i=><circle key={i} cx={i*14-8} cy="150" r="4" fill="#ef8c89" />)}
    <rect x="-15" y="364" width="30" height="60" fill="#c67d55" />
    <ellipse cy="420" rx="77" ry="17" fill="#ffbf79" />
    <rect x="-86" y="225" width="172" height="143" rx="38" fill="#c44876" />
    <rect x="-75" y="234" width="150" height="96" rx="27" fill="#ff99ab" />
    <ButtonTufts count={3} step={37} y={275} />
    <rect x="-94" y="311" width="188" height="58" rx="25" fill="#f17e96" />
    {[-102,102].map(x=><rect key={x} x={x-20} y="295" width="40" height="73" rx="16" fill="#d74e77" />)}
    <path d="M-70 329H70" stroke="#ffcebb" strokeWidth="5" />
    <rect x="-56" y="374" width="112" height="23" rx="9" fill="#894a62" />
    <path d="M-42 384h84" stroke="#dd938e" />
  </g>
}
