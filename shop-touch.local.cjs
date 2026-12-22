const {chromium}=require(process.env.LOCALAPPDATA+'/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{ const p=await b.newPage({viewport:{width:1024,height:768},hasTouch:true,serviceWorkers:'block'});p.setDefaultTimeout(3500);p.on('pageerror',e=>console.log('ERROR',e.message));const wait=(ms=500)=>p.waitForTimeout(ms), btn=name=>p.getByRole('button',{name,exact:true}), hit=async el=>{await el.tap();await wait(130)}, tap=async name=>{await hit(btn(name));await wait(360)}, enter=async label=>tap('Enter '+label), check=(v,s)=>{if(!v)throw Error(s)};const cdp=await p.context().newCDPSession(p); const thumb=async(scale=.55)=>{await wait(230);const v=p.viewportSize();const {data}=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:80,clip:{x:0,y:0,...v,scale}});console.log('img='+data)};await p.goto('http://127.0.0.1:4196/',{waitUntil:'domcontentloaded'});await p.waitForSelector('.globe-building',{timeout:16000});await wait(330);try{const w=p.viewportSize().width,h=p.viewportSize().height,touch=w===1024
const room=p.locator('.room-view').first(), stage=p.locator('[data-shop-width]').first()
const pos=()=>room.evaluate(r=>({left:r.scrollLeft,max:r.scrollWidth-r.clientWidth,held:!!document.querySelector('.world-held-item')}))
async function finger(type,x,y){
 if(touch) await cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:type==='End'?[]:[{x,y,id:0,radiusX:4,radiusY:4}]})
 else if(type==='End') await p.mouse.up()
 else{await p.mouse.move(x,y); if(type==='Start')await p.mouse.down()}
}
async function drag(x,y,tx,ty,press=110,steps=9){
 await finger('Start',x,y)
 for(let i=1;i<=steps;i++){await finger('Move',x+(tx-x)*i/steps,y+(ty-y)*i/steps);await wait(16)}
 await wait(press);await finger('End',tx,ty);await wait(180)
}
async function swipe(right){
 const point=await p.evaluate(({right,w,h})=>{
   for(const y of [.77,.67,.55,.39,.26,.87,.84,.19,.32,.15])for(let i=.94;i>=.60;i-=.025){
     const cx=(right?i:1-i)*w, cy=h*y
     const el=document.elementFromPoint(cx,cy)
     if(el?.closest('.shop-scenery,.salon-room')&&!el.closest('button,.workshop-action,.room-resident,[data-world-grab]'))return [cx,cy]
   }
 },{right,w,h})
 check(point,'no scenery')
 const [x,y]=point
 await drag(x,y,w*(right?.045:.955),y)
}
async function pan(right){
 for(let i=0;i<5;i++){
 const z=await pos(); if(right?z.max-z.left<=1:z.left<=1)return
 await swipe(right)
 const a=await pos();check(!a.held,'swipe picked up item');check(Math.abs(a.left-z.left)>0,'stuck on '+(right?'right':'left')+' at '+a.left)
 }
 const r=await pos();check((right?r.max-r.left:r.left)<2,'pan did not reach end')
}
const center=async el=>{const r=await el.boundingBox();return [r.x+.5*r.width,r.y+.5*r.height]}
async function pointOnFriend(){
return p.evaluate(()=>{const el=document.querySelector('.room-resident[data-selected=true]');if(!el)return null
const r=el.getBoundingClientRect()
for(const k of [.56,.68,.45,.75,.36,.8,.25,.92])for(const i of [.5,.42,.62,.3,.73]){
 const x=r.left+r.width*i,y=r.top+r.height*k
 if(document.elementFromPoint(x,y)?.closest('.room-resident')===el)return [x,y]
}
return null})
}
const see=async name=>{const l=btn(name);await l.first().scrollIntoViewIfNeeded();await wait(70);await hit(l.first());await wait(190)}
const assertButton=async name=>{check(await btn(name).count()>0,'missing '+name)}
const reset=async()=>{await tap('Reset Room'); await tap('Reset Items');await stage.waitFor();await wait(250)}
const finish=async()=>{await tap('Map');check(await btn('Enter Bakery').isVisible(),'missing map')}
const open=async shop=>{await enter(shop); await stage.waitFor();await wait(300)}
const reboot=async()=>{await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('.globe-building',{timeout:12000});await wait(360)}
const roster=async who=>{await tap('Character Select'); const modal=p.getByRole('dialog').first();await modal.waitFor();check((await modal.innerText()).includes(who),who+' not in roster');await p.keyboard.press('Escape');await wait(310)}
async function attempt(shop,test){
try{await open(shop); await test(); console.log('PASS '+shop);await finish()}catch(e){console.log('FAIL '+shop+' '+e.message);await thumb(.46);await reboot()}
}

await attempt('Bakery',async()=>{
const food=p.locator('.bakery-food').first();const [x,y]=await center(food)
const prev=await pos();await drag(x,y,w-4,h*.72,760,12)
const moved=p.locator('[data-carried-key]').first()
const now=await pos();check(now.left>prev.left+100,'Pastry did not pan')
check(await moved.count()===1,'missing moved pastry')
const place=await moved.getAttribute('style')
console.log('edge pastry '+now.left+' '+place.slice(0,60))
await see('Turn the picture plaque'); await assertButton('Clue: clover, pear, moon')
for(const m of ['clover','pear','moon'])await see('Press '+m)
await see('Enter hidden pantry');await wait(400)
await see('Turn the pantry lantern off')
await see('Open the ribbon drawer');await see('Brass winding key');await see('Winding socket')
await assertButton('Peach, the clockwork capy doll')
await reset();await roster('Glimmer')
await see('Back to Bakery'); await assertButton('Enter hidden pantry')
await reboot();await open('Bakery')
check((await moved.getAttribute('style'))===place,'drop after reload')
await assertButton('Enter hidden pantry')
await reset(); check(await moved.count()===0,'reset left item');await assertButton('Enter hidden pantry')
await see('Blueberry cloud cake');check(await p.locator('.world-held-item').count()===1,'no cafe food')
await swipe(false);check((await pos()).held,'swiping dropped pastry')
await tap('Put Down'); await reset()
})
await attempt('Flower Shop',async()=>{
for(const f of ['Rose daisy','Mint blossom','Lilac violet'])await see(f)
await assertButton('Clover the garden rabbit')
await see('Purple ribbon');await see('Wrap the bouquet');await see('Ribbon bouquet');check((await pos()).held,'not holding bouquet')
await tap('Put Down')
await see('Butterfly seeds');for(let i=0;i<3;i++)await see('Water the planter')
await see('Greet the butterfly')
await reset();await see('Look behind the painted panel');await assertButton('Clover the garden rabbit');check(await p.locator('.workshop-action.prize').count()>=2,'flower rewards missing after reset')
await reboot();await open('Flower Shop');await see('Look behind the painted panel');await assertButton('Clover the garden rabbit')
})
}catch(e){console.log('FAIL '+e.stack);await thumb()}}finally{await b.close()}})().catch(e=>console.log(e.message))
