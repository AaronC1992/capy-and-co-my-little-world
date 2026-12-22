import { useContext } from 'react'
import { CHARACTERS } from '../game/model'
import type { CharacterId, Looks } from '../game/model'
import { ROOMS } from '../game/home'
import type { ResidentRooms, RoomId } from '../game/home'
import { Capybara } from './Capybara'
import { ROOM_LABELS } from './HouseholdHome'
import { isCharacterAvailable, PetRoster } from './PetRoster'
import { Icon } from './Icon'
import { useTouchTap } from './useTouchTap'

export function CharacterSelectButton({ onOpen }: { onOpen: () => void }) {
  const tap = useTouchTap(onOpen, true)
  return <button type="button" className="world-button character-select" aria-label="Character Select" aria-haspopup="dialog" {...tap}>
    <Icon name="friends" size={48} /><span>Friends</span>
  </button>
}

export function CharacterRoster({ active, locations, room, looks, roomLabels = ROOM_LABELS, onChoose, onRemove }: {
  active: CharacterId | null
  locations: ResidentRooms
  room: RoomId
  looks: Looks
  roomLabels?: Record<RoomId, string>
  onChoose: (id: CharacterId) => void
  onRemove: (id: CharacterId) => void
}) {
  const pets = useContext(PetRoster)
  return <ul className="house-roster">
    {CHARACTERS.filter(({ id }) => isCharacterAvailable(id, pets)).map(({ id, name, backdrop }) => {
      const rooms = locations[id]
      const here = rooms.includes(room)
      const whereabouts = ROOMS.every(place => rooms.includes(place))
        ? rooms.includes('salon') ? 'All home rooms · Salon' : 'All home rooms'
        : rooms.map(place => roomLabels[place]).join(' · ') || 'Not in a room'
      return <li key={id}>
        <button type="button" className="roster-friend" aria-pressed={id === active} aria-describedby={`roster-location-${id}`}
          aria-label={here ? `Select ${name}` : `Bring ${name} here`} onClick={() => onChoose(id)}>
          <span className="roster-portrait" style={{ background: backdrop }}>
            <Capybara look={looks[id]} graphics="low" aria-hidden="true" />
            {(!here || id === active) && <span className="roster-action" aria-hidden="true">
              {id === active ? <Icon name="check" /> : '+'}
            </span>}
          </span>
          <strong>{name}</strong>
          <span className="sr-only" id={`roster-location-${id}`}>{whereabouts}</span>
        </button>
        {here && <button type="button" className="roster-remove" aria-label={`Remove ${name} from this room`} onClick={() => onRemove(id)}>
          <span aria-hidden="true">−</span>Remove
        </button>}
      </li>
    })}
  </ul>
}
