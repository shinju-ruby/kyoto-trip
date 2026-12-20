'use strict';
// 世界文化遺產：照 2/21 的路線走六站。文化內容取自京都行旅帖的「看介紹」
const pickN=a=>a[Math.random()*a.length|0];
Object.assign(Q,{
 // 清水寺
 k_ticket:{s:'kiyomizu',k:'日',ja:'何名様ですか？',ro:'nanmei-sama desu ka?',zh:'請問幾位？',q:'你要買一張大人票，請排出這句話。',tiles:['大人|otona','一枚|ichimai','お願いします|onegai shimasu'],extra:['二つ|futatsu'],full:'大人一枚お願いします',hint:'先說「大人」，再說「一枚」（一張），最後加上「お願いします」。',why:'「大人一枚お願いします」。門票這種扁平的東西用「枚」來數：一枚、二枚、三枚。',learn:['大人一枚お願いします','otona ichimai onegai shimasu','請給我一張大人票']},
 k_wash:{s:'kiyomizu',k:'文',ja:'手を 清めましょう。',ro:'te o kiyomemashō',zh:'把手洗淨吧。',q:'參拜前先到手水舍。右手拿好柄杓之後，順序是？',tiles:['洗左手','洗右手','左手接水漱口','沖洗柄杓'],hint:'先左手、再右手，然後用左手接水漱口，最後把柄杓沖乾淨還給下一位。',why:'左手、右手、漱口、沖柄杓。嘴巴不要直接碰到柄杓。',learn:['手を清めましょう','te o kiyomemashō','把手洗淨吧']},
 k_clap:{s:'kiyomizu',k:'文',ja:'静かに 手を 合わせて ください。',ro:'shizuka ni te o awasete kudasai',zh:'請安靜地合掌。',hide:1,q:'清水寺是佛寺。在本堂前要怎麼拜？',opts:[['安靜合掌，不拍手',1],['二禮、二拍手、一禮','這是神社的拜法。寺院不拍手。'],['大聲喊出願望','在心裡默念就好，周圍也有人在參拜。']],why:'佛寺合掌、神社拍手，看到鳥居多半就是神社。',learn:['手を合わせてください','te o awasete kudasai','請合掌']},
 k_stage:{s:'kiyomizu',k:'文',ja:'清水の舞台から 飛び降りる',ro:'kiyomizu no butai kara tobioriru',zh:'從清水舞台跳下去',q:'日本人說「從清水舞台跳下去」，是想表達什麼？',opts:[['豁出去，下定決心',1],['風景太美了','跟風景無關，想想從 13 公尺高的地方跳下去需要什麼。'],['運氣很差','不是講運氣。江戶時代的人是為了許願才跳的。']],why:'江戶時代流傳跳下去還活著，願望就會實現，紀錄上有 234 人跳過。1872 年才下令禁止。'},
 k_water:{s:'kiyomizu',k:'文',ja:'一口だけ どうぞ。',ro:'hitokuchi dake dōzo',zh:'請喝一口就好。',hide:1,q:'音羽瀑布有三道水，傳說怎麼喝才有效？',opts:[['選一道，喝一口',1],['三道都喝','傳說太貪心，效果反而會變少。'],['裝滿一瓶帶走','後面還有人在排隊，喝一口就好。']],why:'一般說是學業、戀愛、長壽三種，選最想要的一道喝一口。寺名「清水」就是來自這道泉水。',learn:['一口だけ','hitokuchi dake','一口就好']},
 // 二年坂
 n_gourd:{s:'ninenzaka',k:'文',ja:'足元に 気をつけて。',ro:'ashimoto ni ki o tsukete',zh:'小心腳下。',q:'傳說在二年坂跌倒會倒楣。店裡賣什麼東西來化解？',opts:[['葫蘆（ひょうたん）',1],['雨傘','坡上確實有和傘店，不過化解跌倒的不是它。'],['達摩','達摩是許願和祈福用的。']],why:'傳說跌倒了可以買葫蘆避厄。其實是提醒大家石階陡，走路要小心。',learn:['足元に気をつけて','ashimoto ni ki o tsukete','小心腳下']},
 n_name:{s:'ninenzaka',k:'文',q:'三年坂又叫「產寧坂」，相傳跟誰有關？',opts:[['到清水寺祈求安產的寧寧',1],['在這裡賣茶的千利休','千利休是茶人，跟這條坡道的名字無關。'],['跟天狗學劍的牛若丸','牛若丸的故事在鞍馬山。']],why:'寧寧是豐臣秀吉的妻子，「產寧」就是平安生產的意思。'},
 n_here:{s:'ninenzaka',k:'日',ja:'店内で お召し上がりですか？',ro:'tennai de omeshiagari desu ka?',zh:'請問要內用嗎？',q:'你想坐在榻榻米上慢慢喝，怎麼回答？',opts:[['はい、店内で。|hai, tennai de',1],['持ち帰りで。|mochikaeri de','這是「外帶」。'],['お会計で。|okaikei de','會計是結帳，店員問的是內用還是外帶。']],why:'店内で是內用，持ち帰りで（mochikaeri de）是外帶。點飲料時幾乎都會被問到。',learn:['店内で','tennai de','內用']},
 n_order:{s:'ninenzaka',k:'日',ja:'ご注文は？',ro:'gochūmon wa?',zh:'請問要點什麼？',q:'點一杯熱的抹茶拿鐵，請排出這句話。',tiles:['ホットの|hotto no','抹茶ラテを|matcha rate o','一つ|hitotsu','ください|kudasai'],extra:['アイスの|aisu no'],full:'ホットの抹茶ラテを一つください',hint:'順序是：冷熱、飲料、數量，最後「ください」。熱的是ホット，冰的是アイス。',why:'「東西＋を＋數量＋ください」，換掉東西就能點任何餐點。',learn:['抹茶ラテを一つください','matcha rate o hitotsu kudasai','請給我一杯抹茶拿鐵']},
 n_photo:{s:'ninenzaka',k:'日',q:'迎面走來穿和服的小姐，想拍她之前要先問什麼？',opts:[['写真を撮ってもいいですか？|shashin o totte mo ii desu ka?',1],['写真はどこですか？|shashin wa doko desu ka?','這是問「照片在哪裡」。'],['写真をください。|shashin o kudasai','這是「請給我照片」。']],why:'「〜てもいいですか？」就是「可以〜嗎？」。拍人、拍店裡都要先問一聲。',learn:['写真を撮ってもいいですか？','shashin o totte mo ii desu ka?','可以拍照嗎？']},
 // 東寺・弘法市
 j_price:{s:'toji',k:'日',ja:'いらっしゃい！見ていってね。',ro:'irasshai! mite itte ne',zh:'歡迎！看看喔。',q:'你看中一個舊陶碗，沒有標價。怎麼問？',opts:[['これはいくらですか？|kore wa ikura desu ka?',1],['これは何時ですか？|kore wa nanji desu ka?','何時是「幾點」。'],['これはどこですか？|kore wa doko desu ka?','どこ是「哪裡」。']],why:'手指著東西說「これはいくらですか？」，攤販就懂了。',learn:['これはいくらですか？','kore wa ikura desu ka?','這個多少錢？']},
 j_yen:()=>{const L=[[300,'三百円','sanbyaku-en'],[600,'六百円','roppyaku-en'],[800,'八百円','happyaku-en'],[1500,'千五百円','sen gohyaku-en'],[3000,'三千円','sanzen-en']],a=pickN(L),r=shuffle(L.filter(x=>x!=a)).slice(0,2);return{s:'toji',k:'日',ja:a[1]+'です。',ro:a[2]+' desu',zh:`${a[0]} 日圓。`,hide:1,two:0,q:'仔細聽，老闆說多少錢？',opts:[[a[0]+' 日圓',1],...r.map(x=>[x[0]+' 日圓',`${x[0]} 要說「${x[1]}」（${x[2]}）。`])],why:`${a[1]}（${a[2]}）就是 ${a[0]} 日圓。300、600、800、3000 的唸法會變音，聽久就習慣了。`,learn:[a[1],a[2],a[0]+' 日圓']}},
 j_cheap:{s:'toji',k:'日',q:'古董攤可以客氣地議價。哪一句最有禮貌？',opts:[['少し安くなりますか？|sukoshi yasuku narimasu ka?',1],['高い！|takai!','直接喊「好貴！」，老闆聽了會不開心。'],['いりません。|irimasen','這是「不要」，買賣就結束了。']],why:'「少し」是一點點。買不買都說聲「ありがとうございます」再離開。',learn:['少し安くなりますか？','sukoshi yasuku narimasu ka?','可以便宜一點嗎？']},
 j_21:{s:'toji',k:'文',ja:'今日は 弘法市です。',ro:'kyō wa kōbō-ichi desu',zh:'今天是弘法市。',q:'東寺的市集為什麼固定在每月 21 日？',opts:[['這天是弘法大師空海的忌日',1],['這天是東寺創建的日子','東寺在 796 年創建，不過市集紀念的是一個人。'],['這天是古董商的公休日','跟公休無關，和真言宗的一位高僧有關。']],why:'空海在 21 日圓寂，所以每月 21 日有法會，也有上千個攤位。我們去的 2/21 剛好碰上。'},
 j_tower:{s:'toji',k:'文',q:'東寺五重塔高約 55 公尺，它是日本最高的什麼？',opts:[['木造塔',1],['石塔','走近看，柱子和斗栱都是木頭做的。'],['城堡的天守','這裡是寺院，不是城。']],why:'現在的塔是 1644 年重建。冬季特別公開時，可以走進最底層看看。'},
 j_mandala:{s:'toji',k:'文',q:'空海在講堂擺了 21 尊佛像，想表現什麼？',opts:[['立體的曼荼羅',1],['21 位天皇','講堂裡都是如來、菩薩、明王和天部。'],['21 個寺院','佛像排成的是一幅圖。']],why:'曼荼羅平常是畫，空海把它做成可以走近看的立體版。其中 15 尊是 839 年開眼的原作。'},
 // 北山
 m_ganba:{s:'kitayama',k:'日',ja:'一緒に 応援しましょう！',ro:'issho ni ōen shimashō!',zh:'一起加油吧！',q:'跑者來了！要喊什麼幫他們加油？',opts:[['がんばれ！|ganbare!',1],['ただいま！|tadaima!','這是回家時說的「我回來了」。'],['おやすみ！|oyasumi!','這是「晚安」，跑者聽了會想睡。']],why:'對不認識的跑者喊「がんばれ！」或「ファイト！」（faito）都可以。',learn:['がんばれ！','ganbare!','加油！']},
 m_cross:{s:'kitayama',k:'日',ja:'ここは 渡れません。',ro:'koko wa wataremasen',zh:'這裡不能穿越。',hide:1,q:'你想到對面，工作人員對你這樣說。該怎麼做？',opts:[['走地下鐵出入口的地下道過去',1],['趁沒有跑者時快跑過去','「渡れません」是「不能過」。穿越賽道很危險。'],['跟著跑者一起跑','沒有號碼布不能進賽道。']],why:'「〜ません」是否定。比賽當天大範圍管制，過馬路走天橋或地下道，移動搭地下鐵。',learn:['渡れません','wataremasen','不能穿越']},
 // 二條城
 c_shoes:{s:'nijo',k:'日',ja:'靴を 脱いで ください。',ro:'kutsu o nuide kudasai',zh:'請脫鞋。',hide:1,q:'進二之丸御殿前，工作人員請你做什麼？',opts:[['脫鞋',1],['脫帽','帽子是「帽子」（bōshi），這裡說的是「靴」（kutsu）。'],['把包包寄放','行李是「荷物」（nimotsu）。']],why:'「靴」就是鞋子。冬天的地板很冰，那天記得穿厚襪子。',learn:['靴を脱いでください','kutsu o nuide kudasai','請脫鞋']},
 c_bird:{s:'nijo',k:'文',q:'走廊踩下去會像黃鶯一樣叫。聲音是怎麼來的？',opts:[['地板下的金屬零件互相摩擦',1],['地板下養了黃鶯','名字叫「鶯聲地板」，可是沒有真的鳥。'],['藏在牆裡的風鈴','聲音是跟著腳步，從地板下面傳出來的。']],why:'叫「目かすがい」的金屬零件跟釘子摩擦就會發聲。用來防忍者的說法只是傳說。'},
 c_end:{s:'nijo',k:'文',q:'1867 年，德川慶喜在這間大廣間宣布了什麼？',opts:[['大政奉還，把政權還給天皇',1],['遷都到江戶','慶喜是江戶幕府最後一任將軍，想想他放下了什麼。'],['興建二條城','二條城是 1603 年德川家康蓋的。']],why:'家康在這座城開啟江戶幕府，260 多年後慶喜也在這裡結束它。'},
 c_photo:{s:'nijo',k:'日',ja:'撮影は ご遠慮ください。',ro:'satsuei wa goenryo kudasai',zh:'請勿拍照。',hide:1,q:'看到金色的松樹障壁畫，你剛拿起手機，工作人員這樣說。意思是？',opts:[['請不要拍照',1],['歡迎拍照','「ご遠慮ください」聽起來客氣，其實是「請不要」。'],['請站遠一點拍','「遠慮」是請你節制，跟距離遠近沒有關係。']],why:'「〜はご遠慮ください」是很客氣的「請勿〜」，在寺院和博物館常看到。',learn:['撮影はご遠慮ください','satsuei wa goenryo kudasai','請勿拍照']},
 // 金閣寺
 g_close:{s:'kinkaku',k:'日',ja:'午後 五時に 閉まります。',ro:'gogo goji ni shimarimasu',zh:'下午五點關門。',hide:1,q:'你問「何時に閉まりますか？」，售票員這樣回答。幾點關？',opts:[['下午 5 點',1],['下午 4 點','4 點是「四時」（yoji）。'],['下午 9 點','9 點是「九時」（kuji）。']],why:'五時（goji）是五點，午後（gogo）是下午。金閣寺排在最後一站，要留意時間。',learn:['何時に閉まりますか？','nanji ni shimarimasu ka?','幾點關門？']},
 g_ticket:{s:'kinkaku',k:'文',q:'金閣寺的門票長得跟一般票不一樣，它其實是？',opts:[['一張護符（御札）',1],['一張明信片','看看上面的毛筆字和朱印。'],['一張抽獎券','不能抽獎，不過能保平安。']],why:'上面寫著開運招福、家內安全之類的祝福，可以帶回家貼。'},
 g_gold:{s:'kinkaku',k:'文',ja:'きれいですね。',ro:'kirei desu ne',zh:'好漂亮。',q:'仔細看池對面的金閣。金箔貼在哪幾層？',opts:[['第二層和第三層',1],['三層都貼','再看一次最下面那層，是木頭和白牆的顏色。'],['只有屋頂','屋頂上金色的是鳳凰。']],why:'三層各有不同樣式，第一層是貴族住宅的風格，保留木頭原色。屋頂站著一隻金色鳳凰。',learn:['きれいですね','kirei desu ne','好漂亮']},
 g_fire:{s:'kinkaku',k:'文',q:'現在的金閣是 1955 年重建的。原本的金閣發生了什麼事？',opts:[['1950 年被見習僧人放火燒毀',1],['在應仁之亂被拆掉','金閣撐過了應仁之亂，出事是在二十世紀。'],['被颱風吹倒','不是天災。三島由紀夫把這件事寫成小說。']],why:'三島由紀夫的小說《金閣寺》就是以這起事件為題材。'},
 g_shuin:{s:'kinkaku',k:'日',q:'最後想求一枚御朱印，要怎麼說？',tiles:['御朱印を|goshuin o','いただけますか？|itadakemasu ka?'],extra:['いくらですか？|ikura desu ka?','どこですか？|doko desu ka?'],full:'御朱印をいただけますか？',hint:'「いただけますか？」是很有禮貌的「可以給我嗎？」。',why:'御朱印是參拜的紀念，先參拜再求。遞出翻好頁的御朱印帖就可以了。',learn:['御朱印をいただけますか？','goshuin o itadakemasu ka?','可以求御朱印嗎？']}
});
const crowd=(w,list)=>list.forEach(([x,z,y,o],i)=>w.npc('cr'+i,'',o,x,z,y));
const wander=(w,id,o,pts,sp)=>{const p=w.npc(id,'',{...o,ghost:1},...pts[0]);p.moving=1;let i=1;p.path=(q,dt)=>{const[a,b]=pts[i],dx=a-q.x,dz=b-q.z,l=Math.hypot(dx,dz);if(started&&Math.hypot(q.x+dx/l*.8-me.x,q.z+dz/l*.8-me.z)<.8){q.moving=0;return}q.moving=1;if(l<.1){i=(i+1)%pts.length;return}q.x+=dx/l*sp*dt;q.z+=dz/l*sp*dt;q.y0=H(q.x,q.z);q.yaw=Math.atan2(dx,dz)}};

// ───────── 1 清水寺（清晨 6 點） ─────────
SC.kiyomizu={name:'清水寺',sky:'dawn',snow:1,start:[0,29,0],mini:36,walk:[[-13,-3.4,15.4,31],[9.9,-21,17.3,-3],[9,-41,16.4,-20.5]],map:[-16,-46,24,33],
 h:(x,z)=>z<-21?-Math.min(15,-21-z)/15*5:0,
 places:[['仁王門',0,18],['手水舍',9,12],['三重塔',-9,6],['本堂',4,-12],['清水舞台',14,-9],['音羽瀑布',12.7,-43]],
 bye:'清晨六點就開門，人最少、光線最美。懸在山崖上的舞台沒有用一根釘子。',ride:'走下石板坡道，去二年坂吃早餐。',
 build(B,w){const h=SC.kiyomizu.h;
  ground(B,-60,-3.4,16,60,0,0xd2c49f);ground(B,-60,-60,9.4,-3.4,0,0x9aa56f);ground(B,8.6,-44,16.8,-21,h,0xcbb98f,1.5);ground(B,16,-120,120,90,-13,0x7f9a6c);ground(B,-60,-120,16,-44,-5,0x8fa06b);
  B.box(-22,-13,28.3,76,12.99,63.4,K.stone);B.box(-26,-13,-24,70,12.98,41,0x9c9a74);B.box(12.7,-18,-32.5,8.2,12.8,23,0x9c9a74);B.box(0,-.01,14,5,.03,34,0xe4d8ba,{noline:1});B.box(9,-.01,2,16,.03,5,0xe4d8ba,{noline:1});
  gate(B,0,18,1.15,0,{t:'清水寺'});for(const x of[-5.6,5.6])toro(B,x,22.4,1.2);pagoda(B,-9,5.5,3,1.15,{red:K.shu});
  // 手水舍
  B.at(9,0,12.4,0,()=>{for(const a of[-1.5,1.5])for(const b of[-1.1,1.1])B.cyl(a,0,b,.12,.14,2.5,K.wood);roof(B,0,2.5,0,4.8,4,1.3,K.tile,{ridge:.6});B.box(0,0,0,2.3,.85,1.2,K.stone).box(0,.82,0,2,.05,.9,K.water,{noline:1});B.cyl(0,1.3,0,.05,.05,2,0x8fae6a,{rz:Math.PI/2,seg:6});for(let i=0;i<3;i++)B.cyl(-.6+i*.6,.98,.2,.09,.08,.11,K.wood,{seg:8}).cyl(-.6+i*.6,1,.5,.02,.02,.55,K.wood,{rx:Math.PI/2,noline:1});B.block(0,0,2.6,1.5)});
  B.at(-6.4,0,13.2,.7,()=>{B.box(0,0,0,2.6,2.6,2,K.wood).box(0,1.05,1.02,1.8,.95,.05,0xf7dc9e,{glow:1}).box(0,.98,1.2,2.2,.1,.5,K.dark);roof(B,0,2.6,0,3.8,3.2,1,K.tile,{ridge:.6});B.sign('拝観券',0,2.32,1.06,1.5,.42,{bg:'#c8402f',fg:'#fbf4e4'});B.block(0,0,2.7,2.3)});
  // 本堂與舞台（朝東，舞台懸空）
  B.box(3.5,0,-12,11.4,.4,17,K.stone);B.box(3.2,.4,-12,9.6,5,14.6,K.dark);for(let i=0;i<8;i++){B.box(8.05,.4,-18.6+i*1.9,.32,5,.32,K.wood)}for(let i=0;i<7;i++)if(i!=3)B.box(8.06,.6,-17.65+i*1.9,.1,3.4,1.4,i%2?0x8a5a3c:0xa87146);B.box(8.1,.6,-11.95,.1,3.4,1.4,0xf7dc9e,{glow:1});B.box(8.2,4,-12,.3,.35,15,K.shu);
  roof(B,4.2,5.4,-12,15.6,22,5.6,0x6e5140,{ridge:.12,top:6.2,up:.9,noridge:1,under:0x3d2a22});B.box(4.2,10.9,-12,1.9,.5,13.4,0x553c30);chochin(B,9.3,3,-15.5,1.5);chochin(B,9.3,3,-8.5,1.5);B.block(3.7,-12,11.2,17.4);
  B.box(9.4,.05,-12,.9,.75,2.2,K.wood);B.block(9.2,-12,1.1,2.4);
  for(let i=0;i<17;i++)B.box(13.7,-.12,-20.6+i*1.08,8.4,.14,1.02,i%2?0xc39a6b:0xb88d5e);fence(B,17.7,-21,17.7,-3.4,1.05,K.wood);fence(B,9.8,-21.1,9.9,-21.1,1,K.wood);
  for(let a=0;a<4;a++)for(let b=0;b<6;b++)B.cyl(10.6+a*2.3,-13,-20.4+b*3.4,.24,.28,12.9,0x8f6242,{seg:8});for(let y=0;y<4;y++){for(let b=0;b<6;b++)B.box(14,-11+y*3,-20.4+b*3.4,8.2,.32,.22,0xa87850);for(let a=0;a<4;a++)B.box(10.6+a*2.3,-10.6+y*3,-12,.22,.32,18,0xa87850)}
  // 音羽瀑布
  B.box(12.7,-5,-43.2,10,4.4,3,K.stone2);B.box(12.7,-.9,-41.6,7,.4,1.6,K.stone);roof(B,12.7,.3,-42.4,8.4,3.6,1.3,0x6e5140,{ridge:.7});for(const a of[-3.6,3.6])B.box(12.7+a,-.6,-42,.25,.95,.25,K.wood);
  for(let i=0;i<3;i++){B.box(10.7+i*2,-.75,-40.95,.5,.16,1.1,K.stone);B.box(10.7+i*2,-4.6,-40.45,.17,3.85,.12,0xe8f3f2,{glow:1})}B.box(12.7,-5,-40.4,6.6,.42,1.4,K.water);B.block(12.7,-41.7,10,4);
  fence(B,8.9,-22,8.9,-39,0.01,K.wood,-6);for(const z of[-26,-32,-38]){toro(B,9.3,z,.9,h(0,z));pine(B,16.6,z,1.1,h(0,z)-.3)}
  // 山谷的樹與京都市街遠景
  for(let i=0;i<95;i++){const x=rnd(21,70),z=rnd(-60,50);(i%3?tree:cedar)(B,x,z,rnd(1.6,2.7),-13,...(i%3?[[0x6f8a5a,0x8a9a5b,0xa58a4e,0x5d7f57][i%4]]:[]))}for(let i=0;i<34;i++)(i%2?cedar:pine)(B,rnd(-36,-15),rnd(-26,34),rnd(1.3,2.2));for(let i=0;i<20;i++)cedar(B,rnd(-12,30),rnd(-64,-48),rnd(1.8,2.7),-5);for(const[x,z]of[[-4.5,-1.8],[13.6,17],[-11.4,24]])pine(B,x,z,1.2);plum(B,12.8,6.5,1.3);plum(B,-7.4,25.4,1.3,K.plumw);
  for(const m of[[120,-60,60,26,0x8fa3a2],[135,20,70,30,0x9fb0ab],[100,80,60,24,0x8fa3a2],[-70,-60,46,28,0x6f8f80],[0,-105,50,30,0x7d9a88],[-80,20,40,24,0x7d9a88],[-20,100,70,20,0x9fb0ab],[60,-120,50,24,0x9fb0ab]])mountain(B,...m,-13);
  w.npc('lady','售票員',{wear:'staff',c:0x4f6d7a,c2:K.shu,hair:'bun',glasses:1},-4.9,14.8,.7);w.npc('monk','清水寺的僧人',{wear:'monk',c:0x4a4550,c2:K.gold2,hair:'bald'},10.9,-14.4,1.5);w.npc('old','晨間散步的爺爺',{wear:'coat',c:0x7f8a5b,scarf:K.shu,hair:'gray',hc:0xd8d4cc,beard:1},16.4,-5.6,-1.8);w.npc('girl','高中生 結衣',{wear:'coat',c:0x2f3e63,scarf:0xd9607a,hair:'long',s:.94},9.8,-37.9,1);w.npc('guide','巫女打扮的導覽員',{c:K.white,c2:K.shu,hair:'long'},6.7,11.2,.4);
  crowd(w,[[-2.6,24.5,.3,{wear:'coat',c:0x8a7fb0,hair:'short'}],[15.6,-14.6,1.5,{wear:'coat',c:0xe3b23c,hair:'long',hc:0x6b4a34}],[15.6,-15.5,1.6,{wear:'coat',c:0x3f7a8c,hair:'short',scarf:K.white}]]);wander(w,'jog',{wear:'runner',c:0x3f7a8c,hair:'short',band:K.white},[[-9,27],[4,27],[11,24],[4,27]],1.6);
  w.daruma('k1',14.6,29.6);w.ticks.push(()=>{})},
 tasks:[{npc:'lady',goal:'買一張門票',tip:'售票處在仁王門後面左側',t:'買門票',run:async()=>{await say('おはようございます。','ohayō gozaimasu','早安。');await ask('k_ticket');SFX.coin()}},
  {npc:'guide',goal:'到手水舍洗手',tip:'在右邊有屋頂的水盆',t:'問怎麼洗手',run:()=>ask('k_wash')},
  {npc:'monk',goal:'到本堂參拜',tip:'往北走上清水舞台',t:'問參拜方式',run:async()=>{await ask('k_clap');SFX.bell()}},
  {npc:'old',goal:'在清水舞台看風景',tip:'欄杆旁邊有一位爺爺',t:'跟爺爺看風景',run:async()=>{await say('絶景ですね。','zekkei desu ne','風景真是絕佳。');await ask('k_stage');cine=[38,-6.5,8,12,-4.5,-13];await note('從山谷往上看，舞台全靠木柱榫接撐起來，高約 13 公尺，沒有用釘子。')}},
  {npc:'girl',goal:'走下坡，找到音羽瀑布',tip:'沿舞台北邊的坡道往下',t:'問怎麼喝水',run:()=>ask('k_water')},
  {at:[12.7,-39.2],r:2.6,goal:'選一道水喝一口',tip:'從左到右：學業、戀愛、長壽',t:'喝一口水',run:async()=>{clearQ();face('小狐 こん','','','三道水流下來了。你最想要哪一種？');await wait(ok=>{$('opts').className='';$('opts').innerHTML=['學業進步','戀愛順利','健康長壽'].map(x=>`<button><b>${x}</b></button>`).join('');$('opts').onclick=e=>{const b=e.target.closest('button');if(b){w0=b.textContent;ok()}}});SFX.ok();await note(`喝了一口，冰冰涼涼的。「${w0}」記在心裡了，另外兩道留給別人。`)}}]};
let w0='';

// ───────── 2 二年坂（早餐） ─────────
SC.ninenzaka={name:'二年坂',sky:'morning',snow:1,start:[0,27,0],mini:34,walk:[[-3.5,-32,3.5,29]],map:[-13,-40,13,31],h:(x,z)=>Math.round(z/2.6)*.24,places:[['往清水寺',0,30],['葫蘆店',-6.6,15],['町家咖啡',6.8,2],['八坂之塔',0,-38]],
 bye:'寧寧祈求平安生產時走過的坡道。一大早來，才拍得到沒有人的石板路。',ride:'京阪轉近鐵到「東寺」站，去逛每月 21 日的弘法市。',
 build(B,w){const h=SC.ninenzaka.h;
  for(let i=-13;i<=11;i++){const z=i*2.6;B.box(0,h(0,z)-1.2,z,7.6,1.2,2.6,i%2?0xc9bda2:0xd2c7ad);for(let j=0;j<4;j++)B.box(-2.7+j*1.8+(i%2)*.4,h(0,z),z,1.5,.012,2.1,i%2?0xbfb296:0xc6baa0,{noline:1})}
  ground(B,-70,-70,-3.8,70,z=>0,0xb5b083);for(const s of[-1,1])for(let i=-7;i<6;i++){const z=i*5.2,y=h(0,z);B.box(s*7,-6,z,6.8,y+6,5.2,K.stone2,{noline:1})}
  const N=['umbrella','fan','tea','pottery','wagashi','incense','paper','chopsticks','cat','dango','kimono','shichimi','candy','furoshiki','pickle','flower','bean','tofu','book'],own=[];let k=0;
  for(let i=0;i<11;i++)for(const s of[-1,1]){const z=26-i*5.2;if(z<-30)continue;const y=h(0,z);if(s<0&&i==2){machiya(B,-6.3,z,Math.PI/2,{y,w:4.9,kind:'gourd',name:'ひょうたん屋'});continue}if(s>0&&(i==4||i==5)){if(i==4)machiya(B,6.4,z-2.6,-Math.PI/2,{y:y-.2,w:9.6,h:5,wall:0x5e4030,kind:'cafe',name:'町家カフェ'});continue}const a=N[k],o={y,w:4.8,h:k%3?4.2:4.8,wall:k%2?K.wood:0x5e4030,plaster:k%4==1?0xe8cfa0:K.white,kind:a,name:SHOP[a].n,door:k%2?1:-1,snow:k%3==1,alt:1};machiya(B,s*6.3,z,-s*Math.PI/2,o);own.push([a,s*6.3,z,-s*Math.PI/2,o]);k++}
  for(let i=0;i<9;i++)B.ball(-3.65,h(0,15.6)+1.9+(i%3)*.32,14+i*.4,.12,.15,.12,i%2?K.gold:0xc88a4a,{det:1}).ball(-3.65,h(0,15.6)+2.1+(i%3)*.32,14+i*.4,.07,.09,.07,i%2?K.gold:0xc88a4a,{det:1});
  B.box(-3.7,h(0,15.6),13.2,.7,.75,1.5,K.wood);B.block(-3.7,13.2,.8,1.5);B.box(3.9,h(0,4),5.7,.6,.45,1.8,K.shu);B.block(3.9,5.7,.7,1.8);
  pagoda(B,0,-45,5,1.75,{y:-3.2,red:K.dark});B.box(0,-6,-50,60,2.8,34,0xa3a67a);for(const[x,z]of[[-8,-37],[9,-38],[-12,-44],[14,-46]])pine(B,x,z,1.6,-3.2);for(const[x,z]of[[-3.3,-20],[3.3,8],[-3.2,2]])plum(B,x,z,.95,z>5?K.plum:K.plumw,h(0,z));for(const z of[21,-6,-24])B.cyl(z>0?3.4:-3.4,h(0,z),z,.05,.07,3.2,K.dark,{seg:6,noline:1}),chochin(B,z>0?3.4:-3.4,h(0,z)+2.5,z,1);
  gate(B,0,38,1.1,Math.PI,{y:3,t:'清水寺'});for(let i=0;i<26;i++)cedar(B,(i%2?-1:1)*rnd(14,40),rnd(-50,50),rnd(1.7,2.7),-1);for(const m of[[-60,-90,50,26,0x7d9a88],[60,-95,54,30,0x8fa9ad],[0,-130,70,34,0x9fb8b8],[80,10,40,30,0x6f8f80],[-80,20,40,26,0x7d9a88],[0,90,50,34,0x6f8f80]])mountain(B,...m,-6);
  w.npc('gourd','葫蘆店老闆',{wear:'happi',c:K.ai,c2:K.shu,hair:'short',beard:1,band:K.white},-2.9,16.4,1.4);w.npc('cafe','咖啡店員 葵さん',{wear:'happi',c:0x2f5a48,c2:K.white,hair:'bun'},2.9,3.4,-1.5);w.npc('kimo','穿和服的紗季',{c:0x7fa0b8,c2:0xe3b23c,hair:'bun'},.7,-13,.2);w.npc('kimo2','',{c:0xe0a3a8,c2:0x5d7f57,hair:'long'},-.4,-13.5,.3);w.npc('neko','人力車夫 健太',{wear:'happi',c:K.black,c2:K.shu,hair:'short',band:K.shu},-2.5,-4,1.2);
  for(const a of own)keeper(w,...a);
  B.at(-2.6,h(0,-6.5),-6.6,.1,()=>{for(const a of[-1,1]){B.cyl(a*.72,.02,0,.62,.62,.07,K.black,{rz:Math.PI/2,seg:16});B.box(a*.45,.62,1.2,.07,.07,1.9,K.dark)}B.box(0,.62,-.1,1.15,.4,.9,K.shu).box(0,1,-.5,1.15,.8,.14,K.shu).box(0,1.85,-.3,1.25,.08,.9,K.black,{rx:-.2});B.block(0,.2,1.5,1.5)});
  wander(w,'w1',{wear:'coat',c:0xb79bc4,hair:'long'},[[1.6,24],[1.8,-26]],1.1);wander(w,'w2',{wear:'coat',c:0x6b7fa8,hair:'short',scarf:K.gold},[[-1.4,-28],[-1,22]],1.2);w.daruma('n1',-2.9,-30.6,h(0,-30.6))},
 tasks:[{npc:'gourd',goal:'逛逛葫蘆店',tip:'下坡左手邊，紅色布簾',t:'問老闆傳說',run:()=>ask('n_gourd')},
  {npc:'cafe',goal:'到町家咖啡吃早餐',tip:'右手邊，綠色衣服的店員',t:'點早餐',run:async()=>{await say('いらっしゃいませ。','irasshaimase','歡迎光臨。');await ask('n_here');await ask('n_order');await note('熱熱的抹茶拿鐵來了。坐在榻榻米上喝，手也暖起來了。')}},
  {npc:'neko',goal:'聽車夫講坡道的故事',tip:'左邊停著人力車',t:'聽故事',run:()=>ask('n_name')},
  {npc:'kimo',goal:'跟穿和服的小姐拍照',tip:'再往下走，八坂之塔前面',t:'問能不能拍照',run:async()=>{await ask('n_photo');W.kimo.wave=1;await say('いいですよ！','ii desu yo!','好啊！');SFX.tap();$('fade').className='on';await wait(ok=>setTimeout(ok,160));$('fade').className='';W.kimo.wave=0;await note('喀嚓！背景剛好是八坂之塔。')}}]};

// ───────── 3 東寺・弘法市 ─────────
SC.toji={name:'東寺弘法市',sky:'noon',start:[0,23,0],mini:42,walk:[[-21,-24,21,25]],map:[-23,-27,23,27],places:[['慶賀門',0,26],['弘法市',0,9],['五重塔',12,-15],['講堂',-11,-19],['瓢簞池',1,-13]],water:[[-3.6,-16,4.6,-10]],
 bye:'上千個攤位、一座 55 公尺的木塔，還有空海的立體曼荼羅，都在同一個院子裡。',ride:'近鐵轉烏丸線到「北山」站，出站就是馬拉松賽道。',
 build(B,w){ground(B,-80,-80,80,80,-.02,0xdacca6);
  // 池子
  const pond=(x,z,a,b)=>B.cyl(x,-.01,z,1,1,.05,K.water,{seg:20,noline:1});B.at(0,0,0,0,()=>{for(const[x,z,r]of[[-1.2,-13,2.3],[2.2,-12.8,2.5]]){B.cyl(x,-.02,z,r+.35,r+.35,.06,K.stone,{seg:22});B.cyl(x,-.01,z,r,r,.08,K.water,{seg:22,noline:1})}});B.block(.5,-12.9,7.6,4.6);for(const[x,z]of[[-4.4,-15],[5.4,-10.4]])pine(B,x,z,1);for(let i=0;i<7;i++)B.ball(-3.6+i*1.4,.1,-10.3+(i%2)*.3,.4,.28,.35,K.stone2,{det:0});
  pagoda(B,12.4,-16,5,2.05,{red:K.wood});hall(B,-12,-20.6,12,6,4.2,{t:'講堂',col:K.shu});B.at(-19.3,0,-6,Math.PI/2,()=>hall(B,0,0,9,4,3.4,{t:'食堂',rh:2.4}));B.blocks.push([-23,-12,-15.8,0]);
  gate(B,0,29,1.05,0,{two:0,t:'慶賀門',col:K.wood});B.box(-13,0,28.6,18,2.4,.6,K.white).box(13,0,28.6,18,2.4,.6,K.white);roof(B,-13,2.4,28.6,18.4,1.6,.6,K.tile,{ridge:.96});roof(B,13,2.4,28.6,18.4,1.6,.6,K.tile,{ridge:.96});for(const s of[-1,1]){B.box(s*22.6,0,1,.6,2.4,56,K.white);B.box(s*22.6,2.4,1,1.5,.3,56,K.tile)}
  // 攤位
  const col=[K.shu,0x2f5aa8,K.gold,0x5d7f57,K.white,K.plum],goods=['pot','cloth','food','plant','toy'];let n=0;
  const stall=(x,z,r,g,nm)=>B.at(x,0,z,r,()=>{B.indoor=1;const c=col[n%6],c2=n%6==4?K.shu:K.white;n++;for(const a of[-1.35,1.35])for(const b of[-.9,.9])B.cyl(a,0,b,.04,.04,2.3,K.dark,{seg:5,noline:1});for(let i=0;i<6;i++)B.quad([-1.6+i*.533,2.2,1.35],[-1.067+i*.533,2.2,1.35],[-1.067+i*.533,2.65,0],[-1.6+i*.533,2.65,0],i%2?c:c2).quad([-1.6+i*.533,2.65,0],[-1.067+i*.533,2.65,0],[-1.067+i*.533,2.3,-1.2],[-1.6+i*.533,2.3,-1.2],i%2?c:c2);
    B.box(0,0,.35,2.7,.8,1.1,K.wood);B.box(0,.8,.35,2.75,.04,1.15,g=='cloth'?K.ai:K.sand);
    if(g=='pot')for(let i=0;i<8;i++)B.cyl(-1.1+(i%4)*.72,.84,.08+(i>3)*.5,.2,.1,.2+(i%3)*.08,[K.teal,K.white,0xa87850,K.ai][i%4],{seg:10});
    if(g=='cloth')for(let i=0;i<6;i++)B.box(-1.1+(i%3)*1,.84,.1+(i>2)*.5,.75,.12+(i%2)*.1,.4,col[(i+n)%6]);
    if(g=='food'){for(let i=0;i<8;i++)B.ball(-1.05+(i%4)*.7,.94,.1+(i>3)*.45,.16,.12,.16,i%2?0xd9a05a:0xa5562e,{det:1});B.cyl(1,.84,.35,.24,.24,.3,K.black)}
    if(g=='plant')for(let i=0;i<5;i++)B.cyl(-1.1+i*.55,.84,.35,.17,.12,.2,0xa5562e,{seg:8}).ball(-1.1+i*.55,1.22,.35,.24,.24,.24,i%2?K.green:K.plum,{det:0});
    if(g=='toy')for(let i=0;i<6;i++)B.ball(-1.1+i*.44,1.0,.3,.16,.18,.16,i%2?K.shu:K.white,{det:2});
    if(nm)B.sign(nm,0,2.03,1.36,1.9,.42,{bg:'#1f2a44',fg:'#fbf4e4',two:1});B.block(0,.1,3,1.9);B.indoor=0});
  const nm=['古道具','古着','たこ焼き','植木','だるま'];for(let r=0;r<3;r++)for(let i=0;i<6;i++){const x=[-16.5,-12.4,-8.3,8.3,12.4,16.5][i],z=17-r*7,g=(r*2+i)%5;if(r==2&&i<1)continue;stall(x,z,r%2?Math.PI:0,goods[g],i%2?nm[g]:'')}stall(-3.6,3.6,0,'pot','古道具');stall(3.6,3.6,0,'food','甘酒');
  for(const[x,z]of[[-6,-4],[7,-3.4],[19,-7],[-6.8,-14]])pine(B,x,z,1.25);for(const x of[-3.2,3.2])toro(B,x,-6,1.2);plum(B,19,-1,1.2);plum(B,4.4,21.6,1.1,K.plumw);
  for(let i=0;i<36;i++){const a=i*.1745,R0=rnd(36,52),h=rnd(3,6);const x=Math.cos(a)*R0,z=Math.sin(a)*R0;B.box(x,0,z,7,h,6,i%3?K.white:0xcfd3cc);if(i%2)roof(B,x,h,z,8,7,1.6,K.tile,{ridge:.9,up:.05})}for(const m of[[-80,-90,60,30,0x8fb3b8],[20,-120,70,34,0x9fc0c2],[110,-40,50,28,0x8fb3b8],[-120,20,60,28,0x9fc0c2],[60,110,60,20,0x9fc0c2]])mountain(B,...m,-1);
  w.npc('oji','古道具攤的老闆',{wear:'happi',c:0x4a3226,c2:K.gold,hair:'gray',hc:0x9a958c,glasses:1},-3.6,5.7,.1);w.npc('monk','東寺的僧人',{wear:'monk',c:0x6a4a2c,c2:K.gold,hair:'bald',beard:0},.4,-6.8,.2);w.npc('gd','塔前的導覽員',{wear:'staff',c:0x3f6b5a,c2:K.gold,hair:'short',glasses:1},6.6,-13.2,-.4);w.npc('vol','講堂的志工',{wear:'coat',c:0x8a6f9c,scarf:K.white,hair:'bun',hc:0xb0aba4},-9.2,-14.9,.4);
  const cs=[0x8a7fb0,0xe3b23c,0x3f7a8c,0xb4412f,0x7f9c8a,0xd98a94,0x6b7fa8,0x4a3226],hr=['short','long','bun','cap','gray'];crowd(w,[[-16,14.6,3.1],[-12,14.4,2.9],[-8.8,14.7,3.3],[8.5,14.6,3],[12.8,14.5,3.2],[16,14.7,3],[-12.6,12.6,.1],[-7.8,12.5,-.2],[8.8,12.6,.2],[16.8,12.4,0],[-12,.6,3.1],[12,.6,3],[4,1.4,3.1]].map((a,i)=>[...a,{wear:i%4==3?'kimono':'coat',c:cs[i%8],scarf:i%2?K.white:null,hair:hr[i%5],hc:i%5==4?0xc9c4bb:undefined,s:i%6==5?.78:1}]));
  wander(w,'w1',{wear:'coat',c:0xd9a441,hair:'long'},[[1.8,22],[1.6,-3],[14,-3],[14,-6],[1.6,-3]],1.2);wander(w,'w2',{wear:'coat',c:0x4f7d6b,hair:'cap'},[[-1.8,-2],[-1.6,20],[-5.4,20.6],[-1.6,20]],1.1);wander(w,'w3',{c:0x9c5a6a,hair:'bun',c2:K.gold},[[-14,-8.4],[-5,-8.6]],.9);w.daruma('j1',19.6,-22.6)},
 tasks:[{npc:'oji',goal:'到古道具攤挖寶',tip:'廣場中間左邊的攤位',t:'看看陶碗',run:async()=>{await ask('j_price');await ask('j_yen');await ask('j_cheap');await say('はい、おまけ！','hai, omake!','好，送你一個小贈品！');SFX.coin()}},
  {npc:'monk',goal:'問問今天的日子',tip:'往五重塔方向，石燈籠中間',t:'問弘法市的由來',run:async()=>{await ask('j_21');SFX.bell()}},
  {npc:'gd',goal:'抬頭看五重塔',tip:'瓢簞池旁邊',t:'聽五重塔的介紹',run:()=>ask('j_tower')},
  {npc:'vol',goal:'到講堂看佛像',tip:'池子左後方的大殿',t:'聽講堂的故事',run:async()=>{await say('中は 撮影禁止です。','naka wa satsuei kinshi desu','裡面禁止拍照。');await ask('j_mandala')}}]};

// ───────── 4 北山・京都馬拉松應援 ─────────
SC.kitayama={name:'北山應援',sky:'noon',start:[-13,9.4,-.9],mini:36,walk:[[-19,3.6,19,12]],map:[-21,-9,21,15],places:[['北山站',-15,14],['賽道',0,-1],['府立植物園',9,-8],['應援區',2,8]],
 bye:'應援也是一種參與。2/21 當天會有約一萬六千名跑者。',ride:'烏丸線轉東西線到「二条城前」站，出站就是東大手門。',
 build(B,w){ground(B,-120,-120,120,120,-.04,0xaeb583);B.box(0,-.03,-1.2,240,.05,8.4,0x8b8e94,{noline:1});for(let i=0;i<40;i++)B.box(-80+i*4,.025,-1.2,2,.01,.16,K.white,{noline:1});B.box(0,-.02,7.9,240,.12,9,0xd9ccac,{noline:1});B.box(0,-.02,3.35,240,.2,.3,K.stone);B.box(0,-.02,-7.4,240,.12,4,0xd9ccac,{noline:1});
  for(let i=0;i<15;i++){const x=-21+i*3;B.box(x,.1,3.5,2.6,.9,.07,i%2?K.shu:K.white);B.box(x,.35,3.55,2.2,.35,.03,i%2?K.white:K.shu,{noline:1})}
  // 起跑拱門、植物園溫室、舞台
  for(const z of[-6.2,3.9])B.box(9.6,0,z,1,5.4,.9,K.ai);B.box(9.6,5.2,-1.15,1.1,1.4,11,K.shu);B.sign('京都マラソン',9.02,5.9,-1.15,8,1.05,{ry:-Math.PI/2,bg:'#c8402f',fg:'#fbf4e4'});B.sign('がんばれ！',10.17,5.9,-1.15,8,1.05,{ry:Math.PI/2,bg:'#c8402f',fg:'#fbf4e4'});
  for(let i=0;i<5;i++){const h=3+[0,1.6,3,1.6,0][i];B.cyl(-9+i*4.4,.1,-17,.6,3,h,0xbfdce0,{seg:10})}B.box(0,0,-14,30,2.1,.4,K.white);roof(B,0,2.1,-14,30.4,1.6,.6,K.tile,{ridge:.97});B.sign('京都府立植物園',0,1.4,-13.78,7,.9,{bg:'#3f6650',fg:'#fbf4e4'});
  B.box(-3,.1,-8.2,8,.6,3.2,K.shu);B.box(-3,.7,-9.6,8,3,.15,K.gold);for(let i=0;i<4;i++)B.ball(-6+i*2,2.4,-9.45,.5,.3,.1,K.pine,{det:1}).cyl(-6+i*2,.8,-9.45,.05,.09,1.5,K.brown,{seg:5});
  // 地下鐵出入口
  B.at(-15.4,0,11,0,()=>{B.box(0,0,1.6,4,2.9,3.4,0x7fa08c).box(0,.1,-.12,2.8,2.4,.1,K.black).box(0,2.9,1.2,4.6,.25,4.6,K.ai);B.sign('地下鉄 北山駅',0,2.72,-.2,3.6,.5,{ry:Math.PI,bg:'#2f7a56',fg:'#fbf4e4'});B.block(0,1.6,4,3.4)});
  for(const x of[-9.4,-1.4,6.6,14.6]){tree(B,x,18.6,1.25,0,0x8a9a5b)}for(const x of[-18,-10,8,17])tree(B,x,-10.6,1.7,0,x%3?0x6f8a5a:0x8a9a5b);for(let i=0;i<24;i++)tree(B,rnd(-60,60),rnd(-44,-24),rnd(1.7,2.7),0,i%2?0x6f8a5a:0x5d7f57);for(let i=0;i<16;i++){const x=-68+i*9;B.box(x,0,27,7.6,rnd(4,8),7,i%3?K.white:0xd8c7a0)}
  for(const m of[[-60,-90,56,30,0x7d9f92],[10,-100,60,36,0x6f9486],[80,-90,60,30,0x7d9f92],[0,-150,100,50,0x9fc0c2]])mountain(B,...m,-1);
  B.at(16,0,10,-.5,()=>{B.box(0,0,0,2.6,.8,1,K.wood);for(let i=0;i<8;i++)B.cyl(-1+(i%4)*.6,.8,-.2+(i>3)*.4,.09,.07,.2,K.white,{seg:8});B.sign('給水',0,.42,.52,1.2,.5,{bg:'#3f7a8c',fg:'#fbf4e4'});B.block(0,0,2.7,1.2)});
  const cs=[K.shu,0x2f5aa8,K.gold,0x5d7f57,K.plum,0x3f7a8c,K.white,0x8a7fb0];w.run=[];
  for(let i=0;i<13;i++){const o={wear:'runner',c:cs[i%8],hair:i%7==3?'topknot':['short','bun','cap'][i%3],band:i%2?K.white:null,ghost:1,s:i%9==5?1.08:1},p=w.npc('r'+i,'',o,-30+i*5,-3.6+(i*1.7)%4.8,Math.PI/2);p.moving=1;p.sp=3.4+(i%5)*.35;p.path=(q,dt)=>{if(mini)return q.x=Math.max(q.x,60);q.x+=q.sp*dt;if(q.x>34)q.x=-34}}
  const dg=w.npc('star','',{wear:'runner',c:K.shu,hair:'short',band:K.white,ghost:1},60,1.7,Math.PI/2);dg.moving=1;
  w.npc('chie','應援團 千惠',{wear:'happi',c:K.shu,c2:K.white,hair:'bun',band:K.white},.4,5.6,.4);w.npc('stf','賽事工作人員',{wear:'staff',c:0x2f8a5a,c2:K.gold,hair:'cap',cap:0x2f8a5a},12.4,5.2,-.6);
  for(const[i,x,c]of[[0,-5,K.shu],[1,-3,0x3f7a8c],[2,-1,K.plum]])w.npc('mk'+i,'',{c,c2:K.gold,hair:'maiko',skin:0xfdf3ec,cheer:1,y0:1},x,-8,0,.7);
  crowd(w,[[-8,5,3.1],[-6.8,5.2,3],[-3.2,5,3.1],[3.4,4.9,3],[5,5.1,3.2],[8,5,3.1],[16.4,4.9,3]].map((a,i)=>[...a,{wear:'coat',c:cs[(i+3)%8],hair:['long','short','bun'][i%3],cheer:i%2==0,scarf:K.white,s:i%4==3?.78:1}]));w.daruma('m1',18.4,11.4)},
 tasks:[{npc:'chie',goal:'加入應援團',tip:'紅色法被的千惠在賽道旁',t:'學怎麼加油',run:()=>ask('m_ganba')},
  {at:[2.2,4.6],r:3,goal:'站到路邊，幫跑者加油',tip:'跑者進到紅圈時喊出來',t:'開始應援',run:()=>note('跑者跑進紅圈的瞬間，按下「がんばれ！」。成功 5 次就過關。'),then:w=>cheer(w)},
  {free:1,goal:'幫 5 位跑者加油',tip:'跑進紅圈時按下去'},
  {npc:'stf',goal:'問問怎麼到對面',tip:'往拱門方向的工作人員',t:'問路',run:()=>ask('m_cross')}]};
function cheer(w){const p=w.star;let n=0,hitd=false,sp=4.2;me.x=2.2;me.z=4.5;me.yaw=Math.PI;const again=()=>{p.x=-9-Math.random()*5;p.moving=1;hitd=false;sp=4+n*.55+Math.random();p.wave=0};again();toast('準備！');
 mini={label:'がんばれ！',ring:[2.2,.06,1.7],cam:[.75,.6,8],tick(dt){p.x+=sp*dt;if(p.x>13)again()},press(){if(hitd)return;const d=Math.abs(p.x-2.2);speak('がんばれ！');SFX.drum();if(d<1.25){hitd=true;n++;p.wave=1;p.talk=2;SFX.ok();toast(n>=5?'5 次！跑者跟你揮手了！':`喊得剛剛好！（${n}／5）`);if(n>=5){mini=null;p.path=(q,dt)=>{q.x+=5*dt;if(q.x>40)q.path=null};w.step++;hud()}}else if(d<9)toast(p.x<2.2?'太早了一點，等他跑進紅圈。':'慢了一點，下一位來了！')}}}

// ───────── 5 二條城 ─────────
SC.nijo={name:'二條城',sky:'morning',start:[0,26,0],mini:36,ceil:5.5,walk:[[-12,3.6,12,28],[-15.4,-2.9,15.4,3.7],[-6.4,-10.5,6.4,-2.8]],map:[-18,-16,18,30],h:(x,z)=>z<3.6?.6:z<5?.6*(5-z)/1.4:0,places:[['唐門',0,17],['二之丸御殿',0,8],['鶯聲地板',10.6,.6],['大廣間',0,-9]],
 bye:'江戶幕府在這裡開始，也在這裡結束。走廊的「鳥叫聲」，那天記得放慢腳步聽。',ride:'JR 到「円町」站，再走 25 分鐘，趕在傍晚看金閣。',
 stepSound:m=>m.z<3.6&&m.z>-2.9?SFX.chirp():SFX.step(),
 build(B,w){ground(B,-90,-90,90,90,-.02,0xd9cda9);B.box(0,-.01,16,5,.03,26,0xe8ddc0,{noline:1});
  gate(B,0,17,1.05,0,{two:0,rc:0x5a4536,col:K.dark,wall:0x3d2a22});for(const a of[-1,1])for(let i=0;i<5;i++)B.ball(a*(.6+i*.7),3.6,19.35,.2,.15,.06,i%2?K.gold:K.teal,{det:1});B.box(0,3.3,19.3,1,.65,.1,K.gold);
  for(const s of[-1,1]){B.box(s*9.2,0,17,9.6,2.6,.8,K.white);roof(B,s*9.2,2.6,17,9.9,1.9,.7,K.tile,{ridge:.96});B.blocks.push(s<0?[-14,16.4,-3.9,17.6]:[3.9,16.4,14,17.6]);B.box(s*13.4,0,16,.8,2.6,24,K.white);B.box(s*13.4,2.6,16,1.6,.35,24,K.tile);pine(B,s*8.6,21.6,1.4);pine(B,s*9.4,10.4,1.5);toro(B,s*4.2,8.4,1.1)}
  for(let i=0;i<6;i++)B.ball(-10.6+i*.9,.2,13.4+(i%2)*.7,.6,.5,.5,K.stone2,{det:0});plum(B,10.4,13.4,1.2);
  // 御殿：前面是開放的走廊，後面是大廣間
  B.box(0,0,.4,32,.6,6.6,K.stone);for(let i=0;i<13;i++)B.box(0,.55,-2.6+i*.5,31.6,.06,.47,i%2?0xb07a4c:0xa57045,{noline:i%3});B.box(0,0,3.95,6,.2,.7,K.wood).box(0,.2,3.75,6,.2,.4,K.wood);B.box(0,0,-7,13.6,.6,8.4,K.stone).box(0,.56,-7,13.2,.06,8,0xc9c98f);for(let i=0;i<3;i++)B.box(-4.4+i*4.4,.62,-7,.07,.012,8,0x3f5a48,{noline:1});
  for(let i=0;i<9;i++){const x=-15.4+i*3.85;B.box(x,.6,3.5,.26,4,.26,K.dark);B.blocks.push([x-.13,3.37,x+.13,3.63])}for(let i=0;i<9;i++){const x=-15.4+i*3.85;if(Math.abs(x)<5)continue;B.box(x,.6,-3,.26,4,.26,K.dark)}B.box(0,4.5,3.5,31.4,.3,.3,K.dark);
  // 金色障壁畫
  const fus=(x,z,wd,r)=>{B.at(x,.6,z,r,()=>{B.box(0,0,0,wd,3.9,.14,K.dark).box(0,.15,.08,wd-.2,3,.05,K.gold);const n=Math.round(wd/2.2);for(let i=0;i<n;i++)B.box(-wd/2+(i+.5)*wd/n+wd/n/2,.1,.12,.07,3.1,.03,K.dark);
    B.cyl(-wd*.24,.2,.13,.1,.18,2.1,K.brown,{rz:-.35,seg:5,noline:1});B.box(wd*.04,2,.13,wd*.5,.14,.05,K.brown,{rz:.09,noline:1});for(let i=0;i<Math.max(4,wd*1.1);i++)B.ball(-wd*.38+i*(wd*.76/Math.max(4,wd*1.1)),2.2+Math.sin(i*2.1)*.42,.14,.55,.24,.06,i%2?K.pine:0x55805f,{det:1})})};
  fus(-10.8,-3.1,9.2,0);fus(10.8,-3.1,9.2,0);fus(0,-11,13,0);fus(-6.7,-7,8,Math.PI/2);fus(6.7,-7,8,-Math.PI/2);B.blocks.push([-15.6,-3.3,-6.4,-2.9],[6.4,-3.3,15.6,-2.9]);for(const s of[-1,1]){B.box(s*15.9,.6,.4,.2,4,6.6,K.white)}
  B.box(0,.6,-9.6,9,.28,2.4,0xd6d59c);B.blocks.push([-4.7,-11,4.7,-8.3]);B.box(0,4.6,-7,14.4,.2,9,0x6b4a34).box(0,4.55,.3,32,.2,7,0x6b4a34);roof(B,0,4.75,-3.6,36,20,6,0x5f6b80,{ridge:.5,up:.8,under:0x4a3226});B.tri([-7,7.2,4.6,7,7.2,4.6,0,10.6,1.2],K.white,{edge:[-7,7.2,4.6,0,10.6,1.2,0,10.6,1.2,7,7.2,4.6]});B.box(0,7.6,4.1,1.6,.9,.3,K.gold);
  for(let i=0;i<20;i++)pine(B,(i%2?1:-1)*rnd(17,30),rnd(-16,26),rnd(1.4,2.3));for(let i=0;i<18;i++)tree(B,rnd(-40,40),rnd(-40,-22),rnd(1.8,2.6),0,i%2?0x6f8a5a:0x8a9a5b);for(let i=0;i<10;i++)pine(B,-22+i*5,rnd(32,38),1.8);for(const m of[[-80,-80,60,28,0x8fb3b8],[30,-110,70,32,0x9fc0c2],[100,-20,50,26,0x8fb3b8],[-100,40,50,26,0x9fc0c2],[20,110,70,22,0x9fc0c2]])mountain(B,...m,-1);
  w.npc('stf','御殿的工作人員',{wear:'staff',c:K.ai,c2:K.gold,hair:'bun',glasses:1},2.2,6.4,-.2);w.npc('gd','導覽員 松本さん',{wear:'coat',c:0x7a4e33,scarf:K.gold,hair:'gray',hc:0xc9c4bb},13.6,.6,-1.5);w.npc('sam','扮成武士的解說員',{c:K.ai,c2:K.white,hair:'topknot'},4.9,-5.4,-.6);
  const yo=w.npc('yosh','',{c:0x2b2b33,c2:K.gold,hair:'topknot',s:.92},0,-9.6,0,.82);for(let i=0;i<4;i++)w.npc('bow'+i,'',{c:[0x5c6a7c,0x6a5f4a,0x4f6d5f,0x6b4a5a][i],hair:'topknot',s:.8},-2.7+i*1.8,-6.9,Math.PI,.62).g.scale.set(.8,.62,.8);
  const mv=w.npc('mv','',{wear:'coat',c:0xd98a94,hair:'long'},-9,-1.4,Math.PI);w.npc('mv2','',{wear:'coat',c:0x6b7fa8,hair:'short'},-10.2,-1.4,Math.PI);w.daruma('c1',-14.6,2.4,.6)},
 tasks:[{npc:'stf',goal:'進二之丸御殿',tip:'穿過唐門，工作人員在門口',t:'問怎麼進去',run:async()=>{await ask('c_shoes');await note('鞋子放進鞋櫃了。走廊在前面，走走看，注意聽腳下的聲音。')}},
  {npc:'gd',goal:'走走看會唱歌的走廊',tip:'上走廊後往右走到底',t:'問聲音的由來',run:async()=>{await say('音が 聞こえましたか？','oto ga kikoemashita ka?','有聽到聲音嗎？');await ask('c_bird')}},
  {npc:'sam',goal:'到大廣間看歷史現場',tip:'走廊中間往裡面走',t:'聽大廣間的故事',run:async()=>{await ask('c_end');await ask('c_photo');await say('ありがとうございました。','arigatō gozaimashita','謝謝您的參觀。')}}]};

// ───────── 6 金閣寺（傍晚） ─────────
SC.kinkaku={name:'金閣寺',sky:'gold',snow:1,start:[-17,21,-.6],mini:44,walk:[[-22,8.2,22,23],[15.5,-22,22,9]],map:[-25,-28,25,25],water:[[-15,-18,14,7]],places:[['總門',-17,24],['鏡湖池',0,2],['金閣',0,-15],['陸舟之松',18,8],['茶所',19,-23]],
 bye:'夕陽把金閣照得最亮。2/21 的世界文化遺產路線，到這裡走完了。',ride:'',
 build(B,w){const wx=[-15,14.5],wz=[-24,7.4];ground(B,-90,wz[1],90,90,-.01,0xd6c79c);ground(B,wx[1],-90,90,wz[1],-.01,0xb9b87f);ground(B,-90,-90,wx[0],wz[1],-.01,0x9aa56f);ground(B,wx[0],-90,wx[1],wz[0],-.01,0x8a9a62);
  B.box(0,-.01,14.5,44,.03,7,0xe6d8b4,{noline:1}).box(18.7,-.01,-7,5,.03,30,0xe6d8b4,{noline:1});
  // 金閣：另外再做一份上下顛倒的倒影
  const kin=b=>b.at(0,0,-14,0,()=>{b.box(0,-.1,0,11,.5,9.4,K.stone2);b.box(0,.4,0,8.6,.2,7.2,K.wood);b.box(0,.6,0,7.4,2.5,6,K.white);for(let i=0;i<5;i++)for(const s of[-1,1])b.box(-3.8+i*1.9,.6,s*3.1,.2,2.6,.2,K.dark);for(const s of[-1,1])for(let i=1;i<4;i++)b.box(s*3.8,.6,-3.1+i*1.55,.2,2.6,.2,K.dark);for(let i=0;i<4;i++)b.box(-2.85+i*1.9,.7,3.05,1.4,1.7,.08,K.dark,{noline:1});
    b.box(0,3.2,0,9.4,.18,8,0xdba32c);fenceB(b,4.6,3.9,3.38);b.box(0,3.38,0,7.4,2.3,6,0xf6cb45);for(let i=0;i<5;i++)for(const s of[-1,1])b.box(-3.6+i*1.8,3.38,s*3.05,.18,2.3,.14,0xdba32c);b.box(-1.8,3.6,3.06,1.4,1.6,.06,0xb87f1c).box(1.8,3.6,3.06,1.4,1.6,.06,0xb87f1c);roof(b,0,5.65,0,11.6,10,1.3,0x7a6350,{ridge:.42,top:2,up:.45,noridge:1,under:0xc9942a});
    b.box(0,6.75,0,5.9,.16,5.7,0xdba32c);fenceB(b,2.85,2.75,6.9);b.box(0,6.9,0,4.4,1.9,4.2,0xf6cb45);for(const s of[-1,1])for(const a of[-1.4,1.4])b.cyl(a,7.2,s*2.12,.02,.36,1.1,0xb87f1c,{seg:8,noline:1});b.box(0,6.95,2.13,1,1.5,.06,0xb87f1c);roof(b,0,8.75,0,7.4,7.2,1.7,0x7a6350,{ridge:.04,up:.5,noridge:1,under:0xc9942a});
    b.cyl(0,10.35,0,.2,.35,.3,0xdba32c);b.ball(0,11.05,0,.16,.26,.3,0xf6cb45).cyl(0,11.2,.24,.05,.07,.4,0xf6cb45,{rx:.3,noline:1}).ball(0,11.65,.36,.1,.1,.14,0xf6cb45);for(const s of[-1,1])b.box(s*.35,11.05,-.05,.6,.07,.34,0xf6cb45,{rz:s*.6});b.box(0,11.1,-.42,.24,.6,.07,0xf6cb45,{rx:-.5})});
  const fenceB=(b,x,z,y)=>{for(const s of[-1,1]){b.box(0,y+.5,s*z,x*2,.07,.07,K.gold2).box(s*x,y+.5,0,.07,.07,z*2,K.gold2);for(let i=0;i<=6;i++)b.box(-x+i*x/3,y,s*z,.07,.55,.07,K.gold2,{noline:1}).box(s*x,y,-z+i*z/3,.07,.55,.07,K.gold2,{noline:1})}};
  const isl=b=>{for(const[x,z,r]of[[-7,-3,1.7],[6.4,-2.2,1.5],[-1.4,1.6,1],[9.8,-9,1.6]]){b.ball(x,.05,z,r,.4,r*.8,K.moss,{det:1});b.ball(x+r*.8,.1,z+.2,.5,.5,.45,K.stone2,{det:0});if(r>1.2)pine(b,x,z,.72,.3)}};
  kin(B);isl(B);const rb=new Batch();kin(rb);isl(rb);const R1=rb.build(false);R1.scale.y=-1;R1.position.y=-.5;w.g.add(R1);
  const wt=new T.Mesh(new T.PlaneGeometry(wx[1]-wx[0]+2,wz[1]-wz[0]+2),new T.MeshBasicMaterial({color:0x3f7f92,transparent:true,opacity:.4,depthWrite:false}));wt.rotation.x=-Math.PI/2;wt.position.set((wx[0]+wx[1])/2,-.24,(wz[0]+wz[1])/2);w.g.add(wt);w.ticks.push(t=>R1.position.x=Math.sin(t*1.1)*.05);
  // 池底與周圍的山坡、樹
  B.box(-.25,-13,-8.3,29.4,.1,31.4,0x53706a,{noline:1});for(let i=0;i<46;i++){const a=i/46*2,L=a<1?[wx[0]+(wx[1]-wx[0])*a,wz[1]]:[wx[0]+(i%2?0:wx[1]-wx[0]),wz[0]+(wz[1]-wz[0])*(a-1)];B.ball(L[0]+rnd(-.3,.3),0,L[1]+rnd(-.3,.3),rnd(.5,.9),rnd(.3,.6),rnd(.45,.7),i%3?K.stone2:K.stone,{det:0})}
  for(let i=0;i<34;i++)(i%3?pine:cedar)(B,rnd(-30,14),rnd(-44,-26),rnd(1.7,2.9));for(let i=0;i<20;i++)(i%2?pine:tree)(B,rnd(-34,-18),rnd(-24,6),rnd(1.5,2.5));for(let i=0;i<22;i++)(i%2?cedar:tree)(B,rnd(25,42),rnd(-30,30),rnd(1.7,2.7));for(let i=0;i<16;i++)tree(B,-40+i*5,rnd(27,36),rnd(1.6,2.4),0,i%2?0x7f8a4f:0xa58a4e);
  // 陸舟之松
  B.at(18.4,0,11.4,0,()=>{B.cyl(-1,0,0,.16,.26,1.3,K.brown,{rz:.3});for(let i=0;i<8;i++)B.ball(-2+i*.62,1.1+Math.sin(i*.45)*.75,0,.7,.32,.62,i%2?K.pine:0x55805f);B.box(.4,.65,.5,4.4,.07,.07,0xc9b06a);for(let i=0;i<5;i++)B.cyl(-1.6+i,0,.5,.04,.04,.7,0xc9b06a,{seg:5,noline:1});B.block(.2,0,4.6,1.3)});
  gate(B,-17,25.6,.85,0,{two:0,col:K.dark,t:'鹿苑寺'});B.box(3,0,24.6,31,2.2,.6,K.white);roof(B,3,2.2,24.6,31.4,1.5,.55,K.tile,{ridge:.97});B.box(-22.6,0,24.6,4,2.2,.6,K.white);
  B.at(-10.8,0,21.2,Math.PI,()=>{B.box(0,0,0,3.2,2.5,1.8,K.wood).box(0,1,.92,2.4,1,.05,0xf7dc9e,{glow:1}).box(0,.95,1.1,2.8,.1,.5,K.dark);roof(B,0,2.5,0,4.2,3,1,K.tile,{ridge:.6});B.sign('受付',0,2.28,.95,1.2,.4,{bg:'#c8402f',fg:'#fbf4e4'});B.block(0,0,3.3,2)});
  B.at(18.9,0,-24.6,0,()=>{hall(B,0,0,6.4,3.4,2.7,{rh:1.8,t:'朱印所'});B.box(0,.5,2.6,4,.6,.8,K.shu);B.block(0,2.6,4,.9)});chochin(B,16.2,1.7,-21.8,1.2);chochin(B,21.6,1.7,-21.8,1.2);for(const z of[-1,-10])toro(B,21.4,z,1.1);plum(B,16.4,-15,1.2);plum(B,-20,12,1.3,K.plumw);fence(B,-14,8.2,13,8.2,.65,0x8a6b45,0,2.2);
  for(const m of[[-50,-74,46,24,0x7f8a62],[30,-84,56,30,0x8c8560],[100,-40,50,26,0xb08f74],[-110,-30,50,26,0xb08f74],[0,-130,90,42,0xc0957a],[60,100,60,22,0xc0957a]])mountain(B,...m,-1);
  w.npc('tic','售票員 小林さん',{wear:'staff',c:0x5c4a66,c2:K.gold,hair:'bun'},-10.8,18.9,Math.PI);w.npc('art','寫生的畫家',{wear:'coat',c:0xa5562e,scarf:K.teal,hair:'cap',cap:0x3d2a22,beard:1,hc:0xb8b2a8},0,10,.4);B.at(1.2,0,9.4,.5,()=>{for(const a of[-.3,.3])B.cyl(a,0,0,.03,.03,1.5,K.wood,{seg:5});B.box(0,.8,.04,.9,.7,.05,K.white).box(0,.95,.08,.35,.35,.02,K.gold);B.block(0,0,.8,.4)});
  w.npc('book','看小說的大學生',{wear:'coat',c:0x3f5a7a,hair:'short',glasses:1,scarf:K.shu},17,2.4,.9);w.npc('shu','寫朱印的師父',{wear:'monk',c:0x3a3a44,c2:K.gold2,hair:'bald',glasses:1},17.6,-20.9,.3);
  crowd(w,[[-6,9.2,3.1,{wear:'coat',c:0xd98a94,hair:'long'}],[-5,9.2,3,{wear:'coat',c:0x4f7d6b,hair:'short'}],[6,9.2,3.2,{c:0x8a7fb0,c2:K.gold,hair:'bun'}],[10,9.3,3,{wear:'coat',c:0xe3b23c,hair:'cap',s:.78}]]);wander(w,'w1',{wear:'coat',c:0x6b7fa8,hair:'long',scarf:K.white},[[-14,15],[13,15.4]],1);wander(w,'w2',{wear:'coat',c:0x7f4a4a,hair:'short'},[[18.6,-16],[18.8,6]],1);w.daruma('g1',-21.2,9.4)},
 tasks:[{npc:'tic',goal:'買門票進場',tip:'門口旁邊的受付',t:'問幾點關門',run:async()=>{await ask('g_close');await ask('g_ticket')}},
  {npc:'art',goal:'到鏡湖池邊看金閣',tip:'池邊有人在寫生',t:'跟畫家看金閣',run:()=>ask('g_gold')},
  {npc:'book',goal:'聽聽金閣的故事',tip:'沿池子右邊的小路走',t:'問他在看什麼書',run:async()=>{await say('三島由紀夫の『金閣寺』です。','Mishima Yukio no "Kinkakuji" desu','三島由紀夫的《金閣寺》。');await ask('g_fire')}},
  {npc:'shu',goal:'求一枚御朱印',tip:'小路盡頭的朱印所',t:'求御朱印',run:async()=>{await ask('g_shuin');await say('お疲れさまでした。','otsukaresama deshita','辛苦了，今天走了好多路。');SFX.bell()}}]};
