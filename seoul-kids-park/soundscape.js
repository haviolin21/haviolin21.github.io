// The fountain and the pond occupy fixed positions in the park.
export function soundscape(ctx,noise,music,output){
 const stereo=()=>ctx.createStereoPanner(),gain=()=>ctx.createGain()
 const stream=gain(),pool=stereo(),band=ctx.createBiquadFilter()
 band.type='bandpass';band.frequency.value=1150;band.Q.value=.82
 stream.gain.value=0;noise.connect(band).connect(stream).connect(pool).connect(output)
 const song=music.cloneNode();song.loop=true;song.volume=1
 const mix=gain(),stage=stereo()
 mix.gain.value=0
 ctx.createMediaElementSource(song).connect(mix).connect(stage).connect(ctx.destination)
 let next=0,enabled=false
 function enable(on){
  enabled=on
  if(on)song.play().catch(()=>{})
  else song.pause()
 }
 function update(pos,right,time,show,paused,volume,weather){
  if(!enabled)return
  const now=ctx.currentTime
  const pan=(x,z)=>Math.max(-1,Math.min(1,(right.x*x+right.z*z)/Math.max(3,Math.hypot(x,z))))
  const fade=(d,range)=>Math.max(0,1-(d/range)**2)**2
  let x=-24-pos.x,z=-5-pos.z,pondX=-21.8-pos.x,pondZ=11.2-pos.z
  let near=fade(Math.hypot(pondX,pondZ),11),concert=fade(Math.hypot(x,z),19)
  const aim=(a,b)=>a.setTargetAtTime(b,now,.16)
  aim(stage.pan,pan(x,z));aim(pool.pan,pan(pondX,pondZ))
  aim(mix.gain,show&&!paused?volume*concert*.77:0)
  aim(stream.gain,paused?0:near*(.28+.09*Math.sin(time*3.14)+.047*Math.cos(time*7)))
  if(near>.08&&!paused&&now>next&&weather!==2){
   next=now+1.3+Math.random()*3
   let o=ctx.createOscillator(),g=gain(),hz=420+Math.random()*290
   o.frequency.setValueAtTime(hz,now);o.frequency.exponentialRampToValueAtTime(hz*1.83,now+.09)
   g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.17*near,now+.009);g.gain.exponentialRampToValueAtTime(.00001,now+.15)
   o.connect(g).connect(pool);o.start(now);o.stop(now+.17)
  }
 }
 return {enable,update}
}

// Synthetic calls. Each phrase has its own pitch envelope, vocal resonances,
// breath component and cadence. Render once per species, then vary playback.
const voices=[
 // [resonances, breath, roughness, [offset, duration, start Hz, crest Hz, end Hz, relative level]...]
 [[620,1330,2450],.12,.13,[0,1.12,235,493,301,1],[1.13,.25,296,320,172,.46]], // elephant
 [[520,1240,2160],.21,.18,[0,.25,265,538,322,.84],[.33,.32,280,493,217,1],[.78,.43,193,285,124,.71]], // zebra
 [[310,590,1130],.42,.57,[0,1.58,59,108,44,1],[1.75,.48,47,69,35,.56]], // lion
 [[870,1750,2970],.05,.08,[0,.18,450,820,526,.61],[.23,.19,494,913,532,.76],[.5,.36,578,1140,756,1]], // monkey
 [[470,950,1770],.28,.33,[0,.29,126,223,100,1],[.51,.32,140,209,103,.83]], // seal
 [[355,965,1490],.06,.06,[0,.68,165,242,198,1],[.88,.42,185,213,158,.62]] // alpaca
]
function renderCall(ctx,type){
 const [bands,breath,rough,...parts]=voices[type],rate=24000
 const clip=ctx.createBuffer(1,Math.ceil(rate*(Math.max(...parts.map(p=>p[0]+p[1]))+.03)),rate)
 const data=clip.getChannelData(0)
 let peak=.001
 for(const [start,len,low,high,last,level] of parts){
  const filters=bands.map((hz,i)=>{
   const r=Math.exp(-Math.PI*(hz*.17+45)/rate)
   return {a:2*r*Math.cos(2*Math.PI*hz/rate),b:r*r,k:(1-r)*[1,.73,.48][i],y:0,z:0}
  })
  let phase=0,jitter=0,previous=0
  for(let i=0;i<len*rate;i++){
   const t=i/rate,u=t/len,rand=Math.random()*2-1
   jitter=jitter*.97+.03*rand
   const hz=u<.31?low+(high-low)*Math.sin(5.067*u):last+(high-last)*Math.cos(2.277*(u-.31))
   phase+=2*Math.PI*hz*(1+.018*Math.sin(36*t)+jitter*(rough+.04))/rate
   const pulse=Math.tanh((type===5?1.2:4)*Math.sin(phase)+.68*Math.sin(phase*2))*(1+rough*Math.sin(.5*phase))
   const source=pulse-.92*previous+breath*rand
   previous=pulse
   let sample=pulse*(type===5?.45:.13)
   for(const f of filters){
    const v=f.a*f.y-f.b*f.z+f.k*source
    f.z=f.y;f.y=v;sample+=v
   }
   const env=level*Math.min(1,t/(type===2?.24:.045))*Math.min(1,(1-u)*3)*(1+rough*.35*Math.sin(t*108))
   const at=Math.round(start*rate)+i
   data[at]+=sample*env
   peak=Math.max(peak,Math.abs(data[at]))
  }
 }
 for(let i=0;i<data.length;i++)data[i]/=peak
 return clip
}

export function zooSounds(ctx,output,animals){
 const clips=[],level=ctx.createGain(),pan=ctx.createStereoPanner()
 level.gain.value=0
 level.connect(pan).connect(output)
 let source=null,caller=null,last=null,focus=null,next=0,nearby=false,zooView=false
 function quiet(){
  level.gain.setTargetAtTime(0,ctx.currentTime,.024)
  if(source){source.stop(ctx.currentTime+.1);source=null}
  caller=null
 }
 function update(pos,right,open,selected,atZoo=false){
  const now=ctx.currentTime
  const distance=a=>Math.hypot(a.p.position.x-pos.x,a.p.position.z-pos.z)
  const radius=atZoo?12:3.5
  const eligible=a=>a.p.visible&&distance(a)<radius
  const inRange=open&&animals.some(eligible)
  if(!inRange){
   if(nearby)quiet()
   nearby=false;focus=null;return
  }
  if(!nearby||selected!==focus||zooView!==atZoo){
   zooView=atZoo
   quiet();next=now+(selected ? .28 : .85);focus=selected;nearby=true
  }
  if(now>=next){
   const choices=animals.filter(eligible)
   const others=choices.filter(a=>a!==last)
   const pool=others.length?others:choices
   const a=focus||pool[Math.floor(Math.random()*pool.length)]
   if(!a||!eligible(a))return
   caller=last=a
   const node=ctx.createBufferSource()
   node.buffer=clips[a.type]??=renderCall(ctx,a.type)
   node.playbackRate.value=.93+.14*Math.random()
   node.connect(level);source=node
   node.onended=()=>{node.disconnect();if(source===node){source=null;caller=null}}
   node.start()
   next=now+(focus?6:4)+Math.random()*4
  }
  if(!caller)return
  const d=distance(caller),p=caller.p.position
  const dir=((p.x-pos.x)*right.x+(p.z-pos.z)*right.z)/Math.max(3,d)
  pan.pan.setTargetAtTime(Math.max(-.85,Math.min(.85,dir)),now,.07)
  const strength=caller.p.visible?Math.max(0,1-(d/radius)**2)**2:0
  level.gain.setTargetAtTime(strength*(focus?1.42:1),now,.045)
 }
 return {update,quiet}
}
