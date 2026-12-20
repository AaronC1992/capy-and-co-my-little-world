import { useContext } from 'react'
import { CHARACTERS } from '../game/model'
import type { CharacterId, Looks } from '../game/model'
import { ROOMS } from '../game/home'
import type { ResidentRooms, RoomId } from '../game/home'
import { Capybara } from './Capybara'
import { ROOM_LABELS } from './HouseholdHome'
import { isCharacterAvailable, PetRoster } from './PetRoster'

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
      const action = here ? 'Select' : 'Bring here'
      const whereabouts = ROOMS.every(place => rooms.includes(place))
        ? rooms.includes('salon') ? 'All home rooms · Salon' : 'All home rooms'
        : rooms.map(place => roomLabels[place]).join(' · ') || 'Not in a room'
      return <li key={id}>
        <button type="button" className="roster-friend" aria-pressed={id === active} aria-describedby={`roster-location-${id}`}
          aria-label={here ? `Select ${name}` : `Bring ${name} here`} onClick={() => onChoose(id)}>
          <span className="roster-portrait" style={{ background: backdrop }}><Capybara look={looks[id]} graphics="low" aria-hidden="true" /></span>
          <span><strong>{name}</strong><small id={`roster-location-${id}`}>{whereabouts}</small></span>
          <span className="roster-action">{id === active ? 'Selected' : action}</span>
        </button>
        {here && <button type="button" className="text-button roster-remove" aria-label={`Remove ${name} from this room`} onClick={() => onRemove(id)}>Remove</button>}
      </li>
    })}
  </ul>
}
