import * as T from './three.js'
export const names=['전경','정문','음악분수','동물원','놀이동산','팔각당','식물원','위에서','서울상상나라','꿈마루','숲속의무대','생태연못','후문','어린이대공원역','아차산역','세종대학교','정문 정류장','축구장']
export function exploration({$,paths,views,cam,visit,beasts,readers,benches,near,enter}){
 const layer=$('#markerLayer'),pins=[],tip=$('#hoverName'),where=$('#where')
 const map=$('#miniMap'),ctx=map.getContext('2d'),toggle=$('#mapToggle'),card=$('#mapCard')
 const context=$('#nearby')
 let previous=null
 function hover(e,id){
  tip.hidden=id<0
  if(id<0)return
  tip.textContent=names[id]+' · 확대'
  tip.style.left=Math.max(76,Math.min(innerWidth-76,e.clientX))+'px'
  tip.style.top=Math.max(5,e.clientY-51)+'px'
 }
 const spots=[2,11,3,4,17,5,6,1,12,8,9,10,13,14,15,16]
 for(const i of spots){
  const b=document.createElement('button')
  b.textContent=names[i];b.onclick=()=>visit(i);layer.append(b);pins.push(b)
  const item=Array.from($('#places button')).find(el=>el.textContent===names[i])
  if(item){
   item.onmouseenter=item.onfocus=()=>{previous=i}
   item.onmouseleave=item.onblur=()=>{previous=null}
  }
 }
 function markers(){
  const boxes=[$('#places'),$('#controls'),$('#parkMenu'),$('nav'),$('aside')].map(el=>el.getBoundingClientRect())
  const focused=previous===null?-1:spots.indexOf(previous)
  for(const k of [...pins.keys()].sort((a,b)=>a===focused?-1:b===focused?1:0)){
   const i=spots[k],b=pins[k],v=new T.Vector3(...views[i].slice(0,3)).project(cam)
   const x=(v.x+1)*innerWidth/2,y=(1-v.y)*innerHeight/2
   const w=19+names[i].length*6.6
   const box={left:x-w,right:x+w,top:y-30,bottom:y+6}
   b.hidden=v.z>1||v.z< -1||box.top<0||box.bottom>innerHeight||box.left<2||box.right>innerWidth-2||
    boxes.some(r=>r.right>box.left&&r.left<box.right&&r.top<box.bottom&&r.bottom>box.top)
   if(!b.hidden){b.style.left=x+'px';b.style.top=y+'px';b.classList.toggle('lit',k===focused);boxes.push(box)}
  }
 }
 toggle.onclick=()=>{card.hidden=!card.hidden;toggle.setAttribute('aria-expanded',String(!card.hidden))}
 $('#mapClose').onclick=()=>toggle.click()
 function renderMap(){
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,560,340)
  ctx.translate(280,170);ctx.scale(5.15,5.05)
  for(const [pts,w] of paths.slice(1)){
   ctx.beginPath();for(const p of pts)ctx.lineTo(p.x,p.z)
   ctx.lineWidth=w*1.06;ctx.strokeStyle='#fff7db';ctx.stroke()
  }
  ctx.fillStyle='#6baaa6';ctx.beginPath();ctx.ellipse(-22,12,5,4,.42,0,Math.PI*2);ctx.fill()
  ctx.textAlign='center';ctx.font='bold 3.9px sans-serif';ctx.fillStyle='#234337'
  for(const i of [1,2,3,4,5,6,11,12,17]){
   const [x,,z]=views[i];ctx.fillText(names[i],Math.max(-47,Math.min(47,x)),z-(i===3?3:0))
  }
  const dir=cam.getWorldDirection(new T.Vector3())
  ctx.translate(cam.position.x,cam.position.z);ctx.rotate(Math.atan2(dir.x,-dir.z))
  ctx.fillStyle='#d34823';ctx.lineWidth=.61;ctx.strokeStyle='white';ctx.beginPath()
  ctx.moveTo(0,-3.1);ctx.lineTo(2.1,2);ctx.lineTo(0,1.3);ctx.lineTo(-2.1,2);ctx.closePath();ctx.fill();ctx.stroke()
 }
 let action
 context.onclick=()=>{if(action)near(action)}
 function proximity(seat){
  if(seat){context.hidden=false;context.textContent='일어나기';action={type:'stand'};return}
  let closest=1
  action=null
  const offer=(x,z,range,type,label,data)=>{
   const cost=Math.hypot(cam.position.x-x,cam.position.z-z)/range
   if(cost<closest){action={type,label,data};closest=cost}
  }
  for(const b of benches)offer(b.point.x,b.point.z,2.65,'seat','벤치에 앉기',b)
  for(const [i,r,l] of [[2,9,'음악분수 감상'],[11,9.6,'연못 다리에서 보기'],[4,14,'놀이기구 타기'],[17,10,'축구 경기 참여'],[5,6.8,'팔각당 전망 보기'],[6,6,'식물원 둘러보기']]){
   const [x,,z]=views[i];offer(x,z,r,'place',l,i)
  }
  for(const {p,type} of beasts){
   if(p.visible)offer(p.position.x,p.position.z,5.4,'animal','동물 관찰',type)
  }
  context.hidden=!action
  if(action&&context.textContent!==action.label)context.textContent=action.label
 }
 let last=0,lastId=''
 function update(now,view,mode,seated,back,observed){
  const onFoot=[1,5,11].includes(mode),riding=[2,6,7,9].includes(mode)
  const key=[mode,view,!!seated,!!back,!!observed].join()
  if(now-last<90&&key===lastId)return
  last=now;lastId=key
  const isMap=mode===-1&&![0,7].includes(view)
  const hideLayer=$('#places').hidden
  if(layer.hidden!==hideLayer)layer.hidden=hideLayer
  if(!layer.hidden)markers()
  where.hidden=!isMap||!hideLayer
  if(isMap&&where.textContent!==names[view])where.textContent=names[view]
  $('#trailTools').hidden=!onFoot
  $('#returnWalk').hidden=!back||onFoot||riding||mode===12||mode===3
  $('#rideBar').hidden=!riding
  $('#albumOpen').hidden=view!==3||![-1,4,8].includes(mode)
  if(onFoot){proximity(seated);if(!card.hidden)renderMap()}
  if(mode!==-1)tip.hidden=true
 }
 return {update,hover}
}
