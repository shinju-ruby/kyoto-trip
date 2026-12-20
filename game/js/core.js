'use strict';
// 核心：進度、聲音、對話出題、走路、地圖、御朱印帖、上課模式、主迴圈
const $=i=>document.getElementById(i),KEY='kyoto-walk-v1',CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const IN_APP=/\/game\/(index\.html)?$/.test(location.pathname); // 放進「京都行旅帖」時，路徑是 …/game/
/* 存檔（鍵值不要改；京都行旅帖首頁會讀 stamps 來同步印章）
   stamps:{站名代號:蓋章時間} words:[[日文,羅馬字,中文]] miss:{題目代號:答錯次數} daruma:[代號] met:{路人:1} me:角色造型（dress.js） */
const S0={stamps:{},words:[],miss:{},daruma:[],met:{},sound:true,sky:'auto',cls:false,me:null};
let S={...S0};try{S={...S0,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const SC={},Q={},ORDER=['kiyomizu','ninenzaka','toji','kitayama','nijo','kinkaku'];
const done=()=>ORDER.filter(k=>S.stamps[k]).length,shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const isNight=()=>{if(S.sky=='day')return false;if(S.sky=='night')return true;const h=new Date().getHours();return h>=18||h<6};

// ───── 聲音（全部用程式合成） ─────
let AC,BUS,mt=0,mi=2;
function audio(){if(AC||!(window.AudioContext||window.webkitAudioContext))return;AC=new(window.AudioContext||window.webkitAudioContext)();BUS=AC.createGain();BUS.gain.value=S.sound?1:0;BUS.connect(AC.destination)}
function tone(f,d=.3,v=.12,type='triangle',when=0,f2){if(!AC)return;const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(BUS);o.start(t);o.stop(t+d+.05)}
const koto=(f,v=.05,w=0)=>{tone(f,1.5,v,'triangle',w);tone(f*2,.7,v*.35,'sine',w);tone(f*3.01,.25,v*.2,'sine',w)};
const SFX={ok(){koto(587,.12);koto(784,.12,.1);koto(1175,.1,.2)},no(){tone(196,.3,.1,'sine');tone(185,.35,.08,'sine',.09)},tap(){tone(520,.06,.05,'sine')},step(){tone(110+Math.random()*30,.06,.035,'sine')},bell(){for(const[a,b]of[[98,.22],[196.6,.12],[271,.08],[392,.04]])tone(a,4.5,b,'sine')},chirp(){const f=2100+Math.random()*700;tone(f,.09,.03,'sine',0,f*1.25);tone(f*1.2,.08,.022,'sine',.08,f)},coin(){tone(1568,.12,.06,'square');tone(2093,.3,.05,'square',.07)},stamp(){tone(90,.2,.3,'sine');koto(392,.12,.25);koto(523,.12,.37);koto(587,.12,.49);koto(784,.14,.61)},drum(){tone(120,.18,.22,'sine',0,60)}};
const SCALE=[0,1,5,7,8,12,13,17,19];
function music(){if(!AC||!S.sound||busy)return;if(AC.currentTime>mt){mt=AC.currentTime+[.42,.42,.84,1.26,1.68][Math.random()*5|0];if(Math.random()<.82){mi=Math.max(0,Math.min(8,mi+[-2,-1,-1,1,1,2][Math.random()*6|0]));koto(293.66*Math.pow(2,SCALE[mi]/12),.028);if(Math.random()<.18)koto(146.8,.03)}}}
let VO=null;function voices(){if(!window.speechSynthesis)return;VO=speechSynthesis.getVoices().find(v=>/^ja/i.test(v.lang))||VO}voices();if(window.speechSynthesis)speechSynthesis.onvoiceschanged=voices;
function speak(ja,slow){if(!window.speechSynthesis||!S.sound&&!slow||!ja)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(ja.replace(/〇/g,''));u.lang='ja-JP';if(VO)u.voice=VO;u.rate=slow?.8:.92;speechSynthesis.speak(u)}catch{}}

// ───── 對話與出題 ─────
const QUIT={};let cine=null,busy=false,npc=null,kill=null,CLASS=false;
const wait=f=>new Promise((ok,no)=>{kill=()=>no(QUIT);f(ok)});
function learn(ja,ro,zh){if(!S.words.some(w=>w[0]==ja)){S.words.push([ja,ro,zh]);save()}}
function face(who,ja,ro,zh,hide){$('talk').hidden=false;$('who').textContent=who||'';$('line').textContent=ja||'';$('line').hidden=!ja;$('ro').textContent=ro||'';$('ro').hidden=!ro;$('zh').textContent=zh||'';$('zh').hidden=!(zh&&!ja);$('hear').hidden=!ja;$('tr').hidden=!(zh&&ja)||!!hide;$('talk').scrollTop=0;$('hear').onclick=()=>speak(ja,1);$('tr').onclick=()=>{$('zh').hidden=false;$('tr').hidden=true};
  if(ja)speak(ja);if(npc){npc.talk=1.4;npc.bow=0}}
const clearQ=()=>{$('q').textContent='';$('opts').innerHTML='';$('tiles').hidden=true;$('fb').hidden=true;$('next').hidden=true;$('next').disabled=false;$('reset').hidden=true};
const more=(t='繼續')=>wait(ok=>{const n=$('next');n.hidden=false;n.textContent=t;n.onclick=()=>{SFX.tap();ok()};n.focus({preventScroll:true})});
// say：對方說一句日文；note：中文旁白
async function say(ja,ro,zh,who){clearQ();face(who||npc?.name||'',ja,ro,zh);learn(ja,ro,zh);await more()}
async function note(zh,who='小狐 こん'){clearQ();face(who,'','',zh);await more()}
const two=t=>{const[a,b]=t.split('|');return b?`<b lang="ja">${a}</b><small>${b}</small>`:`<b>${a}</b>`};
async function ask(id){
  const q=typeof Q[id]=='function'?Q[id]():Q[id];clearQ();face(q.who||npc?.name||'小狐 こん',q.ja,q.ro,q.zh,q.hide);
  $('q').textContent=q.q;let bad=0;const wrong=w=>{SFX.no();$('fb').hidden=false;$('fb').className='no';$('fb').textContent=w;if(!bad++&&!CLASS){S.miss[id]=(S.miss[id]||0)+1;save()}if(npc)npc.no=1;$('fb').scrollIntoView({block:'nearest'})};
  await wait(ok=>{
    if(q.opts){$('opts').className=q.two?'two':'';const list=shuffle(q.opts);$('opts').innerHTML=list.map((o,i)=>`<button data-i="${i}">${two(o[0])}</button>`).join('');
      $('opts').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const o=list[b.dataset.i];if(o[1]===1){b.className='yes';for(const x of $('opts').children)x.disabled=true;if(q.sayOk!==0&&/\|/.test(o[0]))speak(o[0].split('|')[0]);ok()}else{b.disabled=true;b.className='bad';wrong(o[1])}}}
    else{$('tiles').hidden=false;$('opts').onclick=null;$('reset').hidden=false;const n=$('next');n.hidden=false;n.textContent='確認';const bank=shuffle([...q.tiles,...(q.extra||[])]);let pick=[];const draw=()=>{$('slot').innerHTML=pick.map(i=>`<button data-i="${i}">${two(bank[i])}</button>`).join('')||'<span>依順序點下面的卡片</span>';$('bank').innerHTML=bank.map((t,i)=>pick.includes(i)?'':`<button data-i="${i}">${two(t)}</button>`).join('');n.disabled=pick.length<1};draw();
      $('slot').onclick=e=>{const b=e.target.closest('button');if(b&&!n.disabled||b){pick=pick.filter(i=>i!=b.dataset.i);SFX.tap();draw()}};$('bank').onclick=e=>{const b=e.target.closest('button');if(b){pick.push(+b.dataset.i);SFX.tap();draw()}};$('reset').onclick=()=>{pick=[];draw()};
      n.onclick=()=>{if(pick.map(i=>bank[i]).join()==q.tiles.join()){$('reset').hidden=true;$('bank').innerHTML='';$('slot').onclick=null;speak(q.full||'');ok()}else wrong(pick.length!=q.tiles.length?`答案是 ${q.tiles.length} 張卡片，再排排看。`:q.hint)}}});
  SFX.ok();if(npc){npc.bow=1;npc.talk=1}$('fb').hidden=false;$('fb').className='ok';$('fb').textContent=q.why;$('tr').hidden=true;if(q.zh)$('zh').hidden=false;
  if(q.learn&&!CLASS)learn(...q.learn);if(!bad&&S.miss[id]&&!CLASS){delete S.miss[id];save()}
  await more(CLASS?'完成這題':'繼續');$('fb').scrollIntoView({block:'nearest'})}
// choose：不算對錯的選擇，回傳選了第幾個
async function choose(q,opts){clearQ();$('q').textContent=q;$('opts').className='';$('opts').innerHTML=opts.map((o,i)=>`<button data-i="${i}">${two(o[0])}</button>`).join('');
  const i=await wait(ok=>{$('opts').onclick=e=>{const b=e.target.closest('button');if(b)ok(+b.dataset.i)}});SFX.tap();const t=opts[i][0];if(/\|/.test(t))speak(t.split('|')[0]);return i}
/* talk：路人的對話。steps 的每一步：
   [日文,羅馬字,中文] 說一句日文；'中文' 用中文說；{q,o:[[選項,回答,1]]} 讓玩家回答，第三格是 1 表示不對，換一個再試 */
async function talk(p,steps){for(const s of steps){if(typeof s=='string')await note(s,p.name);else if(Array.isArray(s))await say(...s,p.name);
  else{let l=shuffle(s.o);for(;;){const o=l[await choose(s.q,l)];if(!o[2]){SFX.ok();p.bow=1;p.talk=1;await(Array.isArray(o[1])?say(...o[1],p.name):note(o[1],p.name));break}SFX.no();p.no=1;await note(o[1]);l=l.filter(x=>x!==o)}}}}
async function run(f,who){if(busy)return;busy=true;npc=who||null;me.path=null;let ok=false;if(npc){npc.yaw0??=npc.yaw;npc.yaw=Math.atan2(me.x-npc.x,me.z-npc.z)}hud();$('act').hidden=true;
  try{await f();ok=true}catch(e){if(e!==QUIT)throw e}finally{busy=false;cine=null;kill=null;$('talk').hidden=true;if(npc&&npc.yaw0!=null)npc.yaw=npc.yaw0;npc=null;if(window.speechSynthesis)speechSynthesis.cancel();hud()}return ok}

// ───── 場景 ─────
const RAY=new T.Raycaster();let W=null,CUR='',me={x:0,z:0,y:0,yaw:0,v:0,path:null},cam={yaw:0,p:.3,d:6.2,x:0,y:3,z:8,tx:0,ty:1,tz:0},ME,FOX,fx={x:0,z:0,y:0,yaw:0},snow,mini=null,started=false,spot=null;
function world(def){const B=new Batch(),w={def,step:0,npcs:[],spots:[],ticks:[],g:new T.Group(),B};
  w.npc=(id,name,o,x,z,yaw=0,y)=>{const p=person(o);p.id=id;p.name=name;p.x=x;p.z=z;p.yaw=yaw;p.y0=y??(def.h?def.h(x,z):0);p.g.position.set(x,p.y0,z);p.g.rotation.y=yaw;w.g.add(p.g);w.npcs.push(p);if(!o.ghost)B.blocks.push([x-.3,z-.3,x+.3,z+.3]);w[id]=p;return p};
  w.spot=(x,z,t,f,o={})=>{const s={x,z,r:1.7,t,f,...o};w.spots.push(s);return s};
  w.chat=(p,f,t)=>{const s=w.spot(0,0,t||'跟'+p.name.split(' ')[0]+'聊聊',()=>run(f,p),{r:2.1,chat:p});for(const k of['x','z'])Object.defineProperty(s,k,{get:()=>p[k]});return s};
  w.daruma=(id,x,z,y=0,s=1)=>{if(S.daruma.includes(id))return;const d=daruma();d.scale.setScalar(s);d.position.set(x,y,z);w.g.add(d);const sp=w.spot(x,z,'撿起達摩',()=>{S.daruma.push(id);save();SFX.coin();d.visible=false;sp.off=1;toast(`找到達摩了！（${S.daruma.length}／${DARUMAS}）`)},{r:1.5});w.ticks.push(t=>{d.rotation.y=Math.sin(t*1.5)*.5;d.rotation.z=Math.sin(t*3)*.09})};
  def.build(B,w);if(PEOPLE[CUR])PEOPLE[CUR](w);
  // 會走路的路人：玩家靠近就停下來，轉過來打招呼
  for(const p of w.npcs)if(p.path&&w.spots.some(s=>s.chat===p)){const f=p.path;p.path=(q,dt,t)=>{if(started&&p!==npc&&Math.hypot(q.x-me.x,q.z-me.z)<1.9){q.moving=0;q.yaw=Math.atan2(me.x-q.x,me.z-q.z)}else f(q,dt,t)}}
  w.blocks=B.blocks;w.solid=B.build();w.g.add(w.solid);return w}
function dispose(g){g.traverse(o=>{o.geometry&&!o.userData.keep&&o.geometry.dispose();if(o.userData.sign){o.material.map.dispose();o.material.dispose()}})}
function load(id,at,fresh=true){if(W){scene.remove(W.g);dispose(W.g)}mini=null;CUR=id;const d=SC[id];W=world(d);scene.add(W.g);setSky(typeof d.sky=='function'?d.sky():d.sky);if(!fresh)W.step=99;
  const s=at||d.start;me.x=s[0];me.z=s[1];me.yaw=Math.PI+(s[2]||0);me.path=null;me.v=0;me.y=H(me.x,me.z);cam.yaw=s[2]||0;cam.p=.3;fx.x=me.x-.9;fx.z=me.z+.4;fx.y=me.y;camera.userData.snap=1;R.shadowMap.needsUpdate=true;snow.visible=!!d.snow&&!CALM;hud()}
const H=(x,z)=>W&&W.def.h?W.def.h(x,z):0;
function hit(x,z){const r=.32;if(!W.def.walk.some(a=>x>=a[0]&&x<=a[2]&&z>=a[1]&&z<=a[3]))return true;return W.blocks.some(b=>x>b[0]-r&&x<b[2]+r&&z>b[1]-r&&z<b[3]+r)}
const task=()=>W&&W.def.tasks&&W.def.tasks[W.step];
async function doTask(){const t=task(),n=W.step,p=t.npc&&W[t.npc];if(await run(()=>t.run(W),p)&&task()===t){W.step=n+1;W.spots.forEach(s=>{if(s.task)s.off=1});if(t.then)t.then(W);if(W.step>=W.def.tasks.length)stampNow(CUR);hud()}}
function curSpot(){const l=[];const t=task();if(t&&!t.free){const p=t.npc&&W[t.npc];l.push({x:t.at?t.at[0]:p.x,z:t.at?t.at[1]:p.z,r:t.r||2.1,t:t.t,f:doTask,goal:1})}for(const s of W.spots)if(!s.off&&!(t&&s.chat&&s.chat===W[t.npc]))l.push(s);
  // 任務人物：還沒輪到時可以打招呼，做完後可以再聊一次
  (W.def.tasks||[]).forEach((k,i)=>{const p=k.npc&&W[k.npc];if(!p||i==W.step)return;const past=i<W.step;l.push({x:p.x,z:p.z,r:2.1,chat:p,t:past?'再聊一次':'打招呼',f:()=>run(past?()=>k.run(W):()=>talk(p,[['こんにちは。','konnichiwa','你好。'],`等一下再來找我吧。現在先去「${task().goal}」。`]),p)})});return l}

// ───── 畫面上的字 ─────
let tt;function toast(m){$('toast').textContent=m;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,2800)}
function hud(){if(!started)return;const t=task(),d=W.def;$('hud').hidden=busy;$('mini').hidden=busy;$('joy').hidden=busy||!touch;$('g1').textContent=t?t.goal:d.goal?d.goal():'自由散步';$('g2').textContent=t?`${d.name}　${W.step+1}／${d.tasks.length}　${t.tip||''}`:d.tip?d.tip():`${d.name}`;$('jump').hidden=!S.cls}
function panel(h){$('card').innerHTML=h;$('panel').hidden=false;keys={};const b=$('card').querySelector('.main,button');b&&b.focus({preventScroll:true});$('card').scrollTop=0}
const closeP=()=>{$('panel').hidden=true};
const STAMP={kiyomizu:['清水','<path d="M22 58h56M26 58V44h48v14M20 44h60l-9-13H29zM30 58v16M42 58v16M54 58v16M66 58v16M24 66h52"/>'],ninenzaka:['二年坂','<path d="M50 24c-8 0-11 7-9 13 2 5-1 7-4 11-9 11-3 28 13 28s22-17 13-28c-3-4-6-6-4-11 2-6-1-13-9-13zM40 45h20M50 24v-6"/>'],toji:['東寺','<path d="M50 14v10M36 32h28l-6-8H42zM33 45h34l-7-9H40zM30 58h40l-8-9H38zM27 72h46l-9-10H36zM36 72v7h28v-7"/>'],kitayama:['応援','<circle cx="57" cy="24" r="6"/><path d="M53 34l-9 16 12 8-5 18M44 50l-6 12-12 2M52 38l12 8 9-4M50 38l-13 2-5 9"/>'],nijo:['二条城','<path d="M24 60c8 8 26 9 36-2 6-7 4-15 13-19l9-3-9-5c-6-9-18-6-20 4-3 12-18 10-29 25zM68 34h1M44 66l-3 11M54 63l-1 13M32 56c8 0 16-3 21-9"/>'],kinkaku:['金閣','<path d="M50 16v9M34 36h32l-8-11H42zM38 36v9h24v-9M28 55h44l-9-10H37zM33 55v13h34V55M24 68h52M22 75c8 4 14-4 22 0s14-4 22 0 8 2 12 0"/>']};
const seal=(k,on)=>`<svg viewBox="0 0 100 100" class="seal ${on?'on':''}" aria-hidden="true"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="41"/><g>${STAMP[k][1]}</g></svg>`;
const day=t=>{const d=new Date(t);return`${d.getMonth()+1}/${d.getDate()}`};
function book(tab='stamp'){const open=k=>S.cls||S.stamps[k]||k==ORDER.find(x=>!S.stamps[x]);
  const T1=`<div class="book">${ORDER.map(k=>`<div>${seal(k,S.stamps[k])}<b>${SC[k].name}</b><small>${S.stamps[k]?day(S.stamps[k])+' 蓋章':k==ORDER.find(x=>!S.stamps[x])?'下一站':open(k)?'上課模式開放':'還沒到'}</small>${open(k)?`<button class="plain" data-go="${k}">${S.stamps[k]?'再走一次':'出發'}</button>`:''}</div>`).join('')}</div>`;
  const miss=Object.keys(S.miss).filter(k=>Q[k]);
  const T2=S.words.length?`<ul>${S.words.map((w,i)=>`<li><div><b lang="ja">${w[0]}</b><small>${w[1]}</small><span>${w[2]}</span></div><button class="plain" data-w="${i}">聽</button></li>`).join('')}</ul>`:'<p>跟路上的人說說話，學到的句子會收在這裡。</p>';
  const T3=miss.length?`<ul>${miss.map(k=>{const q=typeof Q[k]=='function'?Q[k]():Q[k];return`<li><div><b>${q.q}</b><small>${SC[q.s].name}</small></div><button class="plain" data-q="${k}">再答</button></li>`}).join('')}</ul>`:'<p>目前沒有要複習的題目。答錯的題目會自動收進來。</p>';
  panel(`<h2>御朱印帖</h2><p>印章 ${done()}／${ORDER.length}　達摩 ${S.daruma.length}／${DARUMAS}</p><nav>${[['stamp','印章'],['word','句子'],['miss','複習']].map(a=>`<button data-tab="${a[0]}" aria-pressed="${a[0]==tab}">${a[1]}</button>`).join('')}</nav>${{stamp:T1,word:T2,miss:T3}[tab]}<div class="row"><button class="main" data-a="close">回到散步</button></div>`)}
function menu(){panel(`<h2>選單</h2><div class="set"><span>聲音</span><button class="plain" data-a="snd">${S.sound?'開':'關'}</button><span>小鎮的天色</span><button class="plain" data-a="sky">${{auto:'跟著時間',day:'白天',night:'夜晚'}[S.sky]}</button></div>
  <label id="cls"><input type="checkbox" id="clsi" ${S.cls?'checked':''}><span><b>上課模式</b><br>打開全部站點，也能直接挑題帶大家練。挑題練習時答錯不會記錄。</span></label>
  <p class="how">${touch?'左下角搖桿走路，或點地面走過去。滑動畫面可以轉視角。':'WASD 或方向鍵走路，也可以點地面。拖曳或按 Q、R 轉視角，E 互動，M 看地圖。'}</p>
  <div class="row"><button class="plain" data-a="dress">換造型</button>${CUR!='town'?'<button class="plain" data-a="town">回到小鎮</button>':''}${IN_APP?'<a class="plain" href="../">回京都行旅帖</a>':''}<button class="main" data-a="close">回到散步</button></div>`)}
function picker(f='all'){const l=Object.keys(Q).map(k=>[k,typeof Q[k]=='function'?Q[k]():Q[k]]);
  panel(`<h2>選題練習</h2><p>點一題直接問全班，答錯不會記錄。</p><nav>${[['all','全部'],['日','日語會話'],['文','景點文化']].map(a=>`<button data-f="${a[0]}" aria-pressed="${a[0]==f}">${a[1]}</button>`).join('')}</nav>${['town',...ORDER].map(s=>{const r=l.filter(([,q])=>q.s==s&&(f=='all'||q.k==f));return r.length?`<h3>${SC[s].name}</h3><div class="pick">${r.map(([k,q])=>`<button data-q="${k}"><i>${q.k}</i>${q.q}${q.ja&&!q.hide?`<small lang="ja">${q.ja}</small>`:''}</button>`).join('')}</div>`:''}).join('')}<div class="row"><button class="main" data-a="close">回到散步</button></div>`)}
function stampNow(k){const first=!S.stamps[k];if(first){S.stamps[k]=Date.now();save()}SFX.stamp();const i=ORDER.indexOf(k),n=ORDER[i+1],all=done()==ORDER.length;
  setTimeout(()=>panel(`<div class="won">${seal(k,1)}<h2>${SC[k].name}</h2><p>${SC[k].bye}</p>${!n?`<p><b>${all?'六枚印章都蓋滿了，世界文化遺產這一天走完了！':'終點到了。還有印章沒蓋，可以從御朱印帖補走。'}</b></p>`:`<p class="next">下一站：${SC[k].ride}</p>`}</div><div class="row">${n?`<button class="main" data-go="${n}">前往${SC[n].name}</button>`:'<button class="main" data-a="town">回到小鎮</button>'}<button class="plain" data-a="book">看御朱印帖</button><button class="plain" data-a="close">再逛一下</button></div>`),CALM?100:700)}
async function quiz(id){closeP();if(busy)return;const back=CLASS;CLASS=S.cls;$('talk').classList.toggle('big',CLASS);await run(()=>ask(id));const c=CLASS;CLASS=back;$('talk').classList.remove('big');c?picker():book('miss')}
function go(k){closeP();fade(()=>load(k))}
function fade(f){if(CALM)return f();$('fade').className='on';setTimeout(()=>{f();$('fade').className=''},380)}
function clicks(){
  $('card').onclick=e=>{const b=e.target.closest('button');if(!b)return;SFX.tap();const d=b.dataset;if(d.go)return go(d.go);if(d.q)return quiz(d.q);if(d.tab)return book(d.tab);if(d.f)return picker(d.f);if(d.w)return speak(S.words[d.w][0],1);
    if(d.a=='close')closeP();if(d.a=='book')book();if(d.a=='dress')return dressUp();if(d.a=='town'){closeP();fade(()=>load('town',SC.town.back))}if(d.a=='snd'){S.sound=!S.sound;if(BUS)BUS.gain.value=S.sound?1:0;save();menu()}if(d.a=='sky'){S.sky={auto:'day',day:'night',night:'auto'}[S.sky];save();if(CUR=='town')setSky(SC.town.sky());menu()}};
  $('card').onchange=e=>{if(e.target.id=='clsi'){S.cls=e.target.checked;save();hud()}};$('panel').onclick=e=>{if(e.target==$('panel'))closeP()};
  $('bookb').onclick=()=>book();$('menub').onclick=menu;$('mini').onclick=bigMap;$('jump').onclick=()=>picker();$('quit').onclick=()=>kill&&kill();$('act').onclick=act;
  $('start').onclick=()=>{audio();$('title').hidden=true;started=true;$('rot').hidden=true;load('town');if(!S.me)return dressUp(true);koto(294,.1);koto(440,.1,.12);koto(587,.1,.24)}}
function act(){if(!$('panel').hidden)return;audio();if(mini)return mini.press();if(busy||!spot)return;SFX.tap();spot.f()}

// ───── 地圖 ─────
function drawMap(c,cx,cz,sc,rot,labels){const d=W.def,x=c.getContext('2d'),w=c.width,h=c.height;x.setTransform(1,0,0,1,0,0);x.fillStyle=NIGHT?'#34486a':'#bcc7a2';x.fillRect(0,0,w,h);x.translate(w/2,h/2);x.rotate(rot);x.scale(sc,sc);x.translate(-cx,-cz);
  if(d.water){x.fillStyle='#5f9dae';for(const r of d.water)x.fillRect(r[0],r[1],r[2]-r[0],r[3]-r[1])}
  x.fillStyle='#f3e7cf';for(const r of d.walk)x.fillRect(r[0],r[1],r[2]-r[0],r[3]-r[1]);x.fillStyle='#8a6f5a';for(const b of W.blocks)if(b[2]-b[0]>.7)x.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);
  const dot=(X,Z,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(X,Z,r/sc,0,7);x.fill()},k=w/156;
  for(const s of curSpot())if(s.chat||s.goal||s.door){let X=s.x,Z=s.z;if(!labels&&(s.goal||s.q)){const l=Math.hypot(X-cx,Z-cz),m=w/2/sc*.86;if(l>m){X=cx+(X-cx)*m/l;Z=cz+(Z-cz)*m/l}}dot(X,Z,(s.goal||s.q?6:3.4)*k,s.goal||s.q?'#c8402f':s.door?'#1f2a44':'#3f7a8c')}
  if(labels&&d.places){for(const[t,X,Z]of d.places){x.save();x.translate(X,Z);x.scale(1/sc,1/sc);x.font=`700 ${13*(devicePixelRatio>1?2:1)}px "Noto Sans TC",sans-serif`;x.textAlign='center';x.lineWidth=5;x.strokeStyle='#fffaf0';x.strokeText(t,0,0);x.fillStyle='#1f2a44';x.fillText(t,0,0);x.restore()}}
  x.save();x.translate(me.x,me.z);x.rotate(Math.PI-me.yaw);x.scale(k/sc,k/sc);x.fillStyle='#1f2a44';x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(0,-9);x.lineTo(7,7);x.lineTo(0,3.5);x.lineTo(-7,7);x.closePath();x.stroke();x.fill();x.restore()}
function bigMap(){const d=W.def,m=d.map;panel(`<h2>${d.name}</h2><p>紅點是現在要去的地方，藍綠色點可以聊天。</p><canvas id="area"></canvas><div class="row"><button class="main" data-a="close">回到散步</button></div>`);const c=$('area'),r=devicePixelRatio>1?2:1,w=c.clientWidth*r,h=Math.min(w*(m[3]-m[1])/(m[2]-m[0]),innerHeight*.56*r);c.width=w;c.height=h;c.style.height=h/r+'px';drawMap(c,(m[0]+m[2])/2,(m[1]+m[3])/2,Math.min(w/(m[2]-m[0]),h/(m[3]-m[1])),0,1)}

// ───── 操作 ─────
let keys={},touch=matchMedia('(pointer:coarse)').matches,joy=null,drag=null;
function input(){
  addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();if(!$('panel').hidden){if(k=='escape')closeP();return}if(busy){if(DR)return;if(k=='escape'&&kill)kill();const n='1234'.indexOf(k);if(n>=0&&$('opts').children[n])$('opts').children[n].click();return}if(!started)return;if(/^arrow| /.test(k))e.preventDefault();keys[k]=1;if(e.repeat)return;if(k=='e'||k==' '||k=='enter'&&document.activeElement.tagName!='BUTTON')act();if(k=='m')bigMap();if(k=='b')book()});
  addEventListener('keyup',e=>delete keys[e.key.toLowerCase()]);addEventListener('blur',()=>keys={});
  const c=$('c');c.addEventListener('pointerdown',e=>{if(!started||busy)return;c.setPointerCapture(e.pointerId);if(e.pointerType=='touch'&&!touch){touch=true;hud()}drag={id:e.pointerId,x:e.clientX,y:e.clientY,m:0}});
  c.addEventListener('pointermove',e=>{if(!drag||drag.id!=e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m+=Math.abs(dx)+Math.abs(dy);if(drag.m>8){cam.yaw-=dx*.0062;cam.p=Math.max(.06,Math.min(.95,cam.p+dy*.004))}drag.x=e.clientX;drag.y=e.clientY});
  const up=e=>{if(!drag||drag.id!=e.pointerId)return;if(drag.m<=8&&e.type=='pointerup')tapGo(e.clientX,e.clientY);drag=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  c.addEventListener('wheel',e=>{cam.d=Math.max(3.4,Math.min(10,cam.d+e.deltaY*.004))},{passive:true});
  const j=$('joy'),mv=e=>{const r=j.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2),l=Math.max(1,Math.hypot(x,y));joy=[x/l,y/l];j.firstElementChild.style.transform=`translate(${joy[0]*32}px,${joy[1]*32}px)`};
  j.addEventListener('pointerdown',e=>{j.setPointerCapture(e.pointerId);mv(e)});j.addEventListener('pointermove',e=>joy&&mv(e));for(const k of['pointerup','pointercancel'])j.addEventListener(k,()=>{joy=null;j.firstElementChild.style.transform=''})}
const ray=new T.Raycaster();
function tapGo(X,Y){ray.setFromCamera({x:X/innerWidth*2-1,y:-Y/innerHeight*2+1},camera);const o=ray.ray.origin,d=ray.ray.direction;if(d.y>-.02)return;let k=(me.y-o.y)/d.y;for(let i=0;i<4;i++)k=(H(o.x+d.x*k,o.z+d.z*k)-o.y)/d.y;if(k>60)return;me.path=[o.x+d.x*k,o.z+d.z*k,0]}

// ───── 主迴圈 ─────
let t0=0,now=0,stepT=0,MARK,RING,mapT=0;
function boot(){try{initGL($('c'))}catch(e){$('sub').textContent='這台裝置打不開 3D 畫面，請換一個瀏覽器或裝置試試。';$('start').hidden=true;return}
  setMe();FOX=fox();scene.add(FOX);dressInput();
  const b=new Batch();b.cyl(0,0,0,.26,0.001,.5,K.shu,{glow:1,seg:4});MARK=b.build();RING=new T.Mesh(new T.RingGeometry(.62,.78,32),new T.MeshBasicMaterial({color:K.shu,transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false}));RING.rotation.x=-Math.PI/2;scene.add(MARK,RING);
  const g=new T.BufferGeometry(),p=[];for(let i=0;i<260;i++)p.push(rnd(-18,18),rnd(0,12),rnd(-18,18));g.setAttribute('position',new T.Float32BufferAttribute(p,3));const sc=document.createElement('canvas');sc.width=sc.height=32;const sx=sc.getContext('2d');sx.fillStyle='#fff';sx.arc(16,16,14,0,7);sx.fill();snow=new T.Points(g,new T.PointsMaterial({size:.11,map:new T.CanvasTexture(sc),transparent:true,opacity:.9,depthWrite:false}));snow.frustumCulled=false;scene.add(snow);
  $('ctl').textContent=touch?'左下角搖桿走路，滑動畫面轉視角。':'WASD 或方向鍵走路，也可以點地面。拖曳轉視角，按 E 互動。';clicks();input();
  if(done()||S.words.length)$('start').textContent='繼續散步';
  const start=()=>{load('town');requestAnimationFrame(loop)};Promise.race([Promise.all([document.fonts.load('800 40px "Shippori Mincho"','京都清水寺二条城金閣東弘法市'),document.fonts.load('700 20px "Noto Sans TC"','京都')]),new Promise(r=>setTimeout(r,2500))]).then(start,start)}
const lerpA=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
let fc=0,slow=0,nf=0;
function loop(ts){requestAnimationFrame(loop);const ms=ts-t0,dt=Math.min(.05,ms/1000||0);t0=ts;
  // 影子每 3 格更新一次；連續太慢就降低解析度
  if(fc++%3==0)R.shadowMap.needsUpdate=true;if(ms<150){slow+=ms;if(++nf==50){const a=slow/50,p=Math.min(devicePixelRatio||1,PR);if(a>25&&p>.9){PR=Math.max(.85,p-.3);size()}slow=nf=0}}
  now+=dt;update(dt);R.render(scene,camera)}
function update(dt){
  const open=!$('panel').hidden;let mx=0,mz=0;
  if(started&&!busy&&!open&&!mini){if(keys.w||keys.arrowup)mz-=1;if(keys.s||keys.arrowdown)mz+=1;if(keys.a||keys.arrowleft)mx-=1;if(keys.d||keys.arrowright)mx+=1;if(joy){mx=joy[0];mz=joy[1]}if(keys.q)cam.yaw+=dt*1.9;if(keys.r)cam.yaw-=dt*1.9}
  let vx=0,vz=0;const L=Math.hypot(mx,mz);if(L>.12){me.path=null;const k=Math.min(1,L)/L,c=Math.cos(cam.yaw),s=Math.sin(cam.yaw);vx=(mx*c+mz*s)*k;vz=(-mx*s+mz*c)*k}
  else if(me.path&&!busy&&!open&&!mini){const dx=me.path[0]-me.x,dz=me.path[1]-me.z,l=Math.hypot(dx,dz);if(l<.15||me.path[2]>.5)me.path=null;else{vx=dx/l;vz=dz/l}}
  const sp=(W.def.speed||4.6)*dt;let ox=me.x,oz=me.z;if(vx||vz){if(!hit(me.x+vx*sp,me.z))me.x+=vx*sp;if(!hit(me.x,me.z+vz*sp))me.z+=vz*sp;me.yaw=lerpA(me.yaw,Math.atan2(vx,vz),Math.min(1,dt*12));if(!joy&&!keys.q&&!keys.r&&!drag&&L>.12)cam.yaw=lerpA(cam.yaw,me.yaw+Math.PI,dt*.35*Math.abs(mx))}
  const mv=Math.hypot(me.x-ox,me.z-oz);me.v=mv>sp*.15?1:0;if(me.path)me.path[2]=me.v?0:me.path[2]+dt;if(me.v&&(stepT-=dt)<0){stepT=.29;(W.def.stepSound||SFX.step)(me)}
  me.y+=(H(me.x,me.z)-me.y)*Math.min(1,dt*14);ME.g.position.set(me.x,me.y,me.z);ME.g.rotation.y=me.yaw;ME.tick(now,me.v);ME.g.visible=started&&!(busy&&npc);
  // 小狐狸跟在後面
  const fdx=me.x-fx.x,fdz=me.z-fx.z,fl=Math.hypot(fdx,fdz),fm=fl>1.25;if(fl>9){fx.x=me.x-.8;fx.z=me.z}else if(fm){const v=Math.min(1,dt*2.6);fx.x+=fdx*v*(1-1.1/fl);fx.z+=fdz*v*(1-1.1/fl);fx.yaw=lerpA(fx.yaw,Math.atan2(fdx,fdz),dt*9)}fx.y+=(H(fx.x,fx.z)-fx.y)*Math.min(1,dt*12);FOX.position.set(fx.x,fx.y+(fm?Math.abs(Math.sin(now*11))*.13:0),fx.z);FOX.rotation.y=fx.yaw;FOX.visible=started&&!(busy&&npc)&&!DR;
  for(const p of W.npcs){if(p===npc)p.moving=0;else if(p.path)p.path(p,dt,now);p.g.position.set(p.x,p.y0,p.z);p.g.rotation.y=p.cy=lerpA(p.cy??p.yaw,p.yaw,Math.min(1,dt*8));const far=Math.abs(p.x-cam.x)+Math.abs(p.z-cam.z)>(p.o.near?30:70);p.g.visible=!far&&!(busy&&npc&&p!==npc&&Math.hypot(p.x-cam.x,p.z-cam.z)<1.4);if(!far)p.tick(now,p.moving);if(p.no>0){p.no-=dt;p.head.rotation.y=Math.sin(p.no*18)*.28}else p.head.rotation.y=0}
  UNI.uT.value=now;for(const f of W.ticks)f(now,dt);if(mini&&mini.tick)mini.tick(dt);
  // 互動點
  if(started&&!busy){let best=null,bd=9;for(const s of curSpot()){const d=Math.hypot(s.x-me.x,s.z-me.z);if(d<s.r&&d-(s.goal?.8:0)<bd){bd=d-(s.goal?.8:0);best=s}}spot=best;const a=$('act'),txt=mini?mini.label:best&&best.t;a.hidden=!txt||open;if(txt&&a.textContent!=txt)a.textContent=txt}
  const g=started&&!busy&&!mini&&curSpot().find(s=>s.goal||s.q);MARK.visible=!!g;if(g){const y=H(g.x,g.z);MARK.position.set(g.x,y+(g.y||2.35)+Math.sin(now*3)*.12,g.z);MARK.rotation.y=now*1.6}RING.visible=!!(me.path||mini&&mini.ring);if(me.path)RING.position.set(me.path[0],H(me.path[0],me.path[1])+.05,me.path[1]);else if(RING.visible)RING.position.set(...mini.ring);RING.scale.setScalar(me.path?.5:1.1);
  // 鏡頭
  let px,py,pz,lx,ly,lz,k=Math.min(1,dt*6);const tall=innerHeight>innerWidth;
  if(!started){const d=W.def.title,a=now*.05;px=d[0]+Math.sin(a)*1.6;py=d[1];pz=d[2];lx=d[3]+Math.sin(a)*.8;ly=d[4];lz=d[5];if(tall)lx=d[6]}
  else if(cine){[px,py,pz,lx,ly,lz]=cine;k=Math.min(1,dt*2.2);if(CALM)k=1}
  else if(busy&&npc){const D=tall?1.6:1.5;if(npc.camFor!==npc.yaw){npc.camFor=npc.yaw;const ok=a=>[.7,1].every(q=>{const X=npc.x+Math.sin(a)*D*q,Z=npc.z+Math.cos(a)*D*q;return!W.blocks.some(b=>X>b[0]-.3&&X<b[2]+.3&&Z>b[1]-.3&&Z<b[3]+.3)});const hd=new T.Vector3(npc.x,npc.y0+1.38*(npc.o.s||1),npc.z),see=a=>[.13,-.13].every(e=>{RAY.set(new T.Vector3(hd.x+Math.cos(a)*e+Math.sin(a)*.2,hd.y,hd.z-Math.sin(a)*e+Math.cos(a)*.2),new T.Vector3(Math.sin(a),0,Math.cos(a)));RAY.far=D+.1;return!RAY.intersectObject(W.solid,true).length});npc.camA=[0,.35,-.35,.7,-.7,1.05,-1.05,1.35,-1.35].map(d=>npc.yaw+d).find(a=>ok(a)&&see(a))??npc.yaw}const a=npc.camA;px=npc.x+Math.sin(a)*D;pz=npc.z+Math.cos(a)*D;const hy=1.38*(npc.o.s||1);py=npc.y0+hy+.02;lx=npc.x;lz=npc.z;ly=npc.y0+hy-(tall?.44:.36);k=Math.min(1,dt*5)}
  else{const m=mini&&mini.cam,D=m?m[2]:cam.d*(tall?1.12:1),p=m?m[1]:cam.p,y=m?m[0]:cam.yaw;lx=me.x;lz=me.z;ly=me.y+1.15;let c=D;for(let i=1;i<=8;i++){const q=i/8*D,X=lx+Math.sin(y)*Math.cos(p)*q,Z=lz+Math.cos(y)*Math.cos(p)*q,Y=ly+Math.sin(p)*q;const r=W.def.room;if(Y<4.6&&W.blocks.some(b=>b[2]-b[0]>1.6&&b[3]-b[1]>1.6&&X>b[0]-.2&&X<b[2]+.2&&Z>b[1]-.2&&Z<b[3]+.2)||r&&(X<r[0]||X>r[2]||Z<r[1]||Z>r[3])){c=Math.max(1.6,q-D/8);break}}
    px=lx+Math.sin(y)*Math.cos(p)*c;pz=lz+Math.cos(y)*Math.cos(p)*c;py=Math.max(H(px,pz)+.4,ly+Math.sin(p)*c);if(W.def.ceil)py=Math.min(py,W.def.ceil);k=Math.min(1,dt*11);if(busy)k=Math.min(1,dt*6)}
  if(camera.userData.snap||CALM&&!started){k=1;camera.userData.snap=0}cam.x+=(px-cam.x)*k;cam.y+=(py-cam.y)*k;cam.z+=(pz-cam.z)*k;cam.tx+=(lx-cam.tx)*k;cam.ty+=(ly-cam.ty)*k;cam.tz+=(lz-cam.tz)*k;camera.position.set(cam.x,cam.y,cam.z);camera.lookAt(cam.tx,cam.ty,cam.tz);
  DOME.position.copy(camera.position);MIST.position.copy(camera.position);DISC.position.copy(camera.position).addScaledVector(DISC.userData.d,270);DISC.lookAt(camera.position);SUN.target.position.set(cam.tx,cam.ty,cam.tz);SUN.position.copy(SUN.target.position).addScaledVector(SUN.userData.d,50);
  if(snow.visible){const a=snow.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*(.7+i%5*.12);if(y<-1)y=11;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(now+i)*dt*.25)}a.needsUpdate=true;snow.position.set(cam.tx,cam.ty,cam.tz)}
  if(started&&!busy&&(mapT-=dt)<0){mapT=.08;const c=$('mini').firstElementChild,w=c.clientWidth*2;if(w){if(c.width!=w)c.width=c.height=w;drawMap(c,me.x,me.z,w/(W.def.mini||34),cam.yaw)}}
  music()}
