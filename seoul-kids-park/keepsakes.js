// Keep personal progress on this device. All features also work without storage.
export function read(key,fallback){
 try{return JSON.parse(localStorage.getItem('scgp.'+key))??fallback}catch{return fallback}
}
export function write(key,value){
 try{localStorage.setItem('scgp.'+key,JSON.stringify(value))}catch{}
}
export function stopwatch(seconds){
 const n=Math.round(seconds)
 return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
}
// Use actual elapsed time at the split boundary, even if a frame spans a pace change.
export function splitTimes(before,after,seconds,pace){
 const result=[]
 for(let i=Math.floor(before/500)+1;i<=Math.floor(after/500);i++)result.push(seconds-(after-500*i)*pace/1000)
 return result
}
export function memories({$,animalNames,observe,enter,setPace,zooOpen}){
 const book=$('#journal'),body=$('#journalBody')
 let toastTimer
 function toast(text,ms=2800){
  const el=$('#toast')
  clearTimeout(toastTimer);el.textContent=text;el.hidden=false
  toastTimer=setTimeout(()=>el.hidden=true,ms)
 }
 function open(title){
  book.querySelector('h2').textContent=title;body.replaceChildren()
  if(!book.open)book.showModal()
  book.scrollTop=0
 }
 book.addEventListener('click',e=>{if(e.target!==book)return
  const b=book.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)book.close()
 })
 function el(tag,label,cls='',parent=body){
  const item=document.createElement(tag);item.textContent=label;item.className=cls
  parent.append(item);return item
 }
 const names=['🐘','🦓','🦁','🐒','🦭','🦙']
 const facts=['긴 코로 물을 마시고 큰 귀를 펄럭여 열을 식혀요.','줄무늬는 한 마리마다 조금씩 달라요.','한낮에는 그늘에서 오래 쉬는 모습을 볼 수 있어요.','나뭇가지 사이를 오가며 먹이를 찾아요.','앞지느러미로 힘차게 물을 밀어 헤엄쳐요.','무리 지어 지내며 풀을 먹고 되새김질해요.']
 const seen=new Set((Array.isArray(read('animals',[]))?read('animals',[]):[]).filter(i=>animalNames[i]))
 const album=$('#albumOpen')
 function count(){album.textContent='동물 도감  '+seen.size+' / 6'}
 function discover(i){
  if(seen.has(i))return
  seen.add(i);write('animals',[...seen]);count()
  toast(seen.size===6?'여섯 동물을 모두 만났어요':animalNames[i]+' 관찰 완료 · 도감 '+seen.size+'/6',1900)
 }
 count()
 album.onclick=()=>{
  open('동물 관찰 도감')
  el('p',zooOpen()?'직접 관찰한 동물 '+seen.size+' / 6  ·  보고 싶은 동물을 골라 보세요.':'동물들이 쉬고 있어요. 관람 시간은 10시부터 17시까지예요.')
  const grid=el('div','','species')
  animalNames.forEach((name,i)=>{
   const b=el('button','','',grid)
   el('span',names[i],'portrait',b).ariaHidden=true
   el('b',name+(seen.has(i)?' ✓':''),'',b)
   el('small',facts[i],'',b)
   b.disabled=!zooOpen();b.onclick=()=>{book.close();if(zooOpen())observe(i);else toast('동물들이 쉬고 있어요')}
  })
 }
 let splits=[]
 const mean=(s,m)=>m?Math.round(s*1000/m):0
 function reset(){splits=[]}
 function progress(before,meters,sec,pace){
  for(const at of splitTimes(before,meters,sec,pace)){
   const duration=at-(splits.at(-1)||0);splits.push(at)
   const n=splits.length
   toast(n%2?n+'바퀴 완주  ·  '+stopwatch(duration):(n/2)+'km 통과  ·  '+stopwatch(at)+'  /  이번 바퀴 '+stopwatch(duration),3600)
  }
  const avg=meters?'평균 '+stopwatch(mean(sec,meters))+' /km':'평균 –'
  if($('#average').textContent!==avg)$('#average').textContent=avg
 }
 function finish(meters,sec){
  const average=mean(sec,meters),last=read('lastRun',null)
  const pb=read('best500',null)
  const laps=splits.map((at,i)=>at-(splits[i-1]||0))
  const best=Math.min(...laps,pb||Infinity)
  open('러닝 기록')
  const stats=el('div','','summary')
  for(const [label,value] of [['거리',Math.floor(meters).toLocaleString('ko-KR')+' m'],['시간',stopwatch(sec)],['평균 /km',average?stopwatch(average):'–']]){
    const part=el('div',label,'',stats);el('b',value,'',part)
  }
  if(Number.isFinite(best)){
   if(best<pb||!pb){write('best500',best);el('p','500m 개인 최고 기록을 세웠어요!','best')}
   el('p','500m 최고 기록  '+stopwatch(best))
  }else el('p','500m를 완주하면 한 바퀴 최고 기록이 남아요.')
  if(last?.pace&&average){
   const diff=average-last.pace
   el('p','직전 러닝 '+last.m+'m · '+stopwatch(last.pace)+'/km'+(diff?'  ·  1km당 '+Math.abs(diff)+'초 '+(diff<0?'빨라졌어요':'느려졌어요'):'  ·  같은 페이스예요'))
  }
  if(meters>=1)write('lastRun',{m:Math.floor(meters),pace:average})
  if(laps.length){
   const row=el('div','','splits')
   laps.forEach((d,i)=>{const r=el('div',i+1+'바퀴  ·  '+(i+1)*500+'m','',row);el('b',stopwatch(d),'',r)})
  }
  el('button','다시 달리기','mainAction').onclick=()=>{book.close();if(average)setPace(5*Math.round(average/5));enter(3)}
  el('button','공원으로 돌아가기','secondary').onclick=()=>book.close()
 }
 return {toast,discover,reset,progress,finish,open,el}
}

export function decodeView(hash){
 if(!hash.startsWith('#scene='))return null
 try{
  const values=JSON.parse(decodeURIComponent(hash.slice(7)))
  if(!Array.isArray(values)||values.length!==13)return null
  const [view,date,minutes,weather,choice,fov,...pose]=values
  const valid=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max
  if(!valid(view,17)||!valid(weather,4)||!valid(minutes,1439)||!['auto','weekday','holiday'].includes(choice))return null
  if(!/^20\d\d-\d\d-\d\d$/.test(date)||new Date(date+'T00:00Z').toISOString().slice(0,10)!==date)return null
  if(!Number.isFinite(fov)||fov<10||fov>92||!pose.every(v=>Number.isFinite(v)&&Math.abs(v)<2200))return null
  const [x,y,z,tx,ty,tz,aspect]=pose
  if(y<0||Math.hypot(x-tx,y-ty,z-tz)<.1||![0,1,1.77778,.5625].includes(aspect))return null
  return {view,date,minutes,weather,choice,fov,pose,aspect}
 }catch{return null}
}
