import type { Ride } from '../game/drive'
import { signalAt } from '../game/drive'
import { RING_LENGTH, ROADS, SIDE_STREETS, STREET_STOPS, ringPosition, roadAt, streetLimits, streetTurnAt } from '../game/street'
import type { RoadId } from '../game/street'

type Landmark = { id: string; x: number; lane: number; width: number; base: number }
type Images = Map<string, HTMLCanvasElement>
const meadow = { capy: '#a7cf79', willow: '#8ac896', market: '#c6d477', melody: '#bdcd87' }

function segment(road: RoadId): Landmark[] {
  const { start, end } = ROADS[road]
  const stops = STREET_STOPS.filter(s => roadAt(s.position) === road)
  const scenery: Landmark[] = []
  const tree = { capy: 'spring', willow: 'summer', market: 'fall', melody: 'spring' }[road]
  for (const side of [-1, 1]) {
    for (let i = 0; i < 34; i++) {
      const x = start - 1260 + i * 223 + (side === 1 ? 64 : 0)
      if (x > end + 1300) break
      const distance = Math.min(...stops.map((s,j) => side === (j%2 ? 1 : -1) ? Math.abs(s.position - x) : Infinity))
      if (distance > 464) {
        scenery.push({ id: i%3 ? tree : 'summer', x, lane: side * (i%2 ? 4.7 : 5.8), width: 3.2 + (i%3)*.6, base: .95 })
        if (i%3 === 0 && distance > 590) scenery.push({ id: 'lamp', x: x-52, lane: side*2.53, width: .67, base: .96 })
      }
      if (distance > 126) scenery.push({ id: 'garden', x: x+12, lane: side*3.55, width: 1.38, base: .9 })
    }
  }
  stops.forEach((s,i) => scenery.push({ id: s.id, x: s.position, lane: (i%2 ? 1 : -1)*5.9, width: 6.46, base: .92 }))
  const {left,right} = streetLimits(road)
  return scenery.filter(s => s.x >= left && s.x < right &&
    !SIDE_STREETS.some(link => link.side*s.lane > 0 && Math.abs(link.position-s.x) < 135))
}

export function roadside(road: RoadId): Landmark[] {
  const scenery = segment(road)
  const { left, right } = streetLimits(road)
  for (const edge of [left,right]) {
    const link = streetTurnAt(edge)!
    const shift = edge - link.arrival
    for (const item of segment(link.to)) {
      if (Math.abs(item.x-link.arrival) < 1500) scenery.push({ ...item, x: item.x+shift })
    }
    scenery.push({ id: 'gate-'+link.to, x: edge, lane: 0, width: 5.6, base: .95 })
  }
  return scenery.sort((a,b) => a.x-b.x)
}

// One projection for road paint, verge, traffic and storefronts. Longitudinal
// offsets stay in street coordinates; a lateral unit is half a lane.
export function drawRoad(ctx: CanvasRenderingContext2D, images: Images, scenery: Landmark[], ride: Ride, still: boolean) {
  const w = ctx.canvas.width, h = ctx.canvas.height
  const { lane, position, heading, road } = ride
  const bounce = still ? 0 : Math.sin(Math.PI * Math.min(1, (.68 - ride.bump) * 3.6))
  const top = h * (.338 + .012 * bounce)
  const mid = w / 2 - (still ? 0 : ride.wheel * .024 * w)
  const span = Math.min(h * .294, w * .229)
  const rise = h * .55
  const scale = (z: number) => 150 / (150 + z)
  const x = (side: number, k: number) => mid + (side - lane)*span*k
  const y = (k: number) => top + rise*k
  ctx.clearRect(0,0,w,h)
  ctx.fillStyle = meadow[road]
  ctx.fillRect(0,top,w,h)
  function band(a: number, b: number, color: string, near=1.3, far=0) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(x(a,far), y(far))
    ctx.lineTo(x(b,far), y(far))
    ctx.lineTo(x(b,near), y(near))
    ctx.lineTo(x(a,near), y(near))
    ctx.fill()
  }
  band(-3.15,3.15,'#c39577')
  band(-3.09,3.09,'#f8dcb1')
  for (const side of [-1,1]) {
    band(side*2.15,side*2.28,'#fff1d5')
    band(side*2.11,side*2.16,'#ae7963')
    band(side*2.03,side*2.11,'#e5ae82')
  }
  band(-2.035,2.035,'#75798b')
  band(-1.94,1.94,'#888da0')
  const spacing = RING_LENGTH / Math.round(RING_LENGTH/108)
  const offset = ((ringPosition(road,position)*heading)%spacing + spacing)%spacing
  for (let d = -offset; d < 1700; d+=spacing) {
    if (d+55>0) band(-.033,.033,'#fff3bf',scale(Math.max(-22,d)),scale(d+55))
    for (const side of [-1,1]) {
      if (d>=-15) band(side*2.27,side*3.1,'#d4ac8e',scale(d),scale(d+3))
    }
  }
  for (const side of [-1,1]) band(side*1.85,side*1.9,'#fff3dd')
  for (const link of SIDE_STREETS) {
    if (roadAt(link.position) !== road) continue
    const d = (link.position-position)*heading
    if (d < -140 || d > 1350) continue
    const side = link.side*heading
    const branch = (half: number, start: number, color: string) =>
      band(side*start,side*12,color,scale(Math.max(-32,d-half)),scale(d+half))
    branch(114,2,'#f8dcb1')
    branch(92,1.8,'#888da0')
    branch(4,2.8,'#fff3bf')
    if (d > 105) band(.05,1.85,'#fff3dd',scale(d-110),scale(d-100))
  }
  function sprite(id: string, z: number, lateral: number, width: number, base: number, opacity=1) {
    if (z < -48 || z > 1490) return
    const k = scale(z)
    const wide = width*span*k
    const left = x(lateral,k)-wide*.5
    if (left > w || left+wide < 0) return
    const image = images.get(id)
    if (!image) return
    const tall = wide * image.height/image.width
    ctx.globalAlpha = opacity * Math.min(1,(1490-z)/330)
    ctx.drawImage(image,left,y(k)-base*tall,wide,tall)
    ctx.globalAlpha = 1
  }
  for (let i=0; i<scenery.length; i++) {
    const s = scenery[heading===1 ? scenery.length-1-i : i]
    sprite(s.id, (s.x-position)*heading, s.lane*heading, s.width, s.base)
  }
  for (const link of SIDE_STREETS) {
    if (roadAt(link.position) !== road) continue
    const z = (link.position-position)*heading+113
    if (z < -30 || z > 1300) continue
    const k = scale(z)
    const unit = span*k/100
    ctx.save()
    ctx.translate(x(2.44,k),y(k))
    ctx.scale(unit,unit)
    ctx.globalAlpha = Math.min(1,(z+30)/44,(1300-z)/300)
    ctx.fillStyle = '#49332f'
    ctx.fillRect(-5,-115,10,115)
    ctx.fillStyle = '#ffca63'
    ctx.fillRect(-2,-98,4,94)
    ctx.beginPath()
    ctx.roundRect(-28,-205,56,121,17)
    ctx.fill()
    ctx.lineWidth = 5
    ctx.strokeStyle = '#49332f'
    ctx.stroke()
    const active = signalAt(ride.signalTime)
    const colors = ['#ff403b','#ffba16','#27eb91']
    ;(['red','amber','green'] as const).forEach((light,i) => {
      ctx.beginPath()
      ctx.arc(0,-181+i*36,16,0,2*Math.PI)
      ctx.fillStyle = '#49332f'
      ctx.fill()
      ctx.beginPath()
      ctx.arc(0,-181+i*36,12,0,2*Math.PI)
      ctx.fillStyle = active===light ? colors[i] : '#60535a'
      ctx.fill()
      if (active === light) {
        ctx.strokeStyle = '#fff7c1'
        ctx.lineWidth = 2
        ctx.stroke()
      }
    })
    ctx.restore()
  }
  // Draw back to front. Nearby cars ease past the side window, never
  // through the dashboard when a driver stops in their lane.
  for (const car of ride.traffic) {
    const d = (car.position-position)*heading
    if (d < -15 || d > 1490) continue
    const same = car.heading === heading
    const yielding = car.passing ? Math.max(0,(65-d)/80) : 0
    const side = (same ? 1 : -1) * (1 + yielding*.76)
    const size = car.kind === 'school-bus' ? 1.64 : car.kind === 'roadster' ? 1.23 : 1.44
    sprite(car.kind+(same ? '-rear' : '-front'),d,side,size,.94,Math.min(1,(d+15)/58))
  }
}
