import {visitors,summerSound} from './seasons.js?v=26'
import {exploration,names} from './explore.js?v=26'
import {postcard,presetDate} from './postcard.js?v=26'
import {memories,read,write,decodeView} from './keepsakes.js?v=26'
import {outdoors,runSound} from './outdoors.js?v=26'
import {football} from './football.js?v=26'
import {guide} from './guide.js?v=26'
import {daylight,seasonDates,streetLife,departures,fountain} from './day.js?v=play1'
import {createTraffic} from './traffic.js?v=play1'
import {schedule,rides,operates,holidayDate} from './hours.js?v=day1'
import {soundscape,zooSounds} from './soundscape.js?v=zoo2'
import {waterside} from './life.js?v=26'
import {createPond} from './pond.js?v=26'
import {software} from "./soft.js?v=26"
import * as T from './three.js'
import {OrbitControls} from './orbit.js'
const $=s=>document.querySelector(s), V=(...p)=>new T.Vector3(...p),pi=Math.PI,tau=2*pi,{cos,sin}=Math
let seed=879,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rand()*a.length)]
const scene=new T.Scene,cam=new T.PerspectiveCamera(20,1,.08,2500),r=document.createElement("canvas").getContext("webgl2")?new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}):software()
document.body.prepend(r.domElement)
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap
const orbit=new OrbitControls(cam,r.domElement)
orbit.maxPolarAngle=1.57;orbit.minDistance=4;orbit.maxDistance=1350;orbit.enableDamping=true
const sky=new T.HemisphereLight(0xfffafa,0xc1d6dd,1.75),sun=new T.DirectionalLight(0xffefcb,2.15)
scene.add(sky,sun);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-69,right:69,top:62,bottom:-62,near:1,far:245})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.045;sun.shadow.bias=-.00022
scene.fog=new T.Fog(0xcce9fa,60,240)
const world=new T.Group;scene.add(world)
const white=0xece8df,red=0xad3930,blue=0x345c71,yellow=0xda9b36,wood=0x715342,ink=0x28445a,water=0x49949a,path=0xc8bbaa
const box=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(.55),sphere=new T.SphereGeometry(.5,12,8),cyl=new T.CylinderGeometry(.5,.5,1,24),cone=new T.ConeGeometry(.5,1,9),mats=new Map
function mat(c){if(c.isMaterial)return c;if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c}));return mats.get(c)}
function put(o,x,y,z,p){o.position.set(x,y,z);p.add(o);return o}
function group(x,y,z,p=world){return put(new T.Group,x,y,z,p)}
function obj(g,c,x,y,z,w=1,h=1,d=1,p=world){let o=put(new T.Mesh(g,mat(c)),x,y,z,p);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;return o}
const B=(...a)=>obj(box,...a),S=(...a)=>obj(ball,...a),D=(c,x,y,z,w,h,p=world,d=w)=>obj(cyl,c,x,y,z,w,h,d,p),C=(c,x,y,z,w,h,p)=>obj(cone,c,x,y,z,w,h,w,p)
function beam(c,a,b,w,p=world){let v=b.clone().sub(a),o=D(c,...a.clone().lerp(b,.5).toArray(),w,v.length(),p);o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return o}
function ring(c,x,y,z,rad,w,p=world,flat=true){let o=obj(new T.TorusGeometry(rad,w,6,60),c,x,y,z,1,1,1,p);if(flat)o.rotation.x=pi/2;return o}
function label(str,x,y,z,w,h,p=world,color='#234456'){
let el=document.createElement('canvas');el.width=768;el.height=160;let ctx=el.getContext('2d');ctx.fillStyle=color;ctx.font='bold 114px sans-serif';ctx.textAlign='center';ctx.fillText(str,384,123,760)
let tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace
put(new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide})),x,y,z,p)}
let season=0,t=0,minutes=870,paused=false,speed=1,day=true
const grass=mat(0x99cc66),leaves=[1,2,3,4,5,6,7].map(a=>new T.MeshLambertMaterial),glow=new T.MeshBasicMaterial({color:0xffe4a3}),lights=new T.Group;scene.add(lights)
// Continue the streets beyond the park and taper them into wooded ridgelines.
function outskirts(){
let old=seed;seed=68420
let plane=new T.PlaneGeometry(1480,1480,130,130);plane.rotateX(-pi/2)
let at=plane.attributes.position,cs=[]
for(let i=0;i<at.count;i++){
let x=at.getX(i),z=at.getZ(i),d=Math.hypot(x,z),h=T.MathUtils.smoothstep(d,169,318)*(27+12*sin(x*.034)+9*cos(z*.057)+3*sin(.1*x+.07*z)+rand()*3)
at.setY(i,h-.32);let light=.62+rand()*.24;cs.push(light,light,light)}
plane.setAttribute('color',new T.Float32BufferAttribute(cs,3));plane.computeVertexNormals()
obj(plane,new T.MeshLambertMaterial({color:0x91a688,vertexColors:true}),0,0,0)
let street=new T.PlaneGeometry(292,254,73,62);street.rotateX(-pi/2);obj(street,0x737677,0,-.016,0)
let colors=[0xc7c3ba,0xbcaea0,0xddd8cb,0xb9b3ab,0xa29d96,0xb09788,0xada8a1]
for(let j=-14;j<14;j++)for(let i=-14;i<14;i++){
if(i>=-7&&i<7&&j>=-6&&j<6)continue
let x=i*10+5,z=j*9+4.5
let garden=rand()<.115,flat=rand()<.23,far=Math.hypot(x,z)>115
B(garden?0x829473:0xaaa8a1,x,.001,z,8.95,.07,7.97)
if(garden){
for(let k=0;k<9;k++)S(pick([0x6f8455,0x859369,0x637956]),x+rand()*7-3.5,1.16,z+rand()*6-3,2.42,2+rand()*2,2.31);continue}
let n=flat?2:far?2:4
for(let k=0;k<n;k++){
let X=x+(k%2-.5)*4.38,Z=z+(n===4?(Math.floor(k/2)-.5)*3.91:0)
let w=2.89+rand()*.91,d=n===4?2.67+rand()*.62:5.05+rand(),h=1.25+rand()*2.75+(flat?rand()*6.8:0),c=pick(colors)
B(0x63635f,X+.27,.062,Z-.26,w+.7,.048,d+.76)
B(c,X,h/2,Z,w,h,d)
B(pick([0x757b7b,0x82817a,0xaca79f,0x777873]),X,h+.06,Z,w+.09,.13,d+.09)
if(!far||flat){
B(0xbab7b0,X+.7,h+.33,Z-.55,1.11,.46,1.18).userData.detail=true
for(let a=.6;a<h-.12;a+=.93)B(0x636e73,X,a,Z,w*.79,.32,d+.032).userData.detail=true
if(flat)for(let a=.6;a<h-.12;a+=.93)B(0x67737b,X,a,Z,w+.03,.29,d*.77).userData.detail=true}
}}
seed=old}
outskirts()
let paths=[]
function trail(pts,width,color=path,loop=false,y=.045){
y+=paths.length*.002;let curve=new T.CatmullRomCurve3(pts.map(([x,z])=>V(x,y,z)),loop),n=Math.ceil(curve.getLength()),v=[],idx=[]
for(let i=0;i<=n;i++){let a=curve.getPointAt(i/n),b=curve.getTangentAt(i/n),u=V(-b.z,0,b.x).multiplyScalar(width/2);v.push(...a.clone().add(u).toArray(),...a.clone().sub(u).toArray());let k=i*2;if(i)idx.push(k-2,k,k-1,k,k+1,k-1)}
let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();let o=obj(g,color,0,0,0);o.castShadow=false;paths.push([curve.getSpacedPoints(n),width]);return curve}
const road=trail([[-43,33],[-16,35],[19,35],[44,33],[51,25],[51,-22],[45,-32],[12,-35],[-39,-34],[-50,-29],[-51,15],[-49,28]],3.9,0x636767,true,.025)
function orient(o,curve,u){let v=curve.getTangentAt(u);o.position.copy(curve.getPointAt(u));o.rotation.y=Math.atan2(v.x,v.z)}
for(let i=0;i<110;i++){
 if(Math.abs(i/110-.894)*road.getLength()<3.2)continue
 orient(B(white,0,0,0,.085,.022,1.1),road,i/110)
}
// Local coordinates follow the official park visitor map. North is -Z.
let loop=trail([[-32,2],[-30,-12],[-25,-21],[-20,-24],[2,-28],[12,-26],[15,-16],[22,-9],[29,0],[27,12],[21,20],[11,25],[-9,26],[-27,21]],1.55,0xbba791,true)
const walk=trail([[-48,2],[-42,1],[-33,-1],[-28,1],[-23,2],[-17,4],[-12,9],[-5,13],[3,14],[9,10],[12,5],[11,0],[7,-5],[7,-11],[14,-12],[22,-9],[31,-11],[42,-15],[46,-17],[49,-19]],2.22)
trail([[-32,-1],[-30,-8],[-26,-12],[-19,-13],[-10,-16],[2,-15],[14,-12]],2.55)
trail([[-30,-11],[-29,-17],[-31,-23],[-20,-24]],1.28)
trail([[-16,4],[-11,-3],[-10,-14]],1.23)
trail([[-12,9],[-16,15],[-10,25]],1.21)
trail([[-5,13],[-3,20],[4,25]],1.18)
trail([[12,5],[16,6],[25,6],[28,10]],1.5)
trail([[22,-9],[23,-3],[25,6],[24,12],[21,20],[25,28],[27,33]],1.7)
trail([[9,10],[13,11],[19,11],[24,12]],1.2)
trail([[19,11],[20,18],[11,19],[4,22]],1.19)
trail([[29,0],[36,-3],[34,-12]],1.3)
trail([[27,12],[36,10],[40,2],[36,-3]],1.25)
const habitats=[[9,2,5.6,5.3],[15,15,8,5.8],[19,1.8,7,5.3],[17,8.6,5.3,3.6],[14,22,8.9,4.8],[7,16.8,6.3,4.1]]
const areas=[[-24,-5,7,6.8],[-42,1,6,8],[12,-7,5,4.8],[29,-19,15.5,8.5],[-1,8,6.7,4],[-14,-20,9,3.4],[-36,-13,7,6],[-15,-1,5,4],[-8,4,4.5,4],[-22,12,8,6.6],[33,16,7,5],[-4,-5,6,5],[40,-15,4,5],...habitats.map(([x,z,w,h])=>[x,z,w*.59,h*.64])]
function free(x,z,d){return !areas.some(([a,b,w,h])=>((x-a)/(w+d))**2+((z-b)/(h+d))**2<1)&&!paths.some(([ps,w])=>ps.some(v=>(v.x-x)**2+(v.z-z)**2<(w/2+d)**2))}
// Canopies, generated in layers from branches to illuminated leaf clusters.
function canopy(kind){
let c=document.createElement('canvas');c.width=c.height=384
let g=c.getContext('2d'),pine=kind===0
g.lineCap='round'
function stem(x,y,X,Y,w){g.strokeStyle='#534c46';g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
stem(192,383,190,115,7)
let clusters=[]
for(let j=0;j<42;j++){
let a=j*2.4,depth=sin(a),dy=rand(),y=286-206*dy,w=pine?152*(1-.84*dy):139*Math.sqrt(1-(dy-.43)**2*2.25),x=192+cos(a)*w*(.63+rand()*.35)
stem(192,y+46,x,y,3)
for(let k=0;k<6;k++){let X=x+rand()*48-24,Y=y-rand()*41;stem(x,y,X,Y,1.5);clusters.push([X,Y,depth+rand()*.56,dy])}}
clusters.sort((a,b)=>a[2]-b[2])
for(let [x,y,d,h] of clusters){
let l=72+87*h+18*d+rand()*27+(184-x)*.07
for(let k=0;k<16;k++){
let a=rand()*tau,u=rand()**.52,X=x+cos(a)*u*25,Y=y+sin(a)*u*29,b=l+(y-Y)*1.11+rand()*33
for(let i=0;i<14;i++){
let f=Math.min(255,Math.max(44,Math.floor(b+rand()*48-15)))
g.fillStyle='rgb('+f+','+f+','+f+')'
g.beginPath();g.ellipse(X+rand()*15-7,Y+rand()*13-6,1.1+rand()*2.5,2+rand()*5,(X-192)*.007+rand()-.5,0,tau);g.fill()
}}}
let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
return {map,data:r.cpu?g.getImageData(0,0,384,384).data:null}}
const groves=[]
let sprites=Array.from({length:5},(_,i)=>canopy(i)),forest=[],shadeData=new Float32Array(321*241)
function outsidePark(x,z){return (x<0&&z>5&&z>39+x*.6)||(x< -21&&z< -13&&z< -42-x*.54)||(x>29&&z> -4&&x+z*.44>47)}
function tree(x,z,h,pink=false){
if(Math.abs(x)<50&&Math.abs(z)<32&&(outsidePark(x,z)||Math.hypot(x-48,z+22)<2.8||Math.hypot(x+48,z-4)<2.6))return

if((x< -38&&Math.abs(z-1)<7.9&&x> -50)||Math.hypot(x+24,z+5)<6.6||areas.some(([a,b,w,h])=>((x-a)/w)**2+((z-b)/h)**2<.96))return
if(x< -54&&x> -55&&Math.abs(z-2.3)<3){x=-54.66;z-=6}
let species=pink?4+Math.floor(rand()*3):Math.floor(rand()*4),w=h*(species===0?.62:.84+rand()*.33),y=height(x,z)
forest.push({x,y,z,h,w,species,tex:species===0?0:1+Math.floor(rand()*4),turn:rand()*pi})
let X=Math.round((x+80)*2),Z=Math.round((z+60)*2),R=Math.ceil(w*1.45)
for(let j=-R;j<=R;j++)for(let k=-R;k<=R;k++){let v=Math.max(0,1-(j*j+k*k)/(R*R));shadeData[(Z+j)*321+X+k]+=v*v*.48}
}
function height(x,z){
let hill=(a,b,w,h)=>Math.max(0,1-((x-a)/w)**2-((z-b)/h)**2)**2
if(outsidePark(x,z))return 0
let elevation=5.3*hill(-5,-22,8,8)+4.2*hill(35,2,11,9)+4*hill(-38,15,9,13)+2.2*hill(-6,20,7,5)+2*hill(3,-7,5,6)+2.7*hill(25,26,8,6)
if(areas.some(([a,b,w,h])=>((x-a)/w)**2+((z-b)/h)**2<1.04))return 0
if(elevation<.001)return 0
let distance=4
for(let [ps,w] of paths)for(let v of ps)distance=Math.min(distance,(x-v.x)**2+(z-v.z)**2<(w/2+.4)**2?0:Math.hypot(x-v.x,z-v.z)-w*.5)
return elevation*T.MathUtils.smoothstep(distance,.45,3)}
let planted=[]
for(let i=0;i<15000;i++){
let x=rand()*97-48.5,z=rand()*63-31.5,h=2.1+rand()*2.3+(z< -13?.75:0)
if(!free(x,z,.34)||planted.some(([a,b])=>(x-a)**2+(z-b)**2<1.55))continue
planted.push([x,z]);tree(x,z,h,rand()<.085||Math.abs(z+13)<4&&x<13&&rand()<.77)}
for(let i=0;i<1200;i++){let x=rand()*96-48,z=rand()*62-31;if(free(x,z,.14))tree(x,z,.5+rand()*.91)}
for(let [x,z,w,h] of areas){
for(let i=0;i<38;i++){
let a=i*2.4,X=x+w*cos(a),Z=z+h*sin(a)
if(Math.abs(X)<48&&Math.abs(Z)<31&&!paths.some(([ps,l])=>ps.some(v=>(v.x-X)**2+(v.z-Z)**2<(l/2+.45)**2))&&rand()<.63)tree(X,Z,1.2+rand()*1.8,rand()<.17)}}
// Dense peripheral neighbourhoods
const windowsLit=Array.from({length:32},()=>new T.MeshBasicMaterial({color:0x53616b}))
let chosen='',skyDate='',sunrise=360,sunset=1140
function dateInfo(){
 const today=new Date(Date.now()+32400000).toISOString().slice(0,10)
 const date=chosen||today.slice(0,5)+seasonDates[season]
 return {date,weekday:date}
}
function lightHomes(){
 const h=minutes<240?minutes+1440:minutes
 windowsLit.forEach((m,i)=>{
  const start=sunset-25+(i*47%137),stop=1260+(i*73%311)
  const on=h>=start&&h<stop||minutes>=sunrise-49+(i*13%58)&&minutes<sunrise+20&&i%3===0
  m.color.set(on?[0xffd298,0xffe4bd,0xe9ebce,0xffbc74][i%4]:0x485362)
 })
 scene.userData.lightKey=windowsLit.map(m=>m.color.r>.5?1:0).join('')
}
const parked=[]
let asphalt=0x686b6b
function building(x,z,w,d,h){
let cream=pick([0xb9ada0,0xdfd8c9,0xab9b8f,0x978376,0xaea6a0,0xc9c6c0,0xd6cec3,0x9a7766]),roof=pick([0x66676a,0x887d72,0xa4a39a,0x78837b,0x786c68,0x724e42])
B(cream,x,h*.5,z,w,h,d);B(roof,x,h+.03,z,w+.04,.08,d+.04)
B(0xbdbcb5,x+w*.22,h+.19,z-d*.21,w*.28,.3,d*.35)
if(rand()<.6)B(0x545e60,x-w*.23,h+.15,z+d*.2,w*.19,.2,d*.18)
for(let j=.38;j<h-.1;j+=.65){
let seedWindow=rand()
for(let col=0;col<3;col++){
 let k=Math.floor(seedWindow*1000+col*17)%32
 B(seedWindow<.48?windowsLit[k]:0x53616b,x+(col-1)*w*.267,j,z,w*.245,.28,d+.035)}
if(h>3)B(0x647078,x,j,z,w+.015,.29,d*.68)}
if(h>2)for(let k of [-.27,0,.27])B(cream,x+k*w,h*.5,z,w*.067,h,d+.08)}
for(let j=-6;j<=5;j++)for(let i=-7;i<=6;i++){
let x=i*10+5,z=j*9+4.5
if(Math.abs(x)<60&&Math.abs(z)<45||x===-65&&z===-4.5)continue
B(0xb2aea3,x,.005,z,9.23,.1,8.18)
if(rand()<.095){for(let k=0;k<20;k++)tree(x+rand()*8-4,z+rand()*7-3,1.6+rand()*2);continue}
let tall=z< -44&&rand()<.32,n=tall?2:3
for(let a=0;a<n;a++)for(let b=0;b<2;b++){
let X=x+(a-(n-1)/2)*9/n,Z=z+(b-.5)*3.94
if(rand()<.16){tree(X,Z,2.5);continue}
building(X,Z,(8.6/n)*(.76+rand()*.23),2.4+rand()*.93,tall?6+rand()*6:1+rand()**2*(z>42?2:4.5))}}
for(let j of [-1,1]){
B(asphalt,0,.008,40*j,119,.04,7.9);B(asphalt,56*j,.008,0,7.6,.04,74)
for(let i=-54;i<55;i+=2){
if(Math.abs(i+21.8)>2)B(0xe7d7ab,i,.04,40*j,1.22,.015,.056)
if(i%4===0&&i!==-24)tree(i,37.9*j,1.8+rand()*1.2)}
for(let i=-33;i<=33;i+=2){B(white,56*j,.04,i,.055,.01,1.13);if(rand()<.62)tree(54.66*j,i,2.5)}
for(let i=-7;i<=7;i++)B(white,-21.8,.05,40*j+i*.48,2.6,.02,.245)}
for(let j of [-1,1]){
B(0x91937f,0,.034,j*37.87,108,.074,1.38)
for(let k=0;k<3;k++)B(0xd7d2b6,0,.04,j*(39+k*1.79),108,.016,.05)
B(0x91937f,j*54.66,.037,0,.67,.079,72)
for(let i=-50;i<=50;i+=4){
if(Math.abs(i+22)<3)continue
let car=group(i,.035,j*43.07,scene)
car.rotation.y=pi/2
if(rand()<.48){
parked.push(car)
B(pick([0x41454a,0xdddcd9,0xaaa8a4,0x784c43]),0,.26,0,.72,.41,1.69,car)
B(0x384451,0,.54,0,.68,.25,1.14,car)
B(0xb8b5b1,0,.69,0,.7,.07,1,car)}}}
for(let i=0;i<200;i++){let x=-46+rand()*92,z=rand()<.5?-30:30;if(free(x,z,.22))tree(x,z,2+rand()*2.6,rand()<.1)}
for(let j=0;j<90;j++){let x=-29+rand()*42,z=-11-rand()*7;if(free(x,z,.38))tree(x,z,2.8+rand()*1.4,true)}
// Small neighbourhood blocks follow the diagonal edges of the visitor map.
for(let x=-46;x<=46;x+=4)for(let z=-29;z<31;z+=4){
if(!outsidePark(x,z))continue
B(0x858789,x,.064,z,4,.068,4)
B(0xb9b3a8,x,.117,z,3.52,.055,3.54)
building(x,z,2.63,2.66,1+rand()*2.37)}
// Ground relief, gravel and canopy shade
let terrain=new T.PlaneGeometry(112,78,224,156);terrain.rotateX(-pi/2)
let at=terrain.attributes.position,tc=[]
for(let i=0;i<at.count;i++){
let x=at.getX(i),z=at.getZ(i);at.setY(i,height(x,z)+.002)
let f=Math.max(.28,1-shadeData[Math.round((z+60)*2)*321+Math.round((x+80)*2)])*(.9+rand()*.16+sin(x*.62)*cos(z)*.08)
tc.push(f,f,f)}
terrain.setAttribute('color',new T.Float32BufferAttribute(tc,3));terrain.computeVertexNormals();grass.vertexColors=true;obj(terrain,grass,0,0,0)
if(r.cpu){scene.userData.forest={forest,sprites,leaves}}
else{
let plane=new T.PlaneGeometry(1,1),dummy=new T.Object3D
for(let i=0;i<5;i++){
let list=forest.filter(q=>q.tex===i),mat=new T.MeshLambertMaterial({emissive:0x0b0c09,map:sprites[i].map,side:T.DoubleSide,alphaTest:.44})
let mesh=new T.InstancedMesh(plane,mat,list.length*4)
groves.push(mesh);mesh.userData.trees=list;mesh.castShadow=true;mesh.receiveShadow=true
list.forEach(({x,y,z,h,w,turn},j)=>{
for(let k=0;k<4;k++){
dummy.position.set(x,y+h*(k===3?.65:.5),z);dummy.scale.set(w,k===3?w*.88:h,1)
dummy.rotation.set(k===3?-pi/2:.14,turn+k*pi/3,0,'YXZ');dummy.updateMatrix();mesh.setMatrixAt(j+k*list.length,dummy.matrix)}});scene.add(mesh)}}
function tintTrees(){
scene.children.forEach(o=>{if(!o.userData.trees)return
o.userData.trees.forEach(({species},j)=>{for(let k=0;k<4;k++)o.setColorAt(j+k*o.userData.trees.length,leaves[species].color)})
o.instanceColor.needsUpdate=true})}
// Entrance and fountain
function gate(x,z,s,rot){
let p=group(x,0,z);p.scale.setScalar(s);p.rotation.y=rot
let lacquer=0x983e2d,jade=0x287366,slate=0x343a42
for(let j of [-5.85,-3.72,-1.73,1.73,3.72,5.85])for(let a of [-.82,.82]){
D(0xb7ada0,j,.22,a,.5,.44,p);D(lacquer,j,1.62,a,.32,2.55,p)
for(let k=0;k<4;k++)B([jade,lacquer,0x4d8976,0xb46d41][k],j,2.55+k*.14,a,.55+k*.15,.15,.55+k*.19,p)}
for(let k=0;k<4;k++)B([0x305b50,0xad5840,0x258568,0x314c48][k],0,2.81+k*.14,0,12.9,.14,2.36+k*.19,p)
for(let k=-43;k<=43;k++)for(let j of [-1,1]){
let X=k*.16,Y=3.41+.4*(X/7)**6
B(k%2?jade:0xd1af76,X,Y-.14,j*1.7,.118,.14,.84,p).rotation.x=j*.21
let edge=Math.max(0,Math.abs(X)-5.5)*.72
let a=V(X,Y,j*2.03),b=V(X,Y+.31-edge*.13,j*1.07),c=V(X,Y+1.04-edge,0)
beam(slate,a,b,.19,p);beam(0x424650,b,c,.19,p)}
B(slate,0,4.51,0,11.12,.24,.28,p)
for(let j of [-1,1])B(0x30383d,j*5.5,4.68,0,.25,.53,.36,p)
B(0x503c29,0,2.91,1.71,4.4,.86,.17,p);B(0x222b2a,0,2.91,1.82,4.25,.74,.08,p)
label(s===1?'서울어린이대공원':'후문',0,2.91,1.87,s===1?3.67:1.3,.65,p,'#f5ebce')
for(let j of [-1,1])for(let k=0;k<11;k++)D(0x575c5c,j*(3.72+k*.2),.58,0,.036,1.16,p)}
gate(-42,1,1,-1.34);gate(46,-17,.53,1.97)
function relocate(index,x,z,nx,nz,scale){
let items=world.children.slice(index),p=group(nx,0,nz);p.scale.setScalar(scale)
for(let o of items){o.position.x-=x;o.position.z-=z;p.add(o)}}
let start=world.children.length
D(path,-22,.04,13,20,.08);D(white,-22,.27,13,16.5,.54);D(water,-22,.57,13,15.6,.1);ring(0x85b3ac,-22,.63,13,5,.1)

let ripples=new T.RingGeometry(.03,7.76,128,64)
ripples.rotateX(-pi/2)
let rv=ripples.attributes.position,tones=[]
for(let i=0;i<rv.count;i++){
let x=rv.getX(i),z=rv.getZ(i),d=Math.hypot(x,z)
rv.setY(i,.013*sin(4*x+z)*cos(7*z)+rand()*.016)
let f=.6+rand()*.44+.18*cos(d*6)+.29*Math.max(0,cos(d*2))
tones.push(f,f,f)}
ripples.setAttribute('color',new T.Float32BufferAttribute(tones,3));ripples.computeVertexNormals()
obj(ripples,new T.MeshLambertMaterial({color:0x57999c,vertexColors:true}),-22,.651,13)
let spray=new T.BufferGeometry(),drops=new Float32Array(5200*3)
spray.setAttribute('position',new T.BufferAttribute(drops,3))
let plume=new T.Points(spray,new T.PointsMaterial({size:.064,color:0xe2f4ef,transparent:true,opacity:.66,depthWrite:false}))
plume.frustumCulled=false
scene.add(plume)
function flow(){
plume.visible=showMusic||showWater
if(!plume.visible)return
for(let i=0;i<drops.length;i+=3){
let j=(i/3)%52,a=j*tau/24,u=(i*.623+t*(.76+.09*sin(i)))%1,f=j>=48?0:j>=24?4:6.5
let radius=f*(1-.5*u)+(.015+u*u*.19)*cos(i*8+t*4)
let h=jets[Math.min(j,48)].scale.y
drops[i]=-22+cos(a)*radius+.053*sin(i*4)
drops[i+1]=.67+4*u*(1-u)*h*(1+.055*sin(i*7))
drops[i+2]=13-sin(a)*radius+.059*cos(i*3)}
spray.attributes.position.needsUpdate=true}

const nightLights=[[-24,2,-5,0x55ddff,250],[33,8,-14,0xff6857,390],[19,5,-12,0xffc13b,220],[12,4,-7,0xffbd57,155]].map(([x,y,z,c,n])=>put(new T.PointLight(c,n,22),x,y,z,scene))
let jets=[],mist=new T.MeshBasicMaterial({color:0xe2ffff})
for(let i=0;i<49;i++){
let a=i*tau/24,q=i<24?6.5:i<48?4:0,p=group(-22,.63,13,scene);p.rotation.y=a
let g=new T.QuadraticBezierCurve3(V(q,0,0),V(q*.81,2,0),V(q*.5,0,0))
obj(new T.TubeGeometry(g,18,i===48?.06:.013,5,false),mist,0,0,0,1,1,1,p)
S(mist,q*.73,1,0,.09,.06,.09,p);jets.push(p)
if(i<24)D(glow,-22+cos(a)*6.5,.66,13+sin(a)*6.5,.25,.1)}
relocate(start,-22,13,-24,-5,.61)
const sprayGroup=group(-24,0,-5,scene);sprayGroup.scale.setScalar(.61)
for(let o of [...jets,plume]){o.position.x+=22;o.position.z-=13;sprayGroup.add(o)}
start=world.children.length
// Pagoda
D(path,4,.07,-17,13,.14)
for(let i=0;i<3;i++){
let w=8.8-i*1.28,p=group(4,i*2.61,-17),slate=0x3e4248
obj(new T.CylinderGeometry(w*.393,w*.393,2.14,8),0x35474a,0,1.17,0,1,1,1,p)
for(let j=0;j<8;j++){
let a=j*pi/4,face=group(0,0,0,p);face.rotation.y=a+pi/8
D(0x8b3527,sin(a)*w*.475,1.28,cos(a)*w*.475,.217,2.45,p)
for(let k=-4;k<=4;k++){
B(0xb6906c,k*w*.035,1.34,w*.367,.055,1.64,.078,face)
B(0x883725,k*w*.042,.66,w*.45,.068,.73,.071,face)}
for(let y of [.36,.77,1.83])B(0xb59878,0,y,w*.37,w*.3,.054,.053,face)
B(0x8a4331,0,.98,w*.45,w*.39,.083,.11,face)
for(let k=0;k<4;k++)B([0x802f20,0x557567,0xb69461,0x2e6058][k],0,1.97+.11*k,w*(.406+k*.034),w*(.34+k*.028),.12,.68,face)
for(let k=-10;k<=10;k++){
let t=k/10
beam(0x555960,V(t*w*.234,2.395,w*.564),V(t*w*.084,3.27,w*.2),.067,face)}
beam(0x2b3033,V(0,2.35,0),V(0,2.35,0.1),.04,face)
beam(0x363839,V(w*.61*sin(a),2.47,w*.61*cos(a)),V(w*.22*sin(a),3.25,w*.22*cos(a)),.155,p)}
obj(new T.CylinderGeometry(w*.214,w*.61,.88,8),slate,0,2.82,0,1,1,1,p)
obj(new T.CylinderGeometry(w*.52,w*.52,.18,8),0xb7afa2,0,.19,0,1,1,1,p)}
C(0x30343b,4,8.6,-17,3,1.15);D(0x48413b,4,9.17,-17,.16,.91)
relocate(start,4,-17,12,-7,.67)
start=world.children.length
// Glasshouse
D(path,5,.06,20,20,.1,world,12)
for(let j of [-1,1,0]){
let x=5+j*6,w=j?6:8,h=j?5:8
B(0x486766,x,1.35,20,w,2.7,6)
obj(sphere,0x6f9999,x,2.6,20,w,h,6)
for(let k=-2;k<=2;k++){B(white,x+k*w/5,1.4,23,.16,2.8,.2)
let pts=[];for(let i=0;i<=20;i++){let a=pi*i/20,f=Math.sqrt(1-(k*.4)**2);pts.push(V(x+k*w/5,2.62+sin(a)*h*.51*f,20+cos(a)*3.07*f))}
obj(new T.TubeGeometry(new T.CatmullRomCurve3(pts),20,.09,5),white,0,0,0)}
B(white,x,2.7,20,w+.2,.29,6.3)}
B(ink,5,1.5,23.3,2.4,3,.8);label('식물원',5,3.55,23.8,3,1)
for(let i=0;i<85;i++)S(pick([red,yellow,white,0xf393c8]),-4+rand()*18,.35,24+rand(),.48,.55,.49)
relocate(start,5,20,-1,8,.58)
// Landmarks and street approaches
function gallery(x,z,w,d,h,name,wall){
let p=group(x,0,z)
B(wall,0,h*.5,0,w,h,d,p)
for(let j=0;j<3;j++){
B(0x3f555d,0,h*(.22+j*.313),0,w+.06,h*.215,d+.08,p)
B(0xddd5c5,0,h*(.335+j*.313),0,w+.32,.095,d+.26,p)}
for(let i=-8;i<=8;i++)B(wall,w*i/17,h*.5,0,.1,h,d+.14,p)
B(0x696e69,0,h+.045,0,w,.11,d,p)
B(wall,w*.23,h+.28,0,w*.27,.47,d*.4,p)
B(0x525c61,0,1.17,d*.5+.39,3.5,.22,1.21,p)
for(let s of [-1,1])D(0xb8afa1,s*1.56,.55,d*.5+.88,.12,1.1,p)
if(name)label(name,0,h*.79,d*.5+.13,3.74,.66,p,'#fffdf3')
return p}
gallery(-36,-13,9,4,3.7,'서울상상나라',0xe1dbcb)
for(let i=0;i<7;i++)B([0xb5603a,0xd89446,0x759599][i%3],-40+i*.66,2,-10.78,.29,3.85,.31)
D(0xdcd8cb,-34.5,1.4,-10.7,3,2.8)
gallery(-15.7,-1,6.2,3.45,2.36,'꿈마루',0xb79978)
B(0xdad0b8,-15.7,2.57,-1,7.5,.15,4.6)
for(let j=0;j<6;j++)B(0xa99b87,-15.7,.06*j,.98+(5-j)*.21,4.6,.15,.26)
gallery(-62,-4,8,5,7.5,'세종대학교',0x995446)
function station(x,z,c,title){
let p=group(x,0,z)
B(0x536165,0,.4,0,3,.8,1.5,p)
for(let k=0;k<6;k++)B(0xc8c8c0,0,.1+k*.1,1.54-k*.15,2.9,.13,.17,p)
for(let a of [-1,1])D(ink,a*1.42,1,0,.096,2,p)
B(c,0,2,0,3.5,.42,1.64,p);label(title,0,2,.842,3.04,.41,p,'#ffffff')}
station(-48,4,0x657731,'어린이대공원역');station(48,-22,0x825ba3,'아차산역')

for(let a of [-1,1])for(let i=0;i<9;i++)B(0xc1b7a5,-42+a*2,.055,1+i*.49,5.4,.1,.45)
D(0xbdb19d,-8,.07,4,8,.13)
for(let j=0;j<6;j++)for(let i=-9;i<=9;i++){
let a=i*.135,d=1.8+j*.38
B(0xa99c89,-8+d*sin(a),.11+j*.097,4+d*cos(a),d*.141,.25+j*.15,.39).rotation.y=a}
B(0x977354,-8,.21,3,4.1,.42,2.1)
for(let i=-9;i<=9;i++){let a=i*.164;B(white,-8+2.22*sin(a),1.1+1.94*cos(a),2.7,.39,.18,2.7).rotation.z=-a}
label('숲속의무대',-8,1.57,3.25,3,.65)
const pond=createPond({scene,world,cam,cpu:r.cpu}),lotuses=pond.pads
// Retain the rest of the park's seeded layout after replacing the old lily bed.
for(let i=0;i<288;i++)rand()
for(let i=0;i<37;i++){B(0x83644a,-27+i*.3,.39,13.8,.28,.14,1.24)
if(i%3===0)for(let j of [-1,1])D(wood,-27+i*.3,.49,13.8+j*.61,.077,.96)}
const match=football({group,B,S,D,scene,world,ring,C,leave:()=>visit(17)})
B(0x95745d,33,.078,16,12,.13,8)
B(0x608e61,33,.165,16,10,.06,6)
for(let j of [-1,1]){B(white,33,.207,16+2.7*j,9.5,.025,.054);B(white,33+4.75*j,.2,16,.06,.025,5.45)}
B(white,33,.209,16,.05,.02,5.42);ring(white,33,.217,16,1,.027)

// rides
D(0xc6b9a6,29,.06,-18,31,.1,world,16)
const bulbs=new T.MeshBasicMaterial({color:0xffeda8})
let rotor=group(31,6,-16,scene),swings=[]
D(0xb3a57c,31,.24,-16,9,.4)
D(0x794b40,31,3,-16,.71,6)
D(0xe2be68,0,0,0,6.1,.36,rotor)
C(0x984e49,0,.88,0,6.4,1.5,rotor)
for(let j=0;j<16;j++){
let arm=group(0,0,0,rotor);arm.rotation.y=j*tau/16
let n=group(2.84,0,0,arm);swings.push(n)
for(let k of [-1,1])D(ink,0,-1.8,k*.2,.034,3.6,n)
B(j%2?red:blue,0,-3.65,0,.58,.12,.54,n);B(wood,0,-3.38,.28,.57,.6,.07,n)
S(bulbs,2.92,.02,0,.22,.22,.22,arm)}
const rail=new T.CatmullRomCurve3([[15,3,-16],[18,7,-21],[24,10,-25],[29,4,-26],[37,3,-24],[42,6,-20],[39,4,-14],[31,4,-12],[24,3,-12.5],[18,3,-13]].map(a=>V(...a)),true)
for(let k of [-1,1]){
let pts=[]
for(let i=0;i<120;i++){let u=i/120,v=rail.getPointAt(u),d=rail.getTangentAt(u),side=V(-d.z,0,d.x).normalize();pts.push(v.clone().addScaledVector(side,k*.75))
if(k===1){if(i%5===0)beam(0x24608c,V(v.x,0,v.z),v,.31)
beam(white,v.clone().addScaledVector(side,-.95),v.addScaledVector(side,.95),.16)}}
obj(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),200,.125,7,true),0xdaa029,0,0,0)}
let cars=Array.from({length:5},(_,i)=>{let p=group(0,0,0,scene);p.scale.set(.89,.65,.9);B(i%2?0xa83b26:red,0,.65,0,1.95,1.09,1.88,p);B(ink,0,1.2,-.4,1.62,.64,.5,p);for(let j of [-.43,.43])S(0x4e392f,j,1.61,.13,.38,.47,.37,p);return p})
let merry=group(22,.2,-17,scene),horses=[]
D(yellow,0,.32,0,7,.64,merry);D(red,0,2,0,1,4,merry);C(red,0,5,0,8.6,3,merry)
for(let i=0;i<10;i++){let p=group(0,0,0,merry);p.rotation.y=i*tau/10;D(yellow,2.7,2,0,.1,4,p);let h=group(2.7,1,0,p);horses.push(h);S(white,0,0,0,.65,.7,1.4,h);S(white,0,.5,.52,.5,.74,.62,h);S(i%2?white:yellow,3.75,3.6,0,1,.62,1.1,p)}
const ship=group(37,6,-19,scene)
for(let j of [-1,1]){beam(ink,V(34,0,-19+j*1.4),V(37,6,-19+j*1.4),.23);beam(ink,V(40,0,-19+j*1.4),V(37,6,-19+j*1.4),.23);beam(red,V(),V(j*2,-4,0),.16,ship)}
S(wood,0,-4,0,6.7,1.72,2.3,ship);B(yellow,0,-3.66,0,6,.35,2.1,ship)
// Zoo paddocks 
let beasts=[],dens=[]
function animal(type,x,z,s){
let p=group(x,0,z,scene),ele=type===0,lion=type===2,c=[0x83817e,0xece8da,0xc38b48][type],legs=[]
let body=(...args)=>obj(sphere,...args,p)
let ears=[],neck=group(0,1.61,.75,p)
p.scale.setScalar(s)
body(c,0,1.51,0,ele?1.72:1.15,ele?1.86:1.32,2.86)
body(c,0,1.64,-.63,ele?1.69:1.14,ele?1.63:1.2,1.79)
if(lion)body(0x754023,0,1.87,1.27,1.76,1.89,1.45)
if(type===1)body(c,0,1.97,1.08,.77,1.76,.95).rotation.x=.44
let Y=type===1?2.52:1.98
body(c,0,Y,1.48,ele?1.51:1.08,1.36,1.23)
for(let j of [-1,1]){
ears.push(body(c,j*(ele?.81:.39),Y+(ele?.02:.53),1.25,ele?1.03:.27,ele?1.44:.5,.29));ears.at(-1).rotation.y=j*.33
body(0x191a19,j*(ele?.46:.33),Y+.05,1.94,.125,.111,.134)
for(let k of [-1,1]){
let limb=group(j*(ele?.49:.34),1.24,k*.82,p)
legs.push(limb)
bodyPart(limb,c,0,-.44,0,ele?.63:.41,1.26,ele?.74:.51)
D(c,0,-.88,0,ele?.49:.214,.7,limb)
bodyPart(limb,ele?0x716c65:lion?c:ink,0,-1.16,.033,ele?.54:.27,.2,ele?.58:.4)}
if(ele){
let arc=new T.CatmullRomCurve3([V(j*.34,1.62,1.93),V(j*.46,1.22,2.27),V(j*.52,1.26,2.63)])
obj(new T.TubeGeometry(arc,12,.066,6),0xe6dfca,0,0,0,1,1,1,p)}}
let nose=group(0,Y-.12,2,p)
if(ele){
for(let k=0;k<18;k++){let w=.46-k*.014;bodyPart(nose,k%3?c:0x797775,0,-k*.091,.15*sin(k*.31)+.52*(k/17)**4,w,.35,w)}
}else{bodyPart(nose,lion?0xf3d1a2:0x363435,0,-.21,.1,.69,.51,.64);bodyPart(nose,0x292321,0,-.16,.38,.33,.2,.18)}
if(type===1)for(let i=-5;i<=5;i++){let w=Math.sqrt(1-(i*.16)**2);body(0x252c37,0,1.51,i*.22,1.2*w,1.38*w,.15)}
let tail=beam(c,V(0,1.72,-1.31),V(0,.71,-1.66),.086,p)
if(type===1){p.updateWorldMatrix(true,true);for(let o of [...p.children])if(o!==neck&&o.position.z>.99&&o.position.y>1.33)neck.attach(o)}
beasts.push({p,type,x,z,legs,nose,ears,tail,neck})}
function bodyPart(p,c,x,y,z,w,h,d){return obj(sphere,c,x,y,z,w,h,d,p)}
let animalNames=['코끼리','얼룩말','사자','원숭이','물개','알파카'],animalText=['귀를 움직이고 코를 들어 물을 뿌려요','풀을 뜯다가 꼬리를 흔들어요','바위 옆에서 몸을 낮추고 쉬어요','밧줄을 붙잡고 나무 사이를 건너요','바위 사이로 잠수했다가 올라와요','무리와 함께 천천히 이동해요']
habitats.forEach(([x,z,w,h],i)=>{
D([0xb4a184,0x9caa68,0xad916e,0x809451,0x367e91,0x9aac69][i],x,.09,z,w,.14,world,h)
const width=[2.45,2.1,2.24,1.54,2.2,3.48][i],high=[2.49,2.04,1.7,1.32,1.08,2.01][i]
const back=z-h*[.34,.31,.37,.25,.285,.34][i],depth=[1.83,1.17,1.56,.72,.93,1.41][i]
const den=group(x,.13,back),wall=0x97795b
B(wall,0,high/2,-depth,width+.36,high,.16,den)
B(0x635240,0,-.015,-depth/2,width+.38,.14,depth+.06,den)
for(let side of [-1,1]){
 B(wall,side*(width/2+.08),high/2,-depth/2,.16,high,depth,den)
 B(0x624a37,side*(width/2+.08),high/2,0,.18,high,.21,den)}
B(0x43594c,0,high+.06,-depth/2,width+.72,.18,depth+.46,den)
B(0x634e3c,0,high-.1,0,width+.45,.19,.17,den)
let door=group(x,.13,back+.02,scene)
B(0x79634c,0,high/2,0,width,high,.11,door)
for(let k=1;k<7;k++)B(0x604c39,width*(k/7-.5),high/2,.061,.026,high,.022,door)
dens.push({door,back,depth})
for(let j=0;j<28;j++){
let a=j*tau/28,b=(j+1)*tau/28,f=a=>V(x+w*.5*cos(a),.76,z+h*.5*sin(a))
if(sin(a)<0&&Math.abs(w*.5*cos((a+b)/2))<width/2+.18)continue
D(wood,f(a).x,.46,f(a).z,.098,.92);beam(wood,f(a),f(b),.06)
if(i!==4)beam(ink,f(a).add(V(0,-.29,0)),f(b).add(V(0,-.29,0)),.03)}
if(i===0)D(water,x-1.21,.18,z-.31,2,.06,world,2.15)
for(let j=0;j<8;j++)S(i===2?0x887660:0x78766b,x+(j<4?-1:1)*(width*.5+.46+(j%4)*.18),.28,z-h*(.19+.055*(j%4)),.57+rand(),.43+rand()*(i===2?1.75:.66),.89)
if(i===3){for(let d of [-1,1]){D(wood,x+d*1.81,1.57,z,.23,3.14);B(wood,x+d*1.81,2.3,z,1.1,.12,1)}
for(let k=0;k<12;k++){let rope=u=>V(x-1.81+u*3.62,3.05-.4*sin(u*pi),z);beam(wood,rope(k/12),rope((k+1)/12),.054)}}
if([1,5].includes(i))for(let k=0;k<40;k++)C(0x65743e,x+w*.39*cos(k),.24,z+h*.38*sin(k),.11,.24)
})
animal(0,9,2,.73);animal(1,15,15,.61);animal(2,19,2,.63)
let monkey=group(0,0,0,scene),seal=group(0,0,0,scene),herd=group(0,0,0,scene)
for(let [type,p] of [[3,monkey],[4,seal],[5,herd]]){let [x,z]=habitats[type];beasts.push({type,p,x,z})}
bodyPart(monkey,0x714a30,0,0,0,.42,.67,.38);bodyPart(monkey,0x543c2e,0,.37,0,.48,.46,.43)
bodyPart(monkey,0xd59c75,0,.34,.13,.34,.31,.26)
for(let d of [-1,1]){beam(0x644738,V(d*.16,.2,0),V(d*.35,.77,0),.1,monkey);beam(0x644738,V(d*.11,-.17,0),V(d*.21,-.59,.12),.13,monkey);S(ink,d*.075,.4,.25,.054,.054,.04,monkey)}
bodyPart(seal,0x455256,0,0,0,.74,.67,1.92);bodyPart(seal,0x48575a,0,.24,.71,.55,.6,.66)
for(let d of [-1,1]){bodyPart(seal,0x344348,d*.38,-.09,.23,.5,.13,.38);S(ink,d*.15,.33,.96,.081,.081,.08,seal);bodyPart(seal,0x374345,d*.14,0,-.92,.31,.15,.47)}
for(let i=0;i<3;i++){
let p=group((i-1)*1.23,0,i%2*.45,herd),c=[0xe4d7bb,0xa9764c,0xfff1de][i]
bodyPart(p,c,0,.61,0,.59,.58,1.05);D(c,0,1,.34,.27,.86,p);bodyPart(p,c,0,1.48,.44,.36,.36,.54)
for(let d of [-1,1]){C(c,d*.107,1.71,.38,.14,.27,p);S(ink,d*.125,1.52,.6,.068,.06,.06,p);for(let k of [-1,1])D(c,d*.158,.27,k*.29,.086,.54,p)}}
let splash=Array.from({length:25},()=>S(mist,0,0,0,.043,.055,.043,scene))
const zooOpen=()=>minutes>=600&&minutes<1020
function zooSchedule(){
 const open=zooOpen(),inZoo=view===3&&(mode===-1||mode===4||mode===8),msg=$('#msg')
 if(inZoo&&!open){
  if(observed){observed=null;go(3)}
  msg.hidden=false
  if(!msg.dataset.rest){msg.dataset.rest='1';msg.textContent='동물들이 실내에서 쉬고 있어요 · 관람 10:00–17:00'}
 }else if(msg.dataset.rest){
  delete msg.dataset.rest
  if(inZoo){
   if(mode===4)hunt()
   else if(mode===8)msg.textContent='관찰할 동물을 눌러 보세요'
   else msg.hidden=true
  }
 }
 if(!open)for(let q of splash)q.visible=false
 for(let {p,type,x} of beasts){
  const {door,back,depth}=dens[type]
  // The clock also drives the doors when scrubbing, pausing or using time lapse.
  const delay=[0,.31,.55,.21,.72,.42][type]
  const left=1020-minutes
  let home=open?1-T.MathUtils.smoothstep(left,.23,2.4-delay):1
  door.scale.y=open?1-T.MathUtils.smoothstep(left,0,.27):1
  door.visible=door.scale.y>.001
  p.visible=open&&home<.999
  if(observed?.p===p&&type<3&&open){
 const action=sin(t*.23+type*2)>.73&&minutes<1017?['물가에 코를 내려 물을 마셔요','건초를 먹고 있어요','낮잠을 자며 쉬고 있어요'][type]:animalText[type]
 const desc=animalNames[type]+' · '+action
 if(msg.textContent!==desc)msg.textContent=desc
}
if(!p.visible||home<=0)continue
  p.position.x+=(x-p.position.x)*home
  p.position.z+=(back-depth*.78-p.position.z)*home
  if(type===3)p.position.y+=(.77-p.position.y)*Math.min(1,home*2)
  if(type===4)p.position.y-=home*.28
  const turn=Math.min(1,home*3)
  p.rotation.y+=Math.atan2(sin(pi-p.rotation.y),cos(pi-p.rotation.y))*turn
  if(type===0)for(let q of splash)q.visible=false
 }
}
function fauna(){
if(!zooOpen())return
for(let {p,type,x,z,legs,nose,ears,tail,neck} of beasts){
let a=t*.42+type+.37*sin(t*.41+type)
if(type===3){p.rotation.y=0;p.position.set(x+1.44*sin(t*.92),2.28-.4*cos(1.23*sin(t*.92)),z);p.rotation.z=.41*sin(t*3);p.rotation.y=.64*sin(t*.58);p.position.y+=.31*Math.pow(Math.max(0,cos(t*1.1)),9);continue}
if(type===4){p.position.set(x+2.9*sin(a),.12+.37*sin(3*a),z+cos(a));p.rotation.y=Math.atan2(2.9*cos(a),-sin(a));p.rotation.x=-.32*cos(3*a);p.rotation.z=.5*sin(a*2);if(sin(3*a)>.92&&sin(a*6)>0)p.position.y+=.23*sin(a*6);continue}
if(type===5){p.position.set(x+.55*sin(a),.17,z+.41*cos(a));p.rotation.y=.61*sin(a);p.children.forEach((o,j)=>{o.position.y=.027*Math.abs(sin(t*4+j));o.rotation.y=.45*sin(t*.61+j*3);o.rotation.x=.18*Math.max(0,sin(t*.72+j))});continue}
let rest=type===2?T.MathUtils.smoothstep(sin(t*.4),-.55,.25):0
p.position.set(x+(type===0?.52:1.19)*sin(a),.17-.12*rest,z+.49*cos(a))
p.rotation.y=type===0?-.74+.47*sin(a):Math.atan2(1.1*cos(a),-.49*sin(a))
p.scale.y=p.scale.x*(1-.29*rest)
legs.forEach((l,i)=>l.rotation.x=(.22*sin(t*3+(i%3?0:pi)))*(1-rest)+rest*(i%2?1.16:-1.16))
tail.rotation.x=.28*sin(t*3)
if(type===1)neck.rotation.x=.95*T.MathUtils.smoothstep(sin(t*.74),-.7,.34)
if(type===0){let f=T.MathUtils.smoothstep(sin(t*.84),.1,.78)*(1-T.MathUtils.smoothstep(sin(t*.23),.26,.86));nose.rotation.x=-1.45*f
ears.forEach((e,j)=>e.rotation.y=(j?1:-1)*(.32+.25*sin(3*t)))
let end=nose.localToWorld(V(0,-1.52,.4))
splash.forEach((q,k)=>{q.visible=f>.92;let u=(t*1.47+k/25)%1;q.position.copy(end).add(V(sin(p.rotation.y)*u*1.6+.09*cos(k),u*1.54-u*u*3,cos(p.rotation.y)*u*1.6+.06*sin(k)))})}
}}
// Lawn, playground, museum and street
for(let i=0;i<9;i++){
let x=-22+rand()*11,z=-21+rand()*3
B(pick([white,red,yellow,blue]),x,.08,z,1.84,.09,1.2)
S(pick([ink,red,blue]),x,.25,z,.35,.41,.38);S(0xf5b486,x,.55,z,.21,.21,.21)
C(pick([red,yellow,blue]),x+1,1.42,z,1.79,.47);D(white,x+1,.7,z,.04,1.4)}
const lamps=[],readers=[],benches=[]
for(let i=0;i<76;i++){
let c=i<46?loop:walk,u=i<46?i/46:(i-46)/30,p=group(0,0,0);orient(p,c,u);p.translateX(i<46?1.25:1.66);p.scale.setScalar(.54);if(Math.abs(p.position.x+22)<2&&p.position.z>24)p.visible=false
if(habitats.some(([x,z,w,h])=>((p.position.x-x)/w)**2+((p.position.z-z)/h)**2<.29))p.visible=false
if(p.visible)lamps.push(p.position.clone().add(V(0,1.415,0)))
D(ink,0,1.22,0,.12,2.44,p);S(glow,0,2.62,0,.55,.66,.55,p)
if(i%6===0&&Math.abs(p.position.x+22)>3){
const sitter=group(0,0,0,scene)
sitter.position.copy(p.position);sitter.rotation.copy(p.rotation);sitter.scale.copy(p.scale)
readers.push(sitter)
let coat=[blue,0x95825b,0xa15545,0x4f695e][i/6%4]
S(coat,.02,1.02,1.62,.5,.76,.55,sitter);S(0xe4b58b,-.04,1.54,1.62,.38,.44,.41,sitter);S(0x503931,.015,1.68,1.62,.43,.29,.45,sitter)
for(let z of [1.47,1.77]){
 B(ink,-.26,.73,z,.6,.18,.18,sitter);B(ink,-.5,.44,z,.17,.61,.18,sitter);B(0x514944,-.56,.14,z,.32,.14,.19,sitter)
 beam(coat,V(0,1.26,z),V(-.29,.89,z),.14,sitter);S(0xe4b58b,-.34,.89,z,.14,.15,.144,sitter)}
B(0xffebc9,-.42,.96,1.62,.26,.038,.42,sitter).rotation.z=-.45}
if(i%3===0&&Math.abs(p.position.x+22)>3){
if(p.visible){
 const point=p.localToWorld(V(0,0,i%6?1.6:1.05)),dir=V(-1,0,0).applyQuaternion(p.quaternion)
 benches.push({point,dir})
}
for(let j of [1,2.2])B(ink,0,.24,j,.58,.49,.12,p);B(wood,0,.6,1.6,.82,.22,2,p);B(wood,.39,.9,1.6,.15,.8,2,p)}}
// Legible two-board timber fingerposts at trail junctions.
for(const [x,z,angle,a,b] of [[-31.4,.43,-1.3,'← 벚꽃길','음악분수 ↑'],[-17,5.46,-1.7,'생태연못 →','동물원 ↑'],[8.1,8.8,-1,'팔각당 ←','축구장 →'],[21,-7.8,-1.65,'놀이동산 ↑','축구장 →'],[25.9,5.2,.3,'← 동물원','축구장 ↑']]){
 const post=group(x,.07,z);post.rotation.y=angle
 D(wood,0,.58,0,.075,1.16,post)
 for(let j=0;j<2;j++){
  const y=1.075-.2*j
  B(wood,0,y,.045,.85,.185,.046,post)
  label([a,b][j],0,y,.073,.83,.17,post,j?'#835b32':'#245044')
 }
}
const shore=waterside({scene,cam,pond,forest,leaves,lamps,group,S,D,B,beam,V,glow})
let umbrellas=[],queues=[]
for(let j=0;j<12;j++){
let q=group(25.6+.17*sin(j),.13,-15-j*.41,scene);queues.push(q)
D(pick([blue,red,ink,white]),0,.3,0,.23,.53,q);S(0x795e47,0,.68,0,.24,.25,.26,q)}
for(let k=0;k<3;k++){let p=group(-28+k*.73,.09,-1.1);p.rotation.y=2.5
D(k===0?ink:blue,0,.29,0,.2,.53,p);S(0x754633,0,.63,0,.2,.23,.21,p)
if(k===0){B(ink,0,.58,.16,.22,.12,.12,p);for(let a of [-1,1])beam(0xd8a574,V(a*.1,.46,0),V(a*.1,.6,.18),.06,p)}}
// Paved approaches near the entrance and the east junction.
for(const [a,b] of [[0,.082],[.37,.48],[.93,1]]){
 const n=Math.ceil((b-a)*loop.getLength()/.45)
 for(let j=0;j<n;j++){
  const tile=B(j%2?0xc3b9a8:0xcac1af,0,0,0,1.51,.016,(b-a)*loop.getLength()/n-.014)
  orient(tile,loop,a+(j+.5)*(b-a)/n);tile.position.y+=.009
 }
}
const traffic=createTraffic(scene,road,parked)
// At the model's human scale, a .58-unit eye height is about 1.54 m.
const runLength=500,metresPerUnit=runLength/loop.getLength()
const streets=streetLife({scene,world,road,metresPerUnit,group,B,D,S,beam,V,paths,walk,loop,orient,white,ink,wood,label})
// Preserve the existing seeded pedestrian outfits and routes.
for(let i=0;i<34;i++)rand()
const people=[]
for(let i=17;i<107;i++){
let p=group(0,0,0,scene),c=pick([red,blue,yellow,white,ink,0xf988ab]),legs=[]
p.scale.setScalar(i>=90?.24:.29+rand()*.135)
let umbrella=group(0,0,0,p);umbrellas.push(umbrella);D(ink,.31,1.62,0,.045,1.75,umbrella);C(c,.31,2.46,0,2.65,.66,umbrella)
let stroller=i%13===0&&i<90;p.userData.bulky=stroller||i%11===0
if(stroller){
 B(blue,0,.62,1,.96,.48,1.14,p);S(0xeac195,0,.91,1,.4,.42,.4,p);S(0xb6ccc5,0,1.06,.79,1,.51,.68,p)
 for(let j of [-.43,.43]){
 beam(ink,V(j,.92,.36),V(j,.27,1.34),.06,p)
 for(let k of [.67,1.34])S(ink,j,.21,k,.22,.4,.4,p)}}
p.userData.coatColor=c;D(c,0,.91,0,.54,.63,p)
p.userData.arms=[]
for(let j of [-1,1]){
 let arm=group(j*.31,1.14,0,p);arm.rotation.z=j*.12
 D(c,0,-.12,0,.16,.26,arm);D(0xffbe92,0,-.37,0,.122,.3,arm)
 if(stroller)arm.rotation.x=-.99
 else p.userData.arms.push({arm,j})}
S(0xffc398,0,1.46,0,.59,.64,.57,p);S(i>=90?yellow:i%3?0x493632:yellow,0,1.66,-.04,.66,.38,.64,p)
for(let k of [-1,1]){
 let hip=group(k*.132,.65,0,p);legs.push(hip)
 B(ink,0,-.29,0,.18,.57,.21,hip);B(0xeee8d5,0,-.59,.045,.19,.112,.31,hip)}
if(i%11===0){D(white,.41,2,0,.035,2,p);S(red,.41,3,0,.78,1,.76,p)}
people[i]={p,legs,c:i>=84?walk:i%2?loop:walk,start:i>=90?.26+Math.floor((i-90)/2)*.005:rand(),rate:i>=90?.003:i%5?.003:.007,side:i>=90?(i%2?.29:-.29):rand()*.86-.43}}
const woodland=visitors({people,scene,cam,group,V,B,D,S,ink,white,wood,readers,loop,orient})
const moments=outdoors({group,B,S,D,scene,loop,walk,orient,wood,ink,white,beasts})
const roofMats=new Map()
for(let i=84;i<90;i+=2){
 let a=people[i],b=people[i+1];a.start=b.start=.17+(i-84)*.133;a.rate=b.rate=.003
 a.side=-.175;b.side=.175;b.p.scale.setScalar(.231)}
function registerRoof(m){let copy=m.clone();roofMats.set(m,copy);return copy}
// Bake all fixed geometry into instanced draws
for(let o of world.children){if(o.isMesh&&o.geometry===box&&o.scale.y<.17&&o.position.y>.8&&o.scale.x>1.6&&o.scale.z>1.4)o.material=roofMats.get(o.material)||registerRoof(o.material)}
world.updateMatrixWorld(true);world.traverse(o=>o.userData.fixed=true)
let batches=new Map
const trim=[]
world.traverse(o=>{if(!o.isMesh||o.material.map)return;if(!o.parent.visible){o.visible=false;return}
let k=(o.userData.detail?'detail':'')+o.geometry.uuid+(leaves.includes(o.material)||o.material===grass||o.material===glow||windowsLit.includes(o.material)||o.material===mat(path)||[...roofMats.values()].includes(o.material)?o.material.uuid:'')
if(!batches.has(k))batches.set(k,[]);batches.get(k).push(o)})
for(let arr of batches.values()){
if(arr.length<2)continue
let a=arr[0],same=arr.every(o=>o.material===a.material),m=new T.InstancedMesh(a.geometry,same?a.material:mat(0xffffff),arr.length)
arr.forEach((o,i)=>{m.setMatrixAt(i,o.matrixWorld);if(!same)m.setColorAt(i,o.material.color);o.removeFromParent()})
if(a.userData.detail)trim.push(m)
m.userData.fixed=true;m.castShadow=m.receiveShadow=true;scene.add(m)}
let flakes=new T.BufferGeometry(),pos=new Float32Array(1200*3)
for(let i=0;i<pos.length;i+=3){pos[i]=rand()*100-50;pos[i+1]=rand()*22;pos[i+2]=rand()*65-33}
flakes.setAttribute('position',new T.BufferAttribute(pos,3));let snow=new T.Points(flakes,new T.PointsMaterial({size:.19,color:0xffd3e4}));scene.add(snow)
const icons={
맑음:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M19 5l-1.5 1.5M5 19l1.5-1.5M19 19l-1.5-1.5',
흐림:'M7 18a5 5 0 0 1-.7-10A6 6 0 0 1 18 10a4 4 0 0 1 0 8Z',
비:'M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11 1 3.5 3.5 0 0 1 1 7ZM8 17l-1 3m6-3-1 4m6-4-1 3',
눈:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-2-1-4M21 13l-4 2 1 4M6 19l1-4-4-2M18 5l-1 4 4 2',
안개:'M3 8h12m3 0h3M6 12h15M3 16h4m3 0h8M6 20h10M8 4h8',
즐김:'M10 4Q11 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4ZM19 2V8M16 5H22M19 17V21M17 19H21',
장소:'M3 5L9 3L15 5L21 3V19L15 21L9 19L3 21ZM9 3V19M15 5V21',
봄:'M12 9C4 0 1 10 7 12c-9 6 1 12 4 5 3 10 12 3 6-3 10 0 5-11-2-6 2-9-9-7-3 1ZM14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
여름:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
가을:'M4 18C0 4 15 7 20 2c1 16-5 20-16 16Zm-2 4 13-12',
겨울:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-2-1-4M21 13l-4 2 1 4M6 19l1-4-4-2M21 11l-4-2 1-4',
전경:'m2 8 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5',
정문:'M2 5h20v4H2zM5 9v12M19 9v12M9 21v-8h6v8',
음악분수:'M2 17h20l-3 4H5zM12 17V4m-3 10Q6 3 2 10m13 4q3-11 7-4M8 6q4-7 8 0',
동물원:'M6 15q6-10 12 0c5 10-4 4-6 5s-12 4-6-5ZM5 10a1.6 2 0 1 1-3 0 1.6 2 0 1 1 3 0M10 6a1.6 2 0 1 1-3 0 1.6 2 0 1 1 3 0M17 6a1.6 2 0 1 1-3 0 1.6 2 0 1 1 3 0M22 10a1.6 2 0 1 1-3 0 1.6 2 0 1 1 3 0',
놀이동산:'M21 11a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 2v9L6 22m12 0-6-11-8-4m8 4 8-4M3 13l9-2 9 2',
팔각당:'M2 10q7-2 10-7 3 5 10 7H2Zm4 1v9m12-9v9M3 21h18M6 16h12',
식물원:'M3 21V11a9 9 0 0 1 18 0v10zM3 12h18M12 2q-7 7-4 19m4-19q7 7 4 19',
위에서:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
산책:'M15 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M5 13l2-4 5-2 4 5h4M12 7l-2 8 5 2 1 5M10 15l-5 7',
저장:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
정지:'M8 5v14M16 5v14',재생:'M6 4v16l13-8z'}
let icon=a=>'<svg viewBox="0 0 24 24"><path d="'+icons[a]+'"/></svg>'
function buttons(sel,names,fn){return names.split(' ').map((a,i)=>{let b=document.createElement('button');b.innerHTML=(icons[a]?icon(a):'')+a;b.onclick=()=>fn(i);$(sel).append(b);return b})}
function mark(bs,i){bs.forEach((b,j)=>{b.classList.toggle('active',j===i);b.setAttribute('aria-pressed',j===i)})}
function atmosphere(){
let frost=weather===3;lotuses.visible=!frost&&season!==3;for(let [origin,m] of roofMats)m.color.copy(origin.color).lerp(new T.Color(0xf3f5fd),frost||season===3?.89:0)
if(frost){grass.color.setHex(0xe2e8eb);leaves.forEach((m,i)=>m.color.lerp(new T.Color(0xf2f5ff),i===0?.38:.71));tintTrees()}
snow.visible=(season===0||season===2||season===3)&&weather!==2&&weather!==3
for(let o of umbrellas)o.visible=weather===2
mat(0x636767).color.set(weather===2?0x384557:frost?0xc7d3d6:0x636767)
mat(path).color.set(weather===2?0x847f78:frost?0xd5d9db:0xc8bbaa)

}
let synced=false
let cicadas,snowLoad=0,footfalls,weather=0,lap=false,audioCtx,volume,spatial,calls,ambience,birdTimer=0,skyColor='#d4dee3'
const climates=['맑음','흐림','비','눈','안개'],wet=$('#air'),paint=wet.getContext('2d')
let weatherBtns=buttons('#climates',climates.join(' '),i=>{weather=i;mark(weatherBtns,i);$('#climate').innerHTML=icon(climates[i])+climates[i];document.body.dataset.weather=i;seasons[season].click();lighting()})
mark(weatherBtns,0);$('#climate').innerHTML=icon('맑음')+'맑음'
function popup(id){let show=$(id).hidden;for(let n of ['#env','#panel','#places','#runner'])$(n).hidden=true;$(id).hidden=!show}
$('#climate').onclick=()=>popup('#env')
const skyPanel=$('#env')
$('#skyClose').onclick=()=>{skyPanel.hidden=true;$('#climate').focus()}
function alignSky(){
 $('#climate').setAttribute('aria-expanded',String(!skyPanel.hidden))
 if(skyPanel.hidden)return
 const anchor=$('#climate').getBoundingClientRect()
 const top=Math.max(anchor.bottom,$('#controls').getBoundingClientRect().bottom)+9
 skyPanel.style.top=top+'px'
 skyPanel.style.maxHeight=Math.max(105,innerHeight-top-12)+'px'
 skyPanel.style.left=Math.max(10,Math.min(innerWidth-skyPanel.offsetWidth-12,anchor.left+anchor.width/2-skyPanel.offsetWidth/2))+'px'
}
new MutationObserver(alignSky).observe(skyPanel,{attributes:true,attributeFilter:['hidden']})
window.addEventListener('resize',alignSky)
function normalTime(){
 if(lap)$('#lap').click()
}
function seoulTime(){
 const now=new Date(Date.now()+32400000)
 const date=now.toISOString().slice(0,10)
 if(date!==chosen){$('#visitDate').value=date;$('#visitDate').onchange()}
 minutes=now.getUTCHours()*60+now.getUTCMinutes()+now.getUTCSeconds()/60
 synced=true
}
function clockUI(){
 const b=$('#speed')
 b.textContent=lap?'타임랩스 종료':synced?'서울 · 실시간':speed+'×'
 b.title=lap?'타임랩스 종료':synced?'공원 시간으로 전환':'공원 시간 배속'
 document.body.classList.toggle('fastDay',lap)
 document.body.classList.toggle('synced',synced)
}
$('#seoulNow').onclick=()=>{
 normalTime();speed=1;if(paused)$('#pause').click()
 dayChoice.value='auto';seoulTime();setHours();lighting();clockUI();skyPanel.hidden=true
 notes.toast('서울 시각에 맞췄어요 · 날씨는 직접 선택')
}
function manualTime(){if(synced){synced=false;clockUI()}}
$('#lap').onclick=()=>{manualTime();lap=!lap;clockUI();$('#lap').classList.toggle('active',lap);$('#lap').setAttribute('aria-pressed',lap);$('#lap svg').innerHTML=lap?'<path d="M6 6h12v12H6z"/>':'<path d="M3 5v14l9-7zM12 5v14l9-7z"/>';$('#lap span').textContent=lap?'타임랩스 종료':'하루 타임랩스';if(lap&&paused)$('#pause').click()}
const audioToggle=$('#audioToggle')
let soundEnabled=false
audioToggle.onclick=async()=>{
if(!audioCtx){
audioCtx=new AudioContext();volume=audioCtx.createGain();volume.gain.value=0;volume.connect(audioCtx.destination);footfalls=runSound(audioCtx,volume)
let buf=audioCtx.createBuffer(1,audioCtx.sampleRate*3,audioCtx.sampleRate),a=buf.getChannelData(0)
for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
let n=audioCtx.createBufferSource();n.buffer=buf;n.loop=true;ambience=audioCtx.createBiquadFilter();ambience.type='lowpass';n.connect(ambience);ambience.connect(volume);spatial=soundscape(audioCtx,n,song,volume);calls=zooSounds(audioCtx,volume,beasts);cicadas=summerSound(audioCtx,n,volume);n.start()}
await audioCtx.resume()
const on=soundEnabled=!soundEnabled
for(const b of [$('#stepsAudio'),audioToggle])b.setAttribute('aria-pressed',on)
$('#stepsAudio').textContent=on?'환경음 켜짐':'환경음 꺼짐'
audioToggle.querySelector('span').textContent=on?'소리 끄기':'소리 켜기'
spatial.enable(on)
if(!on)calls.quiet()
volume.gain.setTargetAtTime(on ? .081 : 0,audioCtx.currentTime,on ? .18 : .035)
}
let specks=Array.from({length:800},()=>[rand(),rand(),rand()])
function climateFrame(){
if(audioCtx){let now=audioCtx.currentTime
const listener=mode===0?walk.getPointAt(Math.min(.999,elapsed/70)):orbit.enabled?orbit.target:cam.position
const right=V(1,0,0).applyQuaternion(cam.quaternion)
// A map target is not a listener at ground level. An old zoo view can
// also persist when starting a walk or run, so check the current mode.
const atZoo=view===3&&(mode===-1||mode===4||mode===8)
const onFoot=mode===1||mode===3||mode===5||mode===10||mode===11
const closeZoom=mode===-1&&!move&&cam.position.distanceTo(listener)<24
const audible=(atZoo||onFoot||closeZoom)&&zooOpen()&&!paused&&!tabHidden&&soundEnabled
calls.update(listener,right,audible,observed,atZoo)
spatial.update(listener,right,t,player.hidden&&showMusic,paused,song.muted?0:+gain.value/100,weather)
ambience.frequency.setTargetAtTime(weather===2?4200:!player.hidden?2200:460+160*sin(t*.78),now,.12)
cicadas(day&&season===1&&soundEnabled&&!paused&&weather<2&&!tabHidden,t)
if(walkingNow&&!paused&&soundEnabled&&!tabHidden){
 const paved=paths.slice(1).some(([line,w])=>line.some(v=>(v.x-walking.x)**2+(v.z-walking.z)**2<(w*.5+.15)**2))
 footfalls(stepPhase,560,paved,true,season===2,weather===3||season===3)
}
if(mode===3&&!paused&&!tabHidden&&soundEnabled){
 const u=runMeters/runLength%1
 footfalls(steps,secondsPerKm,u<.082||u>.93||u>.37&&u<.48,false,season===2,weather===3||season===3)
}
if(now>birdTimer&&day&&weather!==2&&soundEnabled){
birdTimer=now+(listener.distanceTo(V(-22,0,11))<7?1.8:3)+rand()*4
for(let i=0;i<3;i++){let osc=audioCtx.createOscillator(),g=audioCtx.createGain(),a=now+.15*i
osc.frequency.setValueAtTime(2300+i*130,a);osc.frequency.exponentialRampToValueAtTime(3500-i*170,a+.084);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(.15,a+.023);g.gain.linearRampToValueAtTime(0,a+.11);osc.connect(g);g.connect(volume);osc.start(a);osc.stop(a+.13)}}}
let W=wet.width,H=wet.height
paint.clearRect(0,0,W,H)
if(weather===4||weather===1||weather===2){let g=paint.createLinearGradient(0,0,0,H);g.addColorStop(0,weather===4?'#e4e9eac0':'#68788442');g.addColorStop(1,weather===4?'#d6e0e52b':'#44556312');paint.fillStyle=g;paint.fillRect(0,0,W,H)}
if(weather===2||weather===3){
let rain=weather===2
paint.strokeStyle='#e5f4ff88';paint.fillStyle='#ffffffcb';paint.beginPath()
for(let [a,b,c] of specks){let x=((a+t*(rain?.105:.017)+.024*sin(t+b*10))%1)*W,y=((b+t*(rain?1.14:.102)*(.63+c))%1)*H
if(rain){paint.moveTo(x,y);paint.lineTo(x+c*2,y+6+c*12)}else{paint.moveTo(x+2,y);paint.arc(x,y,.48+c*1.49,0,tau)}}
rain?paint.stroke():paint.fill()}}
const focusTree=new T.Vector2(999,999)
let wind={value:0}
for(let mesh of scene.children.filter(o=>o.userData.trees))mesh.material.onBeforeCompile=shader=>{
shader.uniforms.breeze=wind
shader.uniforms.focusTree={value:focusTree}
shader.vertexShader='uniform vec2 focusTree; uniform float breeze;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vec2 ft=instanceMatrix[3].xz-focusTree; vec2 eye=cameraPosition.xz-focusTree; float along=clamp(dot(ft,eye)/max(.01,dot(eye,eye)),0.,1.); if(focusTree.x<100. && length(ft-eye*along)<2.25 && along<.72)transformed*=0.; transformed.x+=uv.y*uv.y*(0.026*sin(breeze+instanceMatrix[3].x+instanceMatrix[3].z*0.3)+0.009*sin(2.1*breeze+uv.x*6.0));')}
let birds=[]
for(let j=0;j<9;j++){let b=group(0,0,0,scene);S(0x37464a,0,0,0,.19,.14,.48,b)
for(let k of [-1,1]){let wing=group(0,0,0,b);S(0x34404a,k*.29,0,0,.66,.06,.22,wing)}birds.push(b)}

let settingDate=false
let seasons=buttons('#seasons','봄 여름 가을 겨울',i=>{
if(!settingDate&&i!==season){chosen='';manualTime();dayChoice.value='auto'}
season=i;mark(seasons,i)
$('#visitDate').value=dateInfo().date
$('.skyDate label').textContent=chosen?'방문일':['봄','여름','가을','겨울'][i]+' 기준일'
let colors=[[0x518670,0x86ab65,0xb6cc78,0xc7d994,0xffcddd,0xffdeeb,0xffeee9],[0x386656,0x477449,0x659448,0x83a456,0x80a746,0x447856,0x72a653],[0xaf4630,0xff8a2b,0xffc938,0x72884a,0xf86629,0xfda539,0xffda53],[0x98b7c4,0xb5cbda,0x9cbcc3,0xf0f9ff,0xe9f7fc,0xfffaff,0xc1d9e5]][i]
leaves.forEach((m,j)=>m.color.set(colors[j]));tintTrees();grass.color.set([0x95ac72,0x74954e,0xaaa16c,0xe4f3ff][i]);snow.visible=i!==1;snow.material.color.set([0xffc6d9,0xffffff,0xff8a34,0xffffff][i]);snow.material.size=i===3?.28:.19;atmosphere()})
seasons[0].click()
seasons.forEach(b=>b.addEventListener('click',()=>{lighting();setHours()}))
$('#visitDate').onchange=()=>{
 manualTime();const selected=chosen=$('#visitDate').value
 if(!selected)$('#visitDate').value=dateInfo().date
 dayChoice.value='auto'
 settingDate=true
 const month=Number(selected.slice(5,7))
 if(selected)seasons[month<3||month===12?3:Math.floor((month-3)/3)].click()
 else {seasons[season].click()}
 settingDate=false
}
$('#todayDate').onclick=()=>{$('#visitDate').value=new Date(Date.now()+32400000).toISOString().slice(0,10);$('#visitDate').onchange()}
function lighting(){
const date=dateInfo().date
if(skyDate!==date){skyDate=date;[sunrise,sunset]=daylight(date)
 const stamp=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
 $('#rise').textContent=stamp(sunrise);$('#set').textContent=stamp(sunset)}
let h=minutes/60,a=(minutes-sunrise)*pi/(sunset-sunrise),f=T.MathUtils.smoothstep(Math.min(minutes-sunrise,sunset-minutes),-33,39),warm=1-Math.abs(2*f-1)
nightLights.forEach(l=>l.visible=f<.6);day=minutes>=sunrise&&minutes<sunset
$('#time').textContent=[Math.floor(h),Math.floor(minutes%60)].map(n=>('0'+n).slice(-2)).join(':')
$('#hour').value=minutes;sky.intensity=.54+f*1.32;sun.intensity=.27+f*1.85;sun.position.set(cos(a)*79,30+Math.max(0,sin(a))*62,36)
sun.color.set(0xfff1da).lerp(new T.Color(0xff9648),warm)
let top=new T.Color(0x13243f).lerp(new T.Color(0xc4cfd1),f).lerp(new T.Color(0xf4ad92),warm*.6),bottom=new T.Color(0x344460).lerp(new T.Color(0xedeae4),f).lerp(new T.Color(0xffd4a4),warm)
sun.intensity*=[1,.34,.16,.52,.28][weather];sky.intensity*=[1,.94,.79,1.12,1][weather]
top.lerp(new T.Color(0x788b9b),[0,.58,.9,.3,.51][weather]*f);bottom.lerp(new T.Color(0x99aebb),[0,.28,.59,.08,.4][weather]*f)
skyColor='#'+top.getHexString()
scene.fog.color.copy(bottom);document.body.style.background='linear-gradient(#'+top.getHexString()+',#'+bottom.getHexString()+' 80%)';document.body.classList.toggle('night',f<.45)
lightHomes();glow.color.set(f<.6?0xffdd68:0xfff4da);mist.color.set(f<.6?0x7aebff:0xa8d2d8)}
lighting();$('#hour').oninput=e=>{manualTime();normalTime();minutes=+e.target.value;lighting()}
$('#pause').innerHTML=icon('정지');$('#pause').onclick=()=>{if(mode!==3)manualTime();if(mode===3)tickRun();paused=!paused;$('#pause').innerHTML=icon(paused?'재생':'정지');$('#pause').title=paused?'재생':'일시정지';soundTrack()}
$('#speed').onclick=()=>{if(lap)return normalTime();if(synced)return manualTime();speed=speed===4?1:speed*2;clockUI()}
$('#save').innerHTML=icon('저장')
const song=$('#waltz'),player=$('#player'),gain=$('#gain')
let songWanted=false,showMusic=false,showWater=false,preview=false,stageName=''
function updateShow(){
 const {date,weekday}=dateInfo()
 const dow=new Date(weekday+'T00:00:00Z').getUTCDay()
 const tue=dow===2
 // The extra 10:00 session is for holidays, not ordinary Saturdays.
 const publicDay=dayChoice.value==='holiday'||(dayChoice.value==='auto'&&hours.holiday&&
  (dow!==6||holidayDate(weekday)))
 const state=fountain(date,tue,publicDay,minutes,weather)
 const key=state+preview
 if(stageName===key)return
 stageName=key
 showMusic=preview||state==='음악분수'
 showWater=!preview&&state==='일반분수'
 sprayGroup.visible=showMusic||showWater
 $('#program').textContent=preview?'미리보기 종료':'공연 미리보기'
 $('#program').hidden=!preview&&showMusic
 $('#showName').textContent=showMusic?'물결 위의 왈츠':state
 if(!player.hidden)soundTrack()
}
$('#program').onclick=()=>{
 normalTime();preview=!preview;songWanted=true
 if(paused&&preview)$('#pause').click()
 updateShow()
}
function volumeUI(){
song.volume=Number(gain.value)/100
const quiet=song.muted||!song.volume
$('#volMute').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3z'+(quiet?'M17 10l5 5m0-5-5 5':'M16 8q4 4 0 8M19 5q7 7 0 14')+'"/></svg>'
$('#volMute').setAttribute('aria-label',quiet?'음소거 해제':'음소거')}
gain.oninput=()=>{song.muted=false;volumeUI()}
$('#volMute').onclick=()=>{song.muted=!song.muted;if(!+gain.value){gain.value=32;song.muted=false}volumeUI()}
volumeUI()
function musicUI(){
let off=song.paused
player.classList.toggle('still',off)
$('#musicSwitch').innerHTML=icon(off?'재생':'정지')
$('#musicSwitch').setAttribute('aria-label',off?'음악 재생':'음악 일시정지')
$('#musicSwitch').hidden=!showMusic
$('#nowPlaying').textContent=!showMusic?(showWater?'10분간 물줄기만 가동':'음악분수 · 쉬는 시간'):(preview?'미리보기':'음악분수')+(off?' · 재생 대기':' · 연주 중')}
song.onpause=song.onplay=musicUI
function soundTrack(){
if(photo||!showMusic||!songWanted||paused||player.hidden){song.pause();musicUI();return}
song.play().catch(()=>{if(song.paused)musicUI()})}
function concert(active){
if(active&&!player.hidden)return
preview=false;stageName="";player.hidden=!active;document.body.classList.toggle('fountainView',active);songWanted=active
if(active)updateShow();else soundTrack()}
$('#exitFountain').onclick=()=>visit(0)
$('#musicSwitch').onclick=()=>{
songWanted=song.paused
if(songWanted&&paused)$('#pause').click()
else soundTrack()}
function choreography(){
const performing=showMusic,beat=(!player.hidden&&!song.paused?song.currentTime:t)*1.8
const pulse=.5+.5*cos(tau*beat),bar=.5+.5*cos(tau*beat/3)
let off=!showMusic&&!showWater
jets.forEach((p,i)=>{
if(off){p.scale.y=.001;return}
if(!performing){p.scale.y=i===48?4.2+1.7*sin(t*2):i<24?2.6+1.7*sin(t*2+i*pi/4):4+2*sin(t*2.6);return}
let phase=i*pi/12,section=Math.floor(beat/12)%4
let round=section===0?cos(phase*2-beat*pi/3):section===1?sin(phase*3+beat*pi/3):section===2?cos(phase*4)*cos(beat*pi/3):sin(phase+beat*pi*2/3)
p.scale.y=i===48?3.35+2.8*bar+1.15*pulse:i<24?2.35+1.42*round+.72*pulse:3.22-1.55*round+bar})
if(performing)mist.color.setHSL(.5+.085*sin(beat*pi/12),.6,.64+.21*bar)}

let sharedPose=false,seated=null,walkBack=null,walkingNow=false,stepPhase=0,tipUntil=0
let view=0,move=null,mode=-1,elapsed=0,found=new Set(),ride=0
const views=[[0,0,0,139,.645,-.46],[-42,2,1,27,.248,-1.17],[-24,.34,-5,25,.56,-.21],[14,1,11,62,.82,-.12],[29,4,-18,44,.55,.2],[12,3,-7,23,.44,-.51],[-1,1.7,8,20,.39,.31],[0,0,0,160,1.569,0],[-36,1.7,-13,23,.4,.06],[-18,1,-1,16,.4,.45],[-8,1,4,21,.55,.1],[-21.8,.08,11.22,23,.97,.32],[46,1,-17,17,.35,1.82],[-48.6,.88,3.9,24,.79,-.41],[48,1,-22,21,.48,.61],[-62,3,-4,26,.43,.17],[-49.6,.8,9.65,35,.82,-1.03],[33,.24,16,21,.86,.12]]
function go(i,instant=false){
if(i!==0&&i!==7)normalTime()
view=i;concert(i===2);$('#pondHint').hidden=i!==11;document.body.classList.toggle("closeup",view!==0&&view!==7);mark(nav,i)
if(nav[i]&&innerWidth<=700)nav[i].scrollIntoView({block:'nearest',inline:'nearest'})
let [x,y,z,d,a,b]=views[i];d*=i===17?Math.max(1.16,1.9/cam.aspect):i===0? Math.max(1.92,2.96/cam.aspect):i===7?Math.max(1.8,2.52/cam.aspect):Math.max(1.34,1.66/cam.aspect)
let dest=V(x,y,z),eye=dest.clone().addScaledVector(V(sin(b)*cos(a),sin(a),cos(b)*cos(a)),d)
move={from:cam.position.clone(),old:orbit.target.clone(),eye,dest,start:performance.now()-(instant?2000:0)}}
const onFootMode=m=>[1,5,11].includes(m)
let walking=V(-46,.73,2),heading=1.82,pitch=0,stick=[0,0],keys=new Set(),drag=null,observing=0,observed=null,photo=false
const tours=['하늘 산책','아이의 시선','롤러코스터','러닝 모드','동물 찾기','자유 산책','바이킹','회전목마','동물 관찰','회전그네','연못 나무다리','눈높이 산책']
const pad=$('#joystick'),jumpButton=$('#jump')
let jumpTime=-1
function jump(){
 if(seated||jumpButton.hidden||paused||photo||jumpTime>=0)return
 jumpTime=0
 jumpButton.classList.add('airborne')
}
jumpButton.onclick=jump
function jumpOffset(dt){
 if(jumpTime<0)return 0
 jumpTime+=dt
 const u=jumpTime/.61
 if(u>=1){jumpTime=-1;jumpButton.classList.remove('airborne');return 0}
 return (mode===1 ? .20 : .29)*4*u*(1-u)
}
function join(){
 if(mode!==-1||view!==17||!day||weather===2||weather===3||photo)return
 normalTime();quit();move=null;mode=12;orbit.enabled=false;view=17
 match.start();pad.hidden=false
 matchCamera()
}
function matchCamera(){
 const portrait=cam.aspect<.78
 match.portrait(portrait)
 const distance=portrait?Math.max(48,20/cam.aspect):Math.max(innerHeight<520?21:20.5,33/cam.aspect)
 cam.position.set(33,.2+distance*sin(1.05),16+distance*cos(1.05))
 if(portrait)cam.position.set(33-distance*cos(1.34),.2+distance*sin(1.34),16)
 orbit.target.set(33,.2,16);cam.lookAt(orbit.target)
}
function quit(){
sharedPose=false;
jumpTime=-1;jumpButton.hidden=true;jumpButton.classList.remove('airborne')
 orbit.minDistance=4;orbit.maxPolarAngle=1.57
 if(mode===12)match.stop()
 if(mode===3&&paused)$('#pause').click()
 $('#mapCard').hidden=true;$('#mapToggle').setAttribute('aria-expanded','false')
 $('#hoverName').hidden=true;$('#spotList').hidden=true
 document.body.classList.remove('inRide','swapping','onTrail','onBridge','observing','quietScene','sitting')
 seated=null
delete $('#msg').dataset.rest;concert(false);$('#pondHint').hidden=true;document.body.classList.remove('running')

document.body.classList.toggle('closeup',view!==0&&view!==7)
cam.fov=20;cam.updateProjectionMatrix();mode=-1;orbit.enabled=true;observed=null
for(let id of ['#runner','#stats','#panel','#msg','#places','#env','#joystick'])$(id).hidden=true
$('#tour').innerHTML=icon('즐김')+'즐길 거리';stick=[0,0];keys.clear();drag=null;pad.firstElementChild.style.transform='none'}
let nav=buttons('nav','전경 정문 음악분수 동물원 놀이동산 팔각당 식물원 위에서',visit)
function visit(i){if(i===0||i===7)walkBack=null;quit();go(i)}
for(let [title,items] of [
 ['공원 안',[[11,'생태연못'],[3,'동물원'],[17,'축구장'],[2,'음악분수'],[4,'놀이동산'],[5,'팔각당'],[6,'식물원'],[8,'서울상상나라'],[9,'꿈마루'],[10,'숲속의무대']]],
 ['출입구와 주변',[[1,'정문'],[12,'후문'],[13,'어린이대공원역'],[14,'아차산역'],[16,'정문 정류장'],[15,'세종대학교']]]
]){
 let h=document.createElement('h3');h.textContent=title;$('#places').append(h)
 for(let [i,name] of items){let b=document.createElement('button');b.textContent=name;b.onclick=()=>visit(i);$('#places').append(b)}
}
$('#explore').innerHTML=icon('장소')+'주요 장소'
$('#footballOpen').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path fill="currentColor" d="M12 8l4 3-1.5 4.5h-5L8 11Z"/><path d="M12 8V4l-3-1m3 1 3-1M8 11 4 10 2 13m2-3 1-5m11 6 4-1 2 3m-2-3-1-5M9.5 15.5 7 19l3 2m4.5-5.5L17 19l-3 2"/></svg>축구 게임'
$('#footballOpen').onclick=()=>{visit(17);join()}
for(const [button,panel] of [['explore','places'],['runOpen','runner']]){
 const b=$('#'+button),p=$('#'+panel)
 const sync=()=>b.setAttribute('aria-expanded',String(!p.hidden))
 b.setAttribute('aria-controls',panel)
 new MutationObserver(sync).observe(p,{attributes:true,attributeFilter:['hidden']})
 sync()
}
$('#walkOpen').innerHTML=icon('산책')+'산책'
$('#walkOpen').onclick=()=>enter(5)
$('#explore').onclick=()=>popup('#places')
const quality=$('#quality')
quality.value=['auto','eco','high'].includes(read('quality'))?read('quality'):'auto'
let eco=quality.value==='eco'||quality.value==='auto'&&(r.cpu||innerWidth<740&&devicePixelRatio>=3)
let totalTime=0,frames=0,lastTune=0
function resolution(){
 r.setPixelRatio(r.cpu?(eco?(innerWidth<=700?1.3:1):1.4):eco?Math.min(devicePixelRatio,1.15):Math.min(devicePixelRatio,1.6))
 r.setSize(innerWidth,innerHeight)
 trim.forEach(m=>m.visible=!eco)
 groves.forEach(m=>m.count=m.userData.trees.length*(eco?2:4))
 if(!r.cpu){
  const target=eco?1024:2048
  if(sun.shadow.mapSize.x!==target){sun.shadow.mapSize.set(target,target);sun.shadow.map?.dispose();sun.shadow.map=null}
  r.shadowMap.autoUpdate=!eco;r.shadowMap.needsUpdate=true
 }
 scene.userData.eco=eco
}
quality.onchange=()=>{eco=quality.value==='eco'||quality.value==='auto'&&!!r.cpu;write('quality',quality.value);resolution();frames=totalTime=0}
function tune(dt,now){
 if(eco&&!r.cpu&&frames%4===0)r.shadowMap.needsUpdate=true
 frames++;totalTime+=dt
 if(frames<48||quality.value!=='auto'||now-lastTune<5000)return
 const average=totalTime/frames
 if(!eco&&average>.047||eco&&!r.cpu&&average<.021){eco=!eco;resolution();lastTune=now}
 frames=totalTime=0
}
function size(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();resolution();wet.width=innerWidth;wet.height=innerHeight;if(mode===12)matchCamera();else if(photo){photoKit.redraw();photoDirty=true}else if(mode<0&&!sharedPose)go(view,true)}
size();window.onresize=size
orbit.addEventListener('start',()=>{move=null;if(!photo&&mode===8)observed=null;if(!photo)$('#panel').hidden=true})
function zoom(k){if(mode===12)return;if(mode===5||!orbit.enabled){cam.fov=T.MathUtils.clamp(cam.fov*k,28,86);cam.updateProjectionMatrix();return}move=null;cam.position.sub(orbit.target).multiplyScalar(k).add(orbit.target)}
$('#plus').onclick=()=>zoom(.77);$('#minus').onclick=()=>zoom(1.3)
$('#north').onclick=()=>{if(onFootMode(mode)){heading=pi-(mode===11?trailYaw():0);return}quit();let a=cam.position.clone().sub(orbit.target);a.set(0,a.y,Math.hypot(a.x,a.z));move={from:cam.position.clone(),old:orbit.target.clone(),eye:orbit.target.clone().add(a),dest:orbit.target.clone(),start:performance.now()}}
quit();$('#tour').onclick=()=>{if(mode===3)return endRun();if(mode>=0){if(rides.includes(mode)){visit(4);return}if(mode===10){quit();go(11);return}if(walkBack)return resumeWalk();quit();go(0)}else popup('#panel')}
let runSeconds=0,runMeters=0,lastCrowdTime=0
function endRun(){
 tickRun()
 const meters=runMeters,sec=runSeconds
 quit();go(0);notes.finish(meters,sec)
}
function enter(i){
 normalTime()
 const here=onFootMode(mode)?walkPose():null
 const origin=view
if(rides.includes(i)&&!operates(hours,minutes,weather,i)){quit();go(4);return}
quit();move=null;elapsed=0;mode=i;tipUntil=performance.now()+4500
 document.body.classList.toggle('inRide',rides.includes(i))
 document.body.classList.toggle('onTrail',onFootMode(i)||i===0)
 document.body.classList.toggle('onBridge',i===10)
 if(rides.includes(i)){view=4;$('#swapRide').textContent=tours[i]+' · 기구 변경';$('#swapRide').setAttribute('aria-expanded','false')}
 jumpButton.hidden=![1,5,11].includes(i);document.body.classList.add('closeup')
cam.fov=[53,70,78,66,20,70,78,73,20,79,68,72][i];cam.updateProjectionMatrix()
orbit.enabled=i===4||i===8
$('#tour').textContent='✕ 종료';$('#msg').hidden=false;$('#msg').textContent=({0:'하늘 산책 · 산책로를 따라 공원을 한 바퀴 둘러보세요',1:'아이의 시선 · 낮은 눈높이로 걸어요',4:'동물을 눌러 찾아보세요'})[i]||tours[i];mark(nav,-1)
if(i===4||i===8){go(3);found.clear();if(i===4)hunt();else $('#msg').textContent='동물을 누르면 가까이서 따라가요'}
if(i===10){walking.set(-21.93,1.26,13.85);heading=Math.PI+.025;pitch=-.39;$('#msg').textContent='나무다리 · 끌어서 둘러보고 수면을 눌러 보세요'}
if(i===11){heading=0;pitch=-.05;$('#msg').textContent='눈높이 산책 · 자동으로 걸어요. 끌어서 둘러보세요'}
if(i===5){pad.hidden=false;$('#msg').textContent='자유 산책 · WASD나 조이스틱으로 이동하고 화면을 끌어 둘러보세요'}
if(onFootMode(i)){
  if(here){
   if(i===11)connectTrail(here)
   else applyPose(here)
  }else if(i!==11)placeOnPath(origin)
  if(i===1){pad.hidden=false;$('#msg').textContent='아이의 시선 · 낮은 눈높이로 자유롭게 걸어요'}
  if(i===5&&(innerWidth<700||matchMedia('(pointer:coarse)').matches))$('#msg').textContent='왼쪽 조이스틱으로 걷고 화면을 끌어 둘러보세요'
  walkBack=null
 }
 if(i===3){notes.reset();lastCrowdTime=runMeters=runSeconds=steps=0;runStamp=performance.now();document.body.classList.add('running');$('#stats').hidden=false;$('#msg').hidden=true;showRun()}

if(paused)$('#pause').click()}
const rideButtons=new Map()
const notes=memories({$,animalNames,observe,enter,setPace,zooOpen})
const hints=guide({$,join,enter,visit,observe,zooOpen,animalNames,tours,rideButtons,rides,openPace,
 clearPitch:()=>{normalTime();weatherBtns[0].click();if(!day){manualTime();minutes=600;lighting()}join()},
 clockToZoo:()=>{normalTime();manualTime();minutes=600;lighting();fauna();zooSchedule()},
 photo:()=>$('#save').click(),lap:()=>{visit(0);if(!lap)$('#lap').click();popup('#env')}})
$('#tour').setAttribute('aria-controls','panel')

$('#bridge').onclick=()=>enter(10)
function clock(s){return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}
const pace=$('#pace'),dial=$('#liveDial'),len=runLength/1000
// Integrate to each input boundary using the previous pace, independent of the park clock.
let secondsPerKm=330,runStamp=0,steps=0,tabHidden=document.hidden
function tickRun(){
 const now=performance.now(),seconds=(now-runStamp)/1000
 runStamp=now
 if(paused||tabHidden||photo)return
 const mps=1000/secondsPerKm
 runMeters+=seconds*mps
 runSeconds+=seconds
 steps+=seconds*(129+13*mps)/60
 notes.progress(runMeters-seconds*mps,runMeters,runSeconds,secondsPerKm)
}
document.addEventListener('visibilitychange',()=>{
 if(mode===3&&!photo)tickRun()
 tabHidden=document.hidden
 if(tabHidden)calls?.quiet()
})
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
const course=loop.getSpacedPoints(120).map((p,i)=>(i?'L':'M')+p.x.toFixed(2)+' '+p.z.toFixed(2)).join('')+'Z'
document.querySelectorAll('.route').forEach(el=>el.innerHTML='<path d="'+course+'" stroke="#ffffff38" stroke-width="6"/><path d="'+course+'" stroke="#ceefa1" stroke-width="1.65"/><circle cx="-31" cy="2" r="3" fill="#f49055" stroke="white" stroke-width="1.3"/>')
$('#courseLength').textContent='한 바퀴 500m · 모형 기준'
$('#runOpen').innerHTML='<svg viewBox="0 0 24 24"><circle cx="16" cy="4" r="2"/><path d="M5 10l4-3 5 1-4 6 5 3-2 5M13 9l4 4 4-1M10 14l-4 5H2"/></svg>러닝'
function openPace(){if(mode>=0){quit();go(0)}popup('#runner')}
$('#runOpen').onclick=openPace;$('#cancelRun').onclick=()=>$('#runner').hidden=true
$('#stepsAudio').onclick=()=>audioToggle.click()
$('#startRun').onclick=()=>enter(3)
let presets=buttons('#presets','4:30 5:00 5:30 6:00',i=>setPace(270+i*30))
function setPace(n){
if(mode===3)tickRun()
pace.value=n
let v=Number(pace.value),s=clock(v),frac=(v-180)/4.2+'%'
secondsPerKm=v
dial.value=v
const kmh=(3600/v).toFixed(1)+' km/h'
$('#velocity').textContent=kmh
dial.setAttribute('aria-valuetext',s+' /km · '+kmh)
dial.style.setProperty('--fill',frac)
pace.style.background='linear-gradient(to right,#416851 '+frac+',#dce5da '+frac+')'
$('#paceValue').textContent=$('#livePace').textContent=s
$('#estimate').textContent=kmh+' · 한 바퀴 '+clock(Math.round(v*len))
pace.setAttribute('aria-valuetext',Math.floor(v/60)+'분 '+(v%60)+'초')
mark(presets,(v-270)/30)}
dial.oninput=()=>setPace(+dial.value)
pace.oninput=()=>setPace(+pace.value)
document.querySelectorAll('[data-adjust]').forEach(b=>b.onclick=()=>setPace(+pace.value+Number(b.dataset.adjust)))
setPace(330)
$('#runPause').onclick=()=>$('#pause').click()
function showRun(){
$('#meters').textContent=Math.floor(runMeters).toLocaleString("ko-KR")
$('#elapsed').textContent=clock(runSeconds)
$('#lapCount').textContent=(Math.floor(runMeters/runLength)+1)+'바퀴째'
let dot=$('#stats circle'),loc=loop.getPointAt(runMeters/runLength%1)
dot.setAttribute('cx',loc.x);dot.setAttribute('cy',loc.z)
let action=paused?'재생':'정지'
if($('#runPause').dataset.action!==action){$('#runPause').innerHTML=icon(action);$('#runPause').dataset.action=action;$('#runPause').setAttribute('aria-label',paused?'러닝 재개':'러닝 일시정지')}}
function hunt(){$('#msg').textContent=found.size===6?'여섯 동물을 모두 찾았어요!':animalNames.filter((a,i)=>!found.has(i)).join(' · ')+' · 눌러서 찾기 '+found.size+'/6'}
// Pick in park coordinates so roofs and elevated tracks work from rotated views.
const placeBounds=[]
function addPlace(id,x,z,halfX,halfZ,top,base=0){
 placeBounds.push({id,box:new T.Box3(V(x-halfX,base,z-halfZ),V(x+halfX,top,z+halfZ))})
}
for(const [id,rx,rz,h] of [[1,3.2,7,5],[2,5.3,5.3,1.4],[4,13.6,7.9,3.6],
 [5,3.5,3.5,6.6],[6,5.6,2.6,4],[8,4.9,2.9,4.4],[9,3.8,2.5,2.8],
 [10,3.9,3.7,3.3],[12,1.85,3.25,2.5],[14,2.2,1.6,2.4],[15,4.5,3.1,8],
 [16,1.85,2.7,2.6],[17,6,4,1]]){
 const [x,,z]=views[id]
 addPlace(id,x,z,rx,rz,h)
}
addPlace(13,-48,4,1.95,1.55,2.4)
for(const [x,z,w,h] of habitats)addPlace(3,x,z,w*.65,h*.65,3)
addPlace(3,13,11,6.7,9,.55)
for(const point of rail.getSpacedPoints(60))addPlace(4,point.x,point.z,1.3,1.3,point.y+1.1,point.y-1)
addPlace(4,31,-16,3,3,7)
addPlace(4,37,-19,4,2,7)
function pickPlace(e){
 const ray=new T.Raycaster()
 ray.setFromCamera({x:e.clientX*2/innerWidth-1,y:1-e.clientY*2/innerHeight},cam)
 const hit=V()
 let nearest=Infinity,id=-1
 for(const area of placeBounds){
  if(!ray.ray.intersectBox(area.box,hit))continue
  const d=hit.distanceToSquared(cam.position)
  if(d<nearest){nearest=d;id=area.id}
 }
 return id
}
let down,hoverAt=0
addPlace(11,-21.8,11.2,5.5,3.5,.18)
r.domElement.onpointerleave=e=>trails.hover(e,-1)
r.domElement.onpointerdown=e=>{trails.hover(e,-1);if(!e.isPrimary){down=null;return}const closingSheet=cam.view?.enabled;for(const id of ['#panel','#places','#env'])$(id).hidden=true;down=closingSheet?null:[e.clientX,e.clientY];if(!photo&&[1,5,10,11].includes(mode)){r.domElement.setPointerCapture(e.pointerId);drag=down}}
r.domElement.onpointermove=e=>{
 if(!photo&&mode===-1&&e.pointerType==='mouse'&&performance.now()-hoverAt>45){
  hoverAt=performance.now()
  const id=down||e.buttons||move?-1:pickPlace(e)
  trails.hover(e,id===view?-1:id);r.domElement.style.cursor=id>=0&&id!==view?'pointer':'grab'
 }if(!photo&&[1,5,10,11].includes(mode)&&drag){heading-=(e.clientX-drag[0])*.005;pitch=T.MathUtils.clamp(pitch-(e.clientY-drag[1])*.004,-.94,.94);drag=[e.clientX,e.clientY]}}
r.domElement.onpointercancel=()=>{drag=null;down=null}
r.domElement.onpointerup=e=>{
drag=null
if(!e.isPrimary||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return
if(photo){if(document.body.classList.contains('clean'))document.body.classList.remove('clean');return}
if(mode===10){pond.touch(e,true);return}
if(mode===-1){
 if(pond.touch(e,view===11)){if(view!==11)visit(11);return}
 const id=pickPlace(e)
 if(id===17&&view===17){join();return}
 if(id>=0&&id!==view){visit(id);return}
}
if(!zooOpen()||(mode!==4&&mode!==8&&!(mode===-1&&view===3)))return
let best=-1,min=Infinity
beasts.forEach(({p},i)=>{if(!p.visible)return;let v=p.position.clone().add(V(0,[1.02,.8,.85,0,.1,.68][i],0)).project(cam)
let d=Math.hypot((v.x+1)*innerWidth/2-e.clientX,(1-v.y)*innerHeight/2-e.clientY)
if(v.z<1&&d<min&&d<Math.max(22,innerHeight/cam.position.distanceTo(p.position)*4)){min=d;best=i}})
if(best<0)return
if(mode===4){found.add(best);notes.discover(best);hunt();return}
observe(best)}
function observe(best){
if(!zooOpen()||!beasts[best].p.visible)return
if(mode!==8)enter(8)
observed=beasts[best];observing=best;notes.discover(best)
let dest=observed.p.position.clone();dest.y+=.62
move={from:cam.position.clone(),old:orbit.target.clone(),eye:dest.clone().add(V(-1,9,9.2).multiplyScalar(Math.max(1,(best===5?.76:.55)/cam.aspect))),dest,start:performance.now()}
$('#msg').textContent=animalNames[best]+' · '+animalText[best]}
function joystick(e){let b=pad.getBoundingClientRect(),x=(e.clientX-b.x-b.width/2)/34,y=(e.clientY-b.y-b.height/2)/34,l=Math.max(1,Math.hypot(x,y));stick=[x/l,-y/l];pad.firstElementChild.style.transform='translate('+stick[0]*32+'px,'+(-stick[1]*32)+'px)'}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);joystick(e)}
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))joystick(e)}
pad.onlostpointercapture=()=>{stick=[0,0];pad.firstElementChild.style.transform='none'}
window.onkeydown=e=>{
if($('#journal').open)return
if(e.code==='Space'&&!jumpButton.hidden&&!photo&&!e.target.closest('input,select,textarea')&&
   (!e.target.closest('button')||e.target.closest('.walkModes [aria-pressed=true]')||!e.target.matches(':focus-visible')||e.target===jumpButton)){
 e.preventDefault();if(!e.repeat)jump();return
}
if(e.code==='Escape'){e.preventDefault();if(photo)exitPhoto();else if(mode===3)endRun();else if(seated)stand();else if(!$('#mapCard').hidden)$('#mapClose').click();else if(!$('#runner').hidden)$('#runner').hidden=true;else if(!$('#places').hidden)$('#places').hidden=true;else if(!skyPanel.hidden)$('#skyClose').click();else if(!$('#panel').hidden)$('#panel').hidden=true;else if(!player.hidden)visit(0);else if(rides.includes(mode))visit(4);else{quit();go(view)}}if((mode===5||mode===1||mode===12)&&!photo)keys.add(e.code);if(mode===12)match.key(e)}
window.onkeyup=e=>keys.delete(e.code);window.onblur=()=>keys.clear()
function trailYaw(){const d=walk.getTangentAt(Math.min(.999,elapsed/135));return Math.atan2(d.x,d.z)}
function walkPose(){
 return {p:walking.clone(),heading:mode===11?heading+trailYaw():heading,pitch,mode,elapsed}
}
function applyPose(a){walking.copy(a.p);heading=a.heading;pitch=a.pitch}
function placeOnPath(i){
 const [x,z,tx,tz]=({
  2:[-24,1.8,-24,-5],3:[12,10.5,15,14],4:[30,-10.9,29,-18],5:[7,-6,12,-7],
  6:[-3,13,-1,8],8:[-28,-11,-36,-13],9:[-17,3.9,-18,-1],10:[-11,7,-8,4],
  11:[-14.65,12.6,-22,11.3],12:[45,-16,-12,-6],14:[45,-16,20,-10],17:[27,13,33,16]
 })[i]||[-46,2,-30,-1]
 walking.set(x,.68,z)
 if(!walkable(x,z)){
  let best=Infinity
  for(const [points] of paths.slice(1))for(const p of points){
   const distance=(x-p.x)**2+(z-p.z)**2
   if(distance<best&&walkable(p.x,p.z)){best=distance;walking.set(p.x,.68,p.z)}
  }
 }
 heading=Math.atan2(tx-walking.x,tz-walking.z);pitch=0
}
function connectTrail(a){
 const sample=paths[2][0]
 let closest=0
 for(let i=1;i<sample.length;i++)if(sample[i].distanceToSquared(a.p)<sample[closest].distanceToSquared(a.p))closest=i
 elapsed=Math.min(.995,closest/(sample.length-1))*135
 heading=0;pitch=-.05
}
function stand(){
 const saved=seated;seated=null;document.body.classList.remove('sitting')
 if(!saved)return
 applyPose(saved);if(mode===11){elapsed=saved.elapsed;heading-=trailYaw()}
 pad.hidden=mode===11;jumpButton.hidden=false;tipUntil=0
}
function resumeWalk(){
 const saved=walkBack
 if(!saved)return
 enter(saved.mode);applyPose(saved)
 if(mode===11){elapsed=saved.elapsed;heading-=trailYaw()}
 walkBack=null
}
function doNear({type,data}){
 if(type==='stand')return stand()
 if(type==='seat'){
  seated=walkPose();keys.clear();stick=[0,0];jumpTime=-1
  walking.copy(data.point);walking.y+=.786;heading=Math.atan2(data.dir.x,data.dir.z);pitch=-.08
  document.body.classList.add('sitting');pad.hidden=jumpButton.hidden=true
  return
 }
 walkBack=walkPose()
 if(type==='animal')return observe(data)
 if(data===11){view=11;enter(10);return}
 visit(data)
 if(data===5){move.eye.set(12,5.72,-6.3);move.dest.set(-22,1,8);cam.fov=61;cam.updateProjectionMatrix()}
 if(data===17)join()
}
const trails=exploration({$,paths,views,cam,visit,beasts,readers,benches,near:doNear,enter})
$('#gateStart').onclick=()=>{quit();view=1;enter(5)}
$('#returnWalk').onclick=resumeWalk
$('#getOff').onclick=()=>visit(4)
$('#swapRide').onclick=()=>$('#swapRide').setAttribute('aria-expanded',String(document.body.classList.toggle('swapping')))
function walkable(x,z){
if(outsidePark(x,z)||Math.abs(x)>49||Math.abs(z)>32)return false
if(paths.slice(1).some(([points,w])=>points.some(p=>(x-p.x)**2+(z-p.z)**2<(w*.51+.08)**2))&&!habitats.some(([a,b,w,h])=>((x-a)/(w*.51))**2+((z-b)/(h*.51))**2<1))return true
return !areas.some(([a,b,w,h])=>((x-a)/(w*.9))**2+((z-b)/(h*.9))**2<1)}
function follow(dt){
if(mode===12){
 const held=(a,b)=>Number(keys.has(a)||keys.has(b))
 const x=stick[0]+held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')
 const z=-stick[1]+held('KeyS','ArrowDown')-held('KeyW','ArrowUp')
 const norm=Math.max(1,Math.hypot(x,z))
 if(cam.aspect<.78)match.draw(-z/norm,x/norm);else match.draw(x/norm,z/norm);return
}
if(seated){cam.position.copy(walking);orbit.target.copy(walking).add(V(sin(heading),Math.tan(pitch),cos(heading)));cam.lookAt(orbit.target);return}
if(mode===10||mode===11){
 let a=heading
 if(mode===11){
 let u=Math.min(.999,elapsed/135),d=walk.getTangentAt(u)
 walking.copy(walk.getPointAt(u));walking.y+=.725+(reduceMotion.matches?0:.009*sin(t*10));walkingNow=true;stepPhase+=dt*1.84;a+=Math.atan2(d.x,d.z)
 if(u>=.999){quit();go(12);return}}
 cam.position.copy(walking);orbit.target.copy(walking).add(V(sin(a),Math.tan(pitch),cos(a)));cam.lookAt(orbit.target);return}
if(mode===5||mode===1){
const bx=walking.x,bz=walking.z
let f=stick[1]+keys.has('KeyW')-keys.has('KeyS'),s=stick[0]+keys.has('KeyD')-keys.has('KeyA'),step=Math.min(.32,dt*1.15)/Math.max(1,Math.hypot(f,s))
let x=walking.x+step*(sin(heading)*f-cos(heading)*s),z=walking.z+step*(cos(heading)*f+sin(heading)*s)
if(walkable(x,walking.z))walking.x=x
if(walkable(walking.x,z))walking.z=z
const stride=Math.hypot(walking.x-bx,walking.z-bz);walkingNow=stride>.0001
stepPhase+=stride*1.65
walking.y=height(walking.x,walking.z)+(mode===1?.455:.68)+(!reduceMotion.matches&&walkingNow?.012*sin(stepPhase*tau):0)
cam.position.copy(walking);orbit.target.copy(walking).add(V(sin(heading),Math.tan(pitch),cos(heading)));cam.lookAt(orbit.target);return}
if([6,7,9].includes(mode)){
let seat=mode===6?ship:mode===7?horses[0]:swings[0]
let eye=mode===6?V(0,-2.64,0):mode===7?V(0,1.25,0):V(0,-2.65,0)
let target=eye.clone().add(mode===6?V(5,-1,0):mode===7?V(0,-.65,-3):V(0,-.73,-3))
cam.position.copy(seat.localToWorld(eye));orbit.target.copy(seat.localToWorld(target));cam.lookAt(orbit.target);return}
if(mode<0||mode===4||mode===8)return
if(mode===3)showRun()
let c=[walk,walk,rail,loop][mode],u=mode===2?ride:mode===3?(runMeters/runLength)%1:Math.min(.999,elapsed/[70,105][mode])
let eye=c.getPointAt(u),to=c.getPointAt(mode===2||mode===3?(u+(mode===3?.014:.034))%1:Math.min(1,u+.029)),d=c.getTangentAt(u)
if(mode===0){eye.addScaledVector(d,-10);eye.y+=12;to.y+=1.6}
else if(mode===2){eye.y+=2.3;eye.addScaledVector(d,1.06);to.y+=1.53;to.addScaledVector(d,1.06)}
else if(mode===3){
 // Aim slightly down the path. Keep the horizon stable as stride frequency changes.
 const bounce=reduceMotion.matches?0:.008+.003*(1000/secondsPerKm)
 eye.y+=.58+bounce*sin(tau*steps)
 eye.addScaledVector(V(-d.z,0,d.x),.26+bounce*sin(pi*steps))
 to.y=eye.y-.21
 to.addScaledVector(V(-d.z,0,d.x),.26)
}else {eye.y+=.52;to.y=eye.y}
cam.position.copy(eye);cam.lookAt(to);orbit.target.copy(to)
if((mode===0&&elapsed>=70)||(mode===1&&elapsed>=105)){quit();go(12)}}
let photoDirty=true
orbit.addEventListener('change',()=>{photoDirty=true})
let beforePhoto=null,spotName=''
const freezePose=()=>[view,dateInfo().date,Math.floor(minutes),weather,dayChoice.value,cam.fov,...[...cam.position.toArray(),...orbit.target.toArray()].map(v=>+v.toFixed(5))]
const photoKit=postcard({$,notes,date:()=>dateInfo().date,pose:freezePose,caption:()=>spotName?spotName:observed?animalNames[observing]:mode>=0?tours[mode]:names[view],
 goSpot:index=>{
  const [s,m,v,eye,focus]=[
    [0,885,1,[-31,3,-9],[-21,1,-13]],
    [2,1035,11,[-29,4,19],[-21.7,.5,11.5]],
    [3,832,5,[3,7,6],[12,2.8,-7]],
    [2,1149,2,[-34,6.8,8],[-24,1.1,-5]]
  ][index]
  normalTime();manualTime()
  $('#visitDate').value=presetDate(dateInfo().date,s,index===3);$('#visitDate').onchange()
  weatherBtns[index===2?3:0].click()
  minutes=m;lighting();view=v;photoDirty=true;observed=null;focusTree.set(999,999);cam.position.fromArray(eye);orbit.target.fromArray(focus);cam.lookAt(orbit.target)
  cam.fov=44;cam.updateProjectionMatrix();$('#lens').value=44
  updateShow();choreography();fauna();zooSchedule();updateRides(0)
  const range=cam.position.distanceTo(orbit.target)
  cam.near=.072;cam.updateProjectionMatrix()
  scene.fog.near=8;scene.fog.far=range+125
  pond.update(0,season,weather);shore(t,season,weather,nightLights[3].visible,skyColor);climateFrame()
  spotName=['벚꽃길','연못 노을','겨울 정자','분수 야경'][index];notes.toast(spotName)
 }})
function exitPhoto(){
 if(!photo)return
 const b=beforePhoto
 photoKit.clear()
 photo=false;$('#photo').hidden=$('#cropGuide').hidden=$('#spotList').hidden=true
 document.body.classList.remove('capturing','clean')
 if(b.date!==chosen||b.weather!==weather||b.season!==season||b.minutes!==minutes){
  chosen=b.date;settingDate=true;seasons[b.season].click();settingDate=false;weatherBtns[b.weather].click()
  dayChoice.value=b.choice;minutes=b.minutes;setHours();lighting()
 }
 view=b.view;observed=b.observed;synced=b.sync;clockUI();setHours()
 cam.position.copy(b.eye);orbit.target.copy(b.target);cam.fov=b.fov;cam.lookAt(orbit.target);cam.updateProjectionMatrix()
 orbit.enabled=b.enabled;orbit.minDistance=b.min;orbit.maxPolarAngle=b.polar;orbit.enableDamping=b.damping
 if(b.move)b.move.start+=performance.now()-b.time
 move=b.move;sharedPose=b.shared
 prev=performance.now();runStamp=prev
 soundTrack();beforePhoto=null;spotName=''
}
$('#save').onclick=()=>{
 if(photo||mode===12)return
 $('#places').hidden=$('#markerLayer').hidden=true
 if(cam.view?.enabled)cam.clearViewOffset()
 normalTime();if(mode===3)tickRun()
 if(move&&move.start<performance.now()-1300){cam.position.copy(move.eye);orbit.target.copy(move.dest);cam.lookAt(move.dest);move=null}
 beforePhoto={time:performance.now(),observed,view,enabled:orbit.enabled,min:orbit.minDistance,polar:orbit.maxPolarAngle,damping:orbit.enableDamping,eye:cam.position.clone(),target:orbit.target.clone(),fov:cam.fov,move,date:chosen,season,weather,minutes,sync:synced,choice:dayChoice.value,shared:sharedPose}
 move=null;drag=null;keys.clear();stick=[0,0];photoDirty=true;photo=true;song.pause()
 orbit.enabled=true;orbit.minDistance=.1;orbit.maxPolarAngle=Math.PI-.01;orbit.enableDamping=false
 $('#panel').hidden=true;$('#photo').hidden=false;document.body.classList.add('capturing');$('#lens').value=cam.fov;photoKit.redraw()
}
$('#exitPhoto').onclick=exitPhoto
$('#clean').onclick=()=>{$('#spotList').hidden=true;document.body.classList.add('clean');notes.toast('화면을 누르면 조작 메뉴가 돌아와요',1500)}
$('#lens').oninput=e=>{photoDirty=true;cam.fov=+e.target.value;cam.updateProjectionMatrix()}
$('#shutter').onclick=()=>{
let src=r.domElement,out=document.createElement('canvas'),c=out.getContext('2d');out.width=src.width;out.height=src.height
let g=c.createLinearGradient(0,0,0,out.height);g.addColorStop(0,skyColor);g.addColorStop(1,'#'+scene.fog.color.getHexString())
let anchor=cam.position.clone(),target=orbit.target.clone(),side=V(1,0,0).applyQuaternion(cam.quaternion),up=V(0,1,0).applyQuaternion(cam.quaternion),strength=+$('#depth').value
let count=strength?(r.cpu||eco?5:13):1
let frame=document.createElement('canvas');frame.width=out.width;frame.height=out.height;let brush=frame.getContext('2d')
for(let j=0;j<count;j++){
let angle=j*2.4,offset=Math.sqrt(j/count)*strength*anchor.distanceTo(target)*.002
cam.position.copy(anchor).addScaledVector(side,offset*cos(angle)).addScaledVector(up,offset*sin(angle));cam.lookAt(target);r.render(scene,cam)
brush.fillStyle=g;brush.fillRect(0,0,out.width,out.height);brush.drawImage(src,0,0)
c.globalAlpha=1/(j+1);c.drawImage(frame,0,0)}
cam.position.copy(anchor);cam.lookAt(target);r.render(scene,cam)
c.globalAlpha=1;c.drawImage(wet,0,0,out.width,out.height)
photoKit.save(out)}
let prev=performance.now(),last=-1
const dayChoice=$('#rideDay'),rideInfo=$('#rideInfo'),rideState=$('#rideState')
// Keep the four seats in a stable order when hours, weather or the rider change.
const rideArt={
 2:'<path d="M5 23V12m8 11V6m8 17v-7m8 7v-8m8 8V9M2 23h38"/><path stroke="#c04f37" stroke-width="2.6" d="M2 17Q12-5 21 13T40 6"/><path fill="#ea8558" stroke="none" d="m21 6 6 6-3 3-6-6z"/>',
 6:'<path d="M10 23 21 3l11 20M21 3v17"/><path fill="#ea865f" stroke="#a64936" d="M4 11q13 9 33 4-17 17-33-4Z"/><path fill="#eab149" stroke="none" d="M22 3h10l-3 3 3 3H22Z"/>',
 7:'<path d="M21 2v20M9 10v12m24-12v12M5 23h32"/><path fill="#ef9760" stroke="#b9513b" d="M4 10 21 3l17 7z"/><path stroke="#b9513b" stroke-width="3" d="M15 16h10l2-3 2 1"/><path d="m15 16-2 3m11-3 2 3"/>',
 9:'<path d="M21 7v16m-5 0h10M11 8 5 18m11-10-4 13M31 8l6 10M26 8l4 13"/><path stroke="#377997" fill="#80bad0" d="M7 8Q21-3 35 8Z"/><path stroke="#ce5839" stroke-width="3" d="M3 18h4m3 3h4m14 0h4m3-3h4"/>'
}
const rideTiles=new Map()
for(const id of rides){
 const tile=document.createElement('button')
 tile.innerHTML='<svg aria-hidden="true" viewBox="0 0 42 26">'+rideArt[id]+'</svg><b>'+tours[id]+'</b><small></small>'
 tile.onclick=()=>{if(mode===id)visit(4);else enter(id);updateRides(0)}
 $('#rideChoices').append(tile)
 rideTiles.set(id,tile)
}
$('#rideStart').onclick=()=>{
 normalTime();manualTime();minutes=hours.start;lighting()
 if(paused)$('#pause').click()
 updateRides(0)
}
let calendarDay=-1,hours,lastRideStatus='',rideTime=0
const hhmm=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
function setHours(){
 calendarDay=Math.floor((Date.now()+32400000)/86400000)
 const date=dateInfo().weekday
 hours=schedule(date,dayChoice.value)
 dayChoice.options[0].textContent=(synced?'오늘':chosen?'선택일':'기준일')+(hours.holiday?' · 주말/공휴일':' · 평일')
 lastRideStatus=''
}
setHours()
dayChoice.onchange=()=>{manualTime();setHours()}
function updateRides(dt){
 if(calendarDay!==Math.floor((Date.now()+32400000)/86400000))setHours()
 const open=operates(hours,minutes,weather,7),outdoor=operates(hours,minutes,weather,2)
 if(!photo&&rides.includes(mode)&&!operates(hours,minutes,weather,mode)){quit();go(4)}
 const show=!photo&&((mode===-1&&view===4)||rides.includes(mode))
 if(rideInfo.hidden===show)rideInfo.hidden=!show
 const left=hours.end-minutes
 const label=!open?(minutes<hours.start?'개장 전':'운영 종료'):!outdoor?'일부 운행':left<=5?'곧 마감':'운행 중'
 const status=label+':'+(rides.includes(mode)?mode:-1)
 if(status!==lastRideStatus){
  lastRideStatus=status
  $('#rideStart').hidden=open
  $('#rideStart').textContent='개장 시각으로 이동 · '+hhmm(hours.start)
  rideState.textContent=label+'  '+hhmm(hours.start)+'–'+hhmm(hours.end)
  rideInfo.dataset.open=String(open)
  for(let [id,b] of rideButtons){
   let reason=!open?label:!operates(hours,minutes,weather,id)?'우천 휴무':''
   b.textContent=tours[id]+(reason?' · '+reason:'')
   b.classList.toggle('offRide',!!reason)
   const tile=rideTiles.get(id)
   tile.disabled=!!reason
   tile.setAttribute('aria-pressed',String(mode===id))
   tile.querySelector('small').textContent=reason||(mode===id?'내리기':'탑승')
  }
 }
 nightLights[1].visible=nightLights[2].visible=open&&nightLights[3].visible
 bulbs.color.set(open?0xffeda8:0x786957)
 const power=open?T.MathUtils.smoothstep(left,0,1):0
 if(open)rideTime+=dt*power
 rotor.rotation.y=rideTime*1.05
 swings.forEach(s=>s.rotation.z=power*(.44+.06*sin(rideTime)))
 merry.rotation.y=rideTime*.56
 horses.forEach((p,i)=>p.position.y=1.65+power*sin(rideTime*3+i)*.36)
 ship.rotation.z=outdoor?power*sin(rideTime*1.4)*.94:0
 queues.forEach((q,i)=>q.visible=open&&left>(i+1)*.25)
 // Bring the train back to the low straight section for closing.
 const station=.885
 if(!outdoor)ride=station
 else if(left<3)ride=(ride+((station-ride+1)%1)*Math.min(1,dt/(4*left)))%1
 else ride=(ride+dt/18)%1
 for(let p of cars)for(let passenger of p.children.slice(2))passenger.visible=outdoor
}
function frame(now){
 if(document.hidden){prev=now;requestAnimationFrame(frame);return}
 if(photo){
  prev=runStamp=now
  if(photoDirty){r.render(scene,cam);photoDirty=false}
  requestAnimationFrame(frame);return
 }
if(mode===3)tickRun()
const crowdSeconds=mode===3?runSeconds-lastCrowdTime:null
lastCrowdTime=runSeconds
const frameSeconds=Math.max(0,Math.min(.15,(now-prev)/1000))
tune(frameSeconds,now);walkingNow=false
let dt=frameSeconds*(paused?0:mode===3?1:speed);prev=now;t+=dt;if(!seated)elapsed+=dt;if(synced&&!paused)seoulTime();else if(mode!==12)minutes=(minutes+dt*(lap?12:.25))%1440
if(Math.floor(minutes)!==last){last=Math.floor(minutes);lighting()}
updateRides(dt)
const waves=departures(minutes,hours.end)
const signal=traffic(minutes,hours.holiday,weather,nightLights[3].visible,dt,lap,Math.max(...waves))
const stopCard=$('#stopCard')
const atStop=(view===16||view===13)&&mode===-1&&!photo
if(stopCard.hidden===atStop)stopCard.hidden=!atStop
if(atStop){
 const status=signal.phase<9?'차량 통행':signal.phase<12?'차량 정지 준비':signal.phase<19?'보행자 횡단 · '+Math.ceil(19-signal.phase)+'초':'신호 대기'
 const bus=view===13?'어린이대공원역':signal.dwell>0?(signal.dwell<2.25?'하차 중':'승차 중'):'정문 정류장'
 if(stopCard.dataset.state!==status+bus){
  stopCard.dataset.state=status+bus
  stopCard.firstElementChild.textContent=bus
  stopCard.lastElementChild.textContent=status
 }
}
const damp=streets({t,dt,crowdSeconds,minutes,holiday:hours.holiday,weather,end:hours.end,...signal,lap})
snowLoad=T.MathUtils.clamp(snowLoad+dt*(weather===3?.048:-.087),0,1)
const moisture=Math.round(damp*20)+100*Math.round(snowLoad*20)
if(scene.userData.wetKey!==moisture||scene.userData.surface!==weather+season*10){
 scene.userData.wetKey=moisture;scene.userData.surface=weather+season*10
 mat(path).color.set(season===3?0xc2cbc9:0xc8bbaa).lerp(new T.Color(0x776d63),damp).lerp(new T.Color(0xf6fafc),snowLoad*.94)
 mat(0x636767).color.set(weather===3?0xc7d3d6:0x636767).lerp(new T.Color(0x384557),damp)
}
cars.forEach((p,i)=>{p.visible=mode!==2;let u=(ride-i*.019+1)%1;p.position.copy(rail.getPointAt(u));p.lookAt(p.position.clone().add(rail.getTangentAt(u)))})
updateShow();nightLights[0].visible=sprayGroup.visible&&nightLights[3].visible;choreography()
flow();fauna();moments(t,minutes,season,weather,dt)
readers.forEach((o,i)=>{
 o.visible=day&&weather!==2&&weather!==3&&minutes>410&&(i+Math.floor(minutes/45))%4!==0
 o.children.at(-1).rotation.z=-.45+.093*sin(t*.91+i)
})
zooSchedule();if(mode!==12)match.watch(dt,day,weather);hints(view,mode,observed,weather===2||weather===3?"wet":day?"game":"dark");pond.update(dt,season,weather)
wind.value=t*(weather===2?3:1.48)
birds.forEach((b,i)=>{let a=t*.19+i*.076;b.visible=day&&weather!==2;b.position.set(26*sin(a)+i,8+sin(t+i)+i*.31,15*cos(a)+i);b.rotation.y=pi/2+a;b.children[1].rotation.z=sin(t*9+i)*.75;b.children[2].rotation.z=-b.children[1].rotation.z})
people.forEach(({p,c,start,rate,legs,side},i)=>{const family=i>=84&&i<90,school=i>=90
p.visible=minutes>315&&minutes<1320&&((day||i%4===0)&&(weather!==2||i%3===0))&&
 (school?!hours.holiday&&minutes>=570&&minutes<750&&weather!==2:family?minutes>=630&&minutes<1050&&weather!==2:minutes<480?i%5===0:minutes<600||minutes>1140?i%2===0:hours.holiday||i%3!==0);
const onCourse=mode===3&&c===loop
const jog=rate>.005&&!family&&!school
const mps=family?1.24:school?1.1:jog?2.6+(i%3)*.4:1.1+(i%5)*.1
const delta=crowdSeconds??dt
const walker=people[i]
walker.progress=((walker.progress??start)+delta*mps/(c.getLength()*metresPerUnit))%1
const sprint=family&&i%2===1?Math.max(0,-cos(t*.4+Math.floor(i/2)))*.67:0
orient(p,c,(walker.progress+sprint/c.getLength())%1)
let avoid=0
if((onFootMode(mode)||mode===3)&&Math.hypot(p.position.x-cam.position.x,p.position.z-cam.position.z)<2.35){
 const dx=cam.position.x-p.position.x,dz=cam.position.z-p.position.z
 const lane=dx*cos(p.rotation.y)-dz*sin(p.rotation.y)
 avoid=(lane>side?-1:1)*.59*Math.min(1,2.35-Math.hypot(dx,dz))
}
walker.avoid=(walker.avoid||0)+(avoid-(walker.avoid||0))*Math.min(1,dt*4)
p.translateX(T.MathUtils.clamp((onCourse?.3+side*.53:side)+walker.avoid,-.86,.86))
if(!legs.length||!p.visible)return
let stride=sin((walker.progress*c.getLength()+sprint)*metresPerUnit*pi/(jog?1.07:family&&i%2?.51:.71)+i)*.45
legs[0].rotation.x=stride;legs[1].rotation.x=-stride
p.position.y+=.024*Math.abs(stride)
for(let {arm,j} of p.userData.arms){
 const hand=family&&j===(i%2?-1:1)&&Math.cos(t*.4+Math.floor(i/2))>.08
 arm.rotation.x=hand?-.15:-j*stride*(jog?1.5:.8)
 arm.rotation.z=hand?j*(i%2?1.82:1.08):j*.12
}
if(jog)p.rotation.x=.115
})
woodland({season,weather,minutes,day,t,stepPhase,walkingNow,mode,steps,eco})
if(snow.visible){for(let i=0;i<pos.length;i+=3){pos[i]+=dt*sin(t+i)*.68;pos[i+1]-=dt*1.56;if(pos[i+1]<0)pos[i+1]=18}flakes.attributes.position.needsUpdate=true}
if(move){let f=T.MathUtils.smoothstep((now-move.start)/1300,0,1);cam.position.lerpVectors(move.from,move.eye,f);orbit.target.lerpVectors(move.old,move.dest,f);if(f===1)move=null}
if(orbit.enabled){
if(observed&&!move){let next=observed.p.position.clone();next.y+=.72;let delta=next.sub(orbit.target).multiplyScalar(.18);cam.position.add(delta);orbit.target.add(delta)}
orbit.update()}else {
 follow(dt)
 const lift=jumpOffset(paused?0:frameSeconds)
 cam.position.y+=lift;orbit.target.y+=lift
}
// Keep nearby visitors and their balloons out of the first-person camera.
if(mode===5||mode===11||mode===1||mode===3||mode===10){
 people.forEach(({p})=>{if(p.visible&&Math.hypot(p.position.x-cam.position.x,p.position.z-cam.position.z)<(p.userData.bulky?1.09:.72))p.visible=false})
}
if(observed&&!move&&observed.p.visible)focusTree.set(observed.p.position.x,observed.p.position.z)
else focusTree.set(999,999)
scene.userData.focusTree=focusTree
// Place the park in the remaining space above the mobile location sheet.
const sheet=!$('#places').hidden&&innerWidth<=700&&innerHeight>innerWidth&&mode===-1
const shift=sheet?Math.max(0,Math.round((innerHeight-$('#places').getBoundingClientRect().top-150)/2)):0
if(shift){
 if(!cam.view?.enabled||cam.view.offsetY!==shift||cam.view.width!==innerWidth||cam.view.height!==innerHeight)
  cam.setViewOffset(innerWidth,innerHeight,0,shift,innerWidth,innerHeight)
}else if(cam.view?.enabled)cam.clearViewOffset()
trails.update(now,view,mode,seated,walkBack,observed)
document.body.classList.toggle('observing',!!observed)
document.body.classList.toggle('quietScene',(onFootMode(mode)||mode===0||mode===10||rides.includes(mode))&&now>tipUntil)
let near=orbit.enabled?Math.max(.08,cam.position.distanceTo(orbit.target)*.016):.045;if(cam.near!==near){cam.near=near;cam.updateProjectionMatrix()}
$('#needle').style.transform='rotate('+orbit.getAzimuthalAngle()+'rad)'
let range=cam.position.distanceTo(orbit.target)
scene.fog.near=Math.max(8,range-[21,34,44,36,70][weather]);scene.fog.far=range+[130,102,83,89,45][weather]
shore(t,season,weather,nightLights[3].visible,skyColor)
r.render(scene,cam);climateFrame();requestAnimationFrame(frame)}
addEventListener('hashchange',()=>{if(decodeView(location.hash))location.reload()})
const shared=decodeView(location.hash)
if(shared){
 $('#panel').hidden=true;chosen=shared.date;$('#visitDate').value=chosen;$('#visitDate').onchange()
 weatherBtns[shared.weather].click();dayChoice.value=shared.choice;minutes=shared.minutes;setHours();lighting()
 visit(shared.view);move=null;sharedPose=true;orbit.minDistance=.1;orbit.maxPolarAngle=Math.PI-.01
 cam.fov=shared.fov;cam.position.fromArray(shared.pose);orbit.target.fromArray(shared.pose,3);cam.lookAt(orbit.target);cam.updateProjectionMatrix()
 $('#aspect').value=String(shared.aspect);$('#pause').click();notes.toast('공유받은 장면 · 재생을 누르면 시간이 흘러요')
}
if(location.hash==='#walk')enter(5)
if(location.hash==='#crosswalk'){quit();go(13,true)}
if(location.hash==='#sprint'){setPace(180);enter(3)}
if(['#football','#play'].includes(location.hash)){quit();go(17,true);if(location.hash==='#play')join()}
frame(performance.now())
