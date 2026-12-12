import * as T from './three.js'
const {sin,cos,PI}=Math
// Sample the park canopy along the reflected viewing ray, using a compact height slice.
export function waterside({scene,cam,pond,forest,leaves,lamps,group,S,D,B,beam,V,glow}){
 const {waterMesh,life,ripple}=pond
 const g=waterMesh.geometry, pos=g.attributes.position, rgb=g.attributes.color
 const base=rgb.array.slice(), grove=new Uint8Array(384*384)
 for(let q of forest){
  let x=Math.round((q.x+46)*8),z=Math.round((q.z+13)*8),r=q.w*3.65
  if(x<0||z<0||x>=384||z>=384||q.h<1.35)continue
  for(let i=-Math.floor(r);i<=r;i++)for(let j=-Math.floor(r);j<=r;j++){
   if(i*i+j*j<r*r&&x+i>=0&&x+i<384)grove[(z+j)*384+x+i]=1+q.species
  }
 }
 const posts=[]
 for(let x of [-26.1,-23.4,-20.7,-18]) {
  let v=V(x,1.07,13.19)
  D(0x473d31,x,.96,13.19,.155,.05)
  D(glow,x,1.065,13.19,.113,.16)
  D(0x473d31,x,1.16,13.19,.15,.04)
  lamps.push(v);posts.push(v)
 }
 for(let angle of [3.76,4.53,5.19]){
  let {x,z}=pond.bank(angle,1.068)
  D(0x49392b,x,.47,z,.083,.94)
  D(0x453729,x,.93,z,.27,.065)
  D(glow,x,1.06,z,.19,.22)
  D(0x453729,x,1.2,z,.29,.06)
  let v=V(x,1.06,z);lamps.push(v);posts.push(v)
 }
 const tex=document.createElement('canvas');tex.width=tex.height=96
 const ctx=tex.getContext('2d'),grad=ctx.createRadialGradient(48,48,0,48,48,48)
 for(let [n,c] of [[0,'#ffffe5'],[.11,'#ffdc91bb'],[.32,'#ffba5b44'],[1,'#ffaf4800']])grad.addColorStop(n,c)
 ctx.fillStyle=grad;ctx.fillRect(0,0,96,96)
 const halos=new T.Group(),map=new T.CanvasTexture(tex);scene.add(halos)
 map.colorSpace=T.SRGBColorSpace
 const mat=new T.SpriteMaterial({map,blending:T.AdditiveBlending,depthWrite:false,opacity:.79})
 for(let v of lamps){
  let o=new T.Sprite(mat);o.position.copy(v);o.scale.setScalar(posts.includes(v)?1:1.85)
  halos.add(o)
 }
 const ducks=[]
 for(let i=0;i<3;i++){
  let p=group(0,0,0,life),head=group(0,.13,.128,p),brown=i?0x906344:0x204d40
  S(i?0xaa8050:0xa59d8b,0,0,0,.25,.18,.44,p)
  S(i?0x896040:0x6d3927,0,.035,.11,.214,.17,.2,p)
  S(0x493a2e,0,.057,-.176,.16,.072,.18,p).rotation.x=.3
  S(brown,0,0,0,.148,.15,.155,head)
  S(0xf1ac39,0,-.026,.099,.087,.035,.112,head)
  if(!i)D(0xf8edcf,0,-.055,0,.116,.025,head)
  for(let j of [-1,1]){
   S(0x211b17,j*.06,.014,.036,.023,.024,.023,head)
   S(i?0x875f36:0x655e54,j*.094,.04,-.043,.068,.092,.284,p)
   S(0x47668b,j*.118,.045,-.096,.024,.04,.087,p)
  }
  p.scale.setScalar(i?.57:1);ducks.push(p)
 }
 pond.ducks.push(...ducks)
 const insects=[]
 for(let i=0;i<4;i++){
  let p=group(0,0,0,life),wings=group(0,0,0,p)
  S(i%2?0xb14b30:0x228f99,0,0,0,.028,.03,.265,p)
  S(0x243c40,0,0,.115,.054,.04,.05,p)
  for(let k of [-1,1])for(let j of [-1,1])S(0xc6e3dc,j*.084,0,.045+k*.028,.176,.008,.033,wings).rotation.y=-k*j*.21
  insects.push({p,wings})
 }
 const tint=new T.Color(),sky=new T.Color(),a=new T.Color(),b=new T.Color()
 let wake=-1
 function update(t,season,weather,night,skyColor){
  halos.visible=night
  if(!life.visible)return
  insects.forEach(({p,wings},i)=>{
   p.visible=!night&&season!==3&&weather<2
   let u=t*.67+2*i
   p.position.set(-22+3.25*cos(u)+.43*sin(u*4),.53+.23*cos(u*3),10.8+1.86*sin(u)+.4*sin(5*u))
   p.rotation.y=-u;wings.rotation.z=.46*sin(45*t+i)
  })
  ducks.forEach((p,i)=>{
   let u=t*.205-i*.24
   p.position.set(-21.84+2.99*sin(u),.23+.009*sin(4*t+i),10.77+1.36*cos(u)+.19*sin(u*3)+i*.1)
   p.rotation.y=Math.atan2(2.99*cos(u),-1.36*sin(u)+.57*cos(3*u))
   p.children[0].rotation.y=.47*sin(1.7*t+i)
   p.children[0].rotation.x=.73*Math.pow(Math.max(0,cos(.8*t+i)),14)
   if(i===0&&t-wake>.81){ripple(p.position.clone(),.43);wake=t}
  })
  const eye=cam.position,inv=1/Math.max(.17,eye.y-.108),k=2.55*inv
  sky.set(skyColor);a.set(0x468f86);b.set(0x21575a)
  if(night){a.set(0x265466);b.set(0x132e43)}
  for(let i=0;i<pos.count;i++){
   let x=pos.getX(i),z=pos.getZ(i),dx=x-eye.x,dz=z-eye.z
   let wave=sin(16*z+4*x+t*2.3)+.45*sin(31*z-7*x-3*t)+.22*cos(17*x+1.4*t)
   let X=Math.floor(8*(46+x+dx*k+.14*wave)),Z=Math.floor(8*(13+z+dz*k+.22*wave))
   let id=X>=0&&X<384&&Z>=0&&Z<384?grove[384*Z+X]:0
   let strength=Math.min(.36,.09+.095*Math.hypot(dx,dz)*inv)
   tint.copy(a).lerp(b,.55+.23*cos(z*2+x*.9+wave*.25)).lerp(id?leaves[id-1].color:sky,strength*(night?.25:1))
   tint.multiplyScalar(base[3*i]*(1+.069*wave))
   if(night)for(let l of posts){
    let u=1/(1+.96*inv),xx=x-eye.x-(l.x-eye.x)*u+.05*wave,zz=z-eye.z-(l.z-eye.z)*u
    let f=(.6+.28*wave)/(1+xx*xx*88+zz*zz*4)
    tint.r+=f*2.95;tint.g+=f*1.16;tint.b+=f*.33
   }
   rgb.setXYZ(i,tint.r,tint.g,tint.b)
  }
  rgb.needsUpdate=true
 }
 return update
}
