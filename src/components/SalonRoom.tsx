import type { RoomId } from '../game/home'
import { isDecoratableRoom } from '../game/worldDecor'
import type { RoomDecor } from '../game/worldDecor'
import { SPRING_MORNING } from '../game/weather'
import type { OutsideConditions } from '../game/weather'
import { BackyardRoom } from './BackyardRoom'
import { BathroomRoom } from './BathroomRoom'
import { BedroomRoom } from './BedroomRoom'
import { KitchenRoom } from './KitchenRoom'
import { LivingRoom } from './LivingRoom'
import { StylingSalon } from './StylingSalon'
import { AddedDecorArt, DecorArt, DecorFilters } from './DecorArtwork'
import { RoomLampPreview } from './RoomLamps'
import { LivingItemsPreview } from './LivingItems'
import { BlenderArt } from './KitchenServing'

export function SalonRoom({ room = 'living-room', outside = SPRING_MORNING, decor, preview = false }: { room?: RoomId; outside?: OutsideConditions; decor?: RoomDecor; preview?: boolean }) {
  return <svg className="salon-room" data-room={room} data-season={outside.season} data-phase={outside.phase} data-weather={outside.weather} viewBox={room === 'salon' ? '0 0 1900 520' : '0 0 1520 520'} aria-hidden="true">
    {isDecoratableRoom(room) && <DecorFilters />}
    {room === 'salon' ? <StylingSalon outside={outside} />
      : room === 'backyard' ? <BackyardRoom outside={outside} /> : room === 'kitchen' ? <KitchenRoom outside={outside} decor={decor} />
        : room === 'bedroom' ? <BedroomRoom outside={outside} decor={decor} /> : room === 'bathroom' ? <BathroomRoom outside={outside} decor={decor} /> : <LivingRoom outside={outside} decor={decor} />}
    {isDecoratableRoom(room) && <AddedDecorArt decor={decor} />}
    {/* Play uses live HTML controls for these objects. Keep the SVG originals available for decorative copies. */}
    {preview || decor?.items && Object.keys(decor.items).some(id => id.startsWith('copy-')) ? <g style={preview ? undefined : { display: 'none' }}>
      <RoomLampPreview room={room} decor={decor} />
      {room === 'living-room' && <LivingItemsPreview decor={decor} />}
      {room === 'kitchen' && <DecorArt id="blender" decor={decor}><svg x="782" y="239" width="70" height="99"><BlenderArt ingredients={[]} /></svg></DecorArt>}
    </g> : null}
  </svg>
}
