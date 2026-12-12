// Small illustrated trail signs use the same palette as the park.
const scenes=[
`<path fill="#bde0db" d="M0 0h84v60H0z"/><circle fill="#fff2b0" cx="55" cy="16" r="9"/>
<path fill="#78a982" d="M0 35Q19 11 41 31Q66 10 84 22V60H0"/>
<path fill="#a8c971" d="M0 30Q42 39 84 28V60H0"/>
<path fill="#fce3ba" d="M10 60Q18 48 47 45T44 32Q82 38 57 46T43 60"/>
<path fill="#477e51" d="M0 52q12-8 28-5L7 60H0M53 60q8-13 31-15v15"/>
<path stroke="#725539" stroke-width="3" fill="none" d="M16 43V14m0 16-8-8m8 3 9-8m47 24V16"/>
<g fill="#23634d"><circle cx="9" cy="13" r="15"/><circle cx="25" cy="12" r="10"/><circle cx="76" cy="14" r="14"/></g>
<g fill="#709b45"><circle cx="25" cy="5" r="11"/><circle cx="64" cy="10" r="9"/></g>
<path fill="#2d4e45" d="m36 40-4 11h3l4-7 3 7h3l-4-12"/>
<path fill="#d85a34" d="M35 32h6l3 10H33z"/><circle fill="#56372c" cx="38" cy="29" r="4"/><rect fill="#ffb54c" x="34" y="34" width="6" height="7" rx="2"/>`,
`<path fill="#ffdfab" d="M0 0h84v60H0z"/><circle cx="61" cy="15" r="11" fill="#fff3c4"/>
<path fill="#a5b271" d="M0 37q16-15 42-1 30-17 42-11v35H0"/>
<path fill="#62748a" d="M15 39Q9 21 26 16Q42 11 56 21L52 51H42l-1-10H28l-1 11H17Z"/>
<path fill="#92a7b5" d="M22 24Q40 7 55 21Q66 16 67 30L68 42Q78 47 76 35Q85 46 75 51Q62 57 60 36L50 38Q45 47 35 40Z"/>
<path fill="#516579" d="M53 23C45 10 31 17 37 31S56 44 53 23"/>
<path fill="#cc9993" d="M49 24C41 15 38 26 44 32S51 31 49 24"/>
<circle fill="#193f37" cx="60" cy="27" r="2.1"/><path fill="#fff8da" d="M58 34q2 8 9 5l-5-6Z"/>
<path fill="#65894c" d="M0 60V32Q7 34 10 50Q11 35 15 34L17 55Q40 55 47 60M84 60V39L77 57L62 50L67 60"/>`,
`<path fill="#55a6a3" d="M0 0h84v60H0z"/><path fill="#398784" d="M0 35Q25 54 49 27T84 32V60H0"/>
<g fill="none" stroke="#ace1ce" stroke-width="1.2"><ellipse cx="44" cy="29" rx="27" ry="14"/><ellipse cx="44" cy="29" rx="33" ry="19"/></g>
<g transform="rotate(-27 44 29)"><path fill="#f9ae56" d="M28 28 15 19l3 10-4 10Z M43 26l-4-11 12 8m-7 10-3 10 11-10"/>
<path fill="#fff9dc" d="M24 28Q49 12 61 23C74 35 46 41 24 28"/>
<path fill="#ec6536" d="M32 25Q35 22 40 22L42 33L34 32ZM51 20Q58 19 62 25Q58 31 53 28Z"/>
<circle cx="60" cy="29" r="1.6" fill="#22352c"/></g>
<path fill="#a2c65a" d="M18 9 29 6A13 10 0 1 0 28 13ZM69 51l15-5a16 11 0 1 0 0 9Z"/>
<path fill="#f9b7ca" d="M68 49q-8-1-9-8l6 2 3-7 3 7 7-3q-2 8-10 9"/>`
]
export function guide({$,enter,visit,observe,zooOpen,animalNames,tours,rideButtons,rides,openPace,join,clockToZoo,photo,lap,env}){
 const panel=$('#panel')
 panel.setAttribute('aria-label','공원 즐길 거리')
 panel.innerHTML='<div class="guideTop"><h2>어디부터 가볼까요?</h2><button aria-label="즐길 거리 닫기" class="dismiss">×</button></div><div id="picks"></div><button id="moreFun" aria-expanded="false" aria-controls="allFun">즐길 거리 더 보기</button><div id="allFun" hidden></div>'
 const all=$('#allFun'),more=$('#moreFun'),picks=$('#picks')
 function button(parent,name,fn){
  const b=document.createElement('button')
  b.type='button';b.textContent=name;b.onclick=fn;parent.append(b);return b
 }
 function heading(parent,text){
  let h=document.createElement('h3');h.textContent=text;parent.append(h)
 }
 function expand(on){
  panel.classList.toggle('expanded',on);all.hidden=!on;picks.hidden=on
  more.textContent=on?'추천으로 돌아가기':'즐길 거리 더 보기'
  more.setAttribute('aria-expanded',String(on))
  panel.querySelector('h2').textContent=on?'즐길 거리 전체':'어디부터 가볼까요?'
  panel.scrollTop=0
 }
 more.onclick=()=>expand(all.hidden)
 panel.querySelector('.dismiss').onclick=()=>{panel.hidden=true;$('#tour').focus()}
 const cards=[
  ['눈높이 산책','자동으로 걸어요. 끌어서 둘러보세요',()=>enter(11)],
  ['동물 관찰','동물을 누르면 가까이서 따라가요',()=>enter(8)],
  ['연못 물고기','물 위를 누르면 물고기가 흩어져요',()=>visit(11)]
 ]
 cards.forEach(([name,desc,fn],i)=>{
  let b=button(picks,name,fn)
  b.innerHTML='<svg aria-hidden="true" viewBox="0 0 84 60">'+scenes[i]+'</svg><span><b>'+name+'</b><em>'+desc+'</em><strong>'+['끌어 둘러보기','동물 따라가기','수면 누르기'][i]+'</strong></span>'
 })
 const modeFn=i=>()=>enter(i)
 function item(title,hint,fn){
  const b=button(all,title,fn)
  b.innerHTML='<b>'+title+'</b><em>'+hint+'</em>'
  return b
 }
 heading(all,'산책과 러닝')
 item('눈높이 산책','걸으면서 시선 돌리기',modeFn(11))
 item('자유 산책','원하는 길로 직접 이동',modeFn(5))
 item('아이의 시선','낮은 눈높이로 걷기',modeFn(1))
 item('하늘 산책','하늘에서 길 따라가기',modeFn(0))
 item('러닝','페이스를 정하고 달리기',openPace)
 item('축구장','5대5 관람하고 직접 뛰기',()=>visit(17))
 item('정문','정문에서 산책 시작',()=>visit(1))
 heading(all,'동물과 연못')
 item('동물 관찰','동물을 골라 따라가기',modeFn(8))
 item('동물 찾기','여섯 종류를 모두 찾기',modeFn(4))
 item('연못 물고기','수면을 눌러 파문 만들기',()=>visit(11))
 item('연못 나무다리','다리 위에서 오리 보기',modeFn(10))
 heading(all,'놀이기구 탑승')
 for(let i of rides)rideButtons.set(i,button(all,tours[i],modeFn(i)))
 heading(all,'공원의 하루')
 item('음악분수','공연과 음악 감상하기',()=>visit(2))
 item('정문 정류장','신호와 버스 승하차 보기',()=>visit(16))
 item('하루 타임랩스','공원 시계를 빠르게 돌리기',lap)
 item('날씨와 환경음','빗소리와 새소리 켜기',env)
 item('사진 모드','원하는 장면으로 저장',photo)
 const actions=$('#sceneActions')
 let last=''
 function update(view,mode,watching,match){
  let kind=view===17&&mode===-1?match:''
  if(mode===-1&&view===1)kind='gate'
  if(mode===-1&&view===4)kind='rides'
  if(mode===11||mode===5||mode===1||mode===0)kind='walk'
  if(view===3&&[-1,4,8].includes(mode))kind=!zooOpen()?'rest':mode===4?'hunt':watching?'follow':'zoo'
  const key=kind+':'+mode+':'+(watching?.type??'')
  if(key===last)return
  last=key
  const walking=kind==='walk'
  if(walking&&actions.classList.contains('walkModes')){
   for(const b of actions.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(Number(b.dataset.mode)===mode))
   return
  }
  actions.classList.toggle('walkModes',walking)
  actions.replaceChildren();actions.hidden=!kind
  function add(name,fn){return button(actions,name,fn)}
  function note(text){const s=document.createElement('span');s.textContent=text;actions.append(s)}
  if(kind==='wet')note('비나 눈이 그치면 경기를 시작해요')
  if(kind==='dark'){note('해가 지면 경기를 쉬어요');add('오전 10시로 이동',clockToZoo)}
  if(kind==='game'){note('5대5 미니 축구 · 60초');add('직접 뛰기 →',join)}
  if(kind==='gate'){note('정문에서 출발해 보세요');add('눈높이 산책',modeFn(11));add('자유 산책',modeFn(5))}
  if(kind==='rides')add('놀이기구 고르기',()=>{
   if(panel.hidden)$('#tour').click()
   expand(true)
   all.querySelectorAll('h3')[2].scrollIntoView({block:'start'})
  })
  if(walking){
   for(const i of [5,11,1,0]){
    const b=add(tours[i],()=>{if(b.getAttribute('aria-pressed')!=='true'){enter(i);update(view,i,null,match)}})
    b.dataset.mode=i
    b.setAttribute('aria-pressed',String(i===mode))
   }
   const end=add('✕',()=>{$('#tour').click();update(0,-1,null,match);$('#walkOpen').focus()})
   end.setAttribute('aria-label','산책 종료');end.title='산책 종료'
  }
  if(kind==='rest')add('오전 10시로 이동',clockToZoo)
  if(kind==='hunt')add('관찰 모드로 전환',modeFn(8))
  if(kind==='zoo'){
   if(mode===-1)note('동물을 눌러 따라가세요')
   add('코끼리 가까이 보기',()=>observe(0));add('동물 찾기',modeFn(4))
  }
  if(kind==='follow'){
   add('다른 동물 보기',modeFn(8));add('다음 동물 →',()=>observe((watching.type+1)%animalNames.length))
  }

 }
 function sync(){
  $('#tour').setAttribute('aria-expanded',String(!panel.hidden))
  if(panel.hidden)expand(false)
 }
 new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:['hidden']})
 panel.hidden=false;sync()
 return update
}
