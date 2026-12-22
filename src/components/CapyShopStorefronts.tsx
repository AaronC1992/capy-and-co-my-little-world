import { BakeryAwning, BloomSign, DoughnutSign } from './ShopTrim'
import type { CapyShopId } from '../game/globe'
import { GardenFlower } from './BackyardRoom'
import { ShopEnvelope, ShopMark, ShopPastry } from './CapyShopArt'
import { PlayDrawing } from './DiscoveryArt'

const FLOWER_BOX_BLOOMS = [
  [53, 336, '#ffca38'], [74, 331, '#ff6196'], [96, 345, '#fff7cb'],
  [230, 340, '#ffcf37'], [253, 327, '#b27aff'], [273, 339, '#ff708a'], [308, 339, '#ffd437'],
] as const

function Bakery() {
  return <>
    <path d="M53 347V186h261l55 24v115l-54 26Z" fill="#ffdfbd" stroke="#49332F" strokeWidth="2.4" />
    <path d="M316 197l53 13v114l-53 26Z" fill="#d98b80" />
    <path d="M53 314h263v35H53Z" fill="#E85D78" />
    <path d="M54 210h259M54 227h259m-260 89h263m-262 17h263m8-99 38-14m-38 37 38-14m-38 37 38-14m-38 37 38-14M71 212v14m19 92v15m25-16v14m179-107v13m-14 78v15m-140-119v13" fill="none" stroke="#a87562" strokeWidth="1.35" opacity=".65" />
    <path d="M32 201V179q15-56 76-65h194q48 18 74 70l-16 22Z" fill="#ad3759" stroke="#49332F" strokeWidth="2.8" />
    <path d="M32 194v-15q15-56 76-65h170q39 15 62 79Z" fill="#E85D78" stroke="#49332F" strokeWidth="2.5" />
    <path d="M41 168q123-8 281 0M49 153q111-8 262 0m-244-16q111-7 227 0m-247 48q116-5 281 0m-226-48-7 15m67-15-3 15m75-16 3 15m-161 17-5 15m61-16-2 16m82-16 3 16m65-15 7 15" fill="none" stroke="#ffb5b1" strokeWidth="2" opacity=".53" />
    <path d="M84 128V56h53v66m-2-65 16-8v66l-16 8" fill="#ce6a5e" stroke="#49332F" strokeWidth="2.6" />
    <path d="M84 78h51M84 98h51m-28-18v16m12 2v20" fill="none" stroke="#96634f" strokeWidth="1.8" />
    <path d="M76 49q2-8 11-8h55q7 0 8 8v14H76Z" fill="#FFF1D6" stroke="#9d705c" strokeWidth="2.8" />
    <path d="M83 49h58" stroke="#f2bf9f" strokeWidth="2" />
    <rect x="31" y="188" width="315" height="21" rx="8" fill="#ad3656" stroke="#49332F" strokeWidth="2.4" />
    <path d="M43 196h288" stroke="#e9a689" strokeWidth="2.5" opacity=".73" />
    <path d="M80 307v-66q0-29 26-34h88q25 3 28 34v66Z" fill="#f1d5a3" stroke="#49332F" strokeWidth="5" />
    <path d="M88 248q64-15 126 0v50H88Z" fill="#ffdfb4" />
    <path d="M87 269h126m-126 28h126" stroke="#fff6e2" strokeWidth="3" />
    <g transform="translate(113 254) scale(.59)"><ShopPastry kind={0} /></g>
    <g transform="translate(161 253) scale(.56)"><ShopPastry kind={1} /></g>
    <g transform="translate(188 284) scale(.52)"><ShopPastry kind={2} /></g>
    <g transform="translate(127 282) scale(.53)"><ShopPastry kind={0} /></g>
    <path d="M92 249l36-34m41 46 34-36m-8 48 17-17" fill="none" stroke="#fff0d2" strokeWidth="4.4" opacity=".58" />
    <path d="M74 303h155v13H74Z" fill="#FFF1D6" stroke="#49332F" strokeWidth="2.6" />
    <path d="M236 349v-90q0-25 29-25 30 0 30 25v90Z" fill="#8e3348" stroke="#49332F" strokeWidth="3" />
    <path d="M243 347v-87q0-18 22-18 23 0 23 18v87Z" fill="#E85D78" />
    <path d="M253 260v86m13-88v88m12-82v83" stroke="#af3c51" strokeWidth="1.6" />
    <rect x="252" y="254" width="25" height="30" rx="8" fill="#f6d6a4" stroke="#49332F" strokeWidth="2" />
    <path d="M256 268l10-10m-1 19 8-9" stroke="#fff9d6" strokeWidth="3" />
    <circle cx="279" cy="309" r="4" fill="#f1cf85" stroke="#9d7256" />
    <path d="M232 347h66l10 12h-85Z" fill="#caa688" stroke="#aa8c72" strokeWidth="2" />
    <g transform="translate(232 133) rotate(-10)"><DoughnutSign /></g>
    <BakeryAwning x={33} y={196} width={307} height={35} stripes={11} inset={16} />
    <path d="M37 340q2-23 18-23t20 23Z" fill="#8aa476" />
    <path d="M34 337h44l-7 18H41Z" fill="#E85D78" stroke="#49332F" strokeWidth="2" />
    <g transform="translate(56 321) scale(.86)"><GardenFlower petal="#fff1ad" /></g>
  </>
}

function FlowerShop() {
  return <>
    <path d="m293 162 79 42v128l-75 24Z" fill="#21786c" stroke="#49332F" strokeWidth="2.6" />
    <path d="M306 214 364 228v87l-58 21Z" fill="#9edada" stroke="#49332F" strokeWidth="2.4" />
    <path d="M335 222v104m-31-15 63-13m-52-48 38-14" stroke="#edf0ce" strokeWidth="2.8" opacity=".72" />
    <path d="M21 343V218Q23 97 158 91q141-5 149 127v125Z" fill="#268D83" stroke="#49332F" strokeWidth="4.8" />
    <path d="M32 333V222q2-109 128-117 128-2 135 117v111Z" fill="#baf0e3" stroke="#67cbba" strokeWidth="2" />
    <path d="M35 305q18-45 43-16 15-49 45-18 32-39 60 8 18-30 47 7 40-46 65 16v31H35Z" fill="#74b669" opacity=".79" />
    {[86,232].map((x,i) => <g key={x} transform={`translate(${x} 191)`} stroke="#49332F" strokeWidth="2.4">
      <path d="M0-46v15L-18 0h36L0-31" fill="none" />
      <path d="M-20 0Q-5-8 19 0L13 14Q0 19-13 14Z" fill="#fb976a" />
      <path d="M-12 4h23" stroke="#ffefa2" />
      <path d="M-25 6Q-26-9-14-8-15-22 3-13 16-22 16-9 29-8 24 11L14 0Q0 6-12-1Z" fill="#83c669" />
      <g transform="translate(-7 -10) scale(.7)"><GardenFlower petal={i ? '#ffbf3c' : '#ff6599'} /></g>
      <g transform="translate(10 -4) scale(.62)"><GardenFlower petal="#fff4cc" /></g>
    </g>)}
    <path d="M55 195q40-54 102-68m24-3 23 5m23 18 23 16M42 241l39-27m145 17 44-36" fill="none" stroke="#f1efcf" strokeWidth="5" opacity=".8" />
    <path d="M26 217h278m-280 66h280m-273 41h266M160 92v240M89 114q-27 47-29 117v103m158-226q33 52 32 124v101" fill="none" stroke="#268D83" strokeWidth="4.8" />
    <path d="M26 213h278m-274 108h266" stroke="#f1edcb" strokeWidth="1.8" opacity=".83" />
    <path d="M113 351V230q0-27 48-27 47 0 47 27v121Z" fill="#268D83" stroke="#49332F" strokeWidth="3.2" />
    <path d="M123 341V231q0-20 38-20 37 0 37 20v110Z" fill="#ffefc2" stroke="#49332F" strokeWidth="2.4" />
    <path d="M125 237h72v56h-72Z" fill="#90deda" />
    <path d="M130 256l13-14m29 26 18-20" stroke="#fff9d6" strokeWidth="4" opacity=".75" />
    <path d="M160 210v131m-34-64h71" fill="none" stroke="#186c67" strokeWidth="3" />
    <path d="M134 300h18v34h-18Zm32 0h24v34h-24Z" fill="#6ec5aa" stroke="#268D83" strokeWidth="1.4" />
    <circle cx="151" cy="293" r="3" fill="#dbaa6c" /><circle cx="171" cy="293" r="3" fill="#dbaa6c" />
    <path d="M111 346h101l10 13H101Z" fill="#c8bd98" stroke="#9c9b7d" strokeWidth="2" />
    <path d="M38 348h74l-7 15H43Zm177 0h112l-8 17H224Z" fill="#268D83" stroke="#49332F" strokeWidth="2" />
    <path d="M42 349q14-23 21-9 14-20 24-4 13-8 23 13m106-1q14-24 33-12 10-27 24-8 16-11 28 5 17-5 24 16" fill="#599955" />
    {FLOWER_BOX_BLOOMS.map(([x, y, petal]) =>
      <g key={x} transform={`translate(${x} ${y}) scale(.91)`}><GardenFlower petal={petal} /></g>)}
    <g transform="translate(162 104) scale(.77)"><BloomSign /></g>
  </>
}

function ToyShop() {
  return <>
    <path d="M139 342V222l24-23 37 18v125Z" fill="#c69bac" stroke="#9d7a8d" strokeWidth="2.6" />
    <path d="m147 220 17-23 38 15-9 11-29-13-12 13Z" fill="#a483a5" stroke="#896e91" strokeWidth="2.1" />
    <path d="M290 197 369 174v152l-60 27Z" fill="#c5a4b5" stroke="#9e7c97" strokeWidth="2.5" />
    <path d="M178 203h146v146H178Z" fill="#e9c1ad" stroke="#997a8a" strokeWidth="2.7" />
    <path d="M163 212h173l29-38H196Z" fill="#a986a7" stroke="#876d91" strokeWidth="2.8" />
    <path d="M179 209h150m-141-12h148m-136-12h143" stroke="#dfbfd0" strokeWidth="2" opacity=".63" />
    <path d="M32 346V130q61-33 126 0v216Z" fill="#e3b7a6" stroke="#9d7a8d" strokeWidth="2.7" />
    <path d="M116 139q20-9 42-9v215h-42Z" fill="#d2a0ad" opacity=".78" />
    <path d="M20 147Q40 121 43 102L89 35q10-8 16 0l55 78 19 33q-80 24-159 1Z" fill="#aa8ab5" stroke="#826d96" strokeWidth="3" />
    <path d="M49 128Q73 105 94 44m26 31q9 27 34 52M29 142q72 11 137 0" stroke="#e4c8d6" strokeWidth="3.3" fill="none" opacity=".65" />
    <path d="M93 37V11m4 0 41 12-41 12" fill="#dfa06f" stroke="#9e745e" strokeWidth="2.6" />
    <circle cx="89" cy="187" r="28" fill="#e9dac8" stroke="#926f91" strokeWidth="3.6" />
    <path d="M69 196q10-25 28-30m-17 42 28-32" stroke="#f8edcb" strokeWidth="2.4" />
    <g stroke="#876a85" strokeWidth="1.8" transform="translate(88 189) scale(.7)"><PlayDrawing kind="top" /></g>
    <path d="M34 224h124v19H34Z" fill="#c498ad" stroke="#a08195" strokeWidth="2" />
    <path d="M56 347V248h69v99Z" fill="#b890ae" stroke="#87718d" strokeWidth="3" />
    <path d="M63 255h54v45H63Z" fill="#a9c3bd" stroke="#816e8b" strokeWidth="2" />
    <path d="M65 342h50v-35H65Z" fill="#d1aecc" stroke="#90748f" strokeWidth="1.7" />
    <path d="M89 253v88m-15-55 10-21m16 21 10-21" fill="none" stroke="#f6e7d0" strokeWidth="2" opacity=".87" />
    <path d="M51 346h80l10 12H43Z" fill="#c6a18b" stroke="#a58477" strokeWidth="2" />
    <path d="M184 243q2-15 18-17h93q16 2 17 17v64H184Z" fill="#bdd3c9" stroke="#a28194" strokeWidth="4" />
    <path d="M196 232h102m-108 69h116m-56-71v72m-51-26 27-37" fill="none" stroke="#f8ead8" strokeWidth="3" />
    <g transform="translate(218 271) scale(.89)" stroke="#846b65" strokeWidth="1.6" strokeLinejoin="round"><PlayDrawing kind="train" /></g>
    <g stroke="#9a7d70" strokeWidth="1.7">
      <rect x="269" y="274" width="20" height="20" rx="3" fill="#dfba75" />
      <rect x="261" y="255" width="20" height="20" rx="3" fill="#a7b99a" transform="rotate(-7 271 265)" />
      <path d="m272 259 5 7h-10Z" fill="#f4e2bd" /><circle cx="279" cy="283" r="5" fill="#f8e7c9" />
    </g>
    <path d="M174 304h145v13H174Z" fill="#bc96af" stroke="#9b819d" strokeWidth="2" />
    <path d="M171 346h145v9H170Z" fill="#c89997" />
    <path d="M335 356v-55" stroke="#9c795d" strokeWidth="3" />
    <g transform="translate(336 303)" stroke="#a5818f" strokeWidth="1.6">
      <path d="M0 0Q-20 5-25-10l23-6Zm0 0q-6-20 10-25l6 22Zm0 0q20-5 25 10l-23 6ZM0 0Q6 20-10 25l-6-22Z" fill="#daad87" />
      <circle r="3.6" fill="#a984ae" />
    </g>
  </>
}

function PostOffice() {
  return <>
    <path d="M277 163 365 142v189l-87 26Z" fill="#8faab0" stroke="#74878e" strokeWidth="2.8" />
    <path d="M28 345V177h285v168Z" fill="#e3dac2" stroke="#8d9389" strokeWidth="2.7" />
    <path d="M29 297h283v49H29Z" fill="#c5ba9f" />
    <path d="M22 177v-28h294l47-11v25l-45 20H22Z" fill="#8da9ad" stroke="#708c98" strokeWidth="3" />
    <path d="M31 156h278m8 13 39-16" fill="none" stroke="#cae1d8" strokeWidth="2.2" opacity=".75" />
    <path d="M204 177V65h84l30 13v99Z" fill="#7295a3" stroke="#5e788a" strokeWidth="2.8" />
    <path d="m288 65 30 13v96l-30 7Z" fill="#5e8495" />
    <path d="M193 68v-9l51-36 56 37v10Z" fill="#607f92" stroke="#536d80" strokeWidth="2.6" />
    <path d="m205 58 39-28 45 28m-89 7h94" fill="none" stroke="#abcbc9" strokeWidth="2.6" opacity=".74" />
    <path d="M244 28V14" stroke="#788b8c" strokeWidth="2.5" /><circle cx="244" cy="11" r="5" fill="#e2b27d" stroke="#869088" strokeWidth="1.6" />
    <circle cx="245" cy="110" r="27" fill="#f2e7c8" stroke="#486c82" strokeWidth="4" />
    <path d="M245 90v6m0 27v6m-19-19h6m26 0h6m-19-1v-13m0 14 12 5" fill="none" stroke="#74868a" strokeWidth="2.4" />
    <circle cx="245" cy="110" r="2.7" fill="#697b85" />
    <path d="M221 148h50m-50 11h50M39 318h274m-274 15h274m-247-14v14m33-29v12m87 4v13m37-29v12m61 4v13" fill="none" stroke="#a7a48e" strokeWidth="1.6" opacity=".72" />
    <path d="M49 222h58v57H49Z" fill="#aecbc8" stroke="#91a59d" strokeWidth="4" />
    <path d="M52 248h52m-26-23v51m-22-10 20-30" fill="none" stroke="#f6ebd0" strokeWidth="2.8" />
    <path d="M187 233h93v46h-93Z" fill="#a5c2c7" stroke="#91a59d" strokeWidth="4" />
    <path d="M192 255h83m-56-18v39m27-38v38m-47-6 24-27" fill="none" stroke="#ecebd3" strokeWidth="2.6" />
    <path d="M105 349v-92h75v92Z" fill="#8fa4a5" stroke="#7c9495" strokeWidth="2.8" />
    <path d="M110 258h65v91h-65Z" fill="#b0c3bb" />
    <path d="M118 267h49v52h-49Z" fill="#c9dad2" stroke="#809a9b" strokeWidth="2.2" />
    <path d="M142 264v83m-18-54 15-15m5 20 17-18m-6 35h5m-34 0h5" fill="none" stroke="#f7ead0" strokeWidth="2.8" />
    <path d="M93 245l49-38 49 38v13H93Z" fill="#bdc9bd" stroke="#809999" strokeWidth="2.8" />
    <path d="m101 246 41-30 41 30Z" fill="#dae0c9" />
    <path d="M98 256h9v91h-9Zm80 0h9v91h-9Z" fill="#dcd8c0" stroke="#9ba692" strokeWidth="2" />
    <path d="M90 348h106l10 8H81Zm-8 9h125l9 8H73Z" fill="#c0b299" stroke="#a49882" strokeWidth="2" />
    <g transform="translate(65 193) scale(.67)"><ShopEnvelope /></g>
    <g transform="translate(311 334)" stroke="#9c6d65" strokeWidth="2.3">
      <path d="M-5 24v-22h10v22" fill="#987567" />
      <rect x="-18" y="-30" width="36" height="37" rx="9" fill="#ce8e79" />
      <path d="M-10-19h20m-10 9v7" stroke="#865b5a" />
      <path d="M-12-23q4-6 14-3" stroke="#efbca1" fill="none" />
    </g>
  </>
}

function MusicShop() {
  return <>
    <path d="M279 202 370 179v150l-81 25Z" fill="#947981" stroke="#7e667d" strokeWidth="2.5" />
    <path d="M30 347V218Q85 165 188 169l114 20v158Z" fill="#d4b0a4" stroke="#927482" strokeWidth="2.7" />
    <path d="M31 324h271v25H31Z" fill="#b5898a" />
    <path d="M36 217q36-22 104-42 43-69 122-73 52-2 90 45l18 32-50 22-32-22H155Z" fill="#765e7b" stroke="#665570" strokeWidth="3.1" />
    <path d="M21 218q45-37 110-52 37-96 123-98 71-5 92 80v25l-46 33q-26-24-61-25-58-3-83 24-65-4-135 32Z" fill="#9a7b95" stroke="#735b76" strokeWidth="3.6" />
    <path d="M32 216q50-35 107-43 37-93 117-94 52-2 75 55" fill="none" stroke="#caa6b4" strokeWidth="5.5" opacity=".79" />
    <path d="M23 230q68-37 132-34 31-28 84-27 36 0 66 24v18q-32-25-67-24-44-1-77 25-64-2-138 36Z" fill="#e5c7ab" stroke="#7c647b" strokeWidth="2.6" />
    <path d="M36 229l6 11m14-20 7 12m15-18 7 11m18-17 7 11m16-15 6 11m16-15 7 12m16-21 6 11m15-21 5 13m14-20 4 13m17-16 1 13m19-13-1 13m20-10-3 12m19-3-5 13" fill="none" stroke="#8b7082" strokeWidth="3.8" />
    <circle cx="108" cy="275" r="40" fill="#a9c3ba" stroke="#78627d" strokeWidth="5" />
    <circle cx="108" cy="275" r="33" fill="#c7d5be" stroke="#f5dfc5" strokeWidth="2.4" />
    <circle cx="109" cy="274" r="23" fill="#7b697e" stroke="#5e566a" strokeWidth="1.8" />
    <circle cx="109" cy="274" r="8" fill="#deb082" /><circle cx="109" cy="274" r="2.1" fill="#786671" />
    <path d="M90 269q5-12 18-12m-16 21q2 8 11 11m-21-14 34-35" fill="none" stroke="#ebdfc8" strokeWidth="2.2" opacity=".56" />
    <path d="M194 348v-83q0-25 41-25 40 0 40 25v83Z" fill="#827485" stroke="#6a596e" strokeWidth="3" />
    <path d="M203 340v-77q0-16 32-16t32 16v77Z" fill="#b5c8bb" stroke="#725e73" strokeWidth="2" />
    <path d="M236 248v91m-30-31h58m-51-16 13-29m18 28 14-26" fill="none" stroke="#f4e4cc" strokeWidth="3" />
    <path d="M207 315h22v21h-22Zm34 0h22v21h-22Z" fill="#b69caa" stroke="#897588" strokeWidth="1.8" />
    <path d="M224 306h6m12 0h6" stroke="#a9866d" strokeWidth="3.5" />
    <path d="M191 345h86l11 12H181Z" fill="#c0a993" stroke="#9f847d" strokeWidth="2" />
    <path d="m314 226 43-15v73l-43 17Z" fill="#b7c8ba" stroke="#805f75" strokeWidth="3" />
    <path d="M336 221v71m-19-54 29-11m-28 41 30-23" stroke="#eaddc3" strokeWidth="2.5" opacity=".72" />
    <g transform="translate(251 129) scale(1.29)"><ShopMark shop="music-shop" /></g>
    <path d="M55 337h88l-5 14H59Z" fill="#ae8884" stroke="#8d7278" strokeWidth="2" />
    <path d="M64 336q10-16 25-6 10-23 24-8 19-8 25 14" fill="#98a982" />
  </>
}

const STOREFRONTS = {
  bakery: Bakery,
  'flower-shop': FlowerShop,
  'toy-shop': ToyShop,
  'post-office': PostOffice,
  'music-shop': MusicShop,
}

export const SHOP_DOOR_X: Record<CapyShopId, number> = {
  bakery: 265, 'flower-shop': 160, 'toy-shop': 89, 'post-office': 142, 'music-shop': 235,
}

export function ShopStorefront({ shop, x, y, scale }: { shop: CapyShopId; x: number; y: number; scale: number }) {
  const Front = STOREFRONTS[shop]
  return <g data-storefront={shop} transform={`translate(${x} ${y}) scale(${scale})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="184" cy="359" rx="183" ry="14" fill="#68745d" opacity=".2" />
    <Front />
  </g>
}
