import { useContext, useState } from 'react'
import type { ReactNode, Ref } from 'react'
import type { Sound } from '../game/audio'
import type { BallReaction } from '../game/livingBall'
import { mapCharacters } from '../game/model'
import type { CharacterId, Looks, PetId, Spot } from '../game/model'
import { DEFAULT_POSITIONS } from '../game/home'
import type { StoragePort } from '../game/storage'
import { findToyShopSecret, loadToyShopSecrets, toyShopBoxStyle } from '../game/toyShop'
import type { ToyShopBox } from '../game/toyShop'
import { TOY_TRAIN_CARS } from '../game/toyTrain'
import type { ToyTrainCar } from '../game/toyTrain'
import type { OutsideConditions } from '../game/weather'
import { CharacterRoster } from './CharacterRoster'
import { ROOM_LABELS } from './HouseholdHome'
import { Icon } from './Icon'
import { Modal } from './Modal'
import { RoomResidents } from './RoomResidents'
import { ToyShopRoomArt, ToyTrainSwitchArt } from './ToyShopArt'
import { ToyItemArt, ToySecretArt } from './PortableToyPlay'
import type { ToyItem } from './PortableToyPlay'
import { ToyShopFloor } from './ToyShopFloor'
import { ToyShopTrainCars } from './ToyShopTrainCars'
import { ToyShopSecrets } from './ToyShopSecrets'
import { PetRoster } from './PetRoster'
import { useTouchTap } from './useTouchTap'
import '../toy-shop.css'

type PlaySecret = 'jack' | 'curtain'
const TOY_SHOP_LABELS = { ...ROOM_LABELS, 'living-room': 'Toy Shop' }
const GUEST_SPOTS = [
  { x: .33, y: .94 }, { x: .64, y: .94 }, { x: .49, y: .85 }, { x: .20, y: .79 }, { x: .79, y: .79 },
] as const
const TOYS = [
  { id: 'teddy', label: 'Hug the teddy bear', box: [100, 166, 100, 94], message: 'The teddy is ready for a hug!', sound: 'giggle' },
  { id: 'duck', label: 'Squeak the rubber duck', box: [225, 181, 101, 82], message: 'A little squeaky quack!', sound: 'quack' },
  { id: 'robot', label: 'Switch the toy robot on or off', box: [104, 264, 110, 87], message: 'The robot lights up and marches in place.', sound: 'chime' },
  { id: 'rocket', label: 'Launch the toy rocket', box: [390, 275, 91, 94], message: 'Three, two, one… lift off!', sound: 'boing' },
  { id: 'plane', label: 'Swing the toy airplane', box: [476, 125, 106, 112], message: 'The airplane swoops!', sound: 'shake' },
] as const satisfies readonly { id: ToyItem; label: string; box: ToyShopBox; message: string; sound: Sound }[]

const SECRETS = {
  curtain: { label: 'Pull the theater cord', box: [1359, 291, 87, 119], reveal: 'A fox puppet takes the stage!', closed: 'The curtain falls.' },
  jack: { label: 'Wind the box crank', box: [94, 521, 133, 120], reveal: 'Surprise! The bunny springs out in a shower of confetti!', closed: 'The bunny tucks back into the box.' },
} as const satisfies Record<PlaySecret, { label: string; box: ToyShopBox; reveal: string; closed: string }>

function ToyButton({ label, box, kind, pressed, onPlay, children, portable = false }: {
  label: string; box: ToyShopBox; kind: string; pressed?: boolean; onPlay: () => void; children: ReactNode; portable?: boolean
}) {
  const tap = useTouchTap(onPlay, true)
  return <button type="button" className="toy-target" data-toy={kind} data-world-item={portable ? kind : undefined}
    data-world-label={portable ? kind === 'jack' ? 'Jack-in-the-box' : kind : undefined} aria-label={label} aria-pressed={pressed} title={label}
    style={toyShopBoxStyle(box)} {...tap}>
    {children}
  </button>
}

export function ToyShop({ headingRef, looks, traveler, outside, storage, onSound, active, fps, onPet }: {
  headingRef: Ref<HTMLHeadingElement>; looks: Looks; traveler: CharacterId; outside: OutsideConditions; storage: StoragePort
  onSound: (sound: Sound) => void
  active: boolean; fps: number; onPet: (pet: PetId) => void
}) {
  const [found, setFound] = useState(() => loadToyShopSecrets(storage))
  const [open, setOpen] = useState<PlaySecret[]>([])
  const [turns, setTurns] = useState(0)
  const [running, setRunning] = useState(false)
  const [cars, setCars] = useState<ToyTrainCar[]>([])
  const [robot, setRobot] = useState(false)
  const pets = useContext(PetRoster)
  const [guests, setGuests] = useState<CharacterId[]>(() => traveler !== 'pip' && pets.includes('pip') ? [traveler, 'pip'] : [traveler])
  const [selected, setSelected] = useState<CharacterId | null>(traveler)
  const [positions, setPositions] = useState<Partial<Record<CharacterId, Spot>>>({ pip: GUEST_SPOTS[1], [traveler]: GUEST_SPOTS[0] })
  const [roster, setRoster] = useState(false)
  const [ballReaction, setBallReaction] = useState<BallReaction | null>(null)
  const [plays, setPlays] = useState<Partial<Record<string, number>>>({})
  const [message, setMessage] = useState('')
  const playing = active && !roster
  const rosterTap = useTouchTap(() => setRoster(true), true)

  function moveFriend(id: CharacterId, position: Spot) {
    setPositions(previous => ({ ...previous, [id]: position }))
  }

  function bringFriend(id: CharacterId) {
    if (!guests.includes(id)) {
      const spot = GUEST_SPOTS.find(candidate => guests.every(guest => {
        const position = positions[guest]
        return !position || Math.hypot(position.x - candidate.x, position.y - candidate.y) > .13
      })) ?? DEFAULT_POSITIONS[id]
      setGuests([...guests, id])
      moveFriend(id, spot)
    }
    setSelected(id)
    setRoster(false)
  }

  function removeFriend(id: CharacterId) {
    const remaining = guests.filter(guest => guest !== id)
    setGuests(remaining)
    if (id === selected) setSelected(remaining[0] ?? null)
  }

  function reactToBall(reaction: BallReaction | null) {
    setBallReaction(reaction)
    if (reaction?.kind === 'catch' && !found.includes('catch')) {
      setFound(findToyShopSecret(storage, found, 'catch'))
    }
  }

  function animate(kind: string, line: string) {
    setPlays(previous => ({ ...previous, [kind]: (previous[kind] ?? 0) + 1 }))
    setMessage(line)
  }

  function toggleSecret(secret: PlaySecret) {
    const activity = SECRETS[secret]
    if (open.includes(secret)) {
      setOpen(previous => previous.filter(id => id !== secret))
      onSound('pop')
      animate(secret, activity.closed)
      return
    }
    setOpen(previous => [...previous, secret])
    setFound(findToyShopSecret(storage, found, secret))
    onSound(secret === 'jack' ? 'boing' : 'chime')
    animate(secret, activity.reveal)
  }

  function hitchCar(car: ToyTrainCar) {
    setCars(previous => previous.includes(car) ? previous : [...previous, car])
    const golden = car === 'caboose' && !found.includes('caboose')
    if (golden) setFound(findToyShopSecret(storage, found, 'caboose'))
    onSound(golden ? 'chime' : 'pop')
    const label = TOY_TRAIN_CARS.find(choice => choice.id === car)!.label
    setMessage(`${label} hitched to the train!`)
  }

  function windJack() {
    if (open.includes('jack')) {
      toggleSecret('jack')
      return
    }
    const next = (turns + 1) % 3
    setTurns(next)
    if (next === 0) toggleSecret('jack')
    else {
      onSound(next === 1 ? 'pop' : 'shake')
      animate('jack', next === 1 ? 'The spring winds up.' : 'The lid is rattling. One more turn!')
    }
  }

  function playToy(toy: typeof TOYS[number]) {
    let line: string = toy.message
    if (toy.id === 'robot') {
      setRobot(!robot)
      if (robot) line = 'The robot goes to sleep.'
    }
    onSound(toy.sound)
    animate(toy.id, line)
  }

  return <section className="world-visit toy-shop" data-shop="toy-shop" data-paused={!playing} aria-labelledby="visit-title">
    <div className="toy-shop-viewport room-view">
      <div className="toy-shop-floor">
        <ToyShopRoomArt outside={outside} running={running} cars={cars} curtainOpen={open.includes('curtain')} active={playing} fps={fps} />
        {TOYS.map(toy => <ToyButton key={toy.id} kind={toy.id} label={toy.label} box={toy.box} portable
          pressed={toy.id === 'robot' ? robot : undefined} onPlay={() => playToy(toy)}>
          <span key={plays[toy.id] ?? 0} className="toy-picture" data-playing={Boolean(plays[toy.id])}>
            <ToyItemArt toy={toy.id} step={toy.id === 'robot' ? Number(robot) : 0} played={Boolean(plays[toy.id])} />
          </span>
        </ToyButton>)}
        <ToyButton kind="train-switch" label={running ? 'Stop the toy train' : 'Start the toy train'} pressed={running}
          box={[1051, 390, 68, 53]} onPlay={() => {
            setRunning(!running)
            onSound('pop')
            setMessage(running ? 'The train slows to a stop.' : 'All aboard! The train is on its way.')
          }}>
          <span className="toy-picture"><ToyTrainSwitchArt running={running} /></span>
        </ToyButton>
        {(['jack', 'curtain'] as const).map(secret => {
          const activity = SECRETS[secret]
          return <ToyButton key={secret} kind={secret} label={activity.label} box={activity.box} portable={secret === 'jack'}
            pressed={open.includes(secret)} onPlay={() => secret === 'jack' ? windJack() : toggleSecret(secret)}>
            <span key={plays[secret] ?? 0} className="toy-picture" data-playing={Boolean(plays[secret])}>
              <ToySecretArt secret={secret} open={open.includes(secret)} turns={turns} />
            </span>
          </ToyButton>
        })}
        <RoomResidents active={selected} residents={guests} looks={looks} positions={positions} movable={playing}
          onSelect={setSelected} onMove={moveFriend} ballReaction={ballReaction} />
        <ToyShopFloor active={playing} fps={fps} friend={selected} onPose={reactToBall} onSound={onSound} onMessage={setMessage}
          onSpill={() => {
            setFound(findToyShopSecret(storage, found, 'blocks'))
            setMessage('Drag the blocks to build a tower.')
          }} />
        <ToyShopTrainCars attached={cars} onAttach={hitchCar} onHint={setMessage} />
        <ToyShopSecrets storage={storage} running={running && playing} caboose={cars.includes('caboose')} curtain={open.includes('curtain')}
          onPet={() => {
            onPet('pip')
            setGuests(previous => previous.includes('pip') ? previous : [...previous, 'pip'])
          }} onSound={onSound} onMessage={setMessage} />
      </div>
    </div>
    <h1 className="shop-title" id="visit-title" ref={headingRef} tabIndex={-1}>Toy Shop</h1>
    <button type="button" className="world-button character-select toy-shop-roster" aria-haspopup="dialog" {...rosterTap}>
      <Icon name="friends" size={22} /> <span>Character Select</span>
    </button>
    {message && <p className="scene-caption toy-shop-message" role="status">{message}</p>}
    {roster && <Modal title="Toy Shop friends" onClose={() => setRoster(false)}>
      <CharacterRoster room="living-room" roomLabels={TOY_SHOP_LABELS} active={selected} looks={looks}
        locations={mapCharacters(id => guests.includes(id) ? ['living-room'] : [])}
        onChoose={bringFriend} onRemove={removeFriend} />
    </Modal>}
  </section>
}
