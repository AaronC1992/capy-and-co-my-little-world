import { useState } from 'react'
import type { Sound } from '../game/audio'
import type { StoragePort } from '../game/storage'
import { SalonPlay } from './WorkshopPlay'
import { PlayDrawing } from './DiscoveryArt'
import type { PlayArt } from './DiscoveryArt'
import { useTouchTap } from './useTouchTap'

type Cover = 'reed' | 'lotus' | 'stone' | 'basket' | 'pot' | 'jar' | 'box' | 'picture' | 'fold'
type Surprise = readonly [id: string, label: string, x: number, y: number, cover: Cover, art: PlayArt, reveal: string, taps?: number]

const SURPRISES: Record<string, readonly Surprise[]> = {
  'little-library': [
    ['owl-bookmark', 'Unfold the library bookmark', 13, 51, 'fold', 'owl', 'An owl was printed on the bookmark.'],
    ['fairy-pocket', 'Peek inside the quiet reading pocket', 31, 40, 'fold', 'star', 'A star was tucked into the pocket.'],
    ['buried-bookplate', 'Turn over the bookplate', 70, 37, 'picture', 'heart', 'The bookplate has a little heart on the back.'],
    ['bunny-bookend', 'Knock on the bunny bookend', 85, 51, 'box', 'bunny', 'A tiny bunny peeked out behind the books.', 2],
    ['book-tin', 'Look inside the pencil tin', 67, 71, 'jar', 'leaf', 'Someone saved a leaf in the pencil tin.'],
  ],
  'pond-garden': [
    ['pond-acorn', 'Look inside the basket by the bank', 9, 83, 'basket', 'acorn-nut', 'The ducks hid an acorn in the basket.'],
    ['pond-leaf', 'Turn the floating leaf', 42, 62, 'lotus', 'leaf', 'A tiny leaf was stuck underneath.'],
    ['pond-chicks', 'Tap the reed bundle', 94, 59, 'reed', 'chicks', 'Three chicks peeked out through the reeds.', 2],
    ['pond-butterfly', 'Look behind the pond pot', 90, 81, 'pot', 'butterfly', 'A butterfly was napping behind the pot.'],
    ['pond-heart', 'Lift the flat stepping stone', 32, 86, 'stone', 'heart', 'A heart was drawn on the underside.'],
  ],
  'capy-cottage/living-room': [['mantel-bird', 'Turn the little mantel frame', 95, 31, 'picture', 'bird', 'A bird picture was tucked behind the frame.']],
  'capy-cottage/bedroom': [['pillow-star', 'Look inside the cloth pocket', 42, 79, 'fold', 'star', 'There is a star under the flap.']],
  'capy-cottage/kitchen': [['spice-acorn', 'Open the little spice jar', 70, 32, 'jar', 'acorn-nut', 'There is a polished acorn in the jar.']],
  'capy-cottage/bathroom': [['towel-heart', 'Lift the rolled facecloth', 73, 58, 'fold', 'heart', 'A little heart was stitched underneath.']],
  'capy-cottage/backyard': [['hedge-bunny', 'Rustle the garden basket', 88, 73, 'box', 'bunny', 'A bunny was napping in the basket.', 2]],
  'willow-cottage/living-room': [['greenhouse-butterfly', 'Look behind the terracotta pot', 79, 64, 'pot', 'butterfly', 'A butterfly was resting behind the pot.']],
  'willow-cottage/bedroom': [['loft-star', 'Turn the moon picture', 88, 45, 'picture', 'star', 'A bright little star is on the back.']],
  'willow-cottage/kitchen': [['craft-note', 'Unfold the scrap of paper', 82, 61, 'fold', 'note', 'A tiny tune was written inside.']],
  'willow-cottage/bathroom': [['tea-heart', 'Lift the tea tin lid', 45, 57, 'jar', 'heart', 'A heart-shaped tea cake was tucked inside.']],
  'willow-cottage/backyard': [['willow-bird', 'Tap the woven garden basket', 66, 77, 'basket', 'bird', 'A little bird was sitting in the basket.', 2]],
}

const SECRET_KEY = 'capy-and-co-my-little-world:surprises:v1'

function saveSurprise(storage: StoragePort, key: string) {
  try {
    const data: unknown = JSON.parse(storage.getItem(SECRET_KEY) ?? '[]')
    const found = Array.isArray(data) ? data.filter((item): item is string => typeof item === 'string') : []
    if (!found.includes(key)) storage.setItem(SECRET_KEY, JSON.stringify([...found, key]))
  } catch { /* Secrets can still be played during this visit. */ }
}

function SurpriseArt({ cover, art, open }: { cover: Cover; art: PlayArt; open: boolean }) {
  return <svg viewBox="-40 -66 80 87" aria-hidden="true" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy="13" rx="28" ry="6" fill="#796454" opacity=".19" />
    <g stroke="#967663">
      {cover === 'reed' && <g stroke="#61835c">
        <path d="M0 11Q-23-5-27-41Q-8-28 0 2Q9-25 29-33Q21 0 0 11Z" fill="#93b276" />
        <path d="M0 9-13-54M1 6 12-44M0 7V-34" fill="none" strokeWidth="3" />
        <path d="M-13-53l3 13m22-6-4 12" strokeWidth="9" stroke="#a67350" />
      </g>}
      {cover === 'lotus' && <g transform={open ? 'rotate(15)' : undefined}>
        <path d="M13 3 34 9Q8 20-21 11C-65-5 6-29 34-5Z" fill="#9cbd77" stroke="#71965f" />
        <path d="M11 3-23-4M-7 0l-6-8m12 10-12 6" stroke="#e2df95" fill="none"/>
      </g>}
      {cover === 'stone' && <>
        <path d="M-35 4Q-32-16-14-19Q25-28 34 5Q32 16-5 13Q-32 14-35 4Z" fill="#aca195" />
        <path d="M-29 0Q-8-33 28-3Q-8 10-29 0Z" fill="#d2c7b0" stroke="none"/>
        <path d="M-16-7q7-7 18-6" stroke="#fff0d8" fill="none" />
      </>}
      {cover === 'basket' && <>
        <path d="M-24-10C-23-55 23-55 24-10" strokeWidth="5" fill="none" />
        <path d="M-33-16h66l-9 28h-48Z" fill="#dca569" />
        <path d="M-25-6h50m-48 9h46" stroke="#ffe6b1" strokeWidth="5" strokeDasharray="6 3"/>
        <path d={open ? 'M-34-17 26-41' : 'M-33-17H33'} stroke="#b0764e" strokeWidth="9" />
        <path d="M-14-19h26v26L-6 1Z" fill="#e98b87"/>
        <path d="M-9-15 10-9M-3-16 6 0" stroke="#fff2d4"/>
      </>}
      {cover === 'pot' && <>
        <path d="M0-17Q-26-16-27-37q18 2 25 13 1-23 14-27 7 16-5 26l24-8q-6 19-31 16Z" fill="#91b585" stroke="#628963"/>
        <path d="M-25-21h50l-8 33h-34Z" fill="#ca8868" />
        <rect x="-29" y="-25" width="58" height="10" rx="4" fill="#ecb282"/>
        <path d="M-19-6q5 10 10 0t10 0 10 0 8 0" stroke="#fff0ca" fill="none"/>
      </>}
      {cover === 'jar' && <>
        <path d="M-15-29h30l11 14v17q0 10-10 10h-32Q-26 12-26 2v-17Z" fill="#a7b9a4" />
        <path d="M-20-13v14m7-21h26v22h-26Z" stroke="#eee1bd" fill="#d8cfab" />
        <rect x="-22" y={open ? -48 : -36} width="44" height="10" rx="4" fill="#bd9475" />
      </>}
      {cover === 'box' && <>
        <path d="M-29-15h58v28h-58Z" fill="#c79e87" /><path d="M-24-10h48V8h-48Z" fill="#e1b9a0" />
        <path d={open ? 'M-29-18 20-47 30-37-11-15Z' : 'm-32-17 9-12h48l8 12Z'} fill="#d4ada5" />
        <path d="M-6-3h12v7H-6Z" fill="#e4c382" />
      </>}
      {cover === 'picture' && <>
        <path d="M-23-31 0-49l23 18" fill="none" />
        <rect x="-26" y="-36" width="52" height="47" rx="5" fill={open ? '#efd9ae' : '#bf9b9c'} />
        <rect x="-21" y="-31" width="42" height="36" rx="4" fill={open ? '#f5e4bb' : '#ded0b5'} />
        {!open && <path d="M-19-2-8-17l8 9 8-15 11 21Z" fill="#a2b797" stroke="none" />}
      </>}
      {cover === 'fold' && <>
        <path d="M-28-20h56v32h-56Z" fill="#d0a6ad" />
        <path d={open ? 'm-28-20 28-21 28 21Z' : 'm-28-20 28 22 28-22Z'} fill="#edcbb9" />
        <path d="M-23 7 0-7 23 7" fill="none" stroke="#bd909a" />
      </>}
    </g>
    {open && <g className="surprise-reveal" transform={`translate(0 ${cover === 'picture' ? -13 : -26}) scale(.72)`}
      stroke="#846b64" strokeWidth="2"><PlayDrawing kind={art} /></g>}
  </svg>
}

function SecretProp({ secret, onDiscover }: { secret: Surprise; onDiscover: (id: string, message: string) => void }) {
  const [open, setOpen] = useState(false)
  const [taps, setTaps] = useState(0)
  const [id, label, x, y, cover, art, reveal, needed = 1] = secret
  const tap = useTouchTap(() => {
    if (open) { setOpen(false); setTaps(0); return }
    const next = taps + 1
    setTaps(next)
    if (next >= needed) { setOpen(true); onDiscover(id, reveal) }
  }, true)
  return <button type="button" className="world-surprise-prop" style={{ left: `${x}%`, top: `${y}%` }}
    data-world-item={`surprise-${id}`} data-world-label={label}
    data-surprise={id} data-revealed={open} aria-pressed={open} aria-label={label} {...tap}>
    <span className="world-surprise-art" key={taps}><SurpriseArt cover={cover} art={art} open={open} /></span>
  </button>
}

export function BuildingSurprises({ room, storage, onSound }: { room: string; storage: StoragePort; onSound: (sound: Sound) => void }) {
  const [message, setMessage] = useState('')
  if (room === 'salon') return <SalonPlay storage={storage} chime={() => onSound('chime')} pop={() => onSound('pop')} />
  const secrets = SURPRISES[room]
  if (!secrets) return null
  return <div className="world-surprises">
    {secrets.map(secret => <SecretProp key={secret[0]} secret={secret} onDiscover={(id, line) => {
      saveSurprise(storage, `${room}/${id}`)
      setMessage(line)
      onSound('chime')
    }} />)}
    {message && <p className="scene-caption world-surprise-message" role="status" key={message}>{message}</p>}
  </div>
}
