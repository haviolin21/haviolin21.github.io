import * as T from './three.js'

// Art-directed counts on the scale model, interpolated over a repeating Seoul day.
// Entries: hour, weekday flow, weekend flow, weekday parking, weekend parking.
const curve=[
 [0,10,12,.23,.25],[3,4,4,.13,.13],[5,8,6,.15,.14],[6,16,9,.19,.18],
 [7,34,12,.27,.22],[8.5,56,18,.39,.33],[10,27,38,.50,.67],[11.5,24,50,.56,.94],
 [13,30,44,.61,1],[15,25,39,.56,.97],[16.5,35,48,.55,.91],[17.5,50,54,.45,.67],
 [18.5,60,42,.37,.51],[20,34,31,.33,.39],[22,21,22,.28,.32],[24,10,12,.23,.25]
]
export function demand(minutes,holiday,weather){
 const h=(minutes%1440)/60,k=holiday?2:1
 let i=1
 while(h>curve[i][0])i++
 const a=curve[i-1],b=curve[i],u=(h-a[0])/(b[0]-a[0])
 const mix=j=>a[j]+(b[j]-a[j])*u
 const count=Math.round(mix(k)),parking=mix(k+2)
 const speed=(7.15-4.45*(count/60)**1.4)*[1,1,.78,.64,.84][weather]
 return {count,parking,speed}
}

export function createTraffic(scene,road,parked){
 // Both renderers consume the same two batches. Slots have fixed headway
 // within a lane, so faster vehicles never overlap stopped or slower ones.
 const geometry=new T.BoxGeometry()
 function batch(material,capacity){
  const m=new T.InstancedMesh(geometry,material,capacity)
  m.count=0;m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(m);return m
 }
 const bodies=batch(new T.MeshLambertMaterial(),64*28),lamps=batch(new T.MeshBasicMaterial(),64*8)
 bodies.castShadow=bodies.receiveShadow=true
 const palette=[0xebeae3,0x3e454d,0xc4c9c7,0xeeeeed,0x344359,0x777d82,0x252f39,0xe3e0da,0x9f403a,0xbcc1ba]
 const model=new T.Object3D(),part=new T.Object3D(),transform=new T.Matrix4(),color=new T.Color()
 function box(mesh,c,x,y,z,w,h,l){
  part.position.set(x,y,z);part.scale.set(w,h,l);part.updateMatrix()
  transform.multiplyMatrices(model.matrix,part.matrix)
  mesh.setMatrixAt(mesh.count,transform);mesh.setColorAt(mesh.count++,color.setHex(c))
 }
 function vehicle(slot,lit){
  const {body,bus,taxi,suv}=slot
  const half=bus?1.67:suv?1.03:.94,w=bus?.94:.82,top=bus?1.21:suv?.84:.72
  box(bodies,body,0,bus?.41:.345,0,w,bus?.61:.44,half*2)
  box(bodies,0x293c4a,0,bus?.92:.54,bus?0:-.052,w-.055,top-(bus?.68:.43),bus?3.23:1.29)
  box(bodies,bus?0xeeeadd:body,0,top, bus?0:-.07,w-.105,.077,bus?3.22:suv?1.18:.95)
  if(taxi)box(bodies,0xffefba,0,top+.07,.12,.36,.084,.14)
  if(bus){
   const open=Math.min(1,(slot.dwell||0)*2.6,Math.max(0,5-(slot.dwell||0))*2.6)
   for(const z of [-.62,.95]){
    box(bodies,0x192d36,-.475,.63,z,.045,1.06,.536)
    box(bodies,0xfada8e,-.52,.145,z,.14,.05,.5)
    for(const j of [-1,1]){
     const panel=z+j*(.126+.244*open)
     box(bodies,body,-.509,.612,panel,.039,.992,.239)
     box(bodies,0x162c37,-.535,.771,panel,.028,.569,.187)
    }
   }
   box(bodies,0xa5abad,0,top+.067,-.4,.59,.11,.91)
   for(let i=-1;i<=1;i++)box(bodies,body,0,.92,i*.84,w-.04,.51,.045)
  }
  if(slot.blink&&phase%.82<.41){
   for(let end of [-1,1])box(lamps,0xffa31c,slot.blink*(w*.5-.05),.451,end*(half+.031),.116,.14,.14)
  }
  for(let j of [-1,1]){
   box(bodies,0x252a30,0,.145,j*half*.64,w+.035,.29,.32)
   box(lit?lamps:bodies,lit?0xfff4c9:0xd2d9d9,j*w*.32,.417,half,.235,.162,.131)
   box(lit||slot.brake?lamps:bodies,slot.brake?0xff1608:lit?0xff5234:0x982b22,j*w*.32,.426,-half,.217,.154,.115)
  }
 }
 // Outer boulevard follows the existing block edges with rounded corners.
 const outer=new T.CurvePath()
 const corners=[[52,40],[56,36],[56,-36],[52,-40],[-52,-40],[-56,-36],[-56,36],[-52,40]]
 const controls=[[56,40],[56,-40],[-56,-40],[-56,40]]
 const point=([x,z])=>new T.Vector3(x,.033,z)
 for(let i=0;i<8;i++){
  const a=point(corners[i]),b=point(corners[(i+1)%8])
  outer.add(i%2?new T.LineCurve3(a,b):new T.QuadraticBezierCurve3(a,point(controls[i/2]),b))
 }
 const lanes=[1,-1,1,-1].map((direction,lane)=>({
  path:lane<2?road:outer,
  direction,phase:[.047,.70,.61,.22][lane],
  slots:Array.from({length:lane<2?32:16},(_,i)=>{
   // Distribute the first cars around the loop before filling the gaps.
   const index=i*2+lane%2
   const n=lane<2?index+Math.floor(index/2):index*3+2
   const bus=[6,7,11,19,22,29,37,40,47].includes(n),taxi=n%9===1&&!bus
   const rank=parseInt(i.toString(2).padStart(lane<2?5:4,'0').split('').reverse().join(''),2)
   const position=(rank+.19*Math.sin(n*7.91))/(lane<2?32:16)
   return {n,position,bus,taxi,suv:!taxi&&n%3===0,
    body:bus?(lane?0x40895e:0x276eab):taxi?0xe58139:palette[(n*7+Math.floor(n/5))%palette.length]}
  })
 }))
 let previous=-1,previousDay,phase=0
 return function update(minutes,holiday,weather,night,dt,lap,exitFlow=0){
  const base=demand(minutes,holiday,weather)
  const count=Math.min(62,base.count+Math.round(8*exitFlow)),speed=base.speed*(1-.27*exitFlow),parking=base.parking
  const nextPhase=(phase+dt)%21
  // Let a vehicle already past its stop line finish crossing before releasing walkers.
  const occupied=phase<12&&nextPhase>=12&&lanes.slice(0,2).some(lane=>lane.slots.some(o=>
   o.active&&Math.abs(o.u-.894)*road.getLength()<1.58+(o.bus?1.67:o.suv?1.03:.94)))
  phase=occupied?11.999:nextPhase
  let dwell=0
  const lit=night||weather>=2
  const seek=lap||previous<0||previousDay!==holiday||Math.abs(minutes-previous)>8||!dt
  previous=minutes;previousDay=holiday
  bodies.count=lamps.count=0
  for(const lane of lanes){
   const dir=lane.direction,path=lane.path,length=path.getLength()
   const wrap=x=>(x+1)%1,step=dt*speed*(dir>0?1:.93)/length
   lane.phase=wrap(lane.phase+dir*step)
   const inner=path===road
   for(const slot of lane.slots){
    const u=wrap(lane.phase+slot.position)
    const target=slot.n<count
    if(!slot.active){
     slot.u=u
     // Keep spawning cars clear of pedestrians and any vehicles already queued.
     if(inner&&phase>=9&&Math.abs(u-.894)*length<4.3)continue
     if(inner&&lane.slots.some(o=>o.active&&Math.min(wrap(u-o.u),wrap(o.u-u))*length<4.1))continue
    }
    if(seek||slot.active===undefined||Math.abs(Math.sin(4*Math.PI*slot.u))<.14){
     if(!target){slot.served=false;slot.dwell=0}
     slot.active=target
    }
    if(!slot.active)continue
    slot.blink=0
    const acceleration=slot.bus?1.3:slot.taxi?3.45:slot.suv?2.4:2.97
    let advance=inner?Math.min(step,((slot.speed??speed)+acceleration*dt)*dt/length):step
    if(inner){
     const stop=wrap((.894-slot.u)*dir)*length
     const gap=2.27+(slot.bus?1.67:slot.suv?1.03:.94)
     if(phase>=9&&stop>=gap-.001){
      const remaining=Math.max(0,stop-gap)
      advance=Math.min(advance,remaining/length,step*Math.min(1,.14+remaining/4))
     }
     if(slot.bus&&dir<0){
      const distance=Math.abs(slot.u-.918)<.00001?0:wrap(slot.u-.918)*length
      slot.blink=distance<7&&!slot.served?-1:distance>length-4&&slot.served?1:0
      if(distance>6&&distance<length-6)slot.served=false
      if(!slot.served&&distance<=advance*length+.00001&&minutes>=300&&minutes<1390){
       advance=distance/length;slot.dwell=(slot.dwell||0)+dt
       dwell=slot.dwell
       if(slot.dwell>=5){slot.served=true;slot.dwell=0}
      }
     }
     for(const other of lane.slots){
      if(!other.active||other===slot||other.u===undefined)continue
      const ahead=wrap((other.u-slot.u)*dir)*length
      advance=Math.min(advance,Math.max(0,ahead-(other.bus?1.7:1.05)-(slot.bus?1.7:1.05)-.53)/length)
     }
    }
    if(dt>0){
     const next=advance*length/dt
     slot.brake=next<.1||next<(slot.speed??next)-.03
     slot.speed=next
    }
    slot.next=wrap(slot.u+dir*advance)
   }
   for(const slot of lane.slots){
    if(!slot.active)continue
    const u=slot.u=slot.next
    const p=path.getPointAt(u),v=path.getTangentAt(u)
    model.position.copy(p);model.rotation.y=Math.atan2(dir*v.x,dir*v.z)
    model.translateX(path===road?-.925:-1.03);model.updateMatrix()
    vehicle(slot,lit)
   }
  }
  parked.forEach((p,i)=>p.visible=(i*.61803398875+.27)%1<parking)
  for(const mesh of [bodies,lamps]){
   mesh.instanceMatrix.needsUpdate=true
   if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
  }
  return {phase,dwell}
 }
}
