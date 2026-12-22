import { salonWashOffset } from '../game/shopLayout'
import { useEffect, useState } from 'react'
import type { StoragePort } from '../game/storage'
import { clue, endsWithTune, loadPrizes, prizes, savePrizes } from '../game/workshops'
import type { Workshop } from '../game/workshops'
import { Action, Blossom, BloomStem, Envelope, floristPetals, keyColors, Parcel, Perfume, petals, Planter, RecordDisc, Ribbon, Stamp, Star, TreasureStage } from './WorkshopArt'
import { PlayDrawing } from './DiscoveryArt'
import { WateringCanShape } from './YardWateringCan'

export function useDiscoveries(shop: Workshop, storage: StoragePort, chime: () => void) {
  const [found, setFound] = useState(() => loadPrizes(storage, shop))
  const [open, setOpen] = useState(false)
  const [message, say] = useState('')
  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => say(''), 3400)
    return () => window.clearTimeout(timer)
  }, [message])

  function reveal(index: number) {
    if (!found.includes(index)) {
      const next = [...found, index]
      savePrizes(storage, shop, next)
      setFound(next)
      chime()
    }
    setOpen(true)
    say(prizes[shop][index] + ' is here!')
  }
  function toggle() {
    if (found.length) setOpen(!open)
    else say({ 'flower-shop': 'Pick the three flowers in the picture, from left to right.',
      'post-office': 'Try these mailbox numbers in order.', 'music-shop': 'Play the colors on the piano.',
      salon: 'Mix the scents from left to right.' }[shop])
  }
  return { found, open, message, say, reveal, toggle }
}

type Game = ReturnType<typeof useDiscoveries> & {
  onPop: () => void
  onNotes: (notes: readonly number[], soft?: boolean) => void
}

function Stand({ x, y, width, color = '#ac7655' }: { x: number; y: number; width: number; color?: string }) {
  return <g transform={`translate(${x} ${y})`}>
    <rect y="12" width={width} height="18" rx="8" fill="#745141" opacity=".26" stroke="none" />
    <rect width={width} height="21" rx="6" fill={color} />
    <path d={`M7 5h${width-15}m-44 9h23M29 14h42`} stroke="#f7d7ab" opacity=".69" />
  </g>
}

function Startle({ kind }: { kind: 'butterfly' | 'bird' | 'chicks' }) {
  return <g className="wing-visitor" strokeWidth="2.2"><PlayDrawing kind={kind} /></g>
}

const flowers = ['Rose daisy','Golden sunflower','Lilac violet','Cream cosmos','Mint blossom','Peach poppy']

export function Florist({ onPop, onNotes, reveal, say }: Game) {
  const [bouquet, setBouquet] = useState<number[]>([])
  const [ribbon, setRibbon] = useState(0)
  const [wraps, setWraps] = useState(0)
  const [seed, setSeed] = useState(0)
  const [growth, setGrowth] = useState(0)
  const [sunny, setSunny] = useState(true)
  const [water, setWater] = useState(0)
  const [visit, setVisit] = useState(0)
  const [cut, setCut] = useState<{ flowers: number[]; ribbon: number }>()
  function pick(i: number) {
    const next = [...bouquet.slice(-4), i]
    setBouquet(next)
    onPop()
    if (endsWithTune(next, clue['flower-shop'])) reveal(0)
    else say(next.length === 1 ? 'Pick more blooms or tie a bow.' : 'Tap the ribbon to wrap your flowers.')
  }
  function wrap() {
    if (!bouquet.length) { say('Choose a few flowers first.'); return }
    setCut({ flowers: bouquet, ribbon })
    setWraps(wraps + 1)
    setBouquet([])
    onNotes([392,523,659], true)
    if (new Set(bouquet).size === 5) reveal(1)
    else say('A fresh bouquet! Take it to a friend.')
  }
  function pour() {
    setWater(water+1)
    setGrowth(Math.min(3, growth+1))
    onNotes([740,660,588], true)
    if (growth >= 2 && !sunny && seed === 2) reveal(4)
    else if (growth >= 2 && seed === 0 && sunny) reveal(3)
    else say(growth >= 2 ? 'A butterfly has come to visit!' : 'A little more water…')
  }
  return <>
    <g strokeWidth="3" stroke="#49332F">
      <ellipse cx="232" cy="588" rx="202" ry="14" fill="#49332F" opacity=".16" stroke="none" />
      <path d="M63 589V257q0-11 11-11h331q11 0 11 11v332h-26V275H88v314Z" fill="#21746c" />
      <rect x="64" y="342" width="345" height="160" rx="15" fill="#b0e2c0" />
      <rect x="47" y="494" width="383" height="90" rx="18" fill="#268D83" />
      <rect x="60" y="524" width="356" height="50" rx="14" fill="#196961" stroke="#69c6ab" />
      {[337,494].map(y => <Stand key={y} x={32} y={y} width={402} color="#ffbc71" />)}
      {flowers.map((label,i) => <Action key={label} x={108+i%3*128} y={i<3?276:432} width={116} height={136}
        label={label} item={'stem-'+i} act={() => pick(i)}>
        <Planter kind={i} pot={['#ff885e','#ffd05a','#5acfb7'][i%3]} />
      </Action>)}
      {[0,1,2,3,4].map(i => <g key={i} transform={`translate(${97+i*70} 550)`}><Blossom florist kind={i} size={.52} /></g>)}
      <g transform="translate(541 413)">
        <ellipse cy="28" rx="72" ry="12" fill="#8a5c46" opacity=".2" stroke="none" />
        {bouquet.map((kind,i) => <g className="bud-in" key={i+'-'+kind}>
          <g transform={`rotate(${(i-(bouquet.length-1)/2)*22}) translate(0 -47) scale(.72)`}><BloomStem kind={kind} /></g>
        </g>)}
        <Action x={0} y={-1} width={111} height={75} label="Empty bouquet" act={() => { setBouquet([]); onPop() }}>
          <path d="M-35-29h70l-6 58q-29 7-58 0Z" fill="#47baa0" />
          <path d="M-38-30h76v10h-76ZM-28 17h56" fill="#e4ffe3" />
          <g transform="scale(.68)"><Ribbon color={floristPetals[ribbon]} /></g>
        </Action>
      </g>
      {[0,1,2].map(i => <Action key={i} x={649+i*71} y={407} width={69} height={76} label={['Pink','Yellow','Purple'][i]+' ribbon'}
        pressed={ribbon===i} act={() => { setRibbon(i); onPop() }}>
        <rect x="-24" y="-22" width="48" height="51" fill={floristPetals[i]} />
        <path d="M-15-19v46m10-46v46M7-19v46" stroke="#ffeddd" opacity=".55" />
        {[-24,27].map(y=><rect key={y} x="-29" y={y} width="58" height="9" rx="4" fill="#dfb27b" />)}
        <ellipse cy="-24" rx="28" ry="8" fill="#fbe0b1" /><ellipse cy="-24" rx="6" ry="3" fill="#875c46" />
      </Action>)}
      <Action x={857} y={397} width={92} height={92} label="Wrap the bouquet" act={wrap}>
        <g transform="rotate(-12) scale(1.25)"><Ribbon color={floristPetals[ribbon]} /></g>
      </Action>
      {cut && <Action x={981} y={397} width={111} height={121} label="Ribbon bouquet" grab item={'bouquet-'+wraps}>
        <g className="bud-in" key={wraps}>
          {cut.flowers.map((kind,i) => <g key={i} transform={`rotate(${(i-(cut.flowers.length-1)/2)*24}) translate(0 -27) scale(.6)`}><BloomStem kind={kind} /></g>)}
          <path d="M-37-9 12 54 38-7-4 4Z" fill="#fff0c8" /><path d="M-37-9 10 21 38-7" fill="#f3c68b" />
          <g transform="translate(5 19) scale(.67)"><Ribbon color={floristPetals[cut.ribbon]} /></g>
        </g>
      </Action>}
      <g transform="translate(660 0)">
      <ellipse cx="1285" cy="572" rx="191" ry="12" fill="#49332F" opacity=".17" stroke="none" />
      <rect x="1107" y="445" width="359" height="126" rx="19" fill="#268D83" />
      <rect x="1122" y="469" width="330" height="86" rx="13" fill="#18665f" stroke="#83d4ab" />
      <path d="M1167 528q94-54 115-8 52-40 125 6" stroke="#77c5a7" fill="none" strokeWidth="5" />
      {[-1,0,1].map(i=><g key={i} transform={`translate(${1286+i*90} 510)`}><Blossom florist kind={i+1} size={.67}/></g>)}
      <Stand x={1084} y={439} width={401} color="#ffbc71" />
      </g>
      {[0,1,2].map(i => <Action key={i} x={1244+i*135} y={356} width={91} height={83} label={['Pond seeds','Butterfly seeds','Moon seeds'][i]}
        pressed={seed===i} act={() => { setSeed(i); setGrowth(0); onPop(); say('Water the new seed.') }}>
        <rect x="-33" y="-39" width="66" height="78" rx="8" fill={['#c4d985','#edb194','#bab0dc'][i]} />
        <path d="M-30-27h60m-60 53h60" stroke="#ffedc3" strokeDasharray="4 5" />
        {i===2 ? <path d="M2-20a21 21 0 1 0 15 31Q-4 8 2-20Z" fill="#ffec99" /> :
          <g transform="scale(.8)"><PlayDrawing kind={i===0?'frog':'butterfly'} /></g>}
      </Action>)}
      <Action x={1829} y={398} width={141} height={140} label="Water the planter" act={pour}>
        <g transform="translate(62 -37) scale(-1.7 1.7)"><g key={water} className={water?'can-tip':''}><WateringCanShape /></g></g>
        {water>0 && <g key={water} className="water-drops" fill="#91cde0" stroke="#629ca4">
          {[0,1,2,3].map(i=><circle key={i} cx={73+i*8} cy={-14+i%2*15} r="5" />)}
        </g>}
      </Action>
      <Action x={2023} y={364} width={148} height={144} label="Harvest the flower" act={()=>{
        if (growth===3) { pick(seed+1); setGrowth(0) } else say('Give the pot a drink.')
      }}>
        <g key={growth} className="bud-in"><g transform="scale(1.3)"><Planter kind={seed+1} growth={growth} /></g></g>
      </Action>
      <Action x={1857} y={217} width={101} height={94} label="Turn the sun catcher" pressed={sunny} act={() => {setSunny(!sunny); onNotes([988],true)}}>
        <path d="M0-43v-59" stroke="#ad8f5e" />
        <circle r="42" fill={sunny?'#ffd581':'#756993'} stroke="#b88b5e" />
        {sunny?<Star scale={1.46} color="#fff6be" />:<path d="M0-27a27 27 0 1 0 23 40Q-5 12 0-27Z" fill="#fff2c9" />}
      </Action>
      {growth===3 && <Action x={2027} y={215} width={122} height={94} label="Greet the butterfly" act={() => {
        setVisit(visit+1); onNotes([988,1175],true)
        if (seed===1) reveal(2)
        else say('It loves the butterfly seeds.')
      }}><g key={visit} transform="scale(1.7)"><Startle kind="butterfly" /></g></Action>}
    </g>
  </>
}

const letterColors = ['#fae1c7','#f9bfc4','#c3e1e1','#f6cd98','#d4c7e3','#f9eac4']
function MailBox({ sent }: { sent: number }) {
  return <g>
    <path d="M-73 96V-39q0-65 73-65t73 65V96Z" fill="#c66c60" />
    <path d="M-62-35q0-54 60-56M-62-12v88" fill="none" stroke="#eda78b" strokeWidth="7" />
    <rect x="-56" y="-37" width="112" height="25" rx="9" fill="#634244" stroke="#dcac7b" strokeWidth="5" />
    <rect x="-55" y="8" width="110" height="68" rx="10" fill="#efe1c4" />
    <g transform="translate(0 42) scale(.75)"><Envelope color="#faf0d7" /></g>
    <Star y={-68} />
    {sent>0 && <g key={sent} className="post-sent"><Envelope color="#f7ead2" stamp={2} /></g>}
  </g>
}

export function PostOffice({ onPop, onNotes, reveal, say }: Game) {
  const [drawer, setDrawer] = useState<number[]>([])
  const [stamp, setStamp] = useState<number>()
  const [sent, setSent] = useState<number[]>([])
  const [weight, setWeight] = useState(0)
  const [flight, setFlight] = useState(0)
  const [returnMail, setReturnMail] = useState(false)
  const selected = drawer.at(-1) ?? 0
  function sort(i: number) {
    const next = [...drawer.slice(-2),i]
    setDrawer(next)
    onPop()
    if (endsWithTune(next, clue['post-office'])) reveal(0)
    else say('Pick a stamp for the letter.')
  }
  function post() {
    if (stamp === undefined) {say('Pick a stamp first.'); return}
    const mail = [...sent, stamp]
    setSent(mail)
    setStamp(undefined)
    setReturnMail(true)
    onNotes([523,784,1047], true)
    if (new Set(mail).size === 3) reveal(4)
    else if (stamp === 2 && selected === 2) reveal(1)
    else say('Special delivery! A parcel came back.')
  }
  return <>
    <rect x="55" y="176" width="370" height="399" rx="24" fill="#9c6d54" />
    <rect x="67" y="187" width="346" height="374" rx="16" fill="#674b44" />
    {letterColors.map((color,i) => <Action key={i} x={157+i%2*165} y={250+Math.floor(i/2)*122} width={154} height={112}
      label={'Open mailbox '+(i+1)} pressed={drawer.at(-1)===i} act={() => sort(i)}>
      <rect x="-77" y="-52" width="154" height="107" fill="#825e4c" rx="7" />
      <g transform={`translate(0 ${drawer.at(-1)===i?-18:-4}) rotate(${i%2?4:-5})`}><Envelope color={color} stamp={i%3} /></g>
      <g transform={`translate(0 ${drawer.at(-1)===i?15:0})`}>
        <rect x="-73" y="1" width="146" height="52" rx="5" fill="#cc9471" />
        <path d="M-68 7h136m-133 38h32" stroke="#f4d6a8" />
        <rect x="-29" y="6" width="58" height="42" rx="8" fill="#fee2a5" />
        <text fill="#755245" stroke="none" fontSize="34" y="39" fontFamily="Georgia" fontWeight="bold" textAnchor="middle">{i+1}</text>
      </g>
    </Action>)}
    <Stand x={42} y={566} width={399} />
    {[0,1,2].map(i=><Action key={i} x={514+i*83} y={408} width={77} height={84} label={['Leaf stamp','Star stamp','Bird stamp'][i]}
      pressed={stamp===i} act={() => {setStamp(i); onPop(); say('Slide your letter into the red mailbox.') }}>
      <g transform={`scale(${stamp===i ? 1.24 : 1})`}><Stamp index={i} /></g>
    </Action>)}
    <Action x={802} y={412} width={139} height={86} label="Post letter" act={post} item="envelope">
      <g key={sent.length+'-'+stamp+'-'+selected} className="mail-stamp"><g transform="rotate(-6) scale(1.2)"><Envelope color={letterColors[selected]} stamp={stamp} /></g></g>
    </Action>
    <Action x={969} y={412} width={103} height={77} label="Ring the parcel bell" act={() => {
      onNotes([1175,988],true)
      if (weight===2) reveal(2)
      else say('Two packages balance the brass dial.')
    }}>
      <path d="M-39 21q-2-37 39-37t39 37Z" fill="#efba72" />
      <path d="M-23 5q3-10 18-12" fill="none" stroke="#ffefbb" strokeWidth="5" />
      <rect x="-47" y="22" width="94" height="13" rx="5" fill="#826255" />
      <path d="M0-17v-10m-9-1H9" strokeWidth="7" />
    </Action>
    <Action x={2019} y={462} width={164} height={227} label="Send through the red mailbox" act={post}><MailBox sent={sent.length} /></Action>
    <Action x={1281} y={486} width={192} height={187} label="Weigh the packages" act={() => {setWeight((weight+1)%4); onPop()}}>
      <path d="M-69 83-40-34h80L69 83Z" fill="#79a69d" /><rect x="-80" y="73" width="160" height="17" rx="8" fill="#669087" />
      <circle cy="14" r="51" fill="#ebbd7b" /><circle cy="14" r="42" fill="#fff1cc" />
      {Array.from({length:9},(_,i)=><path key={i} transform={`rotate(${i*30-120} 0 14)`} d="M0-24v7" />)}
      <path d="M0 14V-17" transform={`rotate(${weight*56-112} 0 14)`} stroke="#be6052" strokeWidth="5" />
      <circle cy="14" r="6" fill="#916a57" />
      <path d="M-91-63H91L69-39H-69Z" fill="#e2af70" />
      {Array.from({length:weight},(_,i)=><g key={i} transform={`translate(${(i%2-.5)*71} ${-90-Math.floor(i/2)*55}) scale(.7)`}><Parcel index={i} /></g>)}
    </Action>
    <Action x={1862} y={207} width={207} height={120} label="Launch the mail plane" act={()=>{
      setFlight(flight+1); onNotes([392,494,659,784],true)
      if (sent.includes(2)) reveal(3)
      else say('The pilot is waiting for a bird stamp.')
    }}>
      <g key={flight} className={flight?'airmail-flight':''}>
        <path d="M-100-9q47-34 129-9l35-28h24L75 4Q7 49-82 20Z" fill="#df8b72" />
        <path d="M-70 2H59L39 17H-42" fill="#f8de99" />
        <path d="M-18 2 35 49h-37L-46 3ZM-5-19l24-24h-30l-24 19" fill="#89a8bf" />
        <path d="M-92-31v64" strokeWidth="7" /><circle cx="-92" r="8" fill="#e4be71" />
        <g transform="translate(36 -3) scale(.32)"><Envelope color="#fff1d6" /></g>
      </g>
    </Action>
    {returnMail && <Action key={sent.length} x={1025} y={658} width={115} height={102} label="Special delivery" item={'reply-'+sent.length} grab>
      <g className="bud-in"><Parcel index={sent.at(-1)!} /></g>
    </Action>}
  </>
}

const pitches = [262,294,330,349,392,440,494,523]
const songs = [[0,2,4,2,0,4,7],[4,4,3,2,1,0,1,4],[5,3,2,0,5,4,2,1]]
function Guitar({ color }: { color: string }) {
  return <g>
    <path d="M-13-107Q-25-140 0-146q25 6 13 39l-6 3v90H-7v-90Z" fill="#a97156" />
    {[-130,-117].map(y=><path key={y} d={`M-22 ${y}h44`} strokeWidth="5" stroke="#e0b069" />)}
    <path d="M0-39Q-47-36-38 3q10 21-7 32-26 23-14 56Q-48 124 0 124t59-33q12-33-14-56Q28 24 38 3 47-36 0-39Z" fill={color} />
    <path d="M-27-19q-9 10-2 25m-16 44q-19 48 30 60" stroke="#ffe1ae" strokeWidth="6" fill="none" />
    <circle cy="25" r="26" fill="#efc788" /><circle cy="25" r="20" fill="#643f41" />
    <path d="M-17 77h34" strokeWidth="12" />
    {[-6,-2,2,6].map(x=><path key={x} d={`M${x}-112V77`} stroke="#fbeaca" strokeWidth="1.5" />)}
    <Star y={97} scale={.52} color="#f8dda3" />
  </g>
}

function Drum({ color }: { color: string }) {
  return <g>
    <path d="M-57 17l-12 47M57 17l12 47" strokeWidth="7" />
    <path d="M-63-22h126v58q-63 27-126 0Z" fill={color} />
    <path d="M-59-8-41 36-20 0 0 42 21 0 40 36 59-7" stroke="#f4d194" fill="none" strokeWidth="5" />
    <ellipse cy="-24" rx="66" ry="25" fill="#f7dcae" /><ellipse cy="-25" rx="56" ry="17" fill="#fff0d6" />
    <path d="m-18-25-30-38m64 38 33-38" stroke="#845340" strokeWidth="7" />
    <path d="m-18-25-30-38m64 38 33-38" stroke="#e5a971" strokeWidth="3" />
  </g>
}

export function MusicStudio({ onNotes, onPop, say, reveal }: Game) {
  const [keys, setKeys] = useState<number[]>([])
  const [recording, setRecording] = useState(false)
  const [tape, setTape] = useState<number[]>([])
  const [disc, setDisc] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [played, setPlayed] = useState<number[]>([])
  const [strings, setStrings] = useState<number[]>([])
  const [drums, setDrums] = useState<number[]>([])
  const [beat, setBeat] = useState(0)
  const [flash, setFlash] = useState(-1)
  const [playback, setPlayback] = useState<number[]>([])
  useEffect(() => {
    if (!playback.length) return
    const timers = playback.map((n,i) => window.setTimeout(() => setFlash(n), i*130))
    timers.push(window.setTimeout(() => { setFlash(-1); setPlaying(false) }, playback.length*130+220))
    return () => timers.forEach(t => window.clearTimeout(t))
  }, [playback])

  function key(n: number) {
    onNotes([pitches[n]])
    const tune = [...keys.slice(-3), n]
    setKeys(tune)
    if (recording) setTape(previous => [...previous.slice(-15),n])
    if (endsWithTune(tune,clue['music-shop'])) reveal(0)
    setBeat(beat+1)
  }
  function play(tune: number[]) {
    setRecording(false)
    setPlayback([...tune])
    onNotes(tune.map(n => pitches[n]))
  }
  return <>
    {[0,1].map(i => <Action key={i} x={217+i*141} y={311} width={144} height={284}
      label={i?'Strum the blue guitar':'Strum the amber guitar'} item={'guitar-'+i} act={()=>{
        const next = [...strings.slice(-2), i]
        setStrings(next)
        onNotes(i ? [294,370,440,587] : [262,330,392,523])
        if (endsWithTune(next,[0,1,0])) reveal(1)
        else say('Try amber, blue, amber.')
      }}>
      <g key={strings.length+'-'+strings.join()} className={strings.at(-1)===i?'guitar-strum':''}>
        <g transform={`rotate(${i?9:-9})`}><Guitar color={i?'#7cadbf':'#d99258'} /></g>
      </g>
    </Action>)}
    {[0,1,2].map(i => <Action key={i} x={150+125*i} y={531+(i===1?19:0)} width={120} height={129}
      label={['Bass drum','Snare drum','High drum'][i]} item={'drum-'+i} act={()=>{
        const next = [...drums.slice(-3),i]
        setDrums(next)
        setBeat(beat+1)
        onNotes([131+i*65])
        if (endsWithTune(next,[0,0,1,2])) reveal(2)
        else say('Two low beats, middle, high!')
      }}>
      <g key={beat} className={drums.at(-1)===i?'drum-hit':''}><g transform="scale(.9)"><Drum color={['#b66b73','#8e9cc2','#8bb4a0'][i]} /></g></g>
    </Action>)}
    <rect x="446" y="332" width="628" height="125" rx="21" fill="#503c52" />
    {keyColors.map((color,i) => <Action key={i} x={504+73*i} y={397} width={72} height={107}
      label={'Piano '+['C','D','E','F','G','A','B','high C'][i]} act={()=>key(i)}>
      <g key={beat} className={keys.at(-1)===i || flash===i?'piano-tap':''}>
        <rect x="-33" y="-52" width="66" height="103" rx="9" fill={color} />
        <rect x="-33" y="-52" width="66" height="93" rx="9" fill={flash===i ? '#ffcc72' : '#fff2d8'} />
        <circle cy="12" r="17" fill={color} />
        <path d="M-24-40v52" stroke="white" strokeWidth="5" />
      </g>
    </Action>)}
    {[0,1,3,4,5].map(i=><Action key={i} x={540+i*73} y={366} width={32} height={60} label={'Sharp '+(i+1)}
      act={()=>onNotes([pitches[i]*1.05946])}>
      <rect x="-15" y="-27" width="30" height="52" rx="5" fill="#564353" /><path d="M-6-21v28" stroke="#998698" />
    </Action>)}
    <g transform="translate(642 0)">
    <rect x="1091" y="216" width="278" height="338" rx="14" fill="#915d60" />
    <rect x="1104" y="228" width="252" height="282" rx="11" fill="#674552" />
    <Stand x={1079} y={326} width={305} color="#ce916d" />
    {[0,1,2].map(i => <Action key={i} x={1144+i*85} y={279} width={85} height={93} label={'Choose record '+(i+1)}
      item={'album-'+i} pressed={disc===i} act={() => {setDisc(i); onPop(); say('Tap the record player.') }}>
      <rect x="-40" y="-41" width="80" height="84" rx="4" fill={keyColors[i+2]} />
      <g transform="scale(.74)"><RecordDisc color={keyColors[i]} /></g>
    </Action>)}
    <Action x={1230} y={431} width={237} height={162} label="Play the record" act={()=>{
      const next = [...new Set([...played,disc])]
      setPlayed(next)
      setPlaying(true)
      play(songs[disc])
      if (next.length===3) reveal(3)
    }}>
      <rect x="-116" y="-79" width="232" height="159" rx="13" fill="#efba86" />
      <g transform="translate(-21 0) scale(1.55)"><g className={playing?'disc-playing':''}><RecordDisc color={keyColors[disc]} /></g></g>
      <path d="M90-51 72 18 28 43" strokeWidth="12" stroke="#79575a" fill="none" />
      <path d="M90-51 72 18 28 43" strokeWidth="6" stroke="#f4dec0" fill="none" />
      <circle cx="90" cy="-51" r="14" fill="#987580" /><circle cx="90" cy="51" r="10" fill={playing?'#b7e59c':'#d48c72'} />
    </Action>
    </g>
    <Action x={558} y={530} width={98} height={78} label={recording?'Stop recording':'Record a tune'} pressed={recording} act={()=>{
      if (!recording) setTape([])
      setRecording(!recording)
      onPop()
      say(recording ? 'Play it back with the triangle.' : 'Play up to sixteen piano notes.')
    }}>
      <circle r="35" fill="#f5d7a2" /><circle r="23" fill={recording?'#ff5142':'#b95b63'} />
      {recording && <rect x="-10" y="-10" width="20" height="20" fill="#fff2cf" />}
    </Action>
    <Action x={976} y={530} width={98} height={78} label="Play my tune" act={()=>{
      if (!tape.length) { say('Tap the red circle to record.');return }
      play(tape)
      if (tape.length>=6) reveal(4)
      else say('Can you record six notes?')
    }}>
      <circle r="35" fill="#f5d7a2" /><path d="M-11-20 22 0-11 20Z" fill="#71ab97" />
    </Action>
    <g transform="translate(760 519)">
      <rect x="-119" y="-24" width="238" height="47" rx="12" fill="#49384b" />
      {tape.map((n,i)=><rect key={i} x={-107+i*13.5} y={12-n*3-7} width="10" height={n*3+7} rx="3" fill={keyColors[n]} />)}
    </g>
  </>
}

export function SalonPlay({ storage, chime, pop }: { storage: StoragePort; chime: () => void; pop: () => void }) {
  const { found, open, message, say, reveal, toggle } = useDiscoveries('salon', storage, chime)
  const [mix, setMix] = useState<number[]>([])
  const [spray, setSpray] = useState(0)
  const [lights, setLights] = useState<number[]>([])
  const [taps, setTaps] = useState(0)
  const [bow, setBow] = useState(0)
  const [tied, setTied] = useState(false)
  const [bubbles, setBubbles] = useState<number[]>([])
  const [drawers, setDrawers] = useState<number[]>([])
  const [perfume, setPerfume] = useState<number>()
  return <div className="salon-play shelf-stock">
    <svg className="workshop-art" viewBox="0 0 1900 520" stroke="#855f67" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(510 210) scale(.615)"><TreasureStage shop="salon" found={found} open={open} toggle={toggle} /></g>
      {[-1,1].map(s=><g key={s} transform={`translate(510 0) scale(${s} 1)`}>
        <path d="M162 131Q106 174 161 224L143 290H193L185 123Z" fill="#bd788d" />
        <path d="M168 139Q142 166 171 212L163 276" fill="none" stroke="#e5a3b2" strokeWidth="6" />
        <path d="M154 222h35" stroke="#eec087" strokeWidth="7" />
      </g>)}
      <g transform="translate(507 408)">
        <ellipse cy="37" rx="155" ry="11" fill="#835568" opacity=".19" stroke="none" />
        <path d="M-118-39h236l-15 68H-100Z" fill="#dfac85" />
        <path d="M-110-28h221m-207 48H96" stroke="#fbe1b6" />
        <rect x="-138" y="-54" width="276" height="19" rx="8" fill="#ffe0b4" />
        <g transform="translate(0 -3) scale(.64)"><Ribbon /></g>
      </g>
      {['Rose','Mint','Honey'].map((name,i) => <Action key={name} x={404+i*62} y={330} width={56} height={63}
        label={name+' perfume'} item={'scent-'+i} act={()=>{
          const next = [...mix.slice(-2),i]
          setMix(next); pop()
          if (endsWithTune(next,clue.salon)) reveal(0)
          else say('Scent added. Try the atomizer!')
        }}>
        <g transform="translate(0 5) scale(.56)"><Perfume index={i} /></g>
      </Action>)}
      <Action x={598} y={324} width={69} height={75} label="Spritz the blend" act={()=>{
        setSpray(spray+1)
        setPerfume(mix.at(-1) ?? 0)
        pop()
        if (mix.length===3 && mix.every(n=>n===2)) reveal(3)
        else say('Honey, honey, honey… a sweet recipe!')
      }}>
        <circle cy="12" r="24" fill={['#ec99ae','#8bbdaf','#eabd68'][mix.at(-1)??0]} />
        <path d="M-8-11v-13h16v13ZM-8-18h-21v-6h21" fill="#d6a163" />
        <path d="M8-19Q43-28 28 5" fill="none" /><ellipse cx="27" cy="9" rx="9" ry="13" fill="#e0ad78" />
        <path d="M-14 12q0 9 6 11" fill="none" stroke="#fff1d3" strokeWidth="4" />
        {spray>0 && <g className="scent-mist" key={spray}>{[0,1,2,3].map(i=><Star key={i} x={-42-i*15} y={-24-i%2*12} scale={.32} color="#fff5c2" />)}</g>}
      </Action>
      {perfume !== undefined && <Action x={533} y={406} width={44} height={49} label="Pocket perfume" item="pocket-perfume" grab>
        <g transform="scale(.42)"><Perfume index={perfume} /></g>
      </Action>}
      <g transform={`translate(${salonWashOffset} 0)`}>
      {[0,1,2].map(i=><Action key={i} x={1322+i*49} y={141} width={44} height={55} label={'Vanity lantern '+(i+1)}
        pressed={lights.includes(i)} act={()=>{
          const next = lights.includes(i) ? lights.filter(n=>n!==i) : [...lights,i]
          setLights(next); pop()
          if (next.length===3) reveal(4)
        }}>
        <path d="M0-18v-37" stroke="#ba825e" />
        <circle r="19" fill={lights.includes(i)?'#fff7b8':'#bd91aa'} />
        <Star scale={.62} color={lights.includes(i)?'#e6ab67':'#ffded6'} />
      </Action>)}
      <Action x={1372} y={267} width={163} height={49} label="Run the bubble basin" act={()=>{
        setTaps(taps+1); setBubbles([1,2,3]); pop()
      }}>
        <path d="M-67 8Q-66-7-49-1q5-19 25-8Q-12-27 2-10q20-6 24 11Q44-6 54 7Z" fill="#f7f5eb" stroke="#92adba" />
        <path d="M-47 10q19 3 45 0" fill="none" stroke="#b9ddea" />
      </Action>
      {bubbles.map((n,i) => <Action key={taps+'-'+n} x={1266+n*52} y={194+i%2*9} width={50} height={60} label={'Pop bubble '+n}
        act={() => {setBubbles(bubbles.filter(v=>v!==n));pop();if (bubbles.length===1) reveal(2)}}>
        <g className="soap-float">
          <circle r="22" fill="#c6e9ef" fillOpacity=".85" stroke="#81afb9" />
          <path d="M-14-4q0-9 11-11m6 29q10-1 12-10" stroke="#fffbee" fill="none" strokeWidth="4" />
        </g>
      </Action>)}
      </g>
      {[0,1,2,3].map(i=><Action key={i} x={794+i*127} y={347} width={99} height={67} label={'Open velvet drawer '+(i+1)} act={()=>{
        const next = [...drawers.slice(-2), i]
        setDrawers(next);pop()
        if (endsWithTune(next,[3,1,2])) reveal(1)
        else say('Follow the bows with one, two, then three pearls.')
      }}>
        <rect x="-48" y="-30" width="96" height="61" rx="8" fill={drawers.at(-1)===i?'#805563':'#c793a8'} />
        <g transform={`translate(0 ${drawers.at(-1)===i?14:0})`}>
          <rect x="-47" y="-22" width="94" height="51" rx="7" fill="#d69bac" />
          <g transform="translate(0 -8) scale(.67)"><Ribbon color="#f4c88d" /></g>
          {Array.from({length:[4,2,3,1][i]},(_,j)=><circle key={j} cx={(j-([4,2,3,1][i]-1)/2)*13} cy="17" r="4.5" fill="#fff7d9" />)}
        </g>
      </Action>)}
      <Action x={174} y={347} width={183} height={46} label="Choose a velvet bow" act={() => {setBow((bow+1)%6); setTied(true); pop()}}>
        <rect x="-85" y="-18" width="170" height="38" rx="5" fill="#744c60" />
        {petals.map((color,i)=><g key={color} transform={`translate(${i*27-68} 0) scale(.36)`}><Ribbon color={color} /></g>)}
      </Action>
      {tied && <Action x={173} y={397} width={63} height={48} label="Velvet hair bow" item={'bow-'+bow} grab>
        <g transform="scale(.76)"><Ribbon color={petals[bow]} /></g>
      </Action>}
    </svg>
    {message && <p role="status" className="scene-caption salon-hint">{message}</p>}
  </div>
}
