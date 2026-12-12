import * as T from './three.js'
const {sin,cos}=Math
// Small moving details share geometry and are limited to the paths around the camera.
export function visitors({people,scene,cam,group,V,B,D,S,ink,white,wood,readers,loop,orient}){
 const footprints=new T.InstancedMesh(new T.CircleGeometry(1,9),new T.MeshLambertMaterial({color:0x99acb5}),132)
 footprints.frustumCulled=false;footprints.count=0;scene.add(footprints)
 const shoe=new T.Object3D(),tracks=[]
 const walkers=people.filter(Boolean)
 let previous=-1,lastFoot=0
 const breath=Array.from({length:10},()=>{
  const o=S(new T.MeshBasicMaterial({color:0xf2faff,transparent:true,opacity:.22,depthWrite:false}),0,0,0,.1,.1,.1,scene)
  o.castShadow=false;return o
 })
 function human(x,z,angle,color,scale=1){
  const p=group(x,.085,z,scene);p.rotation.y=angle;p.scale.setScalar(scale)
  D(color,0,.4,0,.24,.29,p)
  const head=group(0,.62,0,p)
  S(0xf5c897,0,0,0,.23,.24,.22,head)
  S(0x46372e,0,.069,-.022,.24,.155,.235,head)
  const arms=[]
  for(let k of [-1,1]){
   B(ink,k*.06,.16,0,.087,.3,.1,p)
   B(white,k*.06,.027,.025,.081,.06,.126,p)
   const a=group(k*.124,.49,0,p);arms.push(a);B(color,0,-.074,0,.073,.157,.081,a);B(0xe7b68d,0,-.19,0,.058,.09,.06,a)
  }
  return {p,head,arms}
 }
 const kid=human(-20.1,13.83,3.44,0xedb746,.72);kid.p.position.y=.36
 const friend=human(-34,1.7,2.6,0x6b8861)
 const shade=human(-32.8,.3,1.7,0xda8c5a);shade.p.position.y=.06
 const couple=[human(-29.35,-.46,-.15,0xc48276),human(-28.9,-.39,-.27,0x63819a)]
 const phone=B(0x29373c,0,.55,.21,.125,.092,.034,couple[0].p)
 const talk=human(-37,1,.4,0x946e58)
 const pair=readers[2]
 if(pair){
  const pt=pair.localToWorld(V(-1.32,0,1.3))
  talk.p.position.copy(pt);talk.p.rotation.y=pair.rotation.y+Math.PI/2
 }
 function record(pos,yaw,foot,t){
  if(Math.hypot(pos.x-cam.position.x,pos.z-cam.position.z)>38)return
  tracks.push({x:pos.x+foot*.059*cos(yaw),y:Math.max(.088,pos.y+.018),z:pos.z-foot*.059*sin(yaw),yaw,t})
 }
 function life({season,weather,minutes,day,t,stepPhase,walkingNow,mode,steps,eco}){
  const cold=season===3||weather===3,clear=weather!==2&&weather!==3&&day&&minutes>=485&&minutes<1135
  if(previous!==+cold){
   previous=+cold
   for(const {p} of walkers){
    if(cold&&!p.userData.coat){
     const coat=group(0,0,0,p)
     D(p.userData.coatColor,0,.88,0,.644,.77,coat)
     D(0xad4e35,0,1.25,0,.61,.138,coat)
     p.userData.coat=coat
    }
    if(p.userData.coat)p.userData.coat.visible=cold
   }
  }
  kid.p.visible=clear;kid.head.rotation.x=.38+.38*sin(t*.86);kid.arms[0].rotation.x=-1.07+.31*sin(t*2)
  friend.p.visible=shade.p.visible=clear&&season===1
  friend.head.rotation.y=.41*sin(t*.78);shade.arms[1].rotation.x=-1.92+.2*cos(4*t)
  talk.p.visible=clear&&!!pair?.visible;talk.head.rotation.x=.13*cos(t*3);talk.arms[0].rotation.x=-.42-.41*sin(t*2.3)
  couple.forEach(({p,arms,head},i)=>{
   p.visible=clear&&season!==1
   const raised=.5+.5*sin(.74*t)
   head.rotation.y=i?.51*sin(.5*t):-.22
   for(const a of arms)a.rotation.x=i?-.15:-.31-raised*1.52
   if(!i)phone.position.set(0,.3+.28*raised,.13+.12*raised)
  })
  let n=0
  if(cold)for(const [index,walker] of walkers.entries()){
   const {p}=walker
   if(!p.visible||p.position.distanceTo(cam.position)>38)continue
   const stride=Math.floor((walker.progress||0)*walker.c.getLength()*3.1)
   if(stride!==walker.track&&index%3===0){
    record(p.position,p.rotation.y,stride%2?1:-1,t);walker.track=stride
   }
   if(n>=breath.length||p.position.distanceTo(cam.position)>14)continue
   const u=(t*.38+index*.32)%1
   if(u>.45)continue
   const b=breath[n++],size=.033+u*.4
   b.visible=true;b.scale.set(size,size*.75,size);b.material.opacity=.32*(1-u/.45)
   b.position.copy(p.position);b.position.y+=p.scale.y*1.44+u*.17
   b.position.x+=(.12+u*.48)*sin(p.rotation.y);b.position.z+=(.12+u*.48)*cos(p.rotation.y)
  }
  for(;n<breath.length;n++)breath[n].visible=false
  const foot=Math.floor(mode===3?steps:stepPhase)
  if(cold&&(walkingNow||mode===3)&&lastFoot!==foot){
   const d=cam.getWorldDirection(V())
   record(V(cam.position.x,.074,cam.position.z),Math.atan2(d.x,d.z),foot%2?1:-1,t);lastFoot=foot
  }
  if(!cold)tracks.length=0
  while(tracks.length&&(tracks.length>(eco?72:132)||t-tracks[0].t>18))tracks.shift()
  footprints.visible=!!tracks.length;footprints.count=tracks.length
  tracks.forEach(({x,y,z,yaw,t:born},i)=>{
   const a=Math.min(1,(18-t+born)/5)
   shoe.position.set(x,y,z);shoe.rotation.set(-Math.PI/2,yaw,0,'YXZ');shoe.scale.set(.033*a,.064*a,1)
   shoe.updateMatrix();footprints.setMatrixAt(i,shoe.matrix)
  })
  if(tracks.length)footprints.instanceMatrix.needsUpdate=true
 }
 return life
}
// The sound bed is only created after the listener explicitly enables audio.
export function summerSound(ctx,source,output){
 const band=ctx.createBiquadFilter(),amp=ctx.createGain(),pulse=ctx.createOscillator(),depth=ctx.createGain(),gain=ctx.createGain()
 band.type='bandpass';band.Q.value=8;band.frequency.value=4250
 pulse.frequency.value=41;depth.gain.value=.57;pulse.connect(depth).connect(amp.gain)
 gain.gain.value=0;source.connect(band).connect(amp).connect(gain).connect(output);pulse.start()
 return (on,t)=>{gain.gain.setTargetAtTime(on?.22*(.54+.46*sin(t*2.2))*(.7+.3*cos(t*9.5)):0,ctx.currentTime,.09)}
}
