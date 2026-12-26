import { neighborPose, signalAt } from '../game/drive'
import type { Ride } from '../game/drive'
import { crossing, LINK_LENGTH, ringPose } from '../game/roadGeometry'
import type { Point } from '../game/roadGeometry'
import { RING_LENGTH, ROADS, STREET_STOPS, ringPosition, roadAt, streetLimits, streetTurnAt } from '../game/street'
import type { RoadId } from '../game/street'

type Images = Map<string, HTMLCanvasElement>
type Landmark = Point & { id: string; width: number; base: number; facing?: number; flip?: boolean; opacity?: number }
type Paint = { color: string; points: Point[] }
const meadow = { capy: '#a7cf79', willow: '#8ac896', market: '#c6d477', melody: '#bdcd87' }
const roadIds = Object.keys(ROADS) as RoadId[]

// Ground markings use the same world coordinates as the steering model.
// Build the ribbons just once, then clip them against the driver's near plane.
function pavement() {
  const paint: Paint[] = []
  function rectangle(x1: number,y1: number,x2: number,y2: number,color: string) {
    paint.push({ color, points: [{x:x1,y:y1},{x:x2,y:y1},{x:x2,y:y2},{x:x1,y:y2}] })
  }
  function ribbon(start: number,end: number,a: number,b: number,color: string) {
    const count = Math.ceil((end-start)/52)
    const points = []
    for (let i=0;i<=count;i++) points.push(ringPose(start+(end-start)*i/count,a))
    for (let i=count;i>=0;i--) points.push(ringPose(start+(end-start)*i/count,b))
    paint.push({ color, points })
  }
  // Use two open halves so the strip doesn't have a seam at the first gate.
  const band = (a:number,b:number,color:string) => {
    ribbon(0,RING_LENGTH/2,a,b,color)
    ribbon(RING_LENGTH/2,RING_LENGTH,a,b,color)
  }
  band(-182,182,'#bb8866')
  band(-177,177,'#f5d9b5')
  band(-132,132,'#fff1d5')
  band(-126,126,'#73798b')
  band(-119,119,'#8c92a6')
  for (const side of [-1,1]) band(side*109,side*113,'#fff7da')
  const interval = RING_LENGTH/92
  for (let i=0;i<92;i++) {
    ribbon(i*interval,i*interval+54,-2.4,2.4,'#fff0ab')
  }
  for (const [half,color] of [[178,'#f5d9b5'],[132,'#fff1d5'],[126,'#73798b'],[119,'#8c92a6']] as const) {
    rectangle(-half,109,half,LINK_LENGTH-109,color)
  }
  for (const side of [-1,1]) rectangle(109*side,122,113*side,LINK_LENGTH-122,'#fff7da')
  for (let y=167;y<LINK_LENGTH-167;y+=108) rectangle(-2.4,y,2.4,y+54,'#fff0ab')
  for (const y of [0,LINK_LENGTH]) {
    for (const side of [-1,1]) {
      rectangle(side*140,y+side*5,side*146,y+side*108,'#fff4d8')
    }
  }
  return paint
}

function roadside() {
  const scene: Landmark[] = []
  const trees = { capy: 'spring', willow: 'summer', market: 'fall', melody: 'spring' }
  for (const road of roadIds) {
    const {left,right} = streetLimits(road)
    const stops = STREET_STOPS.filter(s => roadAt(s.position)===road)
    for (const side of [-1,1]) {
      for (let i=0; ;i++) {
        const x = left+65+i*212+(side===1 ? 56 : 0)
        if (x >= right) break
        const d = ringPosition(road,x)
        if (side>0 && crossing.some(c=>Math.abs(c-d)<365)) continue
        const nearShop = stops.some((s,j)=>side===(j%2?1:-1) && Math.abs(x-s.position)<358)
        if (!nearShop) {
          scene.push({ ...ringPose(d,side*(i%2?305:363)), id: i%3 ? trees[road] : 'summer', width: 191+i%3*35, base:.95 })
          if (i%3===1 && x-left>200 && right-x>200) scene.push({ ...ringPose(d-55,side*155), id:'lamp', width:38,base:.96 })
        }
        if (stops.every(s=>Math.abs(x-s.position)>115)) scene.push({ ...ringPose(d,side*200),id:'garden',width:84,base:.9 })
      }
    }
    stops.forEach((s,i)=>scene.push({ ...ringPose(ringPosition(road,s.position),(i%2?1:-1)*361),id:s.id,width:355,base:.92 }))
    const gate = ringPose(ringPosition(road,right))
    scene.push({ ...gate, id:'gate-'+streetTurnAt(right)!.to, width:370, base:.95, facing:gate.yaw })
    scene.push({ ...gate, id:'gate-'+road, width:370, base:.95, facing:gate.yaw+Math.PI })
  }
  for (const side of [-1,1]) {
    for (let i=0;i<4;i++) {
      const y = 337+i*203+(side===1?60:0)
      scene.push({x:side*(270+i%2*70),y,id:i%2?'spring':'summer',width:207,base:.96})
      scene.push({x:side*195,y:y+73,id:'garden',width:88,base:.9})
    }
    for (const y of [0,LINK_LENGTH]) {
      scene.push({ x:151*side,y:y+148*side,id:'signal',width:60,base:1 })
    }
  }
  return scene
}

const ground = pavement()
const landmarks = roadside()

function drawSignal(ctx: CanvasRenderingContext2D, active: string) {
  ctx.fillStyle='#49332f'
  ctx.fillRect(-5,-115,10,115)
  ctx.fillStyle='#ffca63'
  ctx.fillRect(-2,-98,4,94)
  ctx.beginPath()
  ctx.roundRect(-28,-205,56,121,17)
  ctx.fill()
  ctx.lineWidth=5
  ctx.strokeStyle='#49332f'
  ctx.stroke()
  const colors = { red:'#ff403b', amber:'#ffba16', green:'#27eb91' }
  let y=-181
  for (const [name,color] of Object.entries(colors)) {
    ctx.beginPath()
    ctx.arc(0,y,13,0,2*Math.PI)
    ctx.fillStyle=active===name ? color : '#60535a'
    ctx.fill()
    ctx.strokeStyle=active===name ? '#fff7c1' : '#49332f'
    ctx.lineWidth=3
    ctx.stroke()
    y+=36
  }
}

// Rotate the world into the camera's forward/right basis. A single focal
// length for both axes keeps circles circular on a narrow screen.
export function drawRoad(ctx: CanvasRenderingContext2D, images: Images, ride: Ride, still: boolean) {
  const w=ctx.canvas.width, h=ctx.canvas.height
  const cos=Math.cos(ride.yaw), sin=Math.sin(ride.yaw)
  const bounce=still ? 0 : Math.sin(Math.PI*Math.min(1,(.68-ride.bump)*3.6))
  const horizon=h*((w<h ? .48 : .395)+bounce*.009)
  const focal=Math.min(h*.80,w*.82)
  const eye=68
  const near=22
  const forward=(p: Point)=> (p.x-ride.x)*cos+(p.y-ride.y)*sin+42
  const lateral=(p: Point)=> (p.y-ride.y)*cos-(p.x-ride.x)*sin
  ctx.clearRect(0,0,w,h)
  ctx.fillStyle=meadow[ride.road]
  ctx.fillRect(0,horizon,w,h)
  for (const {color,points} of ground) {
    let last=points[points.length-1], prev=forward(last)
    ctx.beginPath()
    for (const p of points) {
      const depth=forward(p)
      if ((depth>=near)!==(prev>=near)) {
        const t=(near-prev)/(depth-prev)
        const x=lateral(last)*(1-t)+lateral(p)*t
        ctx.lineTo(w/2+x*focal/near,horizon+eye*focal/near)
      }
      if (depth>=near) ctx.lineTo(w/2+lateral(p)*focal/depth,horizon+eye*focal/depth)
      prev=depth
      last=p
    }
    ctx.fillStyle=color
    ctx.fill()
  }

  // One painter's order for cars, signs, signals and scenery, including
  // objects on the cross street while the driver is turning.
  const visible: { item: Landmark; depth: number; center: number; scale: number }[] = []
  function queue(item: Landmark) {
    const depth=forward(item)
    if (depth<near || depth>1830) return
    if (item.facing!==undefined && Math.cos(item.facing-ride.yaw)<.48) return
    const scale=focal/depth
    const center=w/2+lateral(item)*scale
    if (Math.abs(center-w/2)>(item.width*scale+w)/2) return
    visible.push({item,depth,center,scale})
  }
  for (const item of landmarks) queue(item)
  for (const car of ride.traffic) {
    const p=neighborPose(car)
    const angle=p.yaw-ride.yaw
    const side=Math.abs(Math.sin(angle))>.76
    const same=Math.cos(angle)>0
    const distance=forward(p)-42
    const ease=car.passing ? Math.max(0,Math.min(1,(65-distance)/80))*42 : 0
    const size=car.kind==='school-bus'?99:car.kind==='roadster'?76:86
    queue({
      x:p.x-Math.sin(p.yaw)*ease, y:p.y+Math.cos(p.yaw)*ease,
      id:car.kind+(side?'-side':same?'-rear':'-front'), flip:side && Math.sin(angle)>0,
      width:size*(side?1.6:1), base:.94, opacity:Math.min(1,Math.max(0,(distance+15)/58)),
    })
  }
  visible.sort((a,b)=>b.depth-a.depth)
  for (const {item,center,scale,depth} of visible) {
    const foot=horizon+eye*scale
    ctx.globalAlpha=(item.opacity??1)*Math.min(1,(1830-depth)/430,(depth-near)/45)
    if (item.id==='signal') {
      ctx.save()
      ctx.translate(center,foot)
      ctx.scale(scale*.51,scale*.51)
      drawSignal(ctx,signalAt(ride.signalTime))
      ctx.restore()
    } else {
      const bitmap=images.get(item.id)
      if (!bitmap) continue
      const width=item.width*scale, height=width*bitmap.height/bitmap.width
      if (item.flip) { ctx.save(); ctx.translate(2*center,0); ctx.scale(-1,1) }
      ctx.drawImage(bitmap,center-width/2,foot-item.base*height,width,height)
      if (item.flip) ctx.restore()
    }
  }
  ctx.globalAlpha=1
}
