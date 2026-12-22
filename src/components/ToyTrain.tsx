import { memo, useLayoutEffect, useRef } from 'react'
import { projectTrain, stepToyTrain, TOY_TRAIN_CARS, toyTrainConsist } from '../game/toyTrain'
import type { ToyTrainCar, TrainMotion, TrainPose } from '../game/toyTrain'

const WHEEL_BAR = '#49332f'
const ENGINE = { halfLength: 31, halfWidth: 13, roofs: [[-28, -7, 44], [-7, 23, 28]] }
const CARRIAGE = { halfLength: 27, halfWidth: 13, roofs: [[-25, 25, 34]] }
const CAR_PAINT = {
  caboose: { body: '#ffb733', roof: '#f08530', top: '#ffd463', edge: '#49332f', door: '#e28729', stripe: '#fff3ae' },
  passenger: { body: '#5aaee6', roof: '#4265a1', top: '#91d7f4', edge: '#49332f', door: '#3876ae', stripe: '#fff4ca' },
  cargo: { body: '#67b768', roof: '#33845a', top: '#9bdb80', edge: '#49332f', door: '#43905c', stripe: '#d5f39e' },
} as const

function Wheels({ coach = false }: { coach?: boolean }) {
  return <>
    <path d={coach ? 'M-24-8H24' : 'M-26-8h53'} stroke={WHEEL_BAR} strokeWidth="3.2" />
    {(coach ? [-17, 17] : [-23, -5, 21]).map((x, index) => <g key={x} transform={`translate(${x} -7)`}>
      <circle r={index === 1 && !coach ? 6.8 : 6.1} fill="#4c4450" stroke="#49332f" strokeWidth="1.9" />
      <g data-train-spokes>
        <circle r="3.8" fill="#ffa846" />
        <path d="M-3.4 0h6.8M0-3.4v6.8" stroke="#813f26" strokeWidth="1.1" />
      </g>
      <circle r="1.25" fill="#ffed9b" />
    </g>)}
  </>
}

function CarSide({ car }: { car: ToyTrainCar }) {
  const paint = CAR_PAINT[car]
  return <>
    <rect x="-28" y="-35" width="56" height="6" rx="2.7" fill={paint.roof} stroke={paint.edge} strokeWidth="1.7" />
    <rect x="-25" y="-30" width="50" height="20" rx="2.8" fill={paint.body} stroke={paint.edge} strokeWidth="1.8" />
    <path d="M-20-14h40" stroke={paint.stripe} strokeWidth="1.4" />
    {car === 'cargo' ? <>
      <path d="M-23-24h46m-46 5h46" stroke={paint.edge} strokeWidth="1.05" />
      <rect x="-10" y="-27" width="20" height="16" rx="1.7" fill={paint.door} stroke={paint.edge} strokeWidth="1.35" />
      <path d="m-7-13 14-12m-3 7h3" fill="none" stroke={paint.stripe} strokeWidth="1.45" />
    </> : (car === 'caboose' ? [-16, 2] : [-19, -5, 9]).map(x => <g key={x} transform={`translate(${x} -25)`}>
      <rect width="11" height="8" rx="2" fill="#fff1ce" stroke={paint.edge} strokeWidth="1.1" />
      <path d="m2 5 5-3" stroke="#fff6da" strokeWidth="1.3" />
    </g>)}
    <path d="M-28-11h56v5h-56Z" fill="#9b5241" stroke="#49332f" strokeWidth="1.6" />
    {car === 'caboose' && <path d="m17-25 1.8 3.5 3.8.4-2.8 2.8.6 3.4-3.4-1.7-3.4 1.7.6-3.4-2.8-2.8 3.8-.4Z" fill="#fff4ba" stroke="#98431f" strokeWidth=".9"/>}
    <Wheels coach />
  </>
}

export function LooseTrainCarArt({ car }: { car: ToyTrainCar }) {
  return <svg viewBox="-36 -42 72 49" aria-hidden="true">
    <ellipse rx="29" ry="4" cy="1" fill="#8e7568" opacity=".25" />
    <g strokeLinejoin="round" strokeLinecap="round"><CarSide car={car} /></g>
  </svg>
}

function EngineSide() {
  return <>
    <path d="M-28-10v-26q0-6 6-6h13q6 0 6 6v26Z" fill="#ee5c4e" stroke="#49332f" strokeWidth="2" />
    <path d="M-32-39h31v-3q-3-4-7-4h-16q-6 1-8 7Z" fill="#af3a3d" stroke="#49332f" strokeWidth="1.6" />
    <rect x="-24" y="-35" width="15" height="13" rx="3" fill="#ffdb82" stroke="#6e3830" strokeWidth="1.35" />
    <path d="M-22-27l7-6m-4 10 7-6" stroke="#fff4d3" strokeWidth="1.6" />
    <path d="M-24-18h16m-14 3h7" stroke="#ffc25b" strokeWidth="1.5"/>
    <path d="M-5-29h27q7 0 7 10v8H-5Z" fill="#1f9887" stroke="#49332f" strokeWidth="2" />
    <path d="M-3-25h25m-14-4v15m13-14v14" stroke="#ffe089" strokeWidth="1.5" />
    <path d="M17-29v-10h8v10m-10-10h12v-4H15Z" fill="#624050" stroke="#49332f" strokeWidth="1.55" />
    <path d="M-31-12h60l4 5H-31Z" fill="#df4d39" stroke="#49332f" strokeWidth="1.7" />
    <path d="M28-9l6-5 3 6Z" fill="#ffb134" stroke="#a47e69" strokeWidth="1.5" />
    <circle cx="25" cy="-20" r="3.1" fill="#ffefa1" stroke="#a7866e" strokeWidth="1.2" />
    <Wheels />
  </>
}

function CarEnd({ car, front }: { car: ToyTrainCar; front: boolean }) {
  const paint = CAR_PAINT[car]
  return <>
    <rect x="-13" y="-34" width="26" height="26" rx="3" fill={front ? paint.body : paint.door} stroke={paint.edge} strokeWidth="1.8" />
    {car === 'cargo'
      ? <path d="M-10-25h20m-20 5h20m-20 5h20" stroke={paint.stripe} strokeWidth="1.2" />
      : <rect x="-7" y="-29" width="14" height="11" rx="2" fill="#fff1ca" stroke={paint.edge} strokeWidth="1.4" />}
    <path d="M-13-9h26m-10-7v6" stroke="#653c2c" strokeWidth="1.9" />
    <circle cx="8" cy="-13" r="2.2" fill="#ffb640" />
  </>
}

function EngineEnd({ front }: { front: boolean }) {
  return front ? <>
    <path d="M-14-9v-12q0-11 14-11t14 11v12Z" fill="#189987" stroke="#49332f" strokeWidth="2" />
    <circle cy="-20" r="7.3" fill="#70dcc1" stroke="#1d675b" strokeWidth="1.5" />
    <circle cy="-22" r="3.6" fill="#ffde5b" stroke="#914925" strokeWidth="1.4" />
    <path d="M-16-11h32l-3 6h-26Z" fill="#ec5141" stroke="#752d23" strokeWidth="1.75" />
    <path d="M-10-9v3m7-3v3m7-3v3m7-3v3" stroke="#ffbf66" strokeWidth="1.25" />
  </> : <>
    <rect x="-13" y="-42" width="26" height="32" rx="4" fill="#c83d47" stroke="#49332f" strokeWidth="1.9" />
    <rect x="-8" y="-36" width="16" height="15" rx="2.7" fill="#ffcb7b" stroke="#49332f" strokeWidth="1.55" />
    <path d="M-13-11h26m-11-7v5" stroke="#60362d" strokeWidth="2.2" />
  </>
}

function Vehicle({ car, attached = true }: { car?: ToyTrainCar; attached?: boolean }) {
  return <g data-vehicle={car ?? 'engine'} display={attached ? undefined : 'none'}>
    <ellipse data-train-part="shadow" rx={car ? 30 : 33} ry="17" fill="#786959" opacity=".22" />
    <g data-train-part="far-wheels" opacity=".7"><Wheels coach={Boolean(car)} /></g>
    <g data-train-part="side">{car ? <CarSide car={car} /> : <EngineSide />}</g>
    <polygon data-train-part="roof" fill={car ? CAR_PAINT[car].top : '#fc8061'} stroke={car ? CAR_PAINT[car].edge : '#49332f'} strokeWidth="1.5" />
    {!car && <polygon data-train-part="boiler" fill="#63d6b0" stroke="#49332f" strokeWidth="1.4" />}
    <g data-train-part="front">{car ? <CarEnd car={car} front /> : <EngineEnd front />}</g>
    <g data-train-part="rear">{car ? <CarEnd car={car} front={false} /> : <EngineEnd front={false} />}</g>
  </g>
}

function collectVehicle(root: SVGGElement) {
  const part = (name: string) => root.querySelector<SVGElement>(`[data-train-part="${name}"]`)!
  return {
    root, shadow: part('shadow'), side: part('side'), farWheels: part('far-wheels'),
    front: part('front'), rear: part('rear'), roof: part('roof'), boiler: root.querySelector('[data-train-part="boiler"]'),
    spokes: root.querySelectorAll<SVGGElement>('[data-train-spokes]'),
  }
}

function plane(pose: TrainPose, along: number, across: number, axis: 'along' | 'across', ground = false) {
  const origin = projectTrain(pose, along, across)
  const acrossPoint = projectTrain(pose, along, across + 1)
  const alongPoint = projectTrain(pose, along + 1, across)
  const x = axis === 'along' ? alongPoint : acrossPoint
  const y = ground ? acrossPoint : { x: origin.x, y: origin.y + 1 }
  return `matrix(${x.x - origin.x} ${x.y - origin.y} ${y.x - origin.x} ${y.y - origin.y} ${origin.x} ${origin.y})`
}

function poseVehicle(vehicle: ReturnType<typeof collectVehicle>, pose: TrainPose, distance: number, coach: boolean) {
  const specs = coach ? CARRIAGE : ENGINE
  const side = pose.forwardX >= 0 ? specs.halfWidth : -specs.halfWidth
  vehicle.shadow.setAttribute('transform', plane(pose, 0, 0, 'along', true))
  vehicle.side.setAttribute('transform', plane(pose, 0, side, 'along'))
  vehicle.farWheels.setAttribute('transform', plane(pose, 0, -side, 'along'))
  vehicle.front.setAttribute('transform', plane(pose, specs.halfLength, 0, 'across'))
  vehicle.front.setAttribute('visibility', pose.forwardDepth > 0.015 ? 'visible' : 'hidden')
  vehicle.rear.setAttribute('transform', plane(pose, -specs.halfLength, 0, 'across'))
  vehicle.rear.setAttribute('visibility', pose.forwardDepth < -0.015 ? 'visible' : 'hidden')
  for (const [i, [back, front, height]] of specs.roofs.entries()) {
    const width = specs.halfWidth - (i === 1 ? 3 : 0)
    const corners = [[back, -width], [front, -width], [front, width], [back, width]]
    const points = corners.map(([x, y]) => {
      const point = projectTrain(pose, x, y, height)
      return `${point.x},${point.y}`
    }).join(' ')
    const panel = i === 0 ? vehicle.roof : vehicle.boiler
    panel?.setAttribute('points', points)
  }
  const wheelAngle = ((distance / 6.1) * (180 / Math.PI)) % 360
  for (const spoke of vehicle.spokes) spoke.setAttribute('transform', `rotate(${wheelAngle})`)
}

export const ToyTrain = memo(function ToyTrain({ running, cars, active, fps }: {
  running: boolean; cars: readonly ToyTrainCar[]; active: boolean; fps: number
}) {
  const convoy = useRef<SVGGElement>(null)
  const motion = useRef<TrainMotion>({ distance: 22, speed: 0 })

  useLayoutEffect(() => {
    const scene = convoy.current!
    const bodies = scene.querySelector<SVGGElement>('[data-train-bodies]')!
    const vehicles = new Map(Array.from(bodies.querySelectorAll<SVGGElement>('[data-vehicle]'), node => [
      node.dataset.vehicle!, collectVehicle(node),
    ]))
    const hitches = new Map(Array.from(scene.querySelectorAll<SVGPathElement>('[data-train-hitch]'), node => [
      node.dataset.trainHitch!, node,
    ]))
    const exhaust = scene.querySelector('[data-train-exhaust]')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let order: SVGElement[] = []
    const paint = () => {
      const { distance, speed } = motion.current
      const train = toyTrainConsist(distance, cars)
      const stack = projectTrain(train[0].pose, 21, 0, 44)
      exhaust.setAttribute('transform', `translate(${stack.x} ${stack.y})`)
      const moving = speed > 1 ? 'true' : 'false'
      if (scene.getAttribute('data-moving') !== moving) scene.setAttribute('data-moving', moving)
      for (const [index, car] of train.entries()) {
        poseVehicle(vehicles.get(car.id)!, car.pose, car.distance, index > 0)
        if (index === 0) continue
        const previous = train[index - 1]
        const a = projectTrain(previous.pose, -(index === 1 ? ENGINE.halfLength : CARRIAGE.halfLength), 0, 9)
        const b = projectTrain(car.pose, CARRIAGE.halfLength, 0, 9)
        hitches.get(car.id)!.setAttribute('d', `M${a.x} ${a.y}L${b.x} ${b.y}`)
      }
      if (cars.length) {
        const depthOrder = train.sort((a, b) => a.pose.y - b.pose.y).map(car => vehicles.get(car.id)!.root)
        if (depthOrder.some((node, index) => node !== order[index])) {
          for (const node of depthOrder) bodies.append(node)
          order = depthOrder
        }
      }
    }

    let frame = 0
    let last: number | undefined
    const update = (now: number) => {
      if (last === undefined) last = now
      const elapsed = now - last
      if (elapsed >= 1000 / fps - .5) {
        motion.current = stepToyTrain(motion.current, running, elapsed)
        paint()
        last = now
      }
      if (running || motion.current.speed > 0) frame = requestAnimationFrame(update)
    }
    const refresh = () => {
      cancelAnimationFrame(frame)
      last = undefined
      if (!active || reduced.matches) motion.current.speed = 0
      paint()
      if (active && !reduced.matches && (running || motion.current.speed > 0)) frame = requestAnimationFrame(update)
    }
    refresh()
    reduced.addEventListener('change', refresh)
    return () => {
      cancelAnimationFrame(frame)
      reduced.removeEventListener('change', refresh)
    }
  }, [active, fps, cars, running])

  return <g className="toy-train-convoy" ref={convoy} strokeLinejoin="round" strokeLinecap="round">
    {TOY_TRAIN_CARS.map(({ id }) => <path key={id} data-train-hitch={id} data-world-part={`train-${id}`} display={cars.includes(id) ? undefined : 'none'}
      fill="none" stroke="#563934" strokeWidth="3" />)}
    <g data-train-exhaust>
      <circle className="toy-steam" cx="0" cy="-1" r="3.6" fill="#faf0d5" />
      <circle className="toy-steam toy-steam-late" cx="0" cy="-1" r="4.2" fill="#faf0d5" />
    </g>
    <g data-train-bodies>
      {TOY_TRAIN_CARS.map(({ id }) => <Vehicle key={id} car={id} attached={cars.includes(id)} />)}
      <Vehicle />
    </g>
  </g>
})
