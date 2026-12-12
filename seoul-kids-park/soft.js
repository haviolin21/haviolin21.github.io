// CPU rasterizer for browsers with GPU acceleration switched off
import * as T from './three.js'
export function software(){
let canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),W,H,image,z,pixels,back,depth,key='',vp=new T.Matrix4,m=new T.Matrix4,mv=new T.Matrix4,co=new T.Color,normal=new T.Matrix3,light=new T.Vector3,level
let density=1.4
function size(w,h){
let k=Math.min(density,1550/w)
canvas.style.width=w+'px';canvas.style.height=h+'px';W=canvas.width=Math.round(w*k);H=canvas.height=Math.round(h*k)
image=ctx.createImageData(W,H);pixels=new Uint32Array(image.data.buffer);z=new Float32Array(W*H);back=pixels.slice();depth=z.slice();key=''}
let xyz=new Float32Array(150000)
function draw(g,model,color,lit){
let a=g.attributes.position.array,idx=g.index?.array,n=idx?idx.length:a.length/3,e=mv.multiplyMatrices(vp,model).elements
let low=W,high=0,up=H,bot=0
for(let i=0;i<a.length;i+=3){
let x=a[i],y=a[i+1],b=a[i+2],w=e[3]*x+e[7]*y+e[11]*b+e[15]
let X=xyz[i]=(1+(e[0]*x+e[4]*y+e[8]*b+e[12])/w)*W*.5,Y=xyz[i+1]=(1-(e[1]*x+e[5]*y+e[9]*b+e[13])/w)*H*.5
xyz[i+2]=1/w;if(w<=.08)continue
if(X<low)low=X;if(X>high)high=X;if(Y<up)up=Y;if(Y>bot)bot=Y}
if(low>=W||high<=0||up>=H||bot<=0)return
let R=color>>16,G=color>>8&255,B=color&255,L=normal.getNormalMatrix(model).elements
for(let j=0;j<n;j+=3){
let i=(idx?idx[j]:j)*3,k=(idx?idx[j+1]:j+1)*3,l=(idx?idx[j+2]:j+2)*3
let x=xyz[i],y=xyz[i+1],d=xyz[i+2],u=xyz[k]-x,v=xyz[k+1]-y,s=xyz[l]-x,t=xyz[l+1]-y,area=u*t-s*v
if(area>=-.01||d<=0||xyz[k+2]<=0||xyz[l+2]<=0)continue
let x0=Math.max(0,Math.ceil(x+Math.min(0,u,s))),x1=Math.min(W-1,Math.floor(x+Math.max(0,u,s))),y0=Math.max(0,Math.ceil(y+Math.min(0,v,t))),y1=Math.min(H-1,Math.floor(y+Math.max(0,v,t)))
if(x1<x0||y1<y0)continue
let ax=a[k]-a[i],ay=a[k+1]-a[i+1],az=a[k+2]-a[i+2],bx=a[l]-a[i],by=a[l+1]-a[i+1],bz=a[l+2]-a[i+2],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx
let A=nx*L[0]+ny*L[3]+nz*L[6],D=nx*L[1]+ny*L[4]+nz*L[7],F=nx*L[2]+ny*L[5]+nz*L[8],len=Math.sqrt(A*A+D*D+F*F)||1
let f=lit?1:level*(.71+.08*D/len+.32*Math.max(0,(light.x*A+light.y*D+light.z*F)/len))
let dr,dg,dbb,er,eg,eb
if(g.userData.pond){
let a=g.attributes.color.array
R=255*Math.sqrt(a[i]);G=255*Math.sqrt(a[i+1]);B=255*Math.sqrt(a[i+2])
dr=(255*Math.sqrt(a[k])-R)/area;dg=(255*Math.sqrt(a[k+1])-G)/area;dbb=(255*Math.sqrt(a[k+2])-B)/area
er=(255*Math.sqrt(a[l])-R)/area;eg=(255*Math.sqrt(a[l+1])-G)/area;eb=(255*Math.sqrt(a[l+2])-B)/area
}else if(g.attributes.color)f*=Math.sqrt(g.attributes.color.array[i]);let c=0xff000000|Math.min(255,B*f*1.035)<<16|Math.min(255,G*f)<<8|Math.min(255,R*f),da=(xyz[k+2]-d)/area,db=(xyz[l+2]-d)/area
for(let Y=y0;Y<=y1;Y++){
let alpha=t*(x0-x)-s*(Y-y),beta=u*(Y-y)-v*(x0-x),off=Y*W+x0
for(let X=x0;X<=x1;X++,off++,alpha+=t,beta-=v){
if(alpha>.0001||beta>.0001||alpha+beta<area-.0001)continue
let w=d+da*alpha+db*beta
if(w>z[off]){z[off]=w
if(g.userData.pond){
let r=(R+dr*alpha+er*beta)*f,gr=(G+dg*alpha+eg*beta)*f,b=(B+dbb*alpha+eb*beta)*f
pixels[off]=0xff000000|Math.min(255,b)<<16|Math.min(255,gr)<<8|Math.min(255,r)
}else pixels[off]=c}
}}}}
function trees(scene,camera){
let {forest,sprites,leaves}=scene.userData.forest
let v=new T.Vector3(),scale=H*camera.projectionMatrix.elements[5]*.5
const centerY=H*(1+camera.projectionMatrix.elements[9])*.5
let colors=leaves.map(l=>l.color.getHex())
for(let q of forest){
 const f=scene.userData.focusTree
 if(f&&f.x<100){
  const x=q.x-f.x,z=q.z-f.y,dx=camera.position.x-f.x,dz=camera.position.z-f.y
  const k=Math.max(0,(dx*x+dz*z)/Math.max(.01,dx*dx+dz*dz))
  if(k<.72&&Math.hypot(x-dx*k,z-dz*k)<2.25)continue
 }
v.set(q.x,q.y+q.h*.5,q.z).applyMatrix4(camera.matrixWorldInverse)
let d=-v.z;if(d<.2)continue
let w=q.w*scale/d,h=q.h*scale/d,X=W*.5+v.x*scale/d-w*.5,Y=centerY-v.y*scale/d-h*.5
if(X>W||Y>H||X+w<0||Y+h<0)continue
let src=sprites[q.tex].data,c=colors[q.species],R=(c>>16)*level/222,G=(c>>8&255)*level/222,B=(c&255)*level/222
let x0=Math.max(0,Math.ceil(X)),x1=Math.min(W,X+w),y0=Math.max(0,Math.ceil(Y)),y1=Math.min(H,Y+h)
for(let y=y0;y<y1;y++){
let row=Math.floor((y-Y)*384/h)*384
let depth=1/(d+(y-Y-h*.5)*camera.matrixWorld.elements[9]*d/scale)
for(let x=x0;x<x1;x++){
let off=y*W+x;if(z[off]>depth)continue
let k=(row+Math.floor((x-X)*384/w))*4
if(src[k+3]<102)continue
let f=src[k];pixels[off]=0xff000000|Math.min(255,B*f)<<16|Math.min(255,G*f)<<8|Math.min(255,R*f)
z[off]=depth}
}}}

function render(scene,camera){
scene.updateMatrixWorld();camera.updateMatrixWorld();vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
light.copy(scene.children.find(o=>o.isDirectionalLight).position).normalize();level=.35+scene.children.find(o=>o.isHemisphereLight).intensity*.36
let state=scene.userData.lightKey+'|'+scene.userData.wetKey+'|'+document.querySelector("#climate").textContent+vp.elements.map(a=>a.toFixed(6)).join()+'|'+document.querySelector('#seasons .active')?.textContent+Math.round(level*100)+Math.round(light.x*10)
function pass(fixed){
scene.traverseVisible(o=>{
if(!o.isMesh||o.material.map||!!o.userData.fixed!==fixed)return
if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);if(o.instanceColor)o.getColorAt(i,co);draw(o.geometry,m,(o.instanceColor?co:o.material.color).getHex(),o.material.isMeshBasicMaterial)}}
else draw(o.geometry,o.matrixWorld,o.material.color.getHex(),o.material.isMeshBasicMaterial)})}
if(state!==key){key=state;pixels.fill(0);z.fill(0);pass(true);trees(scene,camera)
for(let i=W*4;i<z.length-4*W;i++){if(!z[i])continue
let n=0,ref=z[i]+z[i]*z[i]*.52
for(let a=1;a<=4;a++){if(z[i-a]>ref)n++;if(z[i-a*W]>ref)n++;if(z[i+a]>ref)n++;if(z[i+a*W]>ref)n++}
if(n){let c=pixels[i],f=1-.024*n;pixels[i]=0xff000000|((c>>16&255)*f)<<16|((c>>8&255)*f)<<8|(c&255)*f}}
let fog=scene.fog,col=fog.color.getHex(),red=col>>16,green=(col>>8)&255,blue=col&255
for(let i=0;i<z.length;i++){
if(!z[i])continue
let f=(1/z[i]-fog.near)/(fog.far-fog.near)
if(f<=0)continue
f=Math.min(1,f);f=f*f*(3-2*f)
let rgb=pixels[i],b=1-f
pixels[i]=0xff000000|(((rgb>>16&255)*b+blue*f)<<16)|(((rgb>>8&255)*b+green*f)<<8)|((rgb&255)*b+red*f)}
back.set(pixels);depth.set(z)}else{pixels.set(back);z.set(depth)}
pass(false)
scene.traverseVisible(o=>{if(!o.isPoints)return
let a=o.geometry.attributes.position.array,v=new T.Vector3
for(let i=0;i<a.length;i+=3){v.fromArray(a,i).applyMatrix4(o.matrixWorld).applyMatrix4(camera.matrixWorldInverse);let d=-v.z;if(d<=0)continue;v.applyMatrix4(camera.projectionMatrix);let x=(v.x+1)*W/2|0,y=(1-v.y)*H/2|0,k=y*W+x;if(x>=0&&x<W&&1/d>z[k])pixels[k]=pixels[k+1]=pixels[k+W]=0xff000000|(o.material.color.getHex()>>16)|(o.material.color.getHex()&65280)|(o.material.color.getHex()&255)<<16}})
ctx.putImageData(image,0,0)
scene.traverseVisible(o=>{
if(o.isSprite){
let v=o.position.clone().applyMatrix4(camera.matrixWorldInverse),d=-v.z
if(d<.23)return
v.applyMatrix4(camera.projectionMatrix)
let x=(v.x+1)*W/2,y=(1-v.y)*H/2,w=H*o.scale.x*camera.projectionMatrix.elements[5]/(2*d)
if(x<0||x>=W||y<0||y>=H||z[(y|0)*W+(x|0)]>1/Math.max(.01,d-.23))return
ctx.globalCompositeOperation='lighter';ctx.drawImage(o.material.map.image,x-w/2,y-w/2,w,w);ctx.globalCompositeOperation='source-over';return
}
if(!o.material?.map||o.material.depthWrite===false)return
let v=new T.Vector3().setFromMatrixPosition(o.matrixWorld).applyMatrix4(camera.matrixWorldInverse),d=-v.z;v.applyMatrix4(camera.projectionMatrix)
let x=(v.x+1)*W/2,y=(1-v.y)*H/2;if(d<=0||z[(y|0)*W+(x|0)]>1/(d-.2))return
let w=H*o.geometry.parameters.width*camera.projectionMatrix.elements[5]/(2*d)
ctx.drawImage(o.material.map.image,x-w/2,y-w/10,w,w/5)})}

return {cpu:true,domElement:canvas,shadowMap:{},setSize:size,setPixelRatio(n){density=Math.min(1.4,n)},render}}
