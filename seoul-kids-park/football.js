import {controls} from './kickoff.js?v=menu1'
// Local pitch coordinates: the goals face along X. The two halves of
// the passing drill mirror each other, ending with a goalkeeper save.
export function football({group,B,S,D,scene,world,ring,C,leave}){
 const field=group(33,.195,16,world),players=group(33,.195,16,scene)
 const white=0xfffdf0,navy=0x172747
 for(const dir of [-1,1]){
  const x=dir*4.75
  for(const side of [-1,1]){
   B(white,x,.365,side*.79,.046,.73,.046,field)
   B(white,x+dir*.22,.71,side*.79,.45,.035,.035,field)
   B(white,x-dir*.62,.012,side*1.29,1.24,.018,.035,field)
  }
  B(white,x-dir*1.24,.012,0,.035,.018,2.61,field)
  B(white,x,.72,0,.052,.053,1.62,field)
  for(let j=-6;j<=6;j++)B(0xdbe5da,x+dir*.44,.35,j*.13,.013,.71,.013,field)
  for(let j=1;j<=6;j++)B(0xdbe5da,x+dir*.44,j*.117,0,.014,.014,1.58,field)
 }
 const ball=group(0,0,0,players)
 S(white,0,0,0,.205,.205,.205,ball)
 for(const sign of [-1,1])for(let i=0;i<3;i++){
  const v=[0,0,0];v[i]=sign*.091
  S(navy,...v,.072,.072,.072,ball)
 }
 const shadow=D(0x425e40,0,.028,0,.19,.005,players,.13)
 const squad=Array.from({length:10},(_,i)=>{
  const p=group(0,0,0,players),team=i>=5,keeper=i%5===0
  const shirt=keeper?(team?0x9ae244:0xffc221):team?0x1956e4:0xf33728
  const shorts=team?white:navy,skin=[0xf1b68a,0xd39265,0xffc08b,0xb8754f][i%4]
  const body=group(0,0,0,p),limbs=[]
  D(0x496a44,0,.027,0,.4,.004,p,.23)
  D(shirt,0,.406,0,.242,.228,body,.18)
  D(white,0,.52,0,.136,.024,body)
  S(skin,0,.629,0,.234,.235,.227,body)
  S(i%3?0x322724:0x604030,0,.698,-.018,.249,.155,.237,body)
  if(keeper)B(white,0,.422,-.092,.034,.109,.01,body)
  for(const side of [-1,1]){
   const hip=group(.056*side,.292,0,body),knee=group(0,-.126,0,hip)
   B(shorts,0,-.036,0,.098,.139,.13,hip)
   B(skin,0,-.115,0,.077,.064,.086,hip)
   B(team?shirt:white,0,-.061,0,.069,.133,.072,knee)
   B(keeper?white:navy,0,-.127,.025,.083,.057,.135,knee)
   const arm=group(.132*side,.478,0,body)
   arm.rotation.z=side*(keeper?.72:.21)
   B(shirt,0,-.036,0,.088,.101,.108,arm)
   B(skin,0,-.113,0,.066,.095,.067,arm)
   B(keeper?white:skin,0,-.164,.037,.069,.062,.116,arm)
   limbs.push({hip,knee,arm,side})
  }
  return {p,body,limbs}
 })
 const {sin,cos,PI,atan2}=Math
 const route=[0,1,3,2,4,5,6,8,7,9],duration=2.3
 let time=0
 const play=controls({squad,players,ball,shadow,ring,C,leave})
 const watch=(dt,day,weather)=>{
  players.visible=day&&weather!==2&&weather!==3
  if(!players.visible)return
  time+=dt
  const phase=time/duration,n=Math.floor(phase)%10,u=phase%1
  const from=route[n],to=route[(n+1)%10],shoot=to%5===0
  const kick=shoot?.58:.4,flight=Math.max(0,(u-kick)/(1-kick))
  const wave=sin(PI*(phase-1.65)/5)
  for(let i=0;i<10;i++){
   const {p,body,limbs}=squad[i],dir=i<5?1:-1,role=i%5
   const a=phase*PI/5+i*.43,wing=role%2?1:-1
   const x=role?dir*(role<=2?-2.04:.68)+wave*1.21+.32*sin(3*a):dir*(-4.31+.14*cos(2*a))
   const z=role?dir*wing*1.39+.45*sin(2*a)+.24*cos(3*a):.53*sin(phase*PI/2.5)
   const speed=Math.hypot(.93*cos(PI*(phase-1.65)/5)+.96*cos(3*a),.9*cos(2*a)-.72*sin(3*a))
   const stride=sin(time*(role?9:6)+i*2)*Math.min(.63,speed*.41)*(role?1:.26)
   const swing=i===from?Math.max(0,1-Math.abs(u-kick)*6):0
   p.position.set(x,0,z)
   body.position.y=.035*Math.abs(stride)
   body.rotation.x=role?.08:.13
   for(const {hip,knee,arm,side} of limbs){
    hip.rotation.x=side*stride-(side===1?swing*.94:0)
    knee.rotation.x=Math.max(0,side*stride)*.8
    arm.rotation.x=-side*stride*.87-.22
   }
  }
  const a=squad[from].p.position,b=squad[to].p.position
  const angle=atan2(b.x-a.x,b.z-a.z),lead=.225*Math.min(1,u*8)*(1-flight)
  const x=a.x+(b.x-a.x)*flight+lead*sin(angle)
  const z=a.z+(b.z-a.z)*flight+lead*cos(angle)
  const lift=4*flight*(1-flight)*(shoot?.45:n%5===2?.67:.13)
  ball.position.set(x,.112+lift,z)
  ball.rotation.z-=dt*(flight>0?23:3)*Math.sign(b.x-a.x)
  shadow.position.set(x,.028,z)
  squad.forEach(({p},i)=>{
   const target=i===from?angle:atan2(x-p.position.x,z-p.position.z)
   const diff=target-p.rotation.y
   p.rotation.y+=atan2(sin(diff),cos(diff))*(1-Math.exp(-dt*10))
  })
 }
 return {...play,watch}
}
