import * as T from './three.js'
const {sin,cos,PI}=Math, tau=PI*2
const v=(...a)=>new T.Vector3(...a)
export function createPond({scene,world,cam,cpu}){
 let state=28
 const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const choose=a=>a[Math.floor(rnd()*a.length)]
 const rock=new T.DodecahedronGeometry(.53),oval=new T.SphereGeometry(.5,12,8),blade=new T.ConeGeometry(.5,1,5),materials=new Map
 function make(parent,g,c,x,y,z,w=1,h=1,d=1){
  if(!c.isMaterial&&!materials.has(c))materials.set(c,new T.MeshLambertMaterial({color:c}))
  const m=new T.Mesh(g,c.isMaterial?c:materials.get(c))
  m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m
 }
 const life=new T.Group(),pads=new T.Group();scene.add(life);life.add(pads)
 const center=v(-21.8,.108,11.2),c=cos(.49),s=sin(.49)
 function point(x,z,y=.108){return v(center.x+c*x-s*z,y,center.z+s*x+c*z)}
 function edge(a){return 1+.043*sin(3*a)+.036*cos(5*a)+.017*sin(9*a)}
 function bank(a,r){return point(6.05*r*edge(a)*cos(a),3.61*r*edge(a)*sin(a))}
 function ratio(pos){
  const dx=pos.x-center.x,dz=pos.z-center.z,x=(dx*c+dz*s)/6.05,z=(-dx*s+dz*c)/3.61
  return Math.hypot(x,z)/edge(Math.atan2(z,x))
 }
 let g=new T.RingGeometry(.0001,1,144,36)
 g.rotateX(-PI/2)
 let a=g.attributes.position,colors=[]
 for(let i=0;i<a.count;i++){
  let x=a.getX(i),z=a.getZ(i),r=Math.hypot(x,z),p=bank(Math.atan2(z,x),r)
  a.setXYZ(i,p.x,p.y,p.z)
  let light=.75+.1*sin(4*p.x+p.z)*cos(2*p.z)+.05*sin(p.x*11+p.z*5)+.06*rnd()+.45*Math.pow(r,4)
  colors.push(light,light,light)}
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
 const water=new T.MeshLambertMaterial({vertexColors:true,color:0x347776})
 const waterMesh=make(scene,g,water,0,0,0);waterMesh.receiveShadow=true;water.color.set(0xffffff);g.userData.pond=true
 for(let i=0;i<232;i++){
  let angle=tau*i/232,p=bank(angle,.998+rnd()*.033),size=.18+rnd()*.31
  if(Math.abs(p.z-13.8)<.78)continue
  let stone=make(world,rock,choose([0x888772,0x686d59,0x9d9074,0x949988,0x777568]),p.x,.094,p.z,size,.11+size*.49,size*.81)
  stone.rotation.y=rnd()*6;stone.castShadow=true
  if(sin(angle*6)+cos(angle*13)>.2)for(let k=0;k<6;k++){
   let reed=make(world,blade,choose([0x778742,0x667f46,0xa5aa5c,0x436841]),p.x+.26*rnd(),.25,p.z+.19*rnd(),.056,.3+.64*rnd(),.046)
   reed.rotation.z=rnd()-.5;reed.rotation.x=rnd()-.5}
 }
 const padShape=new T.CylinderGeometry(.5,.5,1,22,1,false,0,5.92)
 for(let [u,w,count] of [[-3.7,.63,23],[-1,-2.33,19],[3.31,-1.21,24],[1.4,2.29,10],[-4.91,-.38,9]]){
  for(let j=0;j<count;j++){
   let p=point(u+(rnd()-.5)*2.2,w+(rnd()-.5)*1.13),size=.16+.31*rnd()
   if(ratio(p)>.915||Math.abs(p.z-13.8)<.73)continue
   let leaf=make(pads,padShape,choose([0x6d994e,0x81ad61,0x537d45,0x99b960]),p.x,.265+.0004*j,p.z,size,.018,size*.94)
   leaf.rotation.y=tau*rnd()
   if(j%6===0){
    for(let k=0;k<9;k++){
     let b=k*tau/9
     let petal=make(pads,oval,k%2?0xffcbd2:0xffeddb,p.x+.075*cos(b),.311,p.z+.075*sin(b),.082,.077,.17)
     petal.rotation.order='YXZ';petal.rotation.y=PI/2-b;petal.rotation.x=-.46}
    make(pads,oval,0xf8bc48,p.x,.354,p.z,.107,.071,.107)}
  }}
 // A tapered body with a flexible spine and paired fins. Forward is local +Z.
 const ducks=[]
 let foliage=''
 const fishes=[]
 function fish(index){
  let root=new T.Group();life.add(root)
  let length=index<9?.69+rnd()*.27:.44+rnd()*.16
  root.scale.set(length,length*.6,length)
  const palette=[[0xfff3da,0xf66425],[0xe69224,0xffce5e],[0xeff0d8,0x344449],[0xfa6829,0xffb34d],[0xeddcbc,0xd84018],[0xffce68,0xf99123]]
  const [base,accent]=index<9?palette[index%6]:[0xabcac0,0x45636b]
  let geometry=new T.BufferGeometry(),pos=[],idx=[],col=[]
  for(let j=0;j<=22;j++){
   let u=j/22,r=.116*Math.pow(Math.max(0,sin(PI*u)),.64)*(.45+u)+.012*(1-u)
   for(let k=0;k<14;k++){
    let b=k*tau/14,x=r*cos(b),y=r*sin(b)
    pos.push(x,y,u*.8-.36)
    let spot=Math.sin(u*18+index)+.64*cos(b*2+u*8+index)
    let color=new T.Color(spot>.45||u>.84&&index%3===1?accent:base).multiplyScalar(.78+sin(b)*.22)
    col.push(color.r,color.g,color.b)
    if(j){let l=(j-1)*14+k,h=(j-1)*14+(k+1)%14;idx.push(l,h,l+14,h,h+14,l+14)}
   }}
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));geometry.setAttribute('color',new T.Float32BufferAttribute(col,3));geometry.setIndex(idx);geometry.computeVertexNormals()
  const coat=new T.MeshBasicMaterial({color:base,vertexColors:!cpu})
  if(!cpu)coat.color.set(0xffffff)
  make(root,geometry,coat,0,0,0)
  let tail=new T.Group();root.add(tail);tail.position.z=-.33
  for(let sign of [-1,1]){
   make(tail,oval,accent,sign*.056,0,-.113,.095,.059,.271).rotation.y=-sign*.5
   make(root,oval,accent,sign*.119,.013,.058,.073,.027,.19).rotation.y=-sign*.67
   make(root,oval,0x183637,sign*.067,.055,.311,.033,.029,.042)}
  if(cpu)for(let j=0;j<2;j++)make(root,oval,accent,j?.027:-.018,j?.068:.11,j?-.06:.192,.129,.054,.14)
  let shade=make(life,oval,0x285e60,0,.119,0,length*.21,.009,length*.77)
  fishes.push({root,tail,coat,geometry,pos,shade,phase:rnd()*tau,last:-1,offset:v(),velocity:v(),heading:null})
 }
 for(let i=0;i<14;i++)fish(i)
 const ringTint=new T.Color(0x40797a)
 let rings=Array.from({length:22},()=>{
  let mat=new T.MeshBasicMaterial({color:0xaadbd2,transparent:true,depthWrite:false,opacity:.7})
  let o=make(life,new T.RingGeometry(.962,1,52),mat,0,0,0);o.rotation.x=-PI/2;o.visible=false
  return {o,born:-10}})
 let time=0,clock=0,slot=0
 function ripple(p,strength=1){
  let entry=rings[slot++%rings.length];entry.born=time;entry.strength=strength
  entry.o.position.set(p.x,.242,p.z)}
 const plane=new T.Plane(v(0,1,0),-.2),ray=new T.Raycaster()
 function touch(e,open){
  ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
  let p=ray.ray.intersectPlane(plane,v())
  if(!p||ratio(p)>.98)return false
  if(!open)return true
  ripple(p,1.6);ripple(p,.94)
  for(let f of fishes){
   let delta=f.root.position.clone().sub(p);delta.y=0
   let d=delta.length()
   if(d<2.65)f.velocity.addScaledVector(delta.normalize(),4.3*(1-d/2.65)).clampLength(0,4.5)}
  return true}
 function route(i,t){
  if(i>=9){
   const u=t*.335+2,k=i-11
   return point((2.79+.23*sin(t*1.43)+k*.12)*cos(u+k*.115),1.64*sin(u+k*.116)+.13*k+.24*sin(t*1.38+k*.61))
  }
  let f=fishes[i],a=t*(i<5?.213:i<9?-.259:.34)+(i<5?0:i<9?3.6:1.85)+(i%5)*.29
  let radius=(i<5?.72:i<9?.46:.54)+.115*sin(a*2+f.phase)
  return point(5.73*radius*cos(a),3.4*radius*sin(a)+.27*cos(a*3+f.phase))}
 let lastRain=0
 function update(dt,season,weather){
  time+=dt;clock+=dt*(season===3?.44:1)
  life.visible=cam.position.distanceTo(center)<110
  if(!life.visible)return
  if(foliage!==season){
   foliage=season
   pads.children.forEach((mesh,i)=>{
    if(mesh.geometry===padShape){
     mesh.material.color.set((season===2?[0x87904a,0xaa8437,0xae9b55]:season===1?[0x366541,0x61963d,0x417743]:[0x6d994e,0x81ad61,0x99b960])[i%3])
    }else mesh.visible=season!==2
   })
  }
  fishes.forEach((f,i)=>{
   const {root,tail,geometry,pos,phase,shade,offset}=f
   let p=route(i,clock),fwd=route(i,clock+.08).sub(p).normalize()
   for(const duck of ducks){
    const dx=p.x+offset.x-duck.position.x,dz=p.z+offset.z-duck.position.z,d=Math.max(.05,Math.hypot(dx,dz))
    const reach=i<9?.92:1.22
    if(d<reach)f.velocity.addScaledVector(v(dx,0,dz),(reach-d)*dt*(i<9?6:10)/d)
   }
   offset.addScaledVector(f.velocity,dt).clampLength(0,1.05);f.velocity.multiplyScalar(Math.exp(-dt*3.8))
   if(!f.heading)f.heading=fwd.clone()
   f.heading.lerp(fwd.clone().addScaledVector(f.velocity,.68).addScaledVector(offset,-.8).normalize(),1-Math.exp(-dt*7))
   let heading=Math.atan2(f.heading.x,f.heading.z)
   p.add(offset);offset.multiplyScalar(Math.exp(-dt*1.34))
   let bound=ratio(p);if(bound>.845)p.lerp(center,1-.845/bound)
   let rise=sin(clock*.82+phase),swim=clock*(i<9?5.5:9.5)+phase+offset.length()*3
   root.position.set(p.x,.181+rise*.018,p.z);root.rotation.y=heading
   shade.position.set(p.x+.047,.119,p.z-.066);shade.rotation.y=heading
   f.coat.color.setRGB(.82+.18*rise,.91+.09*rise,.93+.07*rise)
   if(cpu)f.coat.color.multiply(new T.Color(i<9?[0xfff3da,0xffb43f,0xf5f6ea,0xff772d,0xf7efdf,0xffce68][i%6]:0xa7c2bf))
   let a=geometry.attributes.position
   for(let j=0;j<a.count;j++){
    let z=pos[3*j+2],flex=Math.max(0,.28-z)
    a.setX(j,pos[j*3]+.21*flex*flex*sin(swim+z*4))}
   a.needsUpdate=true;tail.position.x=.078*sin(swim-1.32);tail.rotation.y=-.58*sin(swim-1.92)
   if(rise>.985&&f.last<=.985&&i<9&&season!==3)ripple(p.clone().addScaledVector(f.heading,.27),.72)
   f.last=rise})
  if(weather===2&&time-lastRain>.093){ripple(bank(tau*rnd(),rnd()*.87),.37);lastRain=time}
  for(let {o,born,strength} of rings){
   let age=(time-born)/1.68;o.visible=age>=0&&age<1
   if(o.visible){o.scale.setScalar(.039+strength*age*.95);o.material.opacity=.83*(1-age);o.material.color.set(0xc9eee1).lerp(ringTint,age)}}
 }
 return {update,touch,pads,waterMesh,life,ripple,ratio,bank,ducks}
}
