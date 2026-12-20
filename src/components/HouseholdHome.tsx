import { ROOMS, SNACK_LABELS } from '../game/home'
import { servingName } from '../game/kitchen'
import type { HomeRoomId, HomeState, RoomId } from '../game/home'
import { CHARACTERS } from '../game/model'
import type { CharacterId } from '../game/model'
import { RoomTabArt } from './RoomTabArt'
import { useTouchTap } from './useTouchTap'

export const ROOM_LABELS: Record<RoomId, string> = {
  'living-room': 'Living room',
  bathroom: 'Bathroom',
  bedroom: 'Bedroom',
  kitchen: 'Kitchen',
  backyard: 'Backyard',
  salon: 'Salon',
}

export function RoomNavigation({ room, onRoom, rooms }: {
  room: HomeRoomId; onRoom: (room: RoomId) => void; rooms?: Record<HomeRoomId, { label: string }>
}) {
  return <nav className="room-navigation" aria-label="Rooms in the house">
    {ROOMS.map(item => <RoomButton key={item} room={item} current={room === item} onRoom={onRoom} presentation={rooms?.[item]} />)}
  </nav>
}

function RoomButton({ room, current, onRoom, presentation }: {
  room: RoomId; current: boolean; onRoom: (room: RoomId) => void; presentation?: { label: string }
}) {
  const tap = useTouchTap(() => onRoom(room))
  return <button type="button" className="room-button" aria-current={current ? 'page' : undefined} aria-pressed={current} {...tap}>
    <RoomTabArt room={room} willow={Boolean(presentation)} />
    <span>{presentation?.label ?? ROOM_LABELS[room]}</span>
  </button>
}

export function ActivityStatus({ home, resident, rinseMessage }: {
  home: HomeState
  resident: CharacterId
  rinseMessage?: string
}) {
  const activeCharacter = home.activity?.kind === 'feed' || home.activity?.kind === 'nap' || home.activity?.resident === resident
    ? CHARACTERS.find(character => character.id === home.activity?.resident)?.name : null
  const messages = activeCharacter && home.activity ? {
    toy: home.sleepers?.includes(home.activity.resident) ? `${activeCharacter} is snuggling the plushie.` : `${activeCharacter} is hugging the plushie!`,
    music: home.musicPlaying ? 'The radio is playing. Everyone is dancing!' : 'The radio is off.',
    dance: `${activeCharacter} is dancing to the music!`,
    bath: null,
    nap: home.sleepers?.includes(home.activity.resident) ? `${activeCharacter} is tucked in for a nap.` : `${activeCharacter} had a cozy nap.`,
    story: null,
    prepare: null,
    feed: home.activity.snack && `${activeCharacter} enjoyed ${typeof home.activity.snack === 'string' ? SNACK_LABELS[home.activity.snack] : `their ${servingName(home.activity.snack).toLowerCase()}`}!`,
  }[home.activity.kind] : null
  return <p className="activity-status" role="status">{rinseMessage ?? messages}</p>
}
