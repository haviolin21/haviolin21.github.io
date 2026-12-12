import * as T from './three.js'
const {sin,cos,PI,min,max}=Math
export function outdoors({group,B,S,D,scene,loop,walk,orient,wood,ink,white,beasts}){
 
 function person(color,hat,scale=1){
  const p=group(0,0,0,scene),legs=[],arms=[]
  p.scale.setScalar(scale)
  D(color,0,.395,0,.213,.27,p);S(0xf1b989,0,.632,0,.214,.227,.214,p)
  S(0x493533,0,.69,-.025,.23,.144,.22,p)
  if(hat){D(hat,0,.735,0,.255,.09,p);B(hat,0,.71,.112,.2,.02,.15,p)}
  for(const k of [-1,1]){
   const arm=group(k*.12,.49,0,p),leg=group(.054*k,.28,0,p)
   B(color,0,-.053,0,.07,.127,.08,arm);B(0xffc28b,0,-.174,0,.059,.123,.063,arm)
   B(ink,0,-.122,0,.075,.245,.092,leg);B(white,0,-.25,.025,.082,.054,.137,leg)
   legs.push(leg);arms.push(arm)
  }
  return {p,arms,legs}
 }
 const camera=person(0x487591),parent=person(0xffa647),kid=person(0xb23c36,0xffc33f,.68)
 camera.p.position.set(-23,.084,1.05);camera.p.rotation.y=PI
 parent.p.position.set(-23.38,.066,.17);kid.p.position.set(-22.77,.066,.2)
 const phone=group(0,.56,.23,camera.p)
 B(ink,0,0,0,.205,.126,.036,phone);B(0x9ccddd,0,0,-.021,.17,.105,.01,phone)
 const keeper=person(0x647749,0xb59a6d)
 keeper.p.position.set(13.31,.15,17.47);keeper.p.rotation.y=2.75
 D(0xd39a61,-.17,.3,.12,.2,.21,keeper.p)
 for(let i=0;i<8;i++)S(0xe7c574,15+sin(i)*.29,.24,16.45+cos(i)*.14,.25,.14,.12)
 const cleaner=person(0xf38035,0x436b5f)
 cleaner.p.position.set(-39,.127,2.78)
 const broom=group(.17,.5,.09,cleaner.p)
 D(wood,0,-.105,0,.033,.81,broom);B(0x775333,0,-.492,0,.32,.121,.107,broom)
 const patrol=person(0x245789,0x1f394f)
 D(0xe8ff77,0,.424,0,.221,.047,patrol.p)
 const cart=group(0,0,0,scene)
 B(0x247061,0,.284,0,.675,.39,1.23,cart)
 B(0xf3efe5,0,.611,-.276,.64,.487,.623,cart)
 B(0x4b7480,0,.718,.306,.617,.551,.55,cart)
 B(white,0,1.02,.296,.718,.077,.69,cart)
 D(0xff9722,0,1.116,.26,.132,.14,cart)
 const brushes=[]
 for(const k of [-1,1]){
  for(const z of [-.38,.376])D(0x333634,.326*k,.169,z,.316,.085,cart).rotation.z=PI/2
  const brush=group(.287*k,.08,.69,cart);brushes.push(brush)
  D(ink,0,0,0,.44,.123,brush)
  for(let i=0;i<4;i++)B(0xada99b,0,.068,0,.48,.025,.04,brush).rotation.y=i*.79
 }
 const mower=person(0x439265,0xefd053)
 B(0xe87231,0,.119,.503,.428,.17,.46,mower.p)
 for(const k of [-1,1]){
  B(ink,k*.14,.262,.31,.028,.49,.028,mower.p).rotation.x=-.69
  for(const z of [.34,.667])D(ink,k*.211,.075,z,.145,.048,mower.p).rotation.z=PI/2
 }
 const debris=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),420)
 debris.frustumCulled=false;scene.add(debris)
 const obj=new T.Object3D(),color=new T.Color()
 const bits=Array.from({length:420},(_,i)=>{
  const c=i%3?loop:walk,u=(i*.61803399)%1
  const v=c.getPointAt(u),d=c.getTangentAt(u)
  return {v,d,side:(i%2?1:-1)*(.41+.28*sin(i*7)),drift:i%9===0}
 })
 let last=-1,load=0
 function litter(t,season,weather){
  debris.visible=(season===2||season===0)&&weather!==3
  if(!debris.visible)return
  const spring=season===0
  if(last!==season){
   last=season
   bits.forEach((b,i)=>debris.setColorAt(i,color.setHex((spring?[0xffc1cd,0xffe2e7,0xffb9cc]:[0xc7702c,0xecab2b,0x983c20])[i%3])))
   debris.instanceColor.needsUpdate=true
  }
  bits.forEach(({v,d,side,drift},i)=>{
   const a=t*1.3+i,g=drift&&weather!==2?max(0,sin(a*.32)):0
   const s=side+.33*g*sin(a),r=spring?.054:.097
   obj.position.set(v.x+s*d.z,v.y+.013+g*.074* Math.abs(sin(5*a)),v.z-s*d.x)
   obj.rotation.set(g*a,i+g*3,g*.5);obj.scale.set(r,.009,r*.59);obj.updateMatrix()
   debris.setMatrixAt(i,obj.matrix)
  })
  debris.instanceMatrix.needsUpdate=true
 }
 function stride(o,t){o.legs.forEach((l,i)=>l.rotation.x=(i?1:-1)*sin(t*6.2)*.42)}
 return (t,m,season,weather,dt)=>{
  const dry=weather!==2&&weather!==3
  camera.p.visible=parent.p.visible=kid.p.visible=dry&&m>550&&m<1095
  const pose=T.MathUtils.smoothstep(sin(t*.63),-.6,.45)
  camera.arms.forEach(a=>a.rotation.x=-.54-1.43*pose)
  phone.position.set(0,.29+.29*pose,.13+.097*pose);phone.rotation.x=.54*(1-pose)
  parent.arms[1].rotation.x=-.42-pose*2.24
  kid.arms[0].rotation.z=-(1+.41*sin(t*5))*pose
  kid.p.position.y=.066+.068*pose*max(0,sin(t*5))
  cart.visible=m>=330&&m<510
  orient(cart,loop,(t*.0077)%1);cart.translateX(-.23)
  brushes.forEach((b,i)=>b.rotation.y=(i?1:-1)*t*7)
  cleaner.p.visible=m>=330&&m<590&&dry
  broom.rotation.z=.45*sin(t*3);cleaner.arms[1].rotation.x=-.9
  patrol.p.visible=m>310&&m<1320
  orient(patrol.p,loop,(.52+t*.0028)%1);patrol.p.translateX(.52)
  stride(patrol,t);patrol.arms[0].rotation.x=-1.97
  mower.p.visible=m>=510&&m<655&&dry&&season!==3
  const q=t*.46
  mower.p.position.set(-22.3+2.12*sin(q),.1,-18.4+.35*cos(q));mower.p.rotation.y=Math.atan2(2.12*cos(q),-.35*sin(q))
  mower.arms.forEach(a=>a.rotation.x=-1.14);stride(mower,t)
  keeper.p.visible=m>=600&&m<1017&&m%60<24
  keeper.arms[1].rotation.x=-.8-.64*sin(t*2)
  if(m>=600&&m<1017){
   const smooth=T.MathUtils.smoothstep
   for(const {p,type,x,z,legs,neck,nose} of beasts){
    if(type>2)continue
    const f=smooth(sin(t*.23+type*2),.26,.86)
    if(!f)continue
    const target=type===0?-.83:type===1?0:1.13
    p.position.x+=f*(x-p.position.x)
    p.position.z+=f*(z+(type===0?-1.38:type===1?.26:-.56)-p.position.z)
    p.rotation.y+=f*Math.atan2(sin(target-p.rotation.y),cos(target-p.rotation.y))
    if(type===2){
     p.scale.y+=f*(p.scale.x*(.68+.013*sin(t*2))-p.scale.y)
     legs.forEach((l,i)=>l.rotation.x+=f*((i%2?1:-1)*1.2-l.rotation.x))
    }else{
     legs.forEach(l=>l.rotation.x*=1-f)
     if(type===1)neck.rotation.x+=f*(1.21+.071*sin(t*6)-neck.rotation.x)
     if(type===0)nose.rotation.x+=f*(-.05+.07*sin(t*2)-nose.rotation.x)
    }
   }
  }
  if(last!==season)load=0
  load=min(1,load+dt/24)
  litter(t,season,weather)
  debris.count=210+Math.floor(load*210)
 }
}

export function runSound(ctx,output){
 const sample=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
 const a=sample.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 let last=-1
 function burst(amp,hz,duration,attack){
  const n=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=ctx.createGain(),now=ctx.currentTime
  n.buffer=sample;filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=.87
  g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(amp,now+attack)
  g.gain.exponentialRampToValueAtTime(.0001,now+duration)
  n.connect(filter).connect(g).connect(output);n.start(now);n.stop(now+duration)
 }
 return (steps,pace,hard,walk=false,leaves=false,snow=false)=>{
  const i=Math.floor(steps)
  if(last===i)return
  last=i
  burst((hard?1.45:1)*(walk?.64:1),snow?175:hard?333:161,hard?.12:.19,.008)
  if(leaves){burst(.37,3150,.19,.02);burst(.31,5600,.11,.037)}
  if(snow)burst(.43,1690,.23,.034)
  burst(hard?.25:.4,hard?2480:980,.14,.018)
  if(!walk&&i%3===0)burst(.13+48/pace,i%6?840:1250,min(.88,pace/345),.14)
 }
}
