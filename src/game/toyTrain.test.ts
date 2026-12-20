import { describe, expect, it } from 'vitest'
import { isToyTrainDrop, projectTrain, stepToyTrain, TOY_TRAIN_CAR_GAP, TOY_TRAIN_LAP, toyTrainConsist, toyTrainPose } from './toyTrain'

describe('Toy Shop train', () => {
  it('faces its motion through both turns and reverses its screen direction on the far rail', () => {
    expect(toyTrainPose(100).forwardX).toBe(1)
    expect(toyTrainPose(TOY_TRAIN_LAP / 2 + 100).forwardX).toBe(-1)
    for (let distance = 0; distance < TOY_TRAIN_LAP; distance += 3) {
      const pose = toyTrainPose(distance)
      const next = toyTrainPose(distance + 0.1)
      const front = projectTrain(pose, 25, 0)
      const heading = Math.atan2(front.y - pose.y, front.x - pose.x)
      const movement = Math.atan2(next.y - pose.y, next.x - pose.x)
      expect(Math.cos(heading - movement)).toBeGreaterThan(0.999)
    }
    expect(toyTrainPose(TOY_TRAIN_LAP)).toEqual(toyTrainPose(0))
  })

  it('keeps the caboose on the curve behind the engine', () => {
    const front = toyTrainPose(385)
    const rear = toyTrainPose(385 - TOY_TRAIN_CAR_GAP)
    expect(front.forwardDepth).toBeLessThan(0)
    expect(rear.forwardX).toBeGreaterThan(front.forwardX)
    expect(Math.hypot(front.x - rear.x, front.y - rear.y)).toBeLessThan(TOY_TRAIN_CAR_GAP)
  })

  it('hitches every added car in order along the rails, including across the start of the loop', () => {
    const train = toyTrainConsist(22, ['cargo', 'caboose', 'passenger'])
    expect(train.map(car => car.id)).toEqual(['engine', 'cargo', 'caboose', 'passenger'])
    const cars = train.slice(1)
    for (const [index, car] of cars.entries()) {
      expect(train[index].distance - car.distance).toBe(TOY_TRAIN_CAR_GAP)
      const wrapped = toyTrainPose(car.distance + TOY_TRAIN_LAP)
      expect(car.pose.x).toBeCloseTo(wrapped.x)
      expect(car.pose.y).toBeCloseTo(wrapped.y)
      expect(isToyTrainDrop(car.pose.x, car.pose.y)).toBe(true)
    }
  })

  it('accepts drops beside either rail or on a bend while rejecting the base and nearby floor', () => {
    expect(isToyTrainDrop(761, 450)).toBe(true)
    expect(isToyTrainDrop(761, 370)).toBe(true)
    expect(isToyTrainDrop(1006, 409)).toBe(true)
    expect(isToyTrainDrop(761, 520)).toBe(false)
    expect(isToyTrainDrop(1100, 410)).toBe(false)
  })

  it('accelerates, coasts to a stop, and resumes from the stopped point', () => {
    let driving = { distance: 80, speed: 0 }
    const started = stepToyTrain(driving, true, 16)
    expect(started.distance).toBeGreaterThan(80)
    expect(started.speed).toBeLessThan(128)
    for (let frame = 0; frame < 100; frame++) driving = stepToyTrain(driving, true, 16)
    expect(driving.speed).toBe(128)
    let parked = stepToyTrain(driving, false, 16)
    expect(parked.speed).toBeGreaterThan(0)
    for (let frame = 0; frame < 100; frame++) parked = stepToyTrain(parked, false, 16)
    expect(parked.speed).toBe(0)
    expect(stepToyTrain(parked, false, 16)).toEqual(parked)
    expect(stepToyTrain(parked, true, 16).distance).toBeGreaterThan(parked.distance)
  })
})
