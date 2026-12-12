import * as T from './three.js'
const {sin,cos,PI}=Math
export const seasonDates=['04-15','07-15','10-15','12-15']
// NOAA fractional-year approximation at Seoul Children's Grand Park, KST.
export function daylight(date){
 const n=(Date.parse(date)-Date.parse(date.slice(0,4)+'-01-01'))/86400000
 const a=2*PI*n/365,lat=37.55*PI/180
 const eq=229.18*(.000075+.001868*cos(a)-.032077*sin(a)-.014615*cos(2*a)-.040849*sin(2*a))
 const d=.006918-.399912*cos(a)+.070257*sin(a)-.006758*cos(2*a)+.000907*sin(2*a)-.002697*cos(3*a)+.00148*sin(3*a)
 const angle=Math.acos((cos(90.833*PI/180)-sin(lat)*sin(d))/(cos(lat)*cos(d)))*720/PI
 const noon=720+4*(135-127.08)-eq
 return [Math.round(noon-angle),Math.round(noon+angle)]
}
export function fountain(date,tuesday,holiday,minute,weather){
 const md=date.slice(5)
 if(md<'03-15'||md>'10-31')return '동절기 휴장'
 if(tuesday)return '화요일 정기 점검'
 if(weather===2||weather===3)return '기상 휴무'
 const starts=holiday?[600,720,840,960,1020,1080,1140]:[720,840,960,1020,1080,1140]
 for(const start of starts){
  if(minute<start)return '다음 공연 '+start/60+':00'
  if(minute<start+20)return '음악분수'
  if(minute<start+30)return '일반분수'
 }
 return '오늘 공연 종료'
}
export function departures(m,end){
 const pulse=(at,duration)=>Math.max(0,Math.min(1,(m-at)/4,(at+duration-m)/10))
 return [pulse(1020,38),pulse(end,44)]
}
export function streetLife({scene,world,group,B,D,S,beam,V,paths,walk,loop,orient,white,ink,wood,label}){
 const people=[],pools=[]
 const clothes=[0x437889,0xca694b,0x51745a,0x833f43,0xf3dcc0,0x303d50]
 function person(i,child=false,runner=false){
  const p=group(0,0,0,scene),body=group(0,0,0,p)
  const c=child?0xf6bf40:runner?0x45aa98:clothes[i%6]
  D(c,0,.39,0,.211,.29,body);S(0xefbb91,0,.627,0,.206,.245,.2,body)
  S(child?0xffdf5b:0x493631,0,.7,-.02,.237,.134,.23,body)
  const legs=[-1,1].map(k=>B(ink,k*.056,.156,0,.077,.305,.081,body))
  if(child)p.scale.setScalar(.72)
  return {p,body,legs}
 }
 function gait(o,t,run=false){
  const v=sin(t*(run?13:8))
  o.legs[0].rotation.x=v*(run?.75:.46);o.legs[1].rotation.x=-o.legs[0].rotation.x
  o.body.position.y=Math.abs(v)*(run?.048:.021)
 }
 const route=pts=>new T.CatmullRomCurve3(pts.map(([x,z])=>V(x,.075,z)))
 const zoo=route([[17,11],[13,11],[9,10],[3,14],[-5,13],[-12,9],[-17,4],[-23,2],[-28,1],[-33,-1],[-42,1],[-46,2],[-48,5.75]])
 const rides=route([[26,-13],[30,-11],[35,-12],[42,-15],[46,-17],[49,-19],[48,-20.8]])
 const trip=route([[-46,2],[-42,1],[-33,-1],[-28,1],[-23,2],[-17,4],[-12,9],[-5,13],[3,14],[9,10],[14,11]])
 for(let i=0;i<68;i++){
  const kind=i<20?0:i<40?1:i<56?2:3
  const c=[zoo,rides,trip,loop][kind]
  const child=kind===2?i%8!==0:kind!==3&&i%3===1
  people.push({...person(i,child,kind===3),i,kind,c})
 }
 for(let [points,width] of paths.slice(1,11)){
  for(let j=2;j<points.length-1;j+=4){
   const v=points[j],p=S(0x789294,v.x+.21*width*sin(j*19),v.y+.011,v.z+.15*width*cos(j*8),.75,.009,.28,scene)
   p.rotation.y=j*4.79;p.castShadow=false;pools.push(p)
  }
 }
 // The shelter is on the park side of the inner road.
 B(0x80938d,-48.92,.069,10,1.69,.13,6.15)
 for(let z of [8.1,11.9])D(ink,-48.4,.98,z,.084,1.96)
 B(0x284e4d,-48.98,1.97,10,1.68,.135,4.36)
 B(wood,-48.65,.39,10,.43,.12,2.93)
 B(0x284e4d,-48.31,1.08,10,.08,1.46,3.74)
 B(white,-48.37,1.18,10,.031,.82,1.63)
 D(ink,-49.52,1,7.52,.093,2)
 B(0x266895,-49.52,1.93,7.52,.66,.5,.16)
 label('BUS',-49.52,1.94,7.62,.53,.18,world,'#ffffff')
 const signals=[]
 for(let k of [-1,1]){
  const x=-51.96+2.36*k,z=2.3+1.91*k
  D(ink,x,1.12,z,.082,2.22)
  B(ink,x,2.12,z,.43,.91,.3)
  const bulbs=[0,1,2].map(i=>{
   let mat=new T.MeshBasicMaterial()
   S(mat,x,2.415-.29*i,z,.46,.26,.42,scene)
   return mat
  })
  B(ink,x,1.28,z,.29,.55,.39)
  const ped=new T.MeshBasicMaterial()
  S(ped,x,1.29,z,.37,.23,.24,scene)
  signals.push({bulbs,ped})
 }
 const crossing=Array.from({length:9},(_,i)=>person(i,i%4===1))
 const riders=Array.from({length:7},(_,i)=>person(i))
 let damp=0
 return function update({t,dt,minutes,holiday,weather,end,phase,dwell,lap}){
  const waves=departures(minutes,end),busy=Math.max(...waves)
  const wet=weather===2
  damp=wet?1:Math.max(0,damp-dt*(lap?.32:.026))
  pools.forEach((p,i)=>{const f=Math.max(0,damp*1.38-(i%5)*.12);p.visible=f>.04&&weather!==3;p.scale.x=.65*f;p.scale.z=.27*f})
  for(const {p,i,kind,c,...parts} of people){
   const runner=kind===3,school=kind===2
   p.visible=runner?(minutes>=315&&minutes<525||minutes>=1050&&minutes<1290)&&(!wet||i%4===0):
    school?(!holiday&&!wet&&minutes>=570&&minutes<720):waves[kind]>(i%20)/20
   if(!p.visible)continue
   let u=runner?(i*.087+t*.009)%1:school?((t*.014+1-(i-40)*.009)%1):((minutes-(kind?end:1020))*.079+i*.173)%1
   orient(p,c,u);p.translateX(runner?-.47:school?.24*(i%2?1:-1):.46*sin(i*5))
   gait(parts,t+i,runner)
  }
  const walkNow=phase>=12&&phase<19
  for(let {bulbs,ped} of signals){
   const state=phase<9?2:phase<11?1:0
   bulbs.forEach((m,i)=>m.color.set(i===state?[0xff402c,0xffb32e,0x2def88][i]:0x25302b))
   ped.color.set(walkNow?0x55ff90:0xff4934)
  }
  const count=minutes>=300&&minutes<1320?(holiday?5:3)+Math.round(4*busy):0
  crossing.forEach((o,i)=>{
   o.p.visible=i<count
   const u=T.MathUtils.clamp((phase-12-.13*i)/5.65,0,1),dir=i%2?1:-1
   o.p.position.set(-51.96+dir*(u-.5)*5.53,.096,1.23+(i%9)*.261)
   o.p.rotation.y=dir*PI/2
   gait(o,u>0&&u<1?t+i:0)
  })
  riders.forEach((o,i)=>{
   const board=i<4,u=T.MathUtils.clamp((dwell-(board?2.25:0)-i*.086)/1.79,0,1)
   o.p.visible=minutes>305&&minutes<1390&&(board?u<1&&i<(busy?4:3):dwell>0&&u<1)
   o.p.position.set(board?-49.16-u*.91:-50.06+u*2.35,.14,board?9.05+i*.39*(1-u):10.61+(i-4)*.46)
   o.p.rotation.y=board?-PI/2:PI/2;gait(o,u>0&&u<1?t:0)
  })
  return damp
 }
}
