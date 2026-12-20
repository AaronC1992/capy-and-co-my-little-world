const LEFT = 640
const RIGHT = 923
const DEPTH_CENTER = 409
const TURN_RADIUS = 76
const STRAIGHT = RIGHT - LEFT
const TURN = Math.PI * TURN_RADIUS
const RAIL_HEIGHT = 0.48
const NEAR = DEPTH_CENTER + TURN_RADIUS * RAIL_HEIGHT
const FAR = DEPTH_CENTER - TURN_RADIUS * RAIL_HEIGHT

export const TOY_TRAIN_TRACK = `M${LEFT} ${NEAR}H${RIGHT}A${TURN_RADIUS} ${TURN_RADIUS * RAIL_HEIGHT} 0 0 0 ${RIGHT} ${FAR}H${LEFT}A${TURN_RADIUS} ${TURN_RADIUS * RAIL_HEIGHT} 0 0 0 ${LEFT} ${NEAR}Z`
export const TOY_TRAIN_LAP = (STRAIGHT + TURN) * 2
export const TOY_TRAIN_CAR_GAP = 68
export const TOY_TRAIN_CARS = [
  { id: 'caboose', label: 'Golden caboose' },
  { id: 'passenger', label: 'Passenger car' },
  { id: 'cargo', label: 'Cargo car' },
] as const
export type ToyTrainCar = typeof TOY_TRAIN_CARS[number]['id']
type Vehicle = 'engine' | ToyTrainCar

export interface TrainPose { x: number; y: number; forwardX: number; forwardDepth: number }
export interface TrainMotion { distance: number; speed: number }

export function toyTrainPose(distance: number): TrainPose {
  const traveled = ((distance % TOY_TRAIN_LAP) + TOY_TRAIN_LAP) % TOY_TRAIN_LAP
  if (traveled < STRAIGHT) return { x: LEFT + traveled, y: NEAR, forwardX: 1, forwardDepth: 0 }
  if (traveled < STRAIGHT + TURN) {
    const angle = Math.PI / 2 - (traveled - STRAIGHT) / TURN_RADIUS
    return bend(RIGHT, angle)
  }
  if (traveled < 2 * STRAIGHT + TURN) {
    return { x: RIGHT - (traveled - STRAIGHT - TURN), y: FAR, forwardX: -1, forwardDepth: 0 }
  }
  return bend(LEFT, -Math.PI / 2 - (traveled - 2 * STRAIGHT - TURN) / TURN_RADIUS)
}

function bend(center: number, angle: number): TrainPose {
  const dx = Math.cos(angle)
  const depth = Math.sin(angle)
  return {
    x: center + TURN_RADIUS * dx, y: DEPTH_CENTER + TURN_RADIUS * depth * RAIL_HEIGHT,
    forwardX: depth, forwardDepth: -dx,
  }
}

const DROP_SAMPLES = Array.from({ length: 132 }, (_, index) => toyTrainPose(index * TOY_TRAIN_LAP / 132))

export function isToyTrainDrop(x: number, y: number) {
  return DROP_SAMPLES.some(point => (x - point.x) ** 2 + (y - point.y) ** 2 <= 36 ** 2)
}

export function toyTrainConsist(distance: number, cars: readonly ToyTrainCar[]) {
  const vehicles: readonly Vehicle[] = ['engine', ...cars]
  return vehicles.map((id, index) => {
    const traveled = distance - index * TOY_TRAIN_CAR_GAP
    return { id, distance: traveled, pose: toyTrainPose(traveled) }
  })
}

export function projectTrain(pose: TrainPose, along: number, across: number, height = 0) {
  return {
    x: pose.x + along * pose.forwardX - across * pose.forwardDepth,
    y: pose.y + (along * pose.forwardDepth + across * pose.forwardX) * RAIL_HEIGHT - height,
  }
}

export function stepToyTrain(motion: TrainMotion, running: boolean, elapsed: number): TrainMotion {
  const seconds = Math.max(0, Math.min(elapsed, 60)) / 1000
  const desired = running ? 128 : 0
  const change = (running ? 157 : 245) * seconds
  const speed = running ? Math.min(desired, motion.speed + change) : Math.max(desired, motion.speed - change)
  return { distance: motion.distance + (motion.speed + speed) * 0.5 * seconds, speed }
}
