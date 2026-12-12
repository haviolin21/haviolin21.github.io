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
