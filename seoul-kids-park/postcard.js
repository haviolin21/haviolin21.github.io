import {decodeView} from './keepsakes.js?v=26'
import {seasonDates} from './day.js?v=play1'
export function presetDate(date,season,show){
 const preset=new Date(date.slice(0,5)+seasonDates[season]+'T00:00Z')
 if(show&&preset.getUTCDay()===2)preset.setUTCDate(preset.getUTCDate()+1)
 return preset.toISOString().slice(0,10)
}
// Cropping uses the actual render target dimensions, including low-resolution devices.
export function rectangle(w,h,ratio){
 if(!ratio)return [0,0,w,h]
 let width=Math.min(w,Math.round(h*ratio)),height=Math.min(h,Math.round(w/ratio))
 return [Math.floor((w-width)/2),Math.floor((h-height)/2),width,height]
}
export function postcard({$,notes,date,pose,goSpot,caption}){
 const aspect=$('#aspect'),guide=$('#cropGuide'),spots=$('#spotList')
 const rect=(w,h)=>rectangle(w,h,+aspect.value)
 function redraw(){
  const [x,y,w,h]=rect(innerWidth,innerHeight)
  guide.hidden=!+aspect.value
  Object.assign(guide.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
 }
 aspect.onchange=redraw
 $('#spots').onclick=()=>spots.hidden=!spots.hidden
 Array.from(spots.querySelectorAll('button')).forEach((button,i)=>button.onclick=()=>{spots.hidden=true;goSpot(i)})
 $('#shareView').onclick=async()=>{
  const url=new URL(location.href);url.search=''
  url.hash='scene='+encodeURIComponent(JSON.stringify([...pose(),+aspect.value]))
  if(!decodeView(url.hash)){notes.toast('공원 안쪽으로 시점을 옮겨 주세요');return}
  try{await navigator.clipboard.writeText(url.href);notes.toast('지금 보는 장면의 링크를 복사했어요')}
  catch{
   notes.open('장면 링크')
   const el=notes.el('input','','shareText')
   el.value=url.href;el.readOnly=true;el.focus();el.select()
   notes.el('p','선택한 주소를 복사해 공유하세요.')
  }
 }
 let previousURL
 const preview=$('#lastShot')
 function clear(){
  preview.hidden=true
  preview.replaceChildren()
  if(previousURL)URL.revokeObjectURL(previousURL)
  previousURL=null
 }
 preview.onclick=()=>{
  if(!previousURL)return
  notes.open('촬영한 사진')
  const pic=notes.el('img','','shotImage')
  pic.alt='촬영한 공원 사진';pic.src=previousURL
  notes.el('p','저장이 안 되면 사진을 길게 누르거나 우클릭해 저장하세요.')
 }
 function save(full){
  const filename='서울어린이대공원_'+date()+'.png'
  const [x,y,w,h]=rect(full.width,full.height)
  const out=document.createElement('canvas');out.width=w;out.height=h
  const ctx=out.getContext('2d')
  ctx.drawImage(full,x,y,w,h,0,0,w,h)
  if($('#stamp').checked){
   const unit=Math.min(w,h)/25,shade=ctx.createLinearGradient(0,h-unit*5,0,h)
   shade.addColorStop(0,'transparent');shade.addColorStop(1,'#14261fbb')
   ctx.fillStyle=shade;ctx.fillRect(0,h-unit*5,w,unit*5)
   ctx.fillStyle='#fff';ctx.font='bold '+unit+'px serif';ctx.fillText(caption(),unit,h-unit*1.95,w-unit*2)
   ctx.font='500 '+unit*.67+'px sans-serif';ctx.fillText('서울어린이대공원   ·   '+date().replaceAll('-','.')+'   '+$('#time').textContent,unit,h-unit*.87,w-2*unit)
  }
  out.toBlob(blob=>{
   if(!blob){notes.toast('저장에 실패했어요. 배경 흐림을 줄여 다시 시도해 주세요.');return}
   const a=document.createElement('a')
   a.href=URL.createObjectURL(blob);a.download=filename
   document.body.append(a);a.click();a.remove()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   if(!document.body.classList.contains('capturing'))return
   clear();previousURL=URL.createObjectURL(blob)
   const thumb=new Image();thumb.alt='';thumb.src=previousURL
   preview.append(thumb,'촬영한 사진');preview.hidden=false
  })
 }
 return {save,redraw,clear}
}
