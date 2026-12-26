import { lazy, Suspense, useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { CHARACTERS, salonReducer } from './game/model'
import type { Blush, CharacterId, ClipKind, HandTool, PetId, Spot } from './game/model'
import type { ShelfEdit } from './game/shelfHair'
import { wholeHeadRinse } from './game/hairSprayer'
import { BACKYARD_MOCHI_START, BATHROOM_MOCHI_START, canStyleHair, DEFAULT_POSITIONS, homeReducer, PLUSHIES, ROOM_PLUSHIES, releasePlushies, residentsInRoom, wakeResident } from './game/home'
import type { HomeState, PlushieId } from './game/home'
import { DISCOVERY_STICKERS, discoveriesWith, FAVORITE_FLAVORS, MOUSE_TRAIL, secretRecipe } from './game/discoveries'
import type { DiscoveryId } from './game/discoveries'
import { FRESH_PICNIC, packPicnicItem, placePicnic, takePicnicItem } from './game/picnic'
import type { PicnicDrop } from './game/picnic'
import { PicnicBasket } from './components/PicnicBasket'
import { RoomVases } from './components/FlowerVases'
import { HeldWaterStream, waterDragPoint } from './components/YardWateringCan'
import { backyardState, nearbyWaterTarget, startFlowerAges, updateBackyard, vaseTarget, waterTargetSpot, WATERING_TIME, yardVases, YARD_LIMIT } from './game/backyard'
import type { BackyardAction, WaterTarget, YardPaw, YardWatering } from './game/backyard'
import { wateredGardenSlots } from './game/garden'
import { changeOutside, fairOutside, firefliesOutside, newWeatherClock, outsideAt, outsidePrecipitation, pauseWeather, startDayPhase } from './game/weather'
import type { WeatherControl } from './game/weather'
import { BAKE_TIME, EMPTY_KITCHEN, isSmoothie, migrateKitchen, takeServingPiece } from './game/kitchen'
import type { PrepAction, PreparedServing } from './game/kitchen'
import type { BakingTool } from './game/bakingTools'
import { collectMagnet, placeMagnet } from './game/fridgeMagnets'
import { danceAssignments, newDanceSeed } from './game/dances'
import { addPhoto, freshWillowHouse, loadGame, SAVE_VERSION, saveGame } from './game/storage'
import type { StoragePort } from './game/storage'
import { isCharacterAvailable, loadPets, PetRoster, rememberPets } from './components/PetRoster'
import { SalonAudio } from './game/audio'
import type { Sound } from './game/audio'
import { RADIO_SONGS } from './game/radio'
import type { OutdoorLoop, RoomCue, RoomLoop, RoomSound } from './game/roomSounds'
import { letHairDown, retieHair, styleHair } from './game/hairstyles'
import type { Hairstyle, HairTie } from './game/hairstyles'
import { castOf, freshScene, MAX_CAST } from './game/photoBooth'
import { Icon } from './components/Icon'
import { useTouchTap } from './components/useTouchTap'
import { Studio } from './components/Studio'
import { Wardrobe } from './components/DressUpPanel'
import { WardrobeDoors } from './components/BedroomRoom'
import { ShowerHandle, ShowerWater } from './components/BathroomRoom'
import { Modal } from './components/Modal'
import { Settings } from './components/Settings'
import { CharacterRoster, CharacterSelectButton } from './components/CharacterRoster'
import { WorldControlArt } from './components/WorldControlArt'
import { RoomResidents } from './components/RoomResidents'
import type { Dances, Holdings, Hugs, PondSwimmers, ResidentPicture, ResidentSurface, Servings } from './components/RoomResidents'
import { BathSupplies, RoomPlushies, SprayCans } from './components/ShelfItems'
import { KitchenItems } from './components/KitchenItems'
import { HiddenBakingTool } from './components/HiddenBakingTool'
import { HiddenLetterMagnets } from './components/HiddenLetterMagnets'
import { BackyardItems } from './components/BackyardItems'
import { FRESH_ACORN } from './game/yardAcorn'
import type { YardAcorn } from './game/yardAcorn'
import { LivingItems } from './components/LivingItems'
import { LivingBall } from './components/LivingBall'
import { BALL_BASKET } from './game/livingBall'
import type { BallReaction } from './game/livingBall'
import { BathDiscoveries, BedroomDiscoveries, LivingDiscoveries } from './components/IndoorDiscoveries'
import { BATH_TAPS_OFF, BATH_TOWEL_IDS, bathTemperature, placeBathTowel, toggleBathTap } from './game/bath'
import type { BathTowelArea, BathTowelId, BathTowels } from './game/bath'
import { PUPPET_FLOOR, putOnSockPuppet, releaseSockPuppets, SOCK_PUPPETS } from './game/sockPuppets'
import type { SockPuppet, SockPuppets } from './game/sockPuppets'
import { BedroomPuppets } from './components/BedroomPuppets'
import { MouseTrail } from './components/HouseDiscoveries'
import type { DreamKind, FriendPlayKind, FriendPlays } from './components/HouseDiscoveries'
import { useMoment } from './components/DiscoveryPlay'
import { FireflyFormation, YardDiscoveries } from './components/YardDiscoveries'
import type { YardActivity } from './components/YardDiscoveries'
import { RoomLamps } from './components/RoomLamps'
import type { Carry, ShelfToolId } from './components/ShelfItems'
import { SprayPicker } from './components/SprayPicker'
import { BlushModal, MakeupPicker, NailModal } from './components/BeautyPopups'
import { UpdoPanel } from './components/Hairstyles'
import { directChange } from './game/makeupApply'
import type { MakeupChange, MakeupJob } from './game/makeupApply'
import type { Polish } from './game/nails'
import { addCan, dropCan, settleCan } from './game/sprayCans'
import type { SprayCan } from './game/sprayCans'
import type { ShelfFlutter } from './components/CarriedHairTool'
import { revealInRoom, RoomView } from './components/RoomView'
import { ActivityStatus, ROOM_LABELS, RoomNavigation } from './components/HouseholdHome'
import { useGraphics, usePageVisible } from './components/usePerformance'
import { usePwa } from './components/usePwa'
import { useFlowerClock } from './components/useFlowerClock'
import { WorldStreet } from './components/WorldBlock'
import { WorldGlobe } from './components/WorldGlobe'
import { CapyStreetShop } from './components/CapyStreetShop'
import { Bakery } from './components/Bakery'
import { WillowCottagePlay } from './components/WillowCottage'
import { CAPY_STREET, GLOBE_PLAYABLE_TOWNS, GLOBE_TEST_TOWNS, isCapyShop } from './game/globe'
import type { CapyShopId, Place } from './game/globe'
import { STREET_STOPS, streetParking } from './game/street'
import { loadGarage, saveGarage, vehicleFor } from './game/garage'
import type { GarageState } from './game/garage'
import { Garage } from './components/Garage'
import type { Heading } from './game/drive'
import { DecorateRoom } from './components/DecorateRoom'
import { clearHomeDecor, GARDEN_DECOR, grantDecorItems, isDecoratableRoom, isItemRemoved, anchorOffset, loadDecorInventory, loadWorldDecor, ORIGINAL_DECOR, saveRoomDecor, WILLOW_HOME_ID, WORLD_HOME_ID, writeWorldDecor } from './game/worldDecor'
import type { DecoratableRoom, RoomDecor, WorldDecor } from './game/worldDecor'
import { MovedDecor } from './components/DecorArtwork'
import { TravelHands } from './components/TravelHands'
import { loadWorldItems } from './game/worldItems'
import { WorldItemTransfer } from './components/WorldItems'
import { WILLOW_PLAY_START, WILLOW_ROOMS } from './game/willow'

const Gallery = lazy(() => import('./components/Gallery').then((module) => ({ default: module.Gallery })))
const LittleLibrary = lazy(() => import('./components/WorldPlaces').then(module => ({ default: module.LittleLibrary })))
const PondGarden = lazy(() => import('./components/WorldPlaces').then(module => ({ default: module.PondGarden })))
const ToyShop = lazy(() => import('./components/ToyShop').then((module) => ({ default: module.ToyShop })))
const PhotoBooth = lazy(() => import('./components/PhotoBooth').then((module) => ({ default: module.PhotoBooth })))
const PlayGuide = lazy(() => import('./components/PlayGuide'))
const GLOBE_TOWNS = import.meta.env.DEV && import.meta.env.MODE === 'globe-test' ? GLOBE_TEST_TOWNS : GLOBE_PLAYABLE_TOWNS
type WorldHomeId = typeof WORLD_HOME_ID | typeof WILLOW_HOME_ID
const WILLOW_LABELS = {
  'living-room': WILLOW_ROOMS['living-room'].label,
  kitchen: WILLOW_ROOMS.kitchen.label,
  bedroom: WILLOW_ROOMS.bedroom.label,
  bathroom: WILLOW_ROOMS.bathroom.label,
  backyard: WILLOW_ROOMS.backyard.label,
  salon: ROOM_LABELS.salon,
}

function prepareHouse(saved: HomeState, inside = false) {
  const now = Date.now()
  const backyard = saved.backyard || saved.backyardFlowers?.length
    ? startFlowerAges(backyardState(saved.backyard, saved.backyardFlowers), saved.backyard?.playTime ?? 0) : undefined
  return { ...saved, ...(backyard && { backyard }), weatherClock: pauseWeather(clockFor(saved, now), inside && saved.room === 'backyard', now) }
}
const MEAL_TIME = 2300
const SMOOTHIE_SHIVER_TIME = 1050
const MODAL_TITLES = { menu: 'Game menu', roster: 'Friends', wardrobe: 'Bedroom wardrobe', dresser: 'Bedroom dresser', spray: 'Choose a spray color', makeup: 'Pick your makeup.', nails: 'Paint those paws.', blush: 'Brush on some blush.', updos: 'Hair up, hair down.', gallery: 'A gallery of good hair days.', help: 'How to play', booth: 'Say capy!', settings: 'Make yourself comfortable.' }

const browserStorage: StoragePort = {
  getItem: (key) => localStorage.getItem(key),
  setItem: (key, value) => localStorage.setItem(key, value),
}

function returnYardTools(home: HomeState, friend: CharacterId): HomeState {
  const yard = home.backyard
  if (!yard) return home
  const afterJar = yard.jar?.friend === friend ? updateBackyard(yard, { type: 'set-down-jar' }) : yard
  const afterCan = afterJar.wateringCan?.friend === friend ? updateBackyard(afterJar, { type: 'set-down-can' }) : afterJar
  const carriedVase = yardVases(afterCan).findIndex(({ location }) => 'holder' in location && location.holder === friend)
  const backyard = carriedVase === -1 ? afterCan : updateBackyard(afterCan, { type: 'move-vase', id: carriedVase,
    location: { room: home.room, position: { x: 780, y: 470 } } })
  return backyard === yard ? home : { ...home, backyard }
}

function clockFor(home: HomeState, now: number) {
  return home.weatherClock ?? newWeatherClock(now, home.backyard?.night)
}

function roomSoundFailure(error: unknown) {
  console.warn('A household sound could not play:', error)
}

function useRoomLoop(audio: SalonAudio, loop: RoomLoop, playing: boolean) {
  useEffect(() => {
    if (!playing) return
    void audio.startRoomLoop(loop).catch(roomSoundFailure)
    return () => audio.stopRoomLoop(loop)
  }, [audio, loop, playing])
}

function useOutdoorLoop(audio: SalonAudio, loop: OutdoorLoop | null, volume: number, cutoff: number) {
  useEffect(() => {
    if (loop === null) return
    void audio.startRoomLoop(loop, { volume: 0, cutoff: 1150 }).catch(roomSoundFailure)
    return () => audio.stopRoomLoop(loop)
  }, [audio, loop])

  useEffect(() => {
    if (loop !== null) audio.setRoomLoopMix(loop, { volume, cutoff })
  }, [audio, loop, volume, cutoff])
}

export default function App({ initialView = 'globe' }: { initialView?: 'globe' | 'interior' }) {
  const [view, setView] = useState<'globe' | 'street' | 'interior' | 'little-library' | 'pond-garden' | 'garage' | CapyShopId>(initialView)
  const [garage, setGarage] = useState(() => loadGarage(browserStorage))
  const vehicle = vehicleFor(garage)
  const [owlRoom, setOwlRoom] = useState(false)
  const [inBakeryPantry, setInBakeryPantry] = useState(false)
  const [pets, setPets] = useState(() => loadPets(browserStorage))
  useEffect(() => rememberPets(browserStorage, pets), [pets])
  const canSelect = (id: CharacterId) => isCharacterAvailable(id, pets)
  const [townId, setTownId] = useState(CAPY_STREET.id)
  const [journey, setJourney] = useState<{ parking: number; heading: Heading; traveler: CharacterId } | null>(null)
  const town = GLOBE_TOWNS.find(destination => destination.id === townId) ?? CAPY_STREET
  const [homeId, setHomeId] = useState<WorldHomeId>(WORLD_HOME_ID)
  const [homeMode, setHomeMode] = useState<'play' | 'decorate'>('play')
  const [roomReset, setRoomReset] = useState<Record<string, number>>({})
  const worldScene = useRef<HTMLElement>(null)
  const [decor, setDecor] = useState(() => loadWorldDecor(browserStorage))
  const [inventory, setInventory] = useState(() => loadDecorInventory(browserStorage))
  const [beforeClear, setBeforeClear] = useState<{ id: WorldHomeId; decor: WorldDecor } | null>(null)
  const sceneHeading = useRef<HTMLHeadingElement>(null)
  const focusPlaceHeading = useCallback((heading: HTMLHeadingElement | null) => {
    heading?.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    sceneHeading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [view])

  const graphics = useGraphics(browserStorage)
  const visible = usePageVisible()
  const pwa = usePwa()
  const [initial] = useState(() => loadGame(browserStorage))
  const [willowInitial] = useState(() => initial.data.willow ?? freshWillowHouse())
  const [willowPlay, setWillowPlay] = useState(willowInitial.play ?? WILLOW_PLAY_START)
  const [state, dispatch] = useReducer(salonReducer, initial.data, saved => ({
    active: saved.active && canSelect(saved.active) ? saved.active : residentsInRoom(saved.locations, saved.home.room).find(canSelect) ?? null,
    looks: saved.looks,
    history: [],
  }))
  const [worldItems, setWorldItems] = useState(() => loadWorldItems(browserStorage))
  const lastTraveler = useRef<CharacterId>(state.active ?? 'mochi')
  const [visitor, setVisitor] = useState(lastTraveler.current)
  const [photos, setPhotos] = useState(initial.data.photos)
  const [capyLocations, setCapyLocations] = useState(initial.data.locations)
  const [willowLocations, setWillowLocations] = useState(willowInitial.locations)
  const [capyHome, setCapyHome] = useState<HomeState>(() => prepareHouse(initial.data.home, initialView === 'interior'))
  const [willowHome, setWillowHome] = useState<HomeState>(() => prepareHouse(willowInitial.home))
  const inWillowHome = homeId === WILLOW_HOME_ID
  const [home, setHome] = inWillowHome ? [willowHome, setWillowHome] : [capyHome, setCapyHome]
  const [locations, setLocations] = inWillowHome ? [willowLocations, setWillowLocations] : [capyLocations, setCapyLocations]
  const homeRoom = home.room === 'salon' ? null : home.room
  const decorRoom = isDecoratableRoom(home.room) ? home.room : null
  const roomDecor = decorRoom ? decor[homeId]?.[decorRoom] ?? ORIGINAL_DECOR : undefined
  const decorating = view === 'interior' && decorRoom !== null && homeMode === 'decorate'
  const hairRoom = !inWillowHome && canStyleHair(home.room)
  const playingInside = view === 'interior' && !decorating
  const itemRoom = view === 'globe' || view === 'garage' ? null : view === 'interior' ? homeRoom ? `${homeId}/${homeRoom}` : 'salon'
    : view === 'little-library' && owlRoom ? 'little-library/owl'
    : view === 'bakery' && inBakeryPantry ? 'bakery/pantry' : view
  const resetStamp = itemRoom ? roomReset[itemRoom] ?? 0 : 0
  const [outsideNow, setOutsideNow] = useState(Date.now)
  const forecast = outsideAt(clockFor(home, outsideNow), outsideNow)
  const rainbow = useMoment()
  const sawRain = useRef(false)
  const outside = { ...forecast, rainbow: rainbow.beat !== null }
  const previousPhase = useRef(outside.phase)
  const nextOutsideChange = outside.nextChangeAt
  const firefliesOut = firefliesOutside(outside)
  const kitchen = useMemo(() => migrateKitchen(home.kitchen) ?? EMPTY_KITCHEN, [home.kitchen])
  const ovenEndsAt = kitchen.baking?.phase === 'baking' ? kitchen.baking.endsAt : null
  const jellyEndsAt = kitchen.jelly?.phase === 'chilling' ? kitchen.jelly.endsAt : null
  const fireplaceOn = !inWillowHome && home.fireplaceOn !== false && !isItemRemoved(roomDecor, 'fireplace')
  const curtainsClosed = home.curtainsClosed === true && !isItemRemoved(roomDecor, 'living-curtains')
  const [blenderRunning, setBlenderRunning] = useState(false)
  const [sinkRunning, setSinkRunning] = useState(false)
  const [yardSwing, setYardSwing] = useState<{ rider: CharacterId | null; moving: boolean }>({ rider: null, moving: false })
  const [yardAcorn, setYardAcorn] = useState<YardAcorn>(FRESH_ACORN)
  const [yardWatering, setYardWatering] = useState<YardWatering | null>(null)
  const wateringBeat = useRef(0)
  const lastWaterTarget = useRef<{ target: WaterTarget; x: number } | null>(null)
  const waterSweep = useRef<{ pointer: number; point: Spot; seen: Set<number>; lastSound: number } | null>(null)
  const [pondSwimmers, setPondSwimmers] = useState<PondSwimmers>({})
  const [friendPlays, setFriendPlays] = useState<FriendPlays>({})
  const [ballReaction, setBallReaction] = useState<BallReaction | null>(null)
  const [dreams, setDreams] = useState<Partial<Record<CharacterId, DreamKind>>>({})
  const friendPlaySequence = useRef(0)
  const friendPlayTimers = useRef(new Map<CharacterId, ReturnType<typeof setTimeout>>())
  const capyYard = useMemo(() => backyardState(capyHome.backyard, capyHome.backyardFlowers), [capyHome.backyard, capyHome.backyardFlowers])
  const willowYard = useMemo(() => backyardState(willowHome.backyard, willowHome.backyardFlowers), [willowHome.backyard, willowHome.backyardFlowers])
  const yard = inWillowHome ? willowYard : capyYard
  const jarMoment = useMoment()
  const [jarRelease, setJarRelease] = useState<{ origin: Spot; flies: readonly number[] } | null>(null)
  const jarOpening = jarRelease && jarMoment.beat !== null ? jarMoment.beat : undefined
  const capyFlowers = useFlowerClock(capyYard)
  const willowFlowers = useFlowerClock(willowYard)
  const { time: flowerTime, read: readFlowerTime } = inWillowHome ? willowFlowers : capyFlowers
  useEffect(() => {
    if (!yardWatering) return
    const timer = window.setTimeout(() => setYardWatering(null), WATERING_TIME)
    return () => window.clearTimeout(timer)
  }, [yardWatering])
  const [danceSeed, setDanceSeed] = useState(newDanceSeed)
  const [hugs, setHugs] = useState<Hugs>({})
  const [servings, setServings] = useState<Servings>({})
  const previousServings = useRef<Servings>({})
  const [sound, setSound] = useState(initial.data.sound)
  // Hands start empty: friends can be dragged until a hair tool or a clip is picked up.
  const [tool, setTool] = useState<HandTool | null>(null)
  const [shampooBeat, setShampooBeat] = useState(0)
  const [soapSource, setSoapSource] = useState<'soap-bar' | 'shampoo'>('soap-bar')
  const [shelfFlutter, setShelfFlutter] = useState<ShelfFlutter>(null)
  const [rinse, setRinse] = useState<{ recipient: CharacterId | null } | null>(null)
  const [bathTaps, setBathTaps] = useState(BATH_TAPS_OFF)
  const [bather, setBather] = useState<CharacterId | null>(null)
  const [bathTowels, setBathTowels] = useState<BathTowels>({})
  const [sockPuppets, setSockPuppets] = useState<SockPuppets>({})
  const [draggingPuppet, setDraggingPuppet] = useState(false)
  const bathWater = bathTemperature(bathTaps)
  const [color, setColor] = useState<string>('#b5a0d8')
  // Cans taken from a styling shelf stay in that room for the visit.
  const [cans, setCans] = useState<SprayCan[]>([])
  const [canInHand, setCanInHand] = useState<number | null>(null)
  const nextCan = useRef(1)
  // The makeup tool taken out of the beauty cabinet's case stays out for this visit. The polish bottle and blush brush always rest there,
  // loaded with the last polish and blush that were chosen.
  const [makeupJob, setMakeupJob] = useState<MakeupJob | null>(null)
  const [polish, setPolish] = useState<Polish | null>('Peony')
  const [blush, setBlush] = useState<Blush>('rosy')
  // The hair tie the updos use; null styles the hair without one.
  const [tie, setTie] = useState<HairTie | null>('scrunchie')
  const [clip, setClip] = useState<ClipKind | null>(null)
  const [modal, setModal] = useState<keyof typeof MODAL_TITLES | null>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [fullscreenMessage, setFullscreenMessage] = useState('')
  useEffect(() => {
    const changed = () => setFullscreen(Boolean(document.fullscreenElement))
    changed()
    document.addEventListener('fullscreenchange', changed)
    return () => document.removeEventListener('fullscreenchange', changed)
  }, [])
  const globeTap = useTouchTap(openGlobe)
  const streetTap = useTouchTap(() => {
    audio.stopActionSounds()
    setModal(null)
    const traveler = carryingFriend()
    if (traveler && journey) setJourney({ ...journey, traveler })
    setView('street')
  }, true)
  const playTap = useTouchTap(() => setHomeMode('play'), true)
  const decorateTap = useTouchTap(() => { audio.stopActionSounds(); setHomeMode('decorate') }, true)
  const playArea = useRef<HTMLDivElement>(null)
  const placingClip = useRef(false)
  // The booth remembers its background, frame, stickers and words for the next picture.
  const [scene, setScene] = useState(freshScene)
  const [storageError, setStorageError] = useState(initial.error)
  const [audioError, setAudioError] = useState<string | null>(null)
  const [audio] = useState(() => new SalonAudio())
  const audibleRoom = playingInside && sound && visible && modal === null
  useRoomLoop(audio, 'fire', audibleRoom && home.room === 'living-room' && fireplaceOn)
  useRoomLoop(audio, 'oven', audibleRoom && home.room === 'kitchen' && ovenEndsAt !== null)
  useRoomLoop(audio, 'blender', audibleRoom && home.room === 'kitchen' && blenderRunning)
  useRoomLoop(audio, 'kitchen-sink', audibleRoom && home.room === 'kitchen' && sinkRunning)
  useRoomLoop(audio, 'bath-faucet', audibleRoom && home.room === 'bathroom' && bathWater !== null)
  useRoomLoop(audio, 'crickets', audibleRoom && home.room === 'backyard' && firefliesOut)
  const outdoors = home.room === 'backyard'
  const weather = outside.weather
  const fallingRain = outsidePrecipitation(outside) === 'rain'
  useOutdoorLoop(audio, audibleRoom && fallingRain && (weather === 'rain' || weather === 'storm') ? `weather-${weather}` : null,
    outdoors ? .35 : .05, outdoors ? 18000 : 1150)
  const hugTimers = useRef(new Map<CharacterId, ReturnType<typeof setTimeout>>())
  const hugCount = useRef(0)
  const feedingTimers = useRef(new Map<CharacterId, ReturnType<typeof setTimeout>>())
  const residents = residentsInRoom(locations, home.room).filter(canSelect)
  const mochiPosition = home.mochiPositions?.[home.room] ??
    (home.room === 'backyard' ? BACKYARD_MOCHI_START : home.room === 'bathroom' ? BATHROOM_MOCHI_START : undefined)
  const positions = mochiPosition ? { ...home.positions, mochi: mochiPosition } : home.positions
  const holdings: Holdings = {}
  for (const plush of PLUSHIES) {
    const holder = capyHome.plushies?.[plush]
    if (holder) holdings[holder] = plush
  }
  const dances: Dances = {}
  if (home.musicPlaying && home.room === 'living-room' && !isItemRemoved(roomDecor, 'radio')) {
    const assigned = danceAssignments(danceSeed)
    for (const id of residents) dances[id] = assigned[id]
  }
  const friend = CHARACTERS.find((item) => item.id === state.active)
  const look = friend ? state.looks[friend.id] : null
  // The camera works with nobody selected, so the booth always has a friend to start from.
  const boothHost: CharacterId = state.active ?? CHARACTERS[0].id
  const toolInHand = (hairRoom && tool !== null) || (home.room === 'bedroom' && clip !== null)
  const heldShelfTool = !hairRoom || !toolInHand ? null : tool === 'soap' ? soapSource
    : tool === 'wash' || tool === 'grow' || tool === 'curl' || tool === 'crimp' || tool === 'blower' || tool === 'brush' || tool === 'comb' || tool === 'snip' ? tool : null
  const heldCan = toolInHand && tool === 'color' && cans.some(can => can.id === canInHand) ? canInHand : null
  const save = useRef(initial.data)
  const found = home.discoveries ?? []
  const unlockedStickers = Object.entries(DISCOVERY_STICKERS).filter(([id]) => found.includes(id as DiscoveryId)).map(([, kind]) => kind)
  const mouseIndex = home.mouseTrail ?? -1
  const mouseHere = MOUSE_TRAIL[mouseIndex] === home.room || (mouseIndex === MOUSE_TRAIL.length && home.room === 'backyard')
    || (mouseIndex === 0 && home.room === 'living-room')
  const mouseNext = MOUSE_TRAIL[home.room === 'living-room' ? 0 : mouseIndex + 1] ?? null

  useEffect(() => {
    if (outside.season === 'winter') {
      sawRain.current = false
      return
    }
    if (fallingRain) sawRain.current = true
    if (outside.weather !== 'clear' || outside.phase === 'night' || !sawRain.current) return
    sawRain.current = false
    rainbow.play(24_000)
    setHome(previous => ({ ...previous, discoveries: discoveriesWith(previous.discoveries, ['rainbow']) }))
  }, [outside.weather, outside.phase, outside.season, fallingRain])

  useEffect(() => {
    if (!visible || nextOutsideChange === null) return
    const delay = Math.max(0, Math.min(60_000, nextOutsideChange - Date.now()))
    const timer = window.setTimeout(() => setOutsideNow(Date.now()), delay + 8)
    return () => window.clearTimeout(timer)
  }, [outsideNow, nextOutsideChange, visible])

  useEffect(() => {
    const wasDark = previousPhase.current === 'night' || previousPhase.current === 'dusk'
    previousPhase.current = outside.phase
    if (audibleRoom && wasDark && (outside.phase === 'morning' || outside.phase === 'day')) {
      void audio.playRoomCue(outdoors ? 'rooster' : 'rooster-indoors').catch(roomSoundFailure)
    }
  }, [audio, audibleRoom, outdoors, outside.phase])

  useEffect(() => {
    if (!heldShelfTool && heldCan === null) return
    const canvas = playArea.current?.querySelector<SVGSVGElement>('.studio-capy')
    canvas?.focus({ preventScroll: true })
    revealInRoom(canvas?.closest('.room-resident') ?? null)
  }, [heldShelfTool, heldCan])

  useEffect(() => {
    if (!rinse) return
    const timer = setTimeout(() => setRinse(null), 2800)
    return () => clearTimeout(timer)
  }, [rinse])

  useEffect(() => {
    if (modal || !placingClip.current) return
    placingClip.current = false
    const resident = playArea.current?.querySelector('.room-resident[data-selected="true"]')
    resident?.querySelector<SVGSVGElement>('.studio-capy')?.focus({ preventScroll: true })
    revealInRoom(resident ?? null)
  }, [modal])

  useEffect(() => () => {
    feedingTimers.current.forEach(timer => clearTimeout(timer))
    hugTimers.current.forEach(timer => clearTimeout(timer))
    friendPlayTimers.current.forEach(timer => clearTimeout(timer))
  }, [])

  const persistGame = useCallback(() => {
    const snapshot = save.current
    const withFlowerTime = (home: HomeState, time: number): HomeState =>
      home.backyard ? { ...home, backyard: { ...home.backyard, playTime: time } } : home
    const error = saveGame(browserStorage, {
      ...snapshot,
      home: withFlowerTime(snapshot.home, capyFlowers.read()),
      ...(snapshot.willow && { willow: { ...snapshot.willow, home: withFlowerTime(snapshot.willow.home, willowFlowers.read()) } }),
    })
    if (error) setStorageError(error)
  }, [capyFlowers.read, willowFlowers.read])

  useEffect(() => {
    save.current = { version: SAVE_VERSION, active: state.active, locations: capyLocations, home: capyHome,
      willow: { locations: willowLocations, home: willowHome, play: willowPlay }, looks: state.looks, photos, sound }
    const timer = setTimeout(persistGame, 250)
    return () => clearTimeout(timer)
  }, [state.active, capyLocations, capyHome, willowLocations, willowHome, willowPlay, state.looks, photos, sound, persistGame])

  useEffect(() => {
    const hidden = () => { if (document.visibilityState === 'hidden') persistGame() }
    window.addEventListener('pagehide', persistGame)
    document.addEventListener('visibilitychange', hidden)
    return () => {
      window.removeEventListener('pagehide', persistGame)
      document.removeEventListener('visibilitychange', hidden)
      void audio.dispose().catch((error: unknown) => console.warn('Could not close salon audio:', error))
    }
  }, [audio, persistGame])

  function soundFailure(error: unknown) {
    console.warn('Salon sound is unavailable:', error)
    setSound(false)
    setAudioError('Sound could not start in this browser. The salon still works without it.')
  }

  function playSound(effect: Sound = 'chime') {
    if (sound) void audio.play(effect).catch(soundFailure)
  }

  function playNotes(notes: readonly number[], soft?: boolean) {
    if (sound) void audio.playNotes(notes, soft).catch(roomSoundFailure)
  }

  function discover(id: DiscoveryId, effect?: Sound) {
    setHome(previous => {
      const discoveries = discoveriesWith(previous.discoveries, id in DISCOVERY_STICKERS ? [id, 'stickers'] : [id])
      return discoveries === previous.discoveries ? previous : { ...previous, discoveries }
    })
    if (effect) playSound(effect)
  }

  function friendEffect(recipient: CharacterId, kind: FriendPlayKind, favorite = false) {
    clearTimeout(friendPlayTimers.current.get(recipient))
    friendPlayTimers.current.delete(recipient)
    const beat = ++friendPlaySequence.current
    setFriendPlays(previous => ({ ...previous, [recipient]: { kind, beat, favorite } }))
    friendPlayTimers.current.set(recipient, setTimeout(() => {
      friendPlayTimers.current.delete(recipient)
      setFriendPlays(previous => {
        const next = { ...previous }
        delete next[recipient]
        return next
      })
    }, kind === 'petals' || kind === 'leaves' ? 5800 : 2300))
  }

  function playInYard(kind: YardActivity, recipient: CharacterId) {
    const shoes = state.looks[recipient].shoes
    const boots = shoes === 'rain-boots' || shoes === 'splash-boots'
    discover(kind, kind === 'leaves' || kind === 'petals' ? 'shake' : 'wash')
    const favorite = (recipient === 'truffle' && kind === 'leaves') || (recipient === 'biscuit' && kind === 'puddles')
    friendEffect(recipient, kind === 'puddles' && boots ? 'big-splash' : kind, favorite)
    if (favorite) discover('favorites', 'giggle')
    setDreams(previous => ({ ...previous, [recipient]: kind === 'petals' ? 'flowers' : 'puddles' }))
  }

  function playRoomCue(cue: RoomCue) {
    if (audibleRoom) void audio.playRoomCue(cue).catch(roomSoundFailure)
  }

  useEffect(() => {
    const sounds: readonly RoomSound[] | null = home.room === 'living-room' ? ['fire', 'fire-light', 'fire-out']
      : home.room === 'kitchen' ? ['blender', 'chop', 'food', 'eat', 'sip', 'smoothie-shiver', 'pour', 'oven', 'oven-ready', 'kitchen-sink']
      : home.room === 'backyard' ? ['crickets'] : null
    if (!audibleRoom) return
    if (sounds) void audio.prepareRoomSounds(sounds).catch(roomSoundFailure)
    const wake = () => { void audio.wake().catch(roomSoundFailure) }
    const events = ['pointerdown', 'pointerup', 'keydown'] as const
    for (const event of events) window.addEventListener(event, wake, true)
    return () => {
      for (const event of events) window.removeEventListener(event, wake, true)
      audio.stopRoomCues()
    }
  }, [audio, audibleRoom, home.room])

  useEffect(() => {
    const previous = previousServings.current
    previousServings.current = servings
    if (!audibleRoom || home.room !== 'kitchen') return
    const shivered = CHARACTERS.some(({ id }) => servings[id]?.phase === 'shiver' && servings[id] !== previous[id])
    if (shivered) void audio.playRoomCue('smoothie-shiver').catch(roomSoundFailure)
  }, [audio, audibleRoom, home.room, servings])

  useEffect(() => {
    if (ovenEndsAt === null) return
    const timer = window.setTimeout(() => {
      const now = Math.max(ovenEndsAt, Date.now())
      setHome(previous => homeReducer(previous, { type: 'prepare', action: { type: 'finish-baking', now } }, null))
      if (audibleRoom && home.room === 'kitchen' && now - ovenEndsAt < BAKE_TIME) void audio.playRoomCue('oven-ready').catch(roomSoundFailure)
    }, Math.max(0, ovenEndsAt - Date.now()))
    return () => window.clearTimeout(timer)
  }, [audio, audibleRoom, home.room, ovenEndsAt])

  useEffect(() => {
    if (jellyEndsAt === null) return
    const timer = window.setTimeout(() => {
      setHome(previous => homeReducer(previous, { type: 'prepare', action: { type: 'finish-jelly', now: Math.max(jellyEndsAt, Date.now()) } }, null))
    }, Math.max(0, jellyEndsAt - Date.now()))
    return () => window.clearTimeout(timer)
  }, [jellyEndsAt])

  function toggleSound() {
    setAudioError(null)
    if (!sound) void audio.play().catch(soundFailure)
    else {
      audio.stopRoomCues()
      audio.stopActionSounds()
    }
    setSound(!sound)
  }

  function radioFailure(error: unknown) {
    console.warn('The radio could not play a song:', error)
    setAudioError('The radio songs could not play in this browser. Everyone can still dance.')
  }

  const radioAudible = !inWillowHome && home.musicPlaying && !isItemRemoved(decor[homeId]?.['living-room'], 'radio') && sound && visible && playingInside && homeRoom !== null
  // Keep the radio audible as players move between rooms in the house.
  useEffect(() => {
    if (!radioAudible) return
    void audio.startRadio(RADIO_SONGS, radioFailure)
    // A saved radio can come back on before the first tap, and phones keep it quiet until one.
    const wake = () => { void audio.wake().catch(radioFailure) }
    const events = ['pointerdown', 'pointerup', 'keydown'] as const
    for (const event of events) window.addEventListener(event, wake, true)
    return () => {
      for (const event of events) window.removeEventListener(event, wake, true)
      audio.stopRadio()
    }
  }, [audio, radioAudible])

  // The photo shoot starts with whoever is in the living room, the selected friend first; the booth lets the player change who is in it.
  function openBooth() {
    const inRoom = residentsInRoom(locations, 'living-room').filter(canSelect)
    const lead = state.active && inRoom.includes(state.active) ? state.active : inRoom[0] ?? boothHost
    const cast = [lead, ...inRoom.filter((id) => id !== lead)].slice(0, MAX_CAST).map((id) => ({ id }))
    setScene((previous) => ({ ...previous, cast }))
    setModal('booth')
  }

  function takePhoto() {
    const [lead, ...others] = castOf(scene, boothHost).map((member) => state.looks[member.id])
    setPhotos((previous) => addPhoto(previous, lead, `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, new Date().toISOString(), scene, others))
    setModal('gallery')
  }

  function carryingFriend() {
    const id = lastTraveler.current
    const basket = capyHome.picnic?.location
    const carrying = holdings[id] || (basket && 'holder' in basket && basket.holder === id)
      || capyYard.jar?.friend === id || capyYard.wateringCan?.friend === id || capyYard.bouquets[id]?.left?.length || capyYard.bouquets[id]?.right?.length
      || yardVases(capyYard).some(({ location }) => 'holder' in location && location.holder === id)
      || Object.values(sockPuppets).some(puppet => puppet.kind === 'worn' && puppet.friend === id)
      || Object.values(worldItems.items).some(item => item.holder === id)
    return carrying && canSelect(id) ? id : undefined
  }

  function changeRoom(room: typeof home.room, destinationHome = homeId, traveler = carryingFriend()) {
    if (room === home.room && destinationHome === homeId) {
      if (traveler) chooseResident(traveler)
      return
    }
    if (!isDecoratableRoom(room)) setHomeMode('play')
    if (hairRoom) {
      setTool(null)
      setCanInHand(null)
      setCans([])
      setMakeupJob(null)
      setShelfFlutter(null)
    }
    setJarRelease(null)
    if (home.room === 'backyard') {
      setYardAcorn(FRESH_ACORN)
      setYardWatering(null)
      lastWaterTarget.current = null
      waterSweep.current = null
    }
    audio.stopActionSounds()
    const now = Date.now()
    setOutsideNow(now)
    setSinkRunning(false)
    setYardSwing({ rider: null, moving: false })
    setPondSwimmers({})
    feedingTimers.current.forEach(timer => clearTimeout(timer))
    feedingTimers.current.clear()
    setServings({})
    friendPlayTimers.current.forEach(timer => clearTimeout(timer))
    friendPlayTimers.current.clear()
    setFriendPlays({})
    setBallReaction(null)
    setRinse(null)
    setBathTaps(BATH_TAPS_OFF)
    setBather(null)
    setDraggingPuppet(false)
    dispatch({ type: 'leaveRoom' })
    const willow = destinationHome === WILLOW_HOME_ID
    const destinationLocations = willow ? willowLocations : capyLocations
    const needsArrival = traveler && !destinationLocations[traveler].includes(room)
    if (needsArrival) {
      const setDestinationLocations = willow ? setWillowLocations : setCapyLocations
      setDestinationLocations(previous => ({
        ...previous, [traveler]: traveler === 'mochi' ? [...previous.mochi, room] : [room],
      }))
    }
    dispatch({ type: 'select', character: traveler ?? residentsInRoom(destinationLocations, room).find(canSelect) ?? null })
    const setDestinationHome = willow ? setWillowHome : setCapyHome
    setDestinationHome(previous => {
      const arrived = needsArrival && traveler !== 'mochi' && destinationLocations[traveler].includes('bedroom')
        ? wakeResident(previous, traveler) : previous
      return {
        ...homeReducer(arrived, { type: 'room', room }, state.active),
        weatherClock: pauseWeather(clockFor(arrived, now), room === 'backyard', now),
      }
    })
    setHomeId(destinationHome)
    endAllHugs()
  }

  function openGlobe() {
    audio.stopActionSounds()
    if (home.weatherClock?.paused) {
      const now = Date.now()
      setOutsideNow(now)
      setHome(previous => ({ ...previous, weatherClock: pauseWeather(clockFor(previous, now), false, now) }))
    }
    setModal(null)
    setJourney(null)
    setView('globe')
  }

  function enterBuilding(building: Place, traveler = carryingFriend()) {
    const visitor = traveler ?? (canSelect(lastTraveler.current) ? lastTraveler.current : 'mochi')
    setVisitor(visitor)
    if (building === 'garage' && !journey) {
      // Direct map visits can take the chosen vehicle out through the street door.
      const garageStop = STREET_STOPS.find(stop => stop.id === 'garage')!
      setJourney({ traveler: visitor, parking: garageStop.position, heading: 1 })
    }
    if (building === 'garage' || building === 'little-library' || building === 'pond-garden' || isCapyShop(building)) {
      audio.stopActionSounds()
      setModal(null)
      setInBakeryPantry(false)
      setOwlRoom(false)
      setView(building)
      return
    }
    setHomeMode('play')
    changeRoom(building === 'salon' ? 'salon' : 'living-room', building === 'willow-cottage' ? WILLOW_HOME_ID : WORLD_HOME_ID, traveler)
    setView('interior')
  }

  function customizeVehicle(next: GarageState) {
    setGarage(next)
    if (!saveGarage(browserStorage, next)) setStorageError('Garage changes could not be saved in this browser.')
  }

  function discoverPet(pet: PetId) {
    setPets(previous => previous.includes(pet) ? previous : [...previous, pet])
  }

  function exploreStreet() {
    setJourney({ parking: streetParking(town.id), heading: 1, traveler: carryingFriend() ?? lastTraveler.current })
    setView('street')
  }

  function arriveFromStreet(place: Place, parking: number, heading: Heading) {
    if (!journey) return
    const stop = STREET_STOPS.find(destination => destination.id === place)!
    setJourney({ ...journey, parking, heading })
    setTownId(stop.town)
    enterBuilding(place, journey.traveler)
  }

  function changeDecor(room: DecoratableRoom, nextRoom: RoomDecor) {
    if (!decorating || room !== decorRoom) return
    if (beforeClear?.id === homeId) setBeforeClear(null)
    try {
      setDecor(saveRoomDecor(browserStorage, homeId, room, nextRoom))
    } catch {
      setDecor(previous => ({ ...previous, [homeId]: { ...previous[homeId], [room]: nextRoom } }))
      setStorageError('Room changes could not be saved in this browser.')
    }
  }

  function resetItems(room: string) {
    if (room === itemRoom && view === 'interior' && decorRoom && roomDecor) {
      const items = Object.fromEntries(Object.entries(roomDecor.items ?? {}).map(([id, appearance]) =>
        [id, { x: 0, y: 0, design: appearance.design }]))
      const nextRoom = { ...roomDecor, items, furniture: {} }
      setBeforeClear(null)
      try {
        setDecor(saveRoomDecor(browserStorage, homeId, decorRoom, nextRoom))
      } catch {
        setDecor(previous => ({ ...previous, [homeId]: { ...previous[homeId], [decorRoom]: nextRoom } }))
        setStorageError('Room changes could not be saved in this browser.')
      }
    }
    setRoomReset(previous => ({ ...previous, [room]: (previous[room] ?? 0) + 1 }))
  }

  function replaceHouseDecor(next: WorldDecor) {
    const layout = loadWorldDecor(browserStorage)
    if (next[homeId]) layout[homeId] = next[homeId]
    else delete layout[homeId]
    setDecor(layout)
    try {
      writeWorldDecor(browserStorage, layout)
    } catch {
      setStorageError('Room changes could not be saved in this browser.')
    }
  }

  function clearFurnishings() {
    if (!decorating) return
    const latest = loadWorldDecor(browserStorage)
    const current = latest[homeId] ? latest : decor
    setBeforeClear({ id: homeId, decor: current })
    replaceHouseDecor(clearHomeDecor(current, homeId))
  }

  function undoClearFurnishings() {
    if (!decorating || beforeClear?.id !== homeId) return
    replaceHouseDecor(beforeClear.decor)
    setBeforeClear(null)
  }

  function claimGardenPack() {
    if (!decorating) return
    try {
      setInventory(grantDecorItems(browserStorage, GARDEN_DECOR))
    } catch {
      setStorageError('Catalog items could not be saved in this browser.')
    }
  }

  function endHug(character: CharacterId) {
    clearTimeout(hugTimers.current.get(character))
    hugTimers.current.delete(character)
    setHugs(previous => {
      const next = { ...previous }
      delete next[character]
      return next
    })
  }

  function endAllHugs() {
    hugTimers.current.forEach(timer => clearTimeout(timer))
    hugTimers.current.clear()
    setHugs({})
  }

  function letGoPlush(plush: PlushieId, to: CharacterId | null) {
    const owner = home.plushies?.[plush]
    if (owner ? !residents.includes(owner) : !ROOM_PLUSHIES[home.room].some(id => id === plush)) return
    if (to !== null && !residents.includes(to)) to = null
    if (to === null) {
      setHome(previous => homeReducer(previous, { type: 'release', plushie: plush }, null))
      return
    }
    const holder = to
    lastTraveler.current = holder
    if ((holder === 'cocoa' && plush === 'bear') || (holder === 'matcha' && plush === 'bunny')) {
      friendEffect(holder, 'favorites')
      discover('favorites', 'giggle')
    }
    setDreams(previous => ({ ...previous, [holder]: 'sleepy-capy' }))
    setHome(previous => homeReducer(previous, { type: 'hold', plushie: plush }, holder))
    playSound('pop')
    clearTimeout(hugTimers.current.get(holder))
    setHugs(previous => ({ ...previous, [holder]: ++hugCount.current }))
    hugTimers.current.set(holder, setTimeout(() => endHug(holder), 2400))
  }

  // The radio turns the music on or off for the whole living room; nobody needs to be selected.
  function toggleRadio() {
    if (home.room !== 'living-room') return
    if (!home.musicPlaying) {
      setDanceSeed(newDanceSeed())
      if (sound) void audio.wake().catch(radioFailure)
    }
    setHome(previous => homeReducer(previous, { type: 'music' }, state.active ?? null))
  }

  function toggleFireplace() {
    setHome(previous => homeReducer(previous, { type: 'fireplace' }, null))
    playRoomCue(fireplaceOn ? 'fire-out' : 'fire-light')
  }

  function endServing(recipient: CharacterId) {
    clearTimeout(feedingTimers.current.get(recipient))
    feedingTimers.current.delete(recipient)
    setServings(previous => {
      const next = { ...previous }
      delete next[recipient]
      return next
    })
  }

  function prepareFood(action: PrepAction) {
    setHome(previous => {
      const next = homeReducer(previous, { type: 'prepare', action }, null)
      const bake = previous.kitchen?.baking
      if (action.type !== 'collect-baking' || next === previous || bake?.phase !== 'ready') return next
      const secret = secretRecipe(bake.recipe, bake.ingredients)
      return secret && !previous.secretRecipes?.includes(secret)
        ? { ...next, secretRecipes: [...(previous.secretRecipes ?? []), secret], discoveries: discoveriesWith(previous.discoveries, ['recipes']) } : next
    })
    switch (action.type) {
      case 'pour': case 'pour-batter': case 'brew': playRoomCue('pour'); break
      case 'chop': playRoomCue('chop'); break
      case 'plate-whole': case 'plate-slice': case 'finish-plate': case 'add-baking': case 'collect-baking': case 'load-board': case 'add':
        playRoomCue('food'); break
      case 'clear': case 'clear-board': case 'clear-baking': playSound('pop'); break
      case 'scrub-pan': playSound('soap'); break
      case 'rinse-pan': playSound('pop'); break
      case 'add-jelly': case 'chill-jelly': case 'use-baking-tool': playRoomCue('food'); break
    }
  }

  function serve(id: number, recipient: CharacterId, piece?: number) {
    if (home.room !== 'kitchen' || !residents.includes(recipient)) return
    const snack = kitchen.ready.find(item => item.id === id)?.snack
    const portion = snack && takeServingPiece(snack, piece)
    if (!portion) return
    setHome(previous => homeReducer(previous, { type: 'serve', id, piece }, recipient))
    serveMeal(portion.meal, recipient)
  }

  function serveMeal(snack: PreparedServing, recipient: CharacterId) {
    playRoomCue(snack.kind === 'drink' ? 'sip' : 'eat')
    if (snack.ingredients.includes(FAVORITE_FLAVORS[recipient])) {
      discover('favorites', 'giggle')
      friendEffect(recipient, 'favorites')
    }
    setDreams(previous => ({ ...previous, [recipient]: 'recipes' }))
    clearTimeout(feedingTimers.current.get(recipient))
    setServings(previous => ({ ...previous, [recipient]: { phase: 'meal', snack, beat: (previous[recipient]?.beat ?? 0) + 1 } }))
    feedingTimers.current.set(recipient, setTimeout(() => {
      if (!isSmoothie(snack)) { endServing(recipient); return }
      setServings(previous => {
        const meal = previous[recipient]
        return meal?.phase === 'meal' ? { ...previous, [recipient]: { phase: 'shiver', beat: meal.beat } } : previous
      })
      feedingTimers.current.set(recipient, setTimeout(() => endServing(recipient), SMOOTHIE_SHIVER_TIME))
    }, MEAL_TIME))
  }

  const picnic = home.picnic ?? FRESH_PICNIC

  function packPicnic(id: number) {
    const item = kitchen.ready.find(entry => entry.id === id)
    if (!item || packPicnicItem(picnic, item.snack) === picnic) return
    setHome(previous => {
      const kitchen = previous.kitchen
      if (!kitchen || previous.room !== 'kitchen') return previous
      const item = kitchen.ready.find(entry => entry.id === id)
      if (!item) return previous
      const basket = previous.picnic ?? FRESH_PICNIC
      const packed = packPicnicItem(basket, item.snack)
      return packed === basket ? previous
        : { ...previous, picnic: packed, kitchen: { ...kitchen, ready: kitchen.ready.filter(entry => entry.id !== id) } }
    })
    playSound('pop')
  }

  const dropPicnic: PicnicDrop = (position, recipient) => {
    setHome(previous => ({
      ...previous, picnic: placePicnic(previous.picnic ?? FRESH_PICNIC, previous.room, position,
        recipient && residents.includes(recipient) ? recipient : null),
    }))
    playSound('pop')
  }

  function togglePicnic() {
    if ('holder' in picnic.location || picnic.location.room !== home.room) return
    if (!picnic.location.open && picnic.contents.length) discover('picnic', 'pop')
    else playSound('pop')
    setHome(previous => {
      const basket = previous.picnic ?? FRESH_PICNIC
      const { location } = basket
      if ('holder' in location || location.room !== previous.room) return previous
      return { ...previous, picnic: { ...basket, location: { ...location, open: !location.open } } }
    })
  }

  function sharePicnic(id: number, recipient: CharacterId, piece?: number) {
    if (!residents.includes(recipient)) return
    const portion = takePicnicItem(picnic, id, piece)
    if (!portion) return
    setHome(previous => {
      const result = previous.picnic && takePicnicItem(previous.picnic, id, piece)
      return result ? { ...previous, picnic: result.picnic } : previous
    })
    serveMeal(portion.meal, recipient)
  }

  function findBakingTool(tool: BakingTool) {
    setHome(previous => previous.bakingTools?.includes(tool) ? previous : { ...previous, bakingTools: [...(previous.bakingTools ?? []), tool] })
    playSound('chime')
  }

  function findLetterMagnet(id: number) {
    setHome(previous => {
      const moves = previous.letterMagnets ?? []
      const letterMagnets = collectMagnet(moves, id)
      return letterMagnets === moves ? previous
        : { ...previous, letterMagnets, discoveries: discoveriesWith(previous.discoveries, ['magnets']) }
    })
    playSound('chime')
  }

  function startShower(recipient: CharacterId | null) {
    if (home.room !== 'bathroom' || (recipient !== null && !residents.includes(recipient))) return
    if (recipient !== null) {
      setDreams(previous => ({ ...previous, [recipient]: 'boat' }))
      dispatch({ type: 'select', character: recipient })
      dispatch({ type: 'air', edits: wholeHeadRinse(state.looks[recipient]), checkpoint: true })
      setTool(null)
    }
    setRinse({ recipient })
    playSound('wash')
  }

  function turnShowerHandle() {
    const room = playArea.current
    const stall = room?.querySelector('[data-shower-stall]')?.getBoundingClientRect()
    // The top center of the name tag is where the friend's feet meet the floor.
    const showering = room && stall ? residents.filter(id => {
      if (id === bather) return false
      const tag = room.querySelector(`[data-resident="${id}"] .resident-tag`)?.getBoundingClientRect()
      if (!tag) return false
      const x = (tag.left + tag.right) / 2
      return x >= stall.left && x <= stall.right && tag.top >= stall.top && tag.top <= stall.bottom
    }) : []
    startShower(showering.find(id => id === state.active) ?? showering[0] ?? null)
  }

  function wrapInBathTowel(id: BathTowelId, recipient: CharacterId, area: BathTowelArea) {
    if (home.room !== 'bathroom' || !residents.includes(recipient)) return
    setBathTowels(previous => placeBathTowel(previous, id, recipient, area))
    if (area === 'hair') {
      const edits = state.looks[recipient].hair.flatMap((strand, index) => strand.wetness ? [{ index, wetness: 0 }] : [])
      if (edits.length) {
        dispatch({ type: 'select', character: recipient })
        dispatch({ type: 'air', edits, checkpoint: true })
      }
    }
    discover('towel', 'pop')
  }

  function takeOffBathTowel(id: BathTowelId) {
    setBathTowels(previous => {
      const next = { ...previous }
      delete next[id]
      return next
    })
    playSound('shake')
  }

  function placeSockPuppet(id: SockPuppet, position: Spot | null) {
    setSockPuppets(previous => {
      if (position) return { ...previous, [id]: { kind: 'floor', position } }
      const next = { ...previous }
      delete next[id]
      return next
    })
  }

  function workOnHair(recipient: CharacterId, edit: ShelfEdit, checkpoint: boolean) {
    if (!hairRoom || !residents.includes(recipient)) return
    dispatch({ type: 'select', character: recipient })
    switch (edit.tool) {
      case 'soap':
        dispatch({ type: 'style', tool: 'soap', strands: edit.strands, color, direction: 0, checkpoint })
        if (checkpoint) setShampooBeat(beat => beat + 1)
        break
      case 'curl':
        dispatch({ type: 'curl', edits: edit.edits, checkpoint })
        break
      case 'crimp':
        dispatch({ type: 'crimp', edits: edit.edits, checkpoint })
        break
      case 'grow': case 'snip':
        dispatch({ type: 'lengths', edits: edit.edits, checkpoint })
        break
      case 'brush': case 'comb':
        dispatch({ type: 'pose', locks: edit.locks, checkpoint })
        break
      case 'blower': case 'wash':
        dispatch({ type: 'air', edits: edit.edits, checkpoint })
        break
      case 'color':
        dispatch({ type: 'spray', edits: edit.edits, checkpoint })
        break
    }
    setTool(null)
    playSound(edit.tool)
  }

  function toggleShelfTool(id: ShelfToolId) {
    if (id === 'soap-bar' || id === 'shampoo') setSoapSource(id)
    setTool(heldShelfTool === id ? null : id === 'soap-bar' || id === 'shampoo' ? 'soap' : id)
  }

  // Choosing a color takes a new can out of the caddy. Only five stay out: a sixth sends the oldest away.
  function spawnCan(paint: string) {
    const added = addCan(cans, nextCan.current++, paint)
    setCans(added.cans)
    if (heldCan !== null && added.evicted.some(can => can.id === heldCan)) setTool(null)
    setModal(null)
    playSound('pop')
  }

  // Tapping a can (or pressing Enter on it) holds it for spraying with the capybara's own drag, tapping it again puts it down.
  function toggleCan(can: SprayCan) {
    if (heldCan === can.id) return setTool(null)
    setColor(can.paint)
    setCanInHand(can.id)
    setTool('color')
  }

  function pickMakeup(job: MakeupJob) {
    setMakeupJob(job)
    setModal(null)
    playSound('pop')
  }

  // The tool's own timer decides when makeup goes on (or comes off), so a friend's look only changes while it is held to their face.
  function applyMakeup(recipient: CharacterId, { slot, item }: MakeupChange) {
    if (!hairRoom || !residents.includes(recipient)) return
    dispatch({ type: 'select', character: recipient })
    dispatch({ type: 'wear', slot, item })
    playSound('pop')
  }

  // Without a hand to hold it there, Enter on the makeup tool does its job for the selected friend.
  function touchUpMakeup(recipient: CharacterId) {
    const change = makeupJob && directChange(makeupJob, state.looks[recipient])
    if (change) applyMakeup(recipient, change)
  }

  // A bottle brought to a friend, or Enter on it, opens the close-up where their nails are painted.
  function paintNails(recipient: CharacterId) {
    if (!hairRoom || !residents.includes(recipient)) return
    dispatch({ type: 'select', character: recipient })
    setModal('nails')
    playSound('pop')
  }

  // The blush brush works the same way: brought to a friend, or Enter on it, it opens the close-up where their cheeks are brushed.
  function brushBlush(recipient: CharacterId) {
    if (!hairRoom || !residents.includes(recipient)) return
    dispatch({ type: 'select', character: recipient })
    setModal('blush')
    playSound('pop')
  }

  // The mirror opens the updo picker for the selected friend; with nobody here it opens the roster instead.
  function openUpdos() {
    setModal(look ? 'updos' : 'roster')
    playSound('pop')
  }

  function putHairUp(style: Hairstyle) {
    if (!look) return
    dispatch({ type: 'hairstyle', ...styleHair(look, style, tie) })
    setModal(null)
    playSound()
  }

  function letDown() {
    if (!look) return
    dispatch({ type: 'hairstyle', ...letHairDown(look) })
    setModal(null)
    playSound('pop')
  }

  // Picking a tie also swaps the ties already in the hair, or takes them out for "no tie".
  function chooseTie(next: HairTie | null) {
    setTie(next)
    const retied = look && retieHair(look, next)
    if (!retied) return
    dispatch({ type: 'hairstyle', ...retied })
    playSound('pop')
  }

  function leavePond(character: CharacterId) {
    setPondSwimmers(previous => {
      if (!previous[character]) return previous
      const swimmers = { ...previous }
      delete swimmers[character]
      return swimmers
    })
  }

  function moveResident(character: CharacterId, position: Spot, surface: ResidentSurface, feet?: Spot) {
    if (surface === 'bath') {
      setBather(character)
      if (rinse?.recipient === character) setRinse(null)
      playSound('wash')
      return
    }
    if (bather === character) setBather(null)
    if (surface === 'swing') {
      if (yard.wateringCan?.friend === character) lastWaterTarget.current = null
      leavePond(character)
      setYardSwing({ rider: character, moving: true })
      setDreams(previous => ({ ...previous, [character]: 'sleepy-capy' }))
      playSound('boing')
      return
    }
    if (yardSwing.rider === character) setYardSwing({ rider: null, moving: false })
    if (surface && typeof surface === 'object' && 'pond' in surface) {
      if (yard.wateringCan?.friend === character) lastWaterTarget.current = null
      setPondSwimmers(previous => ({ ...previous, [character]: surface.pond }))
      setDreams(previous => ({ ...previous, [character]: 'puddles' }))
      playSound('wash')
      return
    }
    leavePond(character)
    const surfacePlay = surface && typeof surface === 'object' ? surface.yardPlay : null
    const bedSide = surface === 'left' || surface === 'right' ? surface : null
    const now = Date.now()
    if (bedSide) setOutsideNow(now)
    setHome(previous => {
      const moved = homeReducer(previous, { type: 'move', position, bedSide }, character)
      if (!bedSide || previous.sleepers?.includes(character) || !moved.sleepers?.includes(character)) return moved
      const clock = clockFor(previous, now)
      const morning = changeOutside(clock, 'morning', now)
      return morning === clock ? moved : { ...moved, weatherClock: morning }
    })
    if (surface === 'shower') startShower(character)
    else if (rinse?.recipient === character) setRinse(null)
    const watered = home.room === 'backyard' && feet && yard.wateringCan?.friend === character
      ? waterNearCharacter(yard.wateringCan, feet) : false
    if (surfacePlay) playInYard(surfacePlay, character)
    else if (bedSide) discover('dream', 'chime')
    else if (!watered && !surface && friendPlays[character]?.kind !== 'greetings') {
      const neighbor = residents.find(id => {
        if (id === character || id === bather || pondSwimmers[id] || yardSwing.rider === id || home.sleepers?.includes(id)) return false
        const spot = positions?.[id] ?? DEFAULT_POSITIONS[id]
        return Math.abs(spot.x - position.x) < .14 && Math.abs(spot.y - position.y) < .22
      })
      if (neighbor) {
        friendEffect(character, 'greetings')
        friendEffect(neighbor, 'greetings')
        discover('greetings', 'giggle')
      }
    }
  }

  function chooseResident(character: CharacterId) {
    if (!canSelect(character)) return
    if (!residents.includes(character)) {
      const [from] = locations[character]
      if (character !== 'mochi' && from === 'bedroom') setHome(previous => wakeResident(previous, character))
      setLocations(previous => ({ ...previous, [character]: character === 'mochi' ? [...previous.mochi, home.room] : [home.room] }))
    }
    if (state.active !== character) playSound()
    dispatch({ type: 'select', character })
    setModal(null)
  }

  function removeResident(character: CharacterId) {
    const hasAnotherRoom = locations[character].some(room => room !== home.room)
    if (yard.wateringCan?.friend === character) {
      lastWaterTarget.current = null
      setYardWatering(previous => previous?.carrier?.friend === character ? null : previous)
    }
    if (bather === character) setBather(null)
    if (!hasAnotherRoom) setBathTowels(previous => {
      const next = { ...previous }
      for (const id of BATH_TOWEL_IDS) if (next[id]?.recipient === character) delete next[id]
      return next
    })
    if (!hasAnotherRoom) setSockPuppets(previous => {
      const next = { ...previous }
      for (const id of SOCK_PUPPETS) {
        const place = next[id]
        if (place?.kind === 'worn' && place.friend === character) next[id] = { kind: 'floor', position: PUPPET_FLOOR[id] }
      }
      return next
    })
    if (rinse?.recipient === character) setRinse(null)
    if (yardSwing.rider === character) setYardSwing({ rider: null, moving: false })
    leavePond(character)
    setHome(previous => {
      const next = home.room === 'bedroom' ? wakeResident(previous, character) : previous
      if (hasAnotherRoom) return next
      const released = releasePlushies(returnYardTools(next, character), character)
      const basket = released.picnic
      return basket && 'holder' in basket.location && basket.location.holder === character
        ? { ...released, picnic: placePicnic(basket, released.room, { x: 780, y: 470 }, null) } : released
    })
    endHug(character)
    if (feedingTimers.current.has(character)) endServing(character)
    setLocations(previous => ({ ...previous, [character]: previous[character].filter(room => room !== home.room) }))
    if (state.active === character) {
      const next = residents.find(id => id !== character) ?? null
      dispatch({ type: 'select', character: next })
      if (!next) setHome(previous => ({ ...previous, activity: null }))
    }
    setModal(null)
  }

  function yardAction(action: BackyardAction) {
    if (action.type === 'hold-can' || action.type === 'set-down-can') {
      lastWaterTarget.current = null
      setYardWatering(previous => previous?.carrier ? null : previous)
    }
    const now = Date.now()
    const playTime = readFlowerTime()
    setHome(previous => homeReducer(previous, { type: 'backyard', action,
      playTime, firefliesOut: action.type === 'catch-firefly' && firefliesOutside(outsideAt(clockFor(previous, now), now)) }, null))
    if (action.type === 'discard-flower') playSound('pop')
    if ((action.type === 'pick-flower' || action.type === 'place-flower') && typeof action.target === 'object'
      && fairOutside(outside) && outside.phase !== 'night') {
      const { friend } = action.target
      friendEffect(friend, 'flowers')
      setDreams(previous => ({ ...previous, [friend]: 'flowers' }))
    }
  }

  function moveVase(id: number, position: Spot, recipient: CharacterId | null) {
    const canCarry = recipient && !yardVases(yard).some(({ location }, index) =>
      index !== id && 'holder' in location && location.holder === recipient)
    lastWaterTarget.current = null
    setYardWatering(previous => previous?.target === vaseTarget(id) ? null : previous)
    yardAction({ type: 'move-vase', id, location: canCarry ? { holder: recipient } : { room: home.room, position } })
  }

  function releaseJar(origin: Spot) {
    if (jarOpening && !yard.fireflies.length) return
    setJarRelease({ origin, flies: yard.fireflies })
    jarMoment.play(3600)
    if (yard.fireflies.length === YARD_LIMIT) discover('firefly-show', 'chime')
    else playSound('pop')
    yardAction({ type: 'release-fireflies' })
  }

  function sweepGarden(carry: Carry | null) {
    const point = carry && waterDragPoint(carry)
    if (!point || !carry) {
      waterSweep.current = null
      return
    }
    const previous = waterSweep.current?.pointer === carry.id ? waterSweep.current
      : { pointer: carry.id, point: waterDragPoint(carry, carry.start) ?? point, seen: new Set<number>(), lastSound: -Infinity }
    const slots = wateredGardenSlots(previous.point, point).filter(slot => !previous.seen.has(slot))
    waterSweep.current = previous
    previous.point = point
    if (!slots.length) return
    for (const slot of slots) previous.seen.add(slot)
    yardAction({ type: 'water-garden', slots })
    const now = performance.now()
    if (now - previous.lastSound >= WATERING_TIME) {
      if (previous.lastSound === -Infinity && fairOutside(outside) && outside.phase !== 'night') discover('flowers')
      previous.lastSound = now
      playSound('watering-can')
    }
  }

  function waterYard(target: WaterTarget, carrier?: YardPaw, nearX?: number) {
    const end = waterTargetSpot(yard, target, nearX)
    if (!end) return false
    const across = nearX === undefined ? 0 : end.x - nearX
    const direction = Math.abs(across) < 9 ? carrier?.side : across < 0 ? 'left' : 'right'
    setYardWatering({ target, end, beat: ++wateringBeat.current, carrier, direction })
    yardAction(target === 'garden' ? { type: 'water-garden', slots: wateredGardenSlots(end, end) } : { type: 'water-vase', target })
    playSound('watering-can')
    return true
  }

  function waterNearCharacter(carrier: YardPaw, feet: Spot) {
    const target = nearbyWaterTarget(feet, yard)
    const last = lastWaterTarget.current
    if (last && target === last.target && (target !== 'garden' || Math.abs(feet.x - last.x) < 22)) return false
    lastWaterTarget.current = target === null ? null : { target, x: feet.x }
    return target !== null && waterYard(target, carrier, feet.x)
  }

  function tapOutside(control: WeatherControl) {
    const now = Date.now()
    setOutsideNow(now)
    setHome(previous => ({ ...previous, weatherClock: changeOutside(clockFor(previous, now), control, now) }))
    if (control === 'day-night') playSound('chime')
  }

  function switchMapTime() {
    const now = Date.now()
    const sunrise = outside.phase === 'night'
    const sync = (previous: HomeState) => ({
      ...previous, weatherClock: startDayPhase(clockFor(previous, now), sunrise ? 'morning' : 'night', now),
    })
    setOutsideNow(now)
    setCapyHome(sync)
    setWillowHome(sync)
    playNotes(sunrise ? [523, 659, 784] : [784, 659, 523], true)
  }

  const roomItems = home.room === 'kitchen' ? <KitchenItems decor={roomDecor} active={state.active} kitchen={kitchen} sinkRunning={sinkRunning} onToggleSink={() => setSinkRunning(running => !running)}
    onPrepare={prepareFood} onServe={serve} onBlendRunning={setBlenderRunning} secrets={home.secretRecipes}
    magnets={home.letterMagnets ?? []} onMoveMagnet={magnet => setHome(previous => ({
      ...previous, letterMagnets: placeMagnet(previous.letterMagnets ?? [], magnet),
      discoveries: discoveriesWith(previous.discoveries, ['magnets']),
    }))}
    tools={home.bakingTools} onFindTool={findBakingTool} onPack={packPicnic} discover={discover} />
    : home.room === 'backyard' ? <BackyardItems yard={yard} time={flowerTime} outside={outside} rider={yardSwing.rider} swinging={yardSwing.moving}
      acorn={yardAcorn} onAcorn={setYardAcorn}
      onSwing={() => { if (!yardSwing.moving) playSound('boing'); setYardSwing(swing => ({ ...swing, moving: !swing.moving })) }}
      onAction={yardAction} onOutside={tapOutside} onSound={playSound} discover={discover} watering={yardWatering}
      onWater={(target, nearX) => waterYard(target, undefined, nearX)} onSweep={sweepGarden}
      onMoveVase={moveVase} onReleaseJar={releaseJar} jarOpening={jarOpening} releasedFlies={jarOpening ? jarRelease?.flies : undefined} />
    : hairRoom ? <><BathSupplies decor={roomDecor} salon={home.room === 'salon'} active={state.active} onWork={workOnHair} onFlutter={setShelfFlutter} looks={state.looks} graphics={graphics.quality} fps={graphics.fps}
      heldTool={heldShelfTool} onToggle={toggleShelfTool} onOpenSprays={() => setModal('spray')} onOpenUpdos={openUpdos}
      makeupJob={makeupJob} polish={polish} blush={blush} onOpenMakeup={() => setModal('makeup')}
      onMakeup={applyMakeup} onUseMakeup={touchUpMakeup} onPaintNails={paintNails} onBlush={brushBlush} />
      {home.room === 'bathroom' && <MovedDecor id="shower" decor={roomDecor}><ShowerHandle running={rinse !== null} onStart={turnShowerHandle} />{rinse && <ShowerWater />}</MovedDecor>}</>
    : home.room === 'bedroom' ? <WardrobeDoors decor={roomDecor} onOpen={furniture => setModal(look ? furniture : 'roster')} />
    : home.room === 'living-room' ? <LivingItems decor={roomDecor} playing={home.musicPlaying} fireplaceOn={fireplaceOn} lampsOff={home.lampsOff}
      curtainsClosed={curtainsClosed} photos={photos} cyclingPhotos={visible && modal === null}
      onFireplace={toggleFireplace} onRadio={toggleRadio} onCamera={openBooth} /> : null
  const extraPlay = home.room === 'living-room' ? <LivingDiscoveries decor={roomDecor} discover={discover} notes={playNotes} curtainsClosed={curtainsClosed}
    onCurtains={() => {
      setHome(previous => homeReducer(previous, { type: 'curtains' }, null))
      discover('curtains', 'shake')
    }}
    fireLit={fireplaceOn} lampsOff={Boolean(home.lampsOff?.includes('floor') && home.lampsOff.includes('side-table'))} onMouse={() =>
      setHome(previous => previous.mouseTrail !== undefined && previous.mouseTrail < MOUSE_TRAIL.length ? previous : { ...previous, mouseTrail: 0 })} />
    : home.room === 'bathroom' ? <BathDiscoveries decor={roomDecor} discover={discover} shower={rinse !== null} active={state.active}
      taps={bathTaps} temperature={bathWater} onTap={tap => setBathTaps(taps => toggleBathTap(taps, tap))}
      towels={bathTowels} onWrap={wrapInBathTowel} />
      : home.room === 'bedroom' ? <><BedroomDiscoveries decor={roomDecor} discover={discover} notes={playNotes} />
        <BedroomPuppets decor={roomDecor} active={state.active} puppets={sockPuppets} discover={discover} onDrag={setDraggingPuppet}
          onRelease={() => setSockPuppets(releaseSockPuppets)} onPlace={placeSockPuppet}
          onEquip={(id, recipient, hand) => setSockPuppets(previous => putOnSockPuppet(previous, id, recipient, hand))} /></>
        : home.room === 'backyard' ? <YardDiscoveries discover={discover} outside={outside} active={state.active} look={look} onPlay={playInYard} /> : null
  const furniture = <><RoomLamps room={home.room} decor={roomDecor} off={home.lampsOff} onToggle={lamp => setHome(previous => homeReducer(previous, { type: 'lamp', lamp }, null))} />
    <RoomPlushies room={home.room} decor={roomDecor} active={state.active} held={home.plushies ?? {}} onTake={letGoPlush} />{roomItems}{extraPlay}
    <PicnicBasket picnic={picnic} room={home.room} active={state.active} onDrop={dropPicnic} onToggle={togglePicnic} onServe={sharePicnic} />
    {home.room !== 'backyard' && <RoomVases yard={yard} room={home.room} time={flowerTime} onDrop={moveVase} onTap={(id, _, wilted) => {
      if (wilted !== undefined) yardAction({ type: 'discard-flower', source: { target: vaseTarget(id), index: wilted } })
    }} />}
    {home.room === 'living-room' && !isItemRemoved(roomDecor, 'toy-basket') && <LivingBall basketShift={anchorOffset(roomDecor, 'toy-basket', BALL_BASKET.x, BALL_BASKET.y)} active={state.active} onPlay={setBallReaction} onSound={playSound} />}
    {homeRoom && homeRoom !== 'kitchen' && <div className="shelf-stock discovery-stock">
      <MovedDecor id={homeRoom === 'living-room' ? 'music-rug' : homeRoom === 'bathroom' ? 'bathtub' : 'story-bench'} decor={roomDecor}>
        <HiddenBakingTool key={homeRoom} room={homeRoom} found={home.bakingTools} onFind={findBakingTool} />
      </MovedDecor>
    </div>}
    <HiddenLetterMagnets room={home.room} decor={roomDecor} moves={home.letterMagnets ?? []} onFind={findLetterMagnet} />
    {homeRoom && <MouseTrail key={homeRoom} room={homeRoom} mouseHere={mouseHere} mouseNext={mouseNext} onRoom={changeRoom}
      onMouse={() => {
        if (!mouseHere) return
        if (home.room === 'backyard') discover('mouse', 'chime')
        if (home.room === 'living-room') return
        setHome(previous => {
          const step = previous.mouseTrail ?? -1
          return MOUSE_TRAIL[step] === previous.room ? { ...previous, mouseTrail: step + 1 } : previous
        })
      }} />}
  </>
  const onWindowBird = home.discoveries?.includes('visitors') ? undefined : () => discover('visitors')
  // Above the friends, so a can stays within reach wherever it falls.
  const sprayCans = hairRoom && cans.length > 0 ? <SprayCans cans={cans} active={state.active} held={heldCan} looks={state.looks}
    graphics={graphics.quality} fps={graphics.fps} onWork={workOnHair} onFlutter={setShelfFlutter} onToggle={toggleCan}
    onDrop={(id, base) => setCans(previous => dropCan(previous, id, base))} onSettle={id => setCans(previous => settleCan(previous, id))} /> : null
  const serving = state.active ? servings[state.active] : undefined
  const activeRinse = state.active !== null && rinse?.recipient === state.active
  function renderResidents(picture?: ResidentPicture) {
    return <>{outdoors ? <div className="backyard-furniture">{furniture}</div> : furniture}
      <RoomResidents active={state.active} residents={residents} looks={state.looks} positions={positions}
      movable={!toolInHand} onSelect={chooseResident} onMove={moveResident} picture={picture} servings={servings} decor={roomDecor}
      bather={isItemRemoved(roomDecor, 'bathtub') ? null : bather} bathTemperature={bathWater} towels={bathTowels} onTakeOffTowel={takeOffBathTowel}
      sockPuppets={sockPuppets} draggingPuppet={draggingPuppet} onTakeOffPuppet={id => placeSockPuppet(id, PUPPET_FLOOR[id])}
      onBathRinse={character => {
        dispatch({ type: 'bath-rinse', character })
        playSound('wash')
      }}
      backyard={yard} backyardDropTargets={home.room === 'backyard'} swingRider={yardSwing.rider} swingMoving={yardSwing.moving} onBackyardAction={yardAction}
      onReleaseJar={releaseJar} jarOpening={jarOpening}
      yardWatering={yardWatering} onMoveVase={moveVase} flowerTime={flowerTime} onSweepGarden={outdoors ? sweepGarden : undefined}
      ballReaction={ballReaction}
      pondSwimmers={pondSwimmers} friendPlays={friendPlays} dreams={dreams}
      picnicHolder={'holder' in picnic.location ? picnic.location.holder : undefined} onDropPicnic={dropPicnic}
      onLiftFromSwing={() => setYardSwing(swing => ({ ...swing, moving: false }))}
      sleepers={home.room === 'bedroom' && !isItemRemoved(roomDecor, 'bed') ? home.sleepers : undefined} holdings={holdings} hugs={hugs} dances={dances} onLetGoPlush={(plush, _from, to) => letGoPlush(plush, to)} />
      {home.room === 'backyard' && yardWatering?.carrier && <HeldWaterStream key={yardWatering.beat} watering={yardWatering} />}
      {jarOpening && jarRelease && jarRelease.flies.length > 0 && <div className="backyard-bubbles">
        <FireflyFormation key={jarOpening} origin={jarRelease.origin} flies={jarRelease.flies.length} />
      </div>}
      {sprayCans}</>
  }

  const interiorTitle = homeRoom ? (inWillowHome ? 'Willow Cottage' : 'Home') : 'Salon'
  const canFullscreen = typeof document !== 'undefined' && document.fullscreenEnabled

  async function toggleFullscreen() {
    setFullscreenMessage('')
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
      setModal(null)
    } catch {
      setFullscreenMessage('Full screen is unavailable in this window.')
    }
  }

  const travelProps = {
    holdings, hugs, sockPuppets, backyard: capyYard, flowerTime: capyFlowers.time,
    onTakeOffPuppet: (id: SockPuppet) => placeSockPuppet(id, PUPPET_FLOOR[id]),
    picnicHolder: capyHome.picnic && 'holder' in capyHome.picnic.location ? capyHome.picnic.location.holder : undefined,
    onDropPicnic: (position: Spot, recipient: CharacterId | null) => setCapyHome(previous => ({
      ...previous, picnic: placePicnic(previous.picnic ?? FRESH_PICNIC, previous.room, position, recipient),
    })),
    onMoveVase: (id: number, position: Spot, recipient: CharacterId | null) => setCapyHome(previous => ({
      ...previous, backyard: updateBackyard(backyardState(previous.backyard, previous.backyardFlowers),
        { type: 'move-vase', id, location: recipient ? { holder: recipient } : { room: previous.room, position } }),
    })),
    onBackyardAction: (action: BackyardAction) => setCapyHome(previous => ({
      ...previous, backyard: updateBackyard(backyardState(previous.backyard, previous.backyardFlowers), action),
    })),
    onLetGoPlush: (plush: PlushieId, _from: CharacterId, to: CharacterId | null) => {
      if (to) lastTraveler.current = to
      setCapyHome(previous => homeReducer(previous, to ? { type: 'hold', plushie: plush } : { type: 'release', plushie: plush }, to))
    },
  }
  return <PetRoster.Provider value={pets}><div className="game world-game" data-view={view} data-mode={decorating ? 'decorate' : 'play'} data-graphics={graphics.quality} data-low-power={graphics.fps === 30}>
    <nav className="world-hud" aria-label="World navigation">
      {view !== 'globe' && <button className="world-button globe-return" type="button" {...globeTap}><WorldControlArt action="map" /><span>Map</span></button>}
      {journey && view !== 'street' && <button className="world-button street-return" type="button" aria-label="Back to street" {...streetTap}><WorldControlArt action="street" /><span>Street</span></button>}
      <button className="world-button world-menu-button" type="button" aria-label="Game menu" aria-haspopup="dialog"
        onClick={() => setModal('menu')}><Icon name="settings" size={22} /></button>
    </nav>
    <TravelHands.Provider value={{ home: travelProps, items: worldItems, update: setWorldItems, onTraveler: id => { lastTraveler.current = id } }}>
    <main className="main-shell" ref={worldScene}>
      {(storageError || audioError) && <div className="error-banner" role="alert"><span>{storageError || audioError}</span><button className="round-button" aria-label="Dismiss message" onClick={() => { setStorageError(null); setAudioError(null) }}><Icon name="close" size={18} /></button></div>}
      {view === 'globe' && <WorldGlobe vehicle={vehicle} headingRef={sceneHeading} towns={GLOBE_TOWNS} town={town} phase={outside.phase} onChangeTime={switchMapTime}
        onSelect={destination => setTownId(destination.id)} onExplore={exploreStreet} onEnter={enterBuilding} />}
      {view === 'garage' && <Garage headingRef={sceneHeading} look={state.looks[visitor]} garage={garage} onChange={customizeVehicle} />}
      {view === 'street' && journey && <WorldStreet vehicle={vehicle} headingRef={sceneHeading} look={state.looks[journey.traveler]} phase={outside.phase}
        parking={journey.parking} heading={journey.heading} onEnter={arriveFromStreet} onTownChange={setTownId} onHorn={() => playSound('horn')} />}
      {view === 'little-library' && <Suspense fallback={null}><LittleLibrary inside={owlRoom} onInside={setOwlRoom} key={resetStamp} headingRef={focusPlaceHeading} looks={state.looks} outside={outside}
        traveler={visitor} onChime={() => playSound('chime')} /></Suspense>}
      {view === 'pond-garden' && <Suspense fallback={null}><PondGarden onChime={() => playSound('chime')} key={resetStamp} headingRef={focusPlaceHeading} traveler={visitor} looks={state.looks} phase={outside.phase} /></Suspense>}
      {view === 'toy-shop' && <Suspense fallback={<p className="scene-caption toy-shop-loading" role="status">Opening Toy Shop…</p>}>
        <ToyShop key={resetStamp} headingRef={focusPlaceHeading} outside={outside} storage={browserStorage}
          looks={state.looks} traveler={visitor} onSound={playSound}
          active={visible && modal === null} fps={graphics.fps} onPet={discoverPet} />
      </Suspense>}
      {view === 'bakery' && <Bakery key={`${itemRoom}-${resetStamp}`} headingRef={sceneHeading} outside={outside}
        looks={state.looks} traveler={visitor} onSound={playSound}
        pantry={inBakeryPantry} onPantry={setInBakeryPantry} storage={browserStorage} onPet={discoverPet} />}
      {view !== 'toy-shop' && view !== 'bakery' && isCapyShop(view) && <CapyStreetShop key={`${view}-${resetStamp}`} shop={view} headingRef={sceneHeading}
        looks={state.looks} traveler={visitor} outside={outside} storage={browserStorage}
        onPop={() => playSound('pop')} onNotes={playNotes} />}
      {view === 'interior' && <>
        <div className="world-interior-bar">
          <h1 className="sr-only" ref={sceneHeading} tabIndex={-1}>{interiorTitle}</h1>
          {homeRoom && <RoomNavigation room={homeRoom} onRoom={changeRoom} rooms={inWillowHome ? WILLOW_ROOMS : undefined} />}
          <div className="world-interior-actions">
            {decorRoom && <div className="world-modes world-home-mode" role="group" aria-label="Home mode">
              <button className="world-button" type="button" aria-pressed={!decorating} {...playTap}><WorldControlArt action="play" /><span>Play</span></button>
              <button className="world-button" type="button" aria-pressed={decorating} {...decorateTap}><WorldControlArt action="decorate" /><span>Decorate</span></button>
            </div>}
            {playingInside && <CharacterSelectButton onOpen={() => setModal('roster')} />}
          </div>
        </div>
        {decorating && decorRoom && roomDecor ? <DecorateRoom key={`${homeId}-${decorRoom}`} room={decorRoom} homeId={homeId} decor={roomDecor} outside={outside}
          inventory={inventory} onChange={next => changeDecor(decorRoom, next)} onClearHouse={clearFurnishings}
          onUndoClear={beforeClear?.id === homeId ? undoClearFurnishings : undefined} onClaimGarden={claimGardenPack} />
          : inWillowHome && homeRoom ? <WillowCottagePlay key={`${homeRoom}-${resetStamp}`} room={homeRoom} decor={roomDecor} outside={outside} active={state.active}
            play={willowPlay} setPlay={setWillowPlay} onChime={() => playSound('chime')}>
            <RoomResidents active={state.active} residents={residents} looks={state.looks} positions={positions} movable
              onSelect={chooseResident} onMove={moveResident} friendPlays={friendPlays} />
          </WillowCottagePlay>
          : <div className="play-column" key={resetStamp} ref={playArea}>
          {!look ? <section className="studio-panel empty-room" aria-label={`Empty ${ROOM_LABELS[home.room].toLowerCase()}`}>
            <RoomView room={home.room} outside={outside} fireplaceOn={fireplaceOn} decor={roomDecor} onWindowBird={onWindowBird}>{furniture}{sprayCans}</RoomView><p>No one is here yet.</p>
          </section> : <Studio key={home.room} look={look} tool={tool} color={color} clip={clip} dispatch={dispatch} onStyle={playSound} onPutDown={() => { if (home.room === 'bedroom') setClip(null); else setTool(null) }} canUndo={state.history.length > 0} graphics={graphics.quality} fps={graphics.fps} active={visible && modal === null} room={home.room} outside={outside} fireplaceOn={fireplaceOn} decor={roomDecor} onWindowBird={onWindowBird} dance={dances[look.character]} holding={holdings[look.character]} hugBeat={hugs[look.character]} serving={serving} shampooBeat={shampooBeat} rinsing={activeRinse} shelfFlutter={shelfFlutter?.recipient === look.character ? shelfFlutter.offsets : undefined} renderResidents={renderResidents} />}
          {friend && look && <ActivityStatus home={home} resident={friend.id}
            rinseMessage={activeRinse ? `${friend.name} is rinsing under the shower!` : undefined} />}
        </div>}
      </>}
      <WorldItemTransfer scene={worldScene} room={itemRoom} storage={browserStorage} paused={modal !== null}
        playing={!decorating} onReset={resetItems} onSound={playSound} onEat={() => {
          if (sound && visible) void audio.playRoomCue('eat').catch(roomSoundFailure)
        }} resetStamp={resetStamp} />
    </main>
    </TravelHands.Provider>
    {modal && <Modal title={MODAL_TITLES[modal]} onClose={() => setModal(null)}><Suspense fallback={<p className="gallery-note" role="status">Opening your salon...</p>}>
      {modal === 'menu' ? <div className="world-menu-actions">
        {canFullscreen && <button className="world-button" type="button" onClick={() => void toggleFullscreen()}>{fullscreen ? 'Exit full screen' : 'Full screen'}</button>}
        <button className="world-button" type="button" onClick={toggleSound} aria-label={sound ? 'Turn sound off' : 'Turn sound on'} aria-pressed={sound}><Icon name={sound ? 'sound' : 'muted'} size={20} />Sound {sound ? 'on' : 'off'}</button>
        <button className="world-button" type="button" onClick={() => setModal('gallery')} aria-label="My gallery"><Icon name="gallery" size={20} />My gallery{photos.length > 0 && <span className="gallery-count">{photos.length}</span>}</button>
        <button className="world-button" type="button" onClick={() => setModal('settings')}><Icon name="settings" size={20} />Settings and install</button>
        <button className="world-button" type="button" onClick={() => setModal('help')}><Icon name="help" size={22} />How to play</button>
        {fullscreenMessage && <p role="status">{fullscreenMessage}</p>}
      </div>
        : modal === 'gallery' ? <Gallery photos={photos} onRemove={(id) => setPhotos((previous) => previous.filter((photo) => photo.id !== id))} onClose={() => setModal(null)} />
        : modal === 'roster' ? <CharacterRoster active={state.active} room={home.room} locations={locations} looks={state.looks} roomLabels={inWillowHome ? WILLOW_LABELS : undefined}
          onChoose={chooseResident} onRemove={removeResident} />
        : (modal === 'wardrobe' || modal === 'dresser') && look && friend ? <Wardrobe furniture={modal} name={friend.name} look={look} clip={clip} onClip={kind => {
          setClip(kind)
          placingClip.current = kind !== null
          setModal(null)
        }} onWear={() => playSound('dress-up')} dispatch={dispatch} />
        : modal === 'spray' ? <SprayPicker onPick={spawnCan} />
        : modal === 'makeup' ? <MakeupPicker job={makeupJob} onPick={pickMakeup} />
        : modal === 'updos' && look ? <UpdoPanel tie={tie} onTie={chooseTie} onStyle={putHairUp} onLetDown={letDown} />
        : modal === 'nails' && look ? <NailModal look={look} color={polish} canUndo={state.history.length > 0} dispatch={dispatch} onColor={setPolish} onPaint={() => playSound('pop')} />
        : modal === 'blush' && look ? <BlushModal look={look} canUndo={state.history.length > 0} dispatch={dispatch} onBlush={item => {
          if (item !== 'none') setBlush(item)
          playSound('pop')
        }} />
        : modal === 'booth' ? <PhotoBooth looks={state.looks} active={boothHost} scene={scene} onScene={setScene} onSound={playSound} onSnap={takePhoto} unlockedStickers={unlockedStickers} />
        : modal === 'settings' ? <Settings graphics={graphics} pwa={pwa} />
        : <PlayGuide onClose={() => setModal(null)} />}
    </Suspense></Modal>}
  </div></PetRoster.Provider>
}
