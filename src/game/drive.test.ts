import { describe, expect, it } from 'vitest'
import { signalAt, startRide, stepRide, TOP_SPEED } from './drive'
import type { Pedals, Ride } from './drive'
import { angleDelta, crossing, LANE, LINK_LENGTH, locate, ringPose, sidewalk, wrap } from './roadGeometry'
import { RING_LENGTH, ringPosition, roadAt, ROADS, streetLimits, streetStopAt, STREET_STOPS } from './street'
import type { RoadId } from './street'

const rest = { gas: false, brake: false, steer: 0 }
const gas = { ...rest, gas: true }
const half = () => .5
function run(car: Ride, input: Pedals, frames: number) {
  let hits = 0
  for (let i=0; i<frames; i++) if (stepRide(car, input, 1/60)) hits++
  return hits
}


const empty = (position: number, heading: 1 | -1 = 1) => ({ ...startRide(position,heading,half), traffic: [] })

describe('continuous windshield driving', () => {
  it('maps both lanes back to the original sidewalks, including the wrap', () => {
    for (let station=0; station<RING_LENGTH; station+=37) {
      for (const lane of [-LANE,LANE]) {
        const p = ringPose(station,lane)
        const frame = locate(p)
        if (!frame.link) expect(frame.station).toBeCloseTo(station)
        const address = sidewalk(station)
        expect(ringPosition(address.road,address.position)).toBeCloseTo(station)
      }
    }
    expect(sidewalk(RING_LENGTH)).toEqual(sidewalk(0))
  })

  it('turns through the actual connector and out either end without jumping or resetting traffic', () => {
    for (const p of [1400,8680]) for (const d of [1,-1] as const) for (const exit of [1,-1]) {
      const r=startRide(p,d,half)
      const traffic=r.traffic
      const expected=p===1400 ? 'willow' : 'capy'
      const tick=(steer:number)=>{
        const {x,y,yaw}=r
        stepRide(r,{...gas,steer},1/60)
        if (Math.hypot(r.x-x,r.y-y)>TOP_SPEED/60+.001 || Math.abs(r.yaw-yaw)>.06) throw Error('discontinuous motion')
      }
      for(let i=0;i<70;i++) tick(d)
      for(let i=0;i<450 && (p===1400 ? r.y<LINK_LENGTH-100 : r.y>100);i++) tick(0)
      expect(r.link).toBe(true)
      expect(r.road).toBe(expected)
      expect(Math.abs(Math.cos(r.yaw))).toBeLessThan(.01)
      for(let i=0;i<62;i++) tick(exit)
      for(let i=0;i<105;i++) tick(0)
      expect(r.traffic).toBe(traffic)
      expect(r.link).toBe(false)
      expect(r.heading).toBe(exit)
      expect(r.road).toBe(expected)
      expect(Math.abs(Math.sin(r.yaw))).toBeLessThan(.05)
    }
  })

  it('makes low speed U-turns by driving an arc from either lane', () => {
    for(const d of [1,-1] as const) {
      const r = empty(995,d)
      const start = { ...r }
      run(r, { ...rest, steer:-1 }, 60)
      expect(r.yaw).toBe(start.yaw)
      expect(r.y).toBe(start.y)
      run(r,{ ...gas, steer:-1 },59)
      expect(r.speed).toBeLessThan(100)
      expect((r.x-start.x)*d).toBeGreaterThan(42)
      expect(Math.abs(Math.sin(r.yaw))).toBeGreaterThan(.9)
      run(r,{ ...gas, steer:-1 },65)
      run(r,gas,52)
      expect(Math.abs(angleDelta(r.yaw,start.yaw+Math.PI))).toBeLessThan(.04)
      expect(r.heading).toBe(-d)
      expect((r.y-start.y)*d).toBeLessThan(-90)
    }
  })

  it('changes lanes and brakes without snapping or taking an unwanted shortcut', () => {
    const car=empty(995)
    car.speed=TOP_SPEED
    run(car,{ ...gas, steer:-1 },45)
    run(car,gas,125)
    expect(car.y).toBeLessThan(-15)
    expect(car.link).toBe(false)
    expect(car.position).toBeGreaterThan(1400)
    const lane=car.y
    run(car,{ ...gas,brake:true },60)
    expect(car.speed).toBe(0)
    expect(Math.abs(car.y-lane)).toBeLessThan(1)
    expect(Math.abs(car.y+LANE)).toBeGreaterThan(5)
  })

  it('caps long frames and lets a driver dodge traffic in the other lane', () => {
    for (const heading of [1,-1] as const) {
      const ride=startRide(995,1,half)
      const s=ringPosition('capy',995)
      ride.traffic=[{kind:'post-van',heading,position:s+150,passing:false}]
      ride.y=-heading*LANE
      ride.speed=TOP_SPEED
      stepRide(ride,gas,7)
      expect(ride.position-995).toBeLessThan(12)
      expect(run(ride,gas,125)).toBe(0)
      expect(ride.traffic[0].position).toBeLessThan(ringPosition('capy',ride.position))
    }
  })

  it('slows gently once on contact and recovers at full throttle', () => {
    for (const heading of [1,-1] as const) {
      const r=startRide(995,1,half)
      r.traffic=[{kind:'flower-truck',heading,position:ringPosition('capy',995)+54,passing:false}]
      r.speed=TOP_SPEED
      r.y=heading*LANE
      expect(stepRide(r,gas,1/60)).toBe(true)
      expect(r.speed).toBeGreaterThan(0)
      expect(r.speed).toBeLessThan(TOP_SPEED/2)
      expect(r.bump).toBeGreaterThan(0)
      expect(run(r,gas,150)).toBe(0)
      expect(r.bump).toBe(0)
      expect(r.speed).toBeGreaterThan(TOP_SPEED-1)
    }
  })

  it('keeps two traffic flows spaced through wraparound without bumping a parked car', () => {
    for (const road of Object.keys(ROADS) as RoadId[]) {
      const ride = startRide(streetLimits(road).left,1,half)
      for (let elapsed = 0; elapsed < 80; elapsed++) {
        expect(run(ride,rest,60)).toBe(0)
        for (const side of [-1,1]) {
          const lane = ride.traffic.filter(car=>car.heading===side).map(car=>car.position).sort((a,b)=>a-b)
          expect(lane.length).toBeGreaterThan(2)
          expect(lane.length).toBeLessThanOrEqual(11)
          for (let j=1; j<lane.length; j++) expect(lane[j]-lane[j-1]).toBeGreaterThan(500)
        }
      }
      expect(ride.position).toBe(streetLimits(road).left)
    }
  })


  it('keeps the signals and queues on the same physical intersections as the player', () => {
    for (const station of crossing) {
      const r=startRide(sidewalk(station-40).position,1,half)
      r.signalTime=7
      expect(signalAt(r.signalTime)).toBe('amber')
      r.signalTime=7.6
      r.traffic=([1,-1] as const).map(heading=>({heading,position:station-148*heading,kind:'roadster',passing:false}))
      run(r,gas,140)
      expect(ringPosition(r.road,r.position)).toBeGreaterThan(station)
      expect(signalAt(r.signalTime)).toBe('red')
      for (const car of r.traffic) expect(car.position).toBeCloseTo(station-126*car.heading)
      run(r,rest,190)
      expect(signalAt(r.signalTime)).toBe('green')
      for (const car of r.traffic) expect((car.position-station)*car.heading).toBeGreaterThan(0)
    }
  })

  it('loops both ways through all eleven stops with no seam or lane drift', () => {
    for(const d of [1,-1] as const) {
      const r=empty(1400,d)
      const seen=new Set()
      const roads=[r.road]
      r.speed=TOP_SPEED
      let worst=0
      for(let i=0;i<3100;i++) {
        stepRide(r,gas,1/60)
        const stop=streetStopAt(r.position)
        if(stop) seen.add(stop.id)
        if(roads.at(-1)!==r.road) roads.push(r.road)
        if (r.link || r.speed!==TOP_SPEED || r.road!==roadAt(r.position)) throw Error('broken loop')
        const center=ringPose(wrap(ringPosition(r.road,r.position)),LANE*d)
        worst=Math.max(worst, Math.hypot(center.x-r.x,center.y-r.y))
      }
      expect(worst).toBeLessThan(3)
      expect(roads.slice(0,5)).toEqual(d===1?['capy','market','willow','melody','capy']:['capy','melody','willow','market','capy'])
      expect(seen).toEqual(new Set(STREET_STOPS.map(s=>s.id)))
    }
  })
})
