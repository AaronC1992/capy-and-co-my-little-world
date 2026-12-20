import { createContext } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import type { CharacterId } from '../game/model'
import type { WorldItems } from '../game/worldItems'
import type { RoomResidents } from './RoomResidents'
import type { ComponentProps } from 'react'

type HouseholdProps = Pick<ComponentProps<typeof RoomResidents>, 'holdings' | 'hugs' | 'onLetGoPlush' | 'picnicHolder' | 'onDropPicnic'
  | 'backyard' | 'onMoveVase' | 'onBackyardAction' | 'flowerTime' | 'sockPuppets' | 'onTakeOffPuppet'>

export const TravelHands = createContext<{
  home: HouseholdProps
  onTraveler: (friend: CharacterId) => void
  items: WorldItems
  update: Dispatch<SetStateAction<WorldItems>>
} | null>(null)
