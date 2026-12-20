'use strict';
// 小鎮：京都車站 → 大街 → 鴨川。四個主題各有一個入口，做好的只有「世界文化遺產」
// 題目：s 站名代號、k 日＝日語會話／文＝景點文化、opts [選項,1 或 錯誤說明]、tiles 排順序、why 答對說明、learn 收進句子本
const DARUMAS=10;
Object.assign(Q,{
 t_ic:{s:'town',k:'日',ja:'チャージは こちらです。',ro:'chāji wa kochira desu',zh:'儲值請到這邊。',hide:1,q:'站員說的「チャージ」是什麼意思？',opts:[['幫交通卡儲值',1],['換車','換車是「乗り換え」（norikae）。'],['退票','退票是「払い戻し」（haraimodoshi）。']],why:'チャージ來自英文 charge，就是幫 ICOCA 這類交通卡加值。',learn:['チャージしたいです','chāji shitai desu','我要儲值']},
 t_where:{s:'town',k:'日',ja:'どうしましたか？',ro:'dō shimashita ka?',zh:'怎麼了嗎？',q:'你迷路了，想問警察車站在哪裡。',opts:[['駅はどこですか？|eki wa doko desu ka?',1],['駅はいくらですか？|eki wa ikura desu ka?','いくら是問「多少錢」，問地點要用どこ。'],['駅は何時ですか？|eki wa nanji desu ka?','何時是問「幾點」，問地點要用どこ。']],why:'「地點＋はどこですか？」最好用，換掉前面的字就能問廁所、飯店。',learn:['駅はどこですか？','eki wa doko desu ka?','車站在哪裡？']},
 t_cold:{s:'town',k:'日',ja:'今日は 寒いですね。',ro:'kyō wa samui desu ne',zh:'今天好冷喔。',q:'婆婆跟你聊天氣，怎麼回比較自然？',opts:[['そうですね。|sō desu ne',1],['いただきます。|itadakimasu','這是開動前說的話。'],['いってきます。|ittekimasu','這是出門時對家人說的話。']],why:'「そうですね」表示同意，聊天氣時很好用。京都二月大約 1 到 9 度。',learn:['そうですね','sō desu ne','對啊']},
 t_plum:{s:'town',k:'文',ja:'梅が 咲きましたよ。',ro:'ume ga sakimashita yo',zh:'梅花開了喔。',hide:1,q:'二月的京都，最有機會看到哪種花？',opts:[['梅花',1],['櫻花','京都的櫻花大多在三月下旬到四月上旬開。'],['紫陽花（繡球花）','紫陽花是六月梅雨季的花。']],why:'梅（ume）在二月到三月開，我們去的時候正好是梅花季。',learn:['きれいですね','kirei desu ne','好漂亮']},
 t_left:{s:'town',k:'日',ja:'写真を 撮ってもらえますか？',ro:'shashin o totte moraemasu ka?',zh:'可以幫我們拍照嗎？',q:'觀光客把手機遞給你，想答應時怎麼說？',opts:[['いいですよ。|ii desu yo',1],['いりません。|irimasen','這是「不需要」，會變成拒絕。'],['ごちそうさまでした。|gochisōsama deshita','這是吃飽後說的話。']],why:'想請別人幫你拍，就把這句學起來：写真を撮ってもらえますか？',learn:['写真を撮ってもらえますか？','shashin o totte moraemasu ka?','可以幫我們拍照嗎？']},
 t_river:{s:'town',k:'文',ja:'ここは 鴨川です。',ro:'koko wa kamogawa desu',zh:'這裡是鴨川。',q:'京都的街道像棋盤一樣整齊，是仿照哪裡規劃的？',opts:[['唐朝的長安城',1],['江戶城','江戶（東京）比平安京晚了八百年左右才發展起來。'],['巴黎','平安京建於 794 年，比巴黎的都市改造早一千年以上。']],why:'794 年遷都平安京，參考長安城，用南北、東西向的大路切出棋盤街道。'}
});
const SOON={
 night:['夜的京都','2/18　祇園到先斗町','走在燈籠下，認識花街禮儀，用日語點一頓晚餐。'],
 shop:['百年老店','錦市場與老舖','聽老舖的故事，用日語詢價、結帳。'],
 trail:['京都一周','鞍馬到貴船','找天狗和牛若丸，準備雪地裝備，搭對電車。']};
const soon=k=>{const a=SOON[k];panel(`<h2>${a[0]}</h2><p><b>${a[1]}</b></p><p>${a[2]}</p><p>這一關還在準備中。</p><div class="row"><button class="main" data-a="close">回到散步</button></div>`)};
function heritage(){const n=ORDER.find(k=>!S.stamps[k])||ORDER[0];panel(`<h2>世界文化遺產</h2><p>照著 2/21 的路線，從清晨的清水寺走到傍晚的金閣寺，六站各蓋一枚印章。</p><div class="mini6">${ORDER.map(k=>`<span>${seal(k,S.stamps[k])}<small>${SC[k].name}</small></span>`).join('')}</div><div class="row"><button class="main" data-go="${n}">${done()&&done()<6?'繼續：':'出發：'}${SC[n].name}</button><button class="plain" data-a="book">選擇站點</button></div>`)}

SC.town={name:'小鎮',sky:()=>isNight()?'night':'morning',snow:1,speed:6,mini:44,start:[0,31,0],back:[37.5,-5,0],title:[21.4,2,10.5,31.5,5.6,-14,33],
 walk:[[-5.4,-39,5.4,36],[-41,-6,17.5,5],[-14,30,17,37],[13,-38,17.6,34],[17,-3.6,27.5,2.6],[27,-36,31.2,33],[30,-8,43,5],[34.5,-14,40.5,-6],[31,14,41,20]],
 water:[[18.4,-60,26.4,60]],map:[-43,-42,46,40],places:[['京都站',0,37],['京都塔',-13,26],['大街',0,14],['錦市場',-32,-9],['鴨川',22,-14],['世界文化遺產',38,-17],['祇園',38,23],['往鞍馬',0,-40]],
 goal:()=>done()==ORDER.length?'六枚印章都集滿了！':'去看看世界文化遺產',tip:()=>done()==ORDER.length?'小鎮裡還藏著達摩，也可以找人聊天。':'過鴨川往東，走到朱紅色大門。',
 build(B,w){
  // 地面
  ground(B,-90,-90,18,90,-.02,0xd9c9a2);ground(B,26.8,-90,110,90,-.02,0xc9c394);ground(B,18,-90,26.8,90,-1.7,K.water);
  B.box(17.9,-1.8,0,.5,2,180,K.stone).box(26.9,-1.8,0,.5,2,180,K.stone);
  B.box(0,-.02,-1.5,10.8,.05,75,K.road,{noline:1}).box(-12,-.02,-.5,59,.06,11,K.road,{noline:1}).box(35,-.02,-1.5,17,.05,13,K.road,{noline:1}).box(29,-.02,-1.5,4.2,.06,69,0xd8c9a4,{noline:1}).box(15.2,-.02,-2,4.6,.05,72,0xd8c9a4,{noline:1}).box(2,-.02,33.5,32,.05,8,0xdcd0b2,{noline:1});
  for(let i=0;i<9;i++)B.box(-7.2+i*1.8,.02,7,1,.02,2.2,K.white,{noline:1}).box(-7.2+i*1.8,.02,-8,1,.02,2.2,K.white,{noline:1});
  // 京都站（玻璃大樓）與新幹線
  B.box(2,0,43,46,9,7,0x8da3b0).box(2,9,43,46,.6,7.6,K.ai);for(let i=0;i<20;i++)B.box(-20+i*2.3,.6,39.44,1.9,7.6,.1,i%3==1?0xf7dc9e:0xbcd3da,{glow:i%3==1});B.box(2,0,39.2,9,4,1,K.white).box(2,4,38.6,11,.5,2.6,K.ai);B.sign('京都駅',2,3.3,38.66,4.6,1.1,{ry:Math.PI,bg:'#1f2a44',fg:'#fbf4e4'});B.block(2,42.5,46,8);
  B.box(0,0,52,190,3.4,5,K.stone);const tr=new Batch();for(let i=0;i<6;i++){tr.box(i*8.4,0,0,8.2,2.5,2.6,K.white).box(i*8.4,.75,0,8.24,.28,2.66,0x2f5aa8,{noline:1});for(let j=0;j<6;j++)tr.box(i*8.4-3+j*1.2,1.35,0,.65,.6,2.68,0x2a3247,{noline:1})}tr.cyl(-4,1.1,0,.01,1.35,5,K.white,{rz:Math.PI/2,seg:10});const T1=tr.build();T1.position.set(120,3.5,52);w.g.add(T1);w.ticks.push((t,dt)=>{T1.position.x-=dt*26;if(T1.position.x<-420)T1.position.x=150});
  // 京都塔
  B.box(-13,0,27.5,8,6,6,K.white);for(let i=0;i<4;i++)B.box(-13,1+i*1.3,24.45,7,.6,.1,0xf7dc9e,{glow:1});B.cyl(-13,6,27.5,.9,1.3,13,K.white,{seg:14,noline:1}).cyl(-13,18.6,27.5,2.5,1.2,1.2,K.white,{seg:16}).cyl(-13,19.8,27.5,2.6,2.6,1.2,K.shu,{seg:16}).cyl(-13,21,27.5,1.4,2.5,.9,K.white,{seg:16}).cyl(-13,21.9,27.5,.12,.9,6,K.shu,{seg:8});B.block(-13,27.5,8,6);B.sign('京都タワー',-13,5,24.4,4.6,.9,{ry:Math.PI,bg:'#c8402f',fg:'#fbf4e4'});
  // 大街兩邊的店（面向大街）
  // 22 間店各賣不同的東西，商品和老闆寫在 shops.js
  const N=['tea','wagashi','soba','fan','pickle','tofu','incense','umbrella','udon','book','sake','flower','pottery','dango','kimono','shichimi','candy','furoshiki','chopsticks','cat','bean','paper'],own=[];let n=0;
  const shop=(x,z,r)=>{const k=N[n],o={w:4.7,h:n%3?4.2:4.9,wall:n%2?K.wood:0x5e4030,plaster:n%4==2?0xe8cfa0:K.white,kind:k,name:SHOP[k].n,door:n%2?1:-1,snow:n%3==0};machiya(B,x,z,r,o);own.push([k,x,z,r,o]);n++};
  for(const z of[9.6,14.9,20.2])shop(-8.3,z,Math.PI/2);for(const z of[9.6,14.9,20.2,25.5])shop(8.3,z,-Math.PI/2);for(const z of[-10.6,-15.9,-21.2,-26.5])shop(-8.3,z,Math.PI/2),shop(8.3,z,-Math.PI/2);
  for(const x of[-14.5,-20,-25.5,-38])shop(x,8.2,Math.PI);for(const x of[-14.5,-20,-38])shop(x,-9.3,0);
  // 錦市場入口
  B.box(-28.6,0,-8.2,.6,5,1.4,K.dark).box(-34.4,0,-8.2,.6,5,1.4,K.dark);const cl=[K.shu,K.gold,K.teal];for(let i=0;i<9;i++)B.box(-31.5,4.2,-7.8-i*1.3,6.2,.35,1.25,cl[i%3]);B.box(-31.5,4.7,-7.5,7,1.5,.3,K.ai);B.sign('錦市場',-31.5,5.45,-7.32,5,1.2,{bg:'#1f2a44',fg:'#e3b23c'});B.box(-31.5,0,-21,8,6,.4,K.dark);for(const a of[-1,1])for(let i=0;i<4;i++){B.box(-31.5+a*2.4,0,-10-i*2.6,1.3,.9,2,K.wood);for(let j=0;j<4;j++)B.ball(-31.5+a*2.3,1,-10.7-i*2.6+j*.5,.22,.18,.22,[K.shu,K.gold,K.green,K.plum][(i+j)%4],{det:0});chochin(B,-31.5+a*2.4,2.6,-10-i*2.6,.9)}B.block(-31.5,-14,8,12);
  w.spot(-31.5,-5.5,'看看錦市場',()=>soon('shop'),{door:1,r:2.3});
  // 往鞍馬：鳥居、山、小電車
  torii(B,0,-37.4,1.5,0,{t:'鞍馬'});for(let i=0;i<34;i++)cedar(B,rnd(-34,14)+(i%2?-2:2),rnd(-60,-43),rnd(1,1.9));for(const x of[-5.8,5.8])toro(B,x,-35.6,1);B.box(-10,0,-40.5,40,.14,.12,K.dark).box(-10,0,-41.7,40,.14,.12,K.dark);const e=new Batch();e.box(0,.4,0,7.5,2.6,2.2,0x7c2f35).box(0,3,0,7.7,.25,2.4,K.white).box(0,1.4,0,7.56,1,2.24,0xf7dc9e,{glow:1});for(let i=0;i<6;i++)e.box(-3.5+i*1.4,1.3,0,.2,1.2,2.3,0x7c2f35);const E=e.build();E.position.set(-9,0,-41.1);w.g.add(E);w.ticks.push(t=>E.position.x=-13+Math.sin(t*.13)*9);
  w.spot(0,-35.8,'看看登山口',()=>soon('trail'),{door:1,r:2.6});
  // 鴨川、橋、梅花
  for(let i=0;i<9;i++)B.box(18.2+i*1.08,-.05,-.5,1.02,.14,6.6,i%2?0xa9764f:0xb58259);fence(B,17.8,-3.9,27.2,-3.9,1,K.shu,.05);fence(B,17.8,2.9,27.2,2.9,1,K.shu,.05);for(const x of[17.7,27.3])for(const z of[-3.9,2.9])B.cyl(x,0,z,.16,.18,1.3,K.shu,{seg:8}).ball(x,1.42,z,.17,.22,.17,K.gold);
  B.blocks.push([17.6,-4.4,27.4,-3.5],[17.6,2.5,27.4,3.4]);for(let i=0;i<30;i++)B.box(rnd(19,26),-1.68,rnd(-55,55),rnd(.8,2.2),.02,.09,0xdcebe8,{noline:1});for(let i=0;i<8;i++)B.ball(rnd(18.6,20),-1.6,rnd(-40,40),.5,.3,.6,K.stone,{det:0});
  for(const z of[-32,-25,-18,-11,8,15,22,29])plum(B,16.9,z,1.15,z%2?K.plum:K.plumw);for(const z of[-29,-20,10,18,27])plum(B,31.8,z,1.25,z%2?K.plumw:K.plum);
  // 東山：朱門、五重塔、石階
  B.at(37.5,0,-10.5,0,()=>gate(B,0,0,1.05,0,{t:'世界遺産'}));for(let i=0;i<10;i++)B.box(37.5,i*.32,-15-i*.9,7,.32,.95,K.stone);B.box(41,0,-29,40,3.2,16,0x9da777);pagoda(B,45,-27,5,1.15,{y:3.2,red:K.shu});for(const[x,z,s]of[[30.5,-25,1.7],[34,-28,1.5],[51,-24,1.6],[33.2,-15,1.1],[42.4,-14.4,1.2]])pine(B,x,z,s,z<-20?3.2:0);for(const x of[33.4,41.6])toro(B,x,-7,1.15);
  w.spot(37.5,-8.2,'進入「世界文化遺產」',heritage,{door:1,q:1,r:3,y:7.6});
  // 祇園小巷
  for(const x of[34,39,44])machiya(B,x,11.4,0,{w:4.7,d:3.4,wall:0x8a3a2a,kind:'ochaya',lampc:0xe9573f,name:x==39?'お茶屋':''});for(const x of[34,39,44]){const o={w:4.7,wall:0x5e4030,kind:x==39?'kanzashi':'ochaya',name:x==39?'かんざし':'',lampc:0xe9573f};machiya(B,x,23.2,Math.PI,o);if(x==39)own.push(['kanzashi',x,23.2,Math.PI,o])}torii(B,33.4,17,.95,Math.PI/2,{t:'祇園'});for(let i=0;i<5;i++)chochin(B,35+i*2,3,17,1,0xe9573f);B.box(39.3,3.7,17,9,.05,.05,K.dark);B.block(45,17,2,8);
  w.spot(35.6,17,'看看祇園小巷',()=>soon('night'),{door:1,r:2.4});[[40,'sweets'],[45.5,'paper'],[51,'pottery']].forEach(([x,k])=>{const o={w:4.7,kind:k,name:SHOP[k].n};machiya(B,x,7.6,Math.PI,o);if(k=='sweets')own.push([k,x,7.6,Math.PI,o])});
  // 後排房子與遠山，填滿四周
  for(const[x0,x1,z0,z1]of[[-44,-13,13,38],[-44,-14,-36,-15]])for(let x=x0;x<x1;x+=6.2)for(let z=z0;z<z1;z+=6.5){if(x>-38&&x<-24&&z<-5&&z>-24||x>-19&&z>20)continue;const h=rnd(3,5.4);B.box(x,0,z,5.2,h,4.4,rnd()>.4?K.white:0xe3cfa4);roof(B,x,h,z,6,5.4,1.5,rnd()>.3?K.tile:0x6a5f5a,{ridge:.9,up:.05})}
  for(let i=0;i<14;i++){const z=-44+i*6.4;for(const x of[50,57]){if(z<-12&&z>-40)continue;const h=rnd(3,5);B.box(x+4,0,z,5.2,h,4.4,K.white);roof(B,x+4,h,z,6,5.4,1.5,K.tile,{ridge:.9,up:.05})}}
  const far=[[-110,-120,60,30,0x8fa9ad],[-40,-125,70,38,0x7d9da5],[35,-118,64,32,0x8fa9ad],[110,-100,70,40,0x7d9da5],[125,-20,64,36,0x8fa9ad],[120,60,60,30,0x7d9da5],[-130,-40,60,30,0x8fa9ad],[-130,50,60,26,0x7d9da5],[0,140,90,24,0x8fa9ad]];for(const m of far)mountain(B,...m,-1);for(const m of[[-60,-84,34,15,0x6f8f80],[-15,-80,36,18,0x668772],[30,-82,34,14,0x6f8f80],[84,-52,30,16,0x668772],[88,10,30,14,0x6f8f80]])mountain(B,...m,-1);
  // 大文字
  const dm=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshBasicMaterial({map:text('大',2,2,{clear:1,fg:'#fbf4e4'}),transparent:true,fog:false}));dm.userData.sign=1;dm.position.set(66,9.6,-42);dm.rotation.set(-.5,-.9,-.35);w.g.add(dm);
  // 街道物件
  for(const[x,z]of[[-5.7,6.4],[5.7,6.4],[-5.7,-7],[5.7,-7]]){B.cyl(x,0,z,.07,.1,4,K.dark,{seg:8});chochin(B,x,3.1,z,1.1)}for(const[x,z]of[[-5.7,28],[5.8,29.6],[12.6,6.2],[-10.7,6.1]])pine(B,x,z,.95);
  const post=(x,z)=>B.cyl(x,0,z,.32,.32,1.35,K.shu,{seg:12}).cyl(x,1.35,z,.12,.4,.25,K.shu,{seg:12}).box(x,1,z+.31,.36,.06,.05,K.black).block(x,z,.7,.7);post(-11.3,-6.8);B.at(-7.4,0,30.9,0,()=>{B.box(0,0,0,1.1,1.9,.7,K.teal).box(0,.85,.36,.9,.8,.04,0xf7efd8,{glow:1});for(let i=0;i<8;i++)B.cyl(-.33+(i%4)*.22,1+(i>3)*.36,.4,.05,.05,.24,cl[i%3],{seg:6,noline:1});B.block(0,0,1.1,.7)});
  const bus=(x,z,r)=>B.at(x,0,z,r,()=>{B.box(0,.35,0,2.2,2.3,6,0x4d7a58).box(0,1.4,0,2.24,.9,5.5,0xdfeef0).box(0,2.65,0,2.1,.15,5.8,K.white);for(const a of[-1,1])for(const b of[-1.9,1.9])B.cyl(a*.98,.12,b,.42,.42,.3,K.black,{rz:Math.PI/2,seg:12});for(let i=0;i<5;i++)B.box(0,1.4,-2.2+i*1.1,2.28,.9,.1,0x4d7a58,{noline:1});B.sign('206 東山通',0,2.42,3.02,1.7,.36,{bg:'#22222c',fg:'#f0a24a'});B.block(0,0,2.2,6)});bus(11.7,33.4,Math.PI/2);
  // 路人
  const st=w.npc('station','站員 田中さん',{wear:'staff',c:0x33456b,c2:K.shu,hair:'cap',cap:0x33456b},-3.6,33.6,.6);w.chat(st,async()=>{await say('いらっしゃいませ。','irasshaimase','歡迎光臨。');await ask('t_ic');S.met.station=1;save()});
  const pol=w.npc('police','警察 森さん',{wear:'staff',c:0x2b3a5c,c2:K.gold,hair:'cap',cap:0x2b3a5c,glasses:1},4.2,6.3,-2.2);w.chat(pol,async()=>{await ask('t_where');await say('まっすぐ 行って ください。','massugu itte kudasai','請直走。')});
  const gr=w.npc('granny','賣烤地瓜的婆婆',{c:0x8a6f9c,c2:K.gold,hair:'bun',hc:0xcfc9c4,glasses:1,s:.92},-4.2,-3.8,.9);B.at(-5.9,0,-3.4,1.2,()=>{B.box(0,.4,0,1.2,.7,.8,K.shu).cyl(-.3,1.1,0,.12,.12,.8,K.dark).box(0,1.1,0,1.3,.08,.9,K.dark);for(let i=0;i<5;i++)B.ball(-.05+i*.13,1.25,(i%2)*.25-.1,.16,.08,.08,0x9a4a6a,{ry:i,det:1});B.block(0,0,1.3,1)});w.chat(gr,async()=>{await ask('t_cold');await say('焼き芋、いかがですか？','yakiimo, ikaga desu ka?','要不要來個烤地瓜？')});
  const kim=w.npc('kimono','賞梅的千代小姐',{c:0xd98a94,c2:0x5d7f57,hair:'bun'},15,8.6,2.2);w.chat(kim,async()=>{await ask('t_plum');await note('日本人賞梅的歷史比賞櫻還早，《萬葉集》裡寫梅花的詩歌比櫻花多很多。')});
  const to=w.npc('tour','來旅行的情侶',{wear:'coat',c:0x4f7d6b,scarf:0xe3b23c,hair:'short',glasses:1},24.6,1.3,Math.PI);w.npc('tour2','',{wear:'coat',c:0xd9a441,scarf:K.shu,hair:'long',hc:0x6b4a34},25.6,1.4,Math.PI);w.chat(to,()=>ask('t_left'));
  const mk=w.npc('monk','掃地的小和尚',{wear:'monk',c:0x5c5f6a,c2:K.gold2,hair:'bald',s:.86},33.2,-3.6,1.2);B.cyl(33.75,0,-3.2,.04,.04,1.5,K.wood,{rz:.2,noline:1});w.chat(mk,async()=>{await ask('t_river');await note('進了朱紅色的大門，就是 2/21 那天的六站。慢慢走，不用急。',mk.name)});
  for(const a of own)keeper(w,...a);w.npc('okami','お茶屋的女將',{c:0x4a4550,c2:K.gold,hair:'bun',hc:0x5a5350},40.2,14.4,0);
  w.npc('mai','',{c:K.shu,c2:K.gold,hair:'maiko',skin:0xfdf3ec},39.6,16.2,-1.4);
  // 走來走去的人
  const stroll=(id,o,x,z,ax,len,sp)=>{const p=w.npc(id,'',{...o,ghost:1},x,z);p.moving=1;const c=x,d=z;let k=rnd(0,len),s=1;p.path=(q,dt)=>{const nx=ax?c:c+k,nz=ax?d+k:d;if(Math.hypot(nx-me.x,nz-me.z)<.9&&started){q.moving=0;return}q.moving=1;k+=s*sp*dt;if(k>len||k<0)s*=-1;q.x=ax?c:c+k;q.z=ax?d+k:d;q.yaw=ax?(s>0?0:Math.PI):(s>0?Math.PI/2:-Math.PI/2)}};
  stroll('a1',{wear:'coat',c:0x6b7fa8,hair:'short',scarf:K.white},2.6,8,1,20,1.3);stroll('a2',{c:0x7f9c8a,hair:'bun',c2:K.plum},-2.8,-32,1,20,1);stroll('a3',{wear:'coat',c:0xe3b23c,hair:'long',hc:0x4a3226},-26,2.6,0,20,1.4);stroll('a4',{wear:'coat',c:0x8a4a4a,hair:'cap',s:.8},14.4,12,1,16,1.7);stroll('a5',{c:0xb79bc4,hair:'maiko',skin:0xfdf3ec},29.6,-26,1,18,1.1);
  w.daruma('t1',-39.6,-4.6);w.daruma('t2',16.8,-37);w.daruma('t3',-13,36);w.daruma('t4',30.4,31.8)}};
