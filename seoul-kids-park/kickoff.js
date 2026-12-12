// Simulation coordinates are in pitch-local units. Integrate in short steps
// so a shot cannot skip a keeper or a goal line on low frame-rate devices.
const {hypot,atan2,cos,sin,min,max,abs}=Math
const bound=(v,k)=>max(-k,min(k,v))
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const home=[[-4.36,0],[-2.34,-1.15],[-2.05,1.24],[-.78,-1.72],[-.3,.02]]
export function game(){
 const team=Array.from({length:10},(_,i)=>({i,side:i<5?1:-1,keeper:i%5===0}))
 const ball={x:0,z:0,vx:0,vz:0,y:0},score=[0,0]
 let level=1
 const stats={shots:0,passes:0,complete:0}
 let owner,user,receiver,hold,air,shot,closeShot,notice,ttl,freeze,remaining,serve,passer,started,tackleWait
 function say(s,time=1){notice=s;ttl=time}
 function take(p){
  if(receiver&&p.side===1&&passer?.side===1&&!passer.keeper&&p!==passer)stats.complete++
  owner=p;receiver=null;hold=0;shot=false;ball.vx=ball.vz=ball.y=0
  if(p.side===1&&!p.keeper)user=p
 }
 function reset(side){
  for(const p of team){
   const [x,z]=home[p.i%5]
   Object.assign(p,{x:(x-(side!==p.side?.85:0)*(!p.keeper))*p.side,z:(z+(side!==p.side&&p.i%5===4?.85:0))*p.side,angle:p.side*Math.PI/2,run:0,foot:0,kick:0})
  }
  user=team[4];take(team[side===1?4:9]);ball.x=ball.z=0;freeze=0;tackleWait=0
 }
 function start(){receiver=null;stats.shots=stats.passes=stats.complete=0;remaining=60;score.fill(0);reset(1);started=false;ttl=0}
 function nearest(side,skip){
  return team.filter(p=>p.side===side&&!p.keeper&&p!==skip).sort((a,b)=>dist(a,ball)-dist(b,ball))[0]
 }
 function kick(target,speed,pass=null){
  const a=atan2(target.x-ball.x,target.z-ball.z)
  passer=owner;if(passer.side===1&&!passer.keeper)stats[pass?'passes':'shots']++;passer.angle=a;passer.kick=.23
  ball.vx=sin(a)*speed;ball.vz=cos(a)*speed
  owner=null;receiver=pass;air=0;shot=!pass
  closeShot=shot&&passer.side===1&&ball.x>1.15
 }
 function act(kind,dx=0,dz=0){
  if(freeze>0||!remaining)return
  started=true
  if(owner!==user){
   if(kind==='pass'){user=nearest(1,user);say('선수 전환',.5)}
   else if(tackleWait<=0){
    tackleWait=.72
    if(!owner?.keeper&&dist(user,ball)<.77&&(!owner||hold>.32)){take(user);say('가로채기!',.65)}
    else say('공 가까이에서 타이밍을 맞춰 보세요',.65)
   }
   return
  }
  if(kind==='shoot'){
   const z=abs(dz)>.25?Math.sign(dz)*.59:team[5].z>=0?-.55:.55
   kick({x:4.9,z},8.2);say('슛!',.45)
  }else{
   const rank=p=>((p.x-user.x)*(dx||(!dz?1:0))+(p.z-user.z)*dz)/max(.1,dist(user,p))-.065*dist(user,p)
   const to=team.slice(1,5).filter(p=>p!==user).sort((a,b)=>rank(b)-rank(a))[0]
   kick(to,6.3,to);say('패스',.45)
  }
 }
 function step(h,dx,dz){
  if(!remaining)return
  if(dx||dz)started=true
  if(!started)return
  ttl-=h;tackleWait-=h
  if(freeze>0){freeze-=h;if(freeze<=0)reset(serve);return}
  remaining=max(0,remaining-h)
  hold+=h
  const chase=nearest(owner?-owner.side:-1,owner?.side===-1&&dist(user,ball)>.49?user:null)
  const loose=owner?null:nearest(1,user)
  for(const p of team){
   const s=p.side,[x,z]=home[p.i%5]
   let tx=x*s+ball.x*.46,tz=z*s+ball.z*.28+.31*sin(remaining*1.67+p.i),speed=1.24
   if(p.keeper){
    tx=x*s;tz=bound(ball.z*.46,.57)
    // On closer shots the blue keeper reacts later. The home keeper still
    // reacts immediately, and passing or claiming a loose ball is unchanged.
    const defending=shot&&ball.vx*s<0
    const guest=defending&&s<0&&closeShot
    if(defending&&s<0&&air<(guest?[.24,.12,.06]:[.17,.06,0])[level])tz=p.z
    else if(defending&&abs(ball.x-p.x)<1.75)tz=bound(ball.z+(p.x-ball.x)*ball.vz/ball.vx,.6)
    speed=s<0?(guest?[.58,.82,1.12]:[.74,.99,1.23])[level]:.99
   }else if(p===user){
    tx=p.x+dx;tz=p.z+dz;speed=2.65
   }else if(p===receiver){
    tx=p.x;tz=p.z
   }else if(p===owner){
    tx=4.6*s;tz=.46*sin(remaining*2);speed=[1.34,1.68,1.88][level]
   }else if(p===chase||p===loose){
    tx=ball.x;tz=ball.z;speed=s<0?[1.23,1.62,1.96][level]:1.49
   }
   const vx=tx-p.x,vz=tz-p.z,d=hypot(vx,vz),amount=min(speed*h,d)
   if(d>.012){p.x+=amount*vx/d;p.z+=amount*vz/d}
   if(!p.keeper)for(const q of team){
    if(p===q)continue
    const sep=dist(p,q)
    if(sep>0&&sep<.37){p.x+=(p.x-q.x)*(.37-sep)*.5/sep;p.z+=(p.z-q.z)*(.37-sep)*.5/sep}
   }
   p.x=bound(p.x,4.49);p.z=bound(p.z,2.41)
   const a=d>.055&&!p.keeper?atan2(vx,vz):p===owner?s*Math.PI/2:atan2(ball.x-p.x,ball.z-p.z)
   p.angle+=atan2(sin(a-p.angle),cos(a-p.angle))*min(1,16*h)
   p.foot+=amount*6;p.run=min(1,amount/(1.55*h));p.kick=max(0,p.kick-h)
  }
  if(owner){
   const p=owner
   ball.x=bound(p.x+.254*sin(p.angle),4.69);ball.z=bound(p.z+.254*cos(p.angle),2.6)
   if(p.side<0&&p.i===9&&hold>.24&&hold<.31&&abs(p.x)<.87&&abs(p.z)<.56){
    kick(team[sin(remaining)>0?7:6],6.1,team[sin(remaining)>0?7:6])
   }else if(p.keeper&&hold>.68){
    const to=team.filter(q=>q.side===p.side&&!q.keeper).sort((a,b)=>outlet(b)-outlet(a))[0]
    function outlet(q){return q.x*p.side+(q===user?.67:0)}
    kick(to,6.7,to)
   }else if(!p.keeper&&hold>.58&&dist(chase,ball)<.32){
    take(chase);say(chase.side===1?'가로채기!':'상대 공 · 가까이서 뺏기',.8)
   }else if(p.side<0&&!p.keeper&&hold>.56){
    if(p.x< -1.56)kick({x:-4.96,z:.63*(team[0].z>=0?-1:1)+.12*sin(remaining*3)},7.35)
    else if(hold>.99&&p.x>1){
     const to=team.slice(6).filter(q=>q!==p).sort((a,b)=>a.x-b.x)[0]
     kick(to,5.4,to)
    }
   }
   return
  }
  air+=h
  ball.x+=ball.vx*h;ball.z+=ball.vz*h
  ball.y=(shot?.24:.1)*abs(sin(air*5))*max(0,1-air/1.5)
  if(passer.keeper&&receiver)ball.y=.83*sin(Math.PI*min(1,air*6.7/max(.1,dist(passer,receiver))))
  const hit=team.filter(p=>{
   if(p===passer&&air<=.34)return false
   if(passer.keeper&&p!==receiver&&(air<=.14||ball.y>=.18))return false
   const reach=p.keeper ? (p.side<0&&shot&&ball.vx>0 ? (closeShot?[.27,.33,.355]:[.31,.37,.395])[level] : .37) : p===receiver ? .39 : shot ? .175 : .235
   return dist(p,ball)<reach
  }).sort((a,b)=>dist(a,ball)-dist(b,ball))[0]
  if(hit){if(hit.keeper)say('골키퍼 선방!',.75);take(hit);return}
  if(abs(ball.x)>4.75){
   if(abs(ball.z)<.71){
    const red=ball.x>0
    score[red?0:1]++;serve=red?-1:1;freeze=1.45
    say(red?'골!  ·  빨강 팀':'골!  ·  파랑 팀',1.42)
    return
   }
   ball.vx*=-.66;ball.x=bound(ball.x,4.73)
  }
  if(abs(ball.z)>2.63){ball.vz*=-.72;ball.z=bound(ball.z,2.62)}
  if(air>1.7){shot=false;receiver=null;ball.vx*=1-h*1.6;ball.vz*=1-h*1.6}
 }
 start()
 return {team,ball,score,start,act,stats,
  setLevel(n){if(!started&&[0,1,2].includes(n))level=n},
  get level(){return level},
  get celebrating(){return freeze>0? -serve:0},get user(){return user},get hasBall(){return owner===user},get remaining(){return remaining},get started(){return started},
  get text(){return !started?'움직이면 시작 · 오른쪽 골대로 공격 →':ttl>0?notice:owner===user?'내 공 · 오른쪽 골대로 공격 →':owner?'수비 · 공 가까이에서 뺏기':'공을 따라가세요'},
  update(dt,x,z){while(dt>0){const h=min(dt,1/90);step(h,x,z);dt-=h}}
 }
}

export function controls({squad,players,ball,shadow,ring,C,leave}){
 const sim=game(),$=s=>document.querySelector(s)
 const hud=$('#kickoff'),marker=ring(0xffed53,0,.044,0,.31,.034,players)
 const arrow=C(0xffec34,0,1,0,.235,.239,players);arrow.rotation.z=Math.PI
 let isPortrait=false
 const difficulty=$('#difficulty')
 const choices=Array.from(difficulty.children)
 choices.forEach((b,i)=>b.onclick=()=>{
  sim.setLevel(i);choices.forEach((el,j)=>el.setAttribute('aria-pressed',String(j===sim.level)))
 })
 let active=false,frozen=false,direction=[0,0],last=0
 const set=(id,s)=>{const el=$(id);if(el.textContent!==s)el.textContent=s}
 function refresh(){
  const end=!sim.remaining
  set('#redGoals',String(sim.score[0]));set('#blueGoals',String(sim.score[1]))
  const n=Math.ceil(sim.remaining)
  set('#matchTime',n===60?'1:00':'0:'+String(n).padStart(2,'0'))
  set('#playHint',isPortrait?sim.text.replace('오른쪽','위쪽').replace('→','↑'):sim.text)
  difficulty.hidden=sim.started||frozen||end
  set('#shortPass',sim.hasBall?'패스':'선수 전환');set('#strike',sim.hasBall?'슛':'뺏기')
  $('#matchOverlay').hidden=!end&&!frozen
  $('#matchPause').hidden=end||frozen
  if(end||frozen){
   const [a,b]=sim.score
   set('#gameTitle',end?(a===b?'무승부':a>b?'빨강 팀 승리!':'파랑 팀 승리!'):'잠시 쉬는 중')
   set('#gameResult',a+'  :  '+b)
   set('#gameStats','슈팅 '+sim.stats.shots+'  ·  득점 '+a+'  ·  패스 성공 '+sim.stats.complete+'/'+sim.stats.passes)
   set('#again',end?'다시 뛰기':'계속 뛰기')
  }
 }
 function pause(){frozen=!frozen;last=performance.now();refresh()}
 function action(k){if(active&&!frozen){sim.act(k,...direction);refresh()}}
 $('#shortPass').onclick=()=>action('pass')
 $('#strike').onclick=()=>action('shoot')
 $('#matchPause').onclick=pause
 $('#again').onclick=()=>{if(!sim.remaining)sim.start();frozen=false;last=performance.now();refresh()}
 $('#watch').onclick=leave
 window.addEventListener('blur',()=>{if(active&&sim.started&&!frozen&&sim.remaining)pause()})
 function stop(){
  ball.scale.setScalar(1);active=false;marker.visible=arrow.visible=false;hud.hidden=true;document.body.classList.remove('playing')
 }
 stop()
 return {stop,portrait(on){isPortrait=on;ball.scale.setScalar(on?1.49:1.12);marker.scale.setScalar(on?1.21:1)},start(){
  sim.start();players.visible=true;active=true;frozen=false;direction=[0,0];last=performance.now()
  document.body.classList.add('playing');marker.visible=arrow.visible=true;hud.hidden=false;refresh()
 },key(e){
  if(!active)return
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyJ','KeyK','KeyP'].includes(e.code))e.preventDefault()
  if(e.repeat)return
  if(e.code==='KeyP'&&sim.remaining)pause()
  if(e.code==='KeyJ')action('pass')
  if(e.code==='KeyK'||e.code==='Space')action('shoot')
 },draw(x,z){
  const now=performance.now(),dt=min(1,(now-last)/1000)
  last=now;direction=[x,z]
  if(!frozen)sim.update(dt,x,z)
  refresh()
  const u=sim.user
  marker.position.set(u.x,.045,u.z);arrow.position.set(u.x,.991,u.z)
  const b=sim.ball
  ball.position.set(b.x,.112+b.y,b.z);shadow.position.set(b.x,.028,b.z)
  if(!frozen&&sim.remaining&&sim.started)ball.rotation.z-=dt*(b.vx*6+u.run*7)
  for(const {i,x,z,angle,foot,run,kick} of sim.team){
   const {p,limbs,body}=squad[i],stride=sin(foot)*run*.64
   const goal=sim.team[i].side===sim.celebrating
   p.position.set(x,0,z);p.rotation.y=angle;body.position.y=.037*abs(stride)+(goal?.24*abs(sin(foot+i+now*.01)):0)
   for(const {hip,knee,arm,side} of limbs){
    hip.rotation.x=side*stride-(side===1?kick*4:0)
    knee.rotation.x=max(0,side*stride)*.8;arm.rotation.x=goal?-2.61:-side*stride*.87-.22
   }
  }
 }}
}
