'use strict';
/* 人物與小狐狸：動畫電影風的比例（約 5 頭身）。person({
   wear:'kimono|coat|down|duffle|monk|runner|happi|staff', c 衣服色, c2 腰帶或配色,
   hair:'short|part|curl|cap|gray|bald|topknot|bun|long|bob|pony|maiko', hc 髮色, sex:'f'|'m', skin 膚色,
   bottom:'pants|skirt', pants 褲色, scarf 色, beanie 色, glasses, beard, band 色, shawl, haori 色, s 大小 }) 腳底在 y=0 */
// 一圈一圈疊起來的平滑曲面：rings=[[y, 左右半徑, 前後半徑, x 偏移, z 偏移], …] 由下到上
function loft(B,rings,col,o={}){const n=o.seg||14,sq=o.sq||1,P=rings.map(([y,a,b,cx=0,cz=0])=>Array.from({length:n},(_,j)=>{const t=j/n*Math.PI*2,c=Math.cos(t),s=Math.sin(t),f=v=>Math.sign(v)*Math.pow(Math.abs(v),sq);return[cx+f(c)*a,y,cz+f(s)*b]}));
  const m=P.length,N=P.map((r,i)=>r.map((_,j)=>{const a=P[Math.max(0,i-1)][j],b=P[Math.min(m-1,i+1)][j],c=P[i][(j+n-1)%n],d=P[i][(j+1)%n],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];return[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]].map(q=>-q)}));
  const p=[],q=[];for(let i=0;i<m-1;i++)for(let j=0;j<n;j++){const k=(j+1)%n;if(o.open&&Math.abs((j+.5)/n*Math.PI*2-Math.PI/2)<o.open)continue;for(const[a,b]of[[i,j],[i+1,j],[i+1,k],[i,j],[i+1,k],[i,k]]){p.push(...P[a][b]);const v=N[a][b],l=Math.hypot(...v)||1;q.push(-v[0]/l,-v[1]/l,-v[2]/l)}}
  // 上下封口
  if(!o.open)for(const[i,d]of[[0,-1],[m-1,1]]){const c=[0,1,2].map(k=>P[i].reduce((a,b)=>a+b[k],0)/n);for(let j=0;j<n;j++){const a=P[i][j],b=P[i][(j+1)%n];p.push(...c,...(d>0?b:a),...(d>0?a:b));q.push(0,d,0,0,d,0,0,d,0)}}
  return B.shape(wind(p,q),col,new T.Matrix4(),o)}
// 頭的座標：az 左右（0 是正前方）、el 上下、r 離頭皮多遠
const E=(az,el,r=1)=>[Math.sin(az)*Math.cos(el)*.142*r,.165+Math.sin(el)*.16*r,Math.cos(az)*Math.cos(el)*.146*r-.004];
const HEAD=()=>{const g=new T.SphereGeometry(1,36,28),p=g.attributes.position,u=g.attributes.uv,e=(a,b)=>Math.exp(-(a*a+b*b));for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),lo=Math.max(0,-y),jaw=1-.36*Math.pow(lo,2.1)+.03*e((lo-.32)/.25,0);let Z=z*(z>0?.95:1.02);
    if(z>0)Z+=.075*e(x/.085,(y+.27)/.075)+.03*e(x/.07,(y+.12)/.14)-.03*e((Math.abs(x)-.38)/.2,(y+.02)/.16)+.03*e(x/.3,(y+.78)/.2);
    u.setXY(i,z>0?.5+x*.5:(x<0?0:1),.5+y*.5);p.setXYZ(i,x*jaw*.142,y*.16,Z*.146)}g.computeVertexNormals();return g};
let headG=null;const FACES={};
function faceMat(o,f){const kid=(o.s||1)<.9&&!o.old,old=!!o.old,maiko=o.hair=='maiko',hex=v=>'#'+new T.Color(v).getHexString(),sk=hex(o.skin??K.skin),hc=old?'#a39c94':hex(o.hc??0x2a201d),key=[sk,hc,f,old,kid,maiko].join();if(FACES[key])return FACES[key];
  const make=shut=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=maiko?'#fbf1ea':sk;x.fillRect(0,0,512,512);x.lineCap=x.lineJoin='round';
    const blob=(X,Y,r,col,sy=1)=>{x.save();x.translate(X,Y);x.scale(1,sy);const g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');x.fillStyle=g;x.fillRect(-r,-r,r*2,r*2);x.restore()};
    const curve=(w,col,...p)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(p[0],p[1]);x.bezierCurveTo(...p.slice(2));x.stroke()};
    for(const a of[-1,1])blob(256+a*122,330,58,f||kid?'#f0705a66':'#d8705a38',.72);blob(256,322,20,'#d8705a40',.8);
    const h=(f?1:.82)*(kid?1.12:1)*(old?.72:1),w=f||kid?1:.94;
    for(const a of[-1,1]){x.save();x.translate(256+a*93,268);x.scale(a*w,h);
      if(shut){curve(7,'#3a241c',-36,6,-18,24,18,24,38,4);if(f)curve(5,'#3a241c',34,8,40,9,44,6,47,2)}
      else{x.beginPath();x.moveTo(-36,10);x.bezierCurveTo(-28,-44,24,-50,40,-4);x.bezierCurveTo(34,34,-20,40,-36,10);x.closePath();x.save();x.fillStyle='#fffaf6';x.fill();x.clip();
        const g=x.createLinearGradient(0,-36,0,34);g.addColorStop(0,'#1f120d');g.addColorStop(.5,'#4a2c1c');g.addColorStop(1,'#a8703f');x.fillStyle=g;x.beginPath();x.ellipse(1,-2,26,33,0,0,7);x.fill();x.fillStyle='#120a08';x.beginPath();x.ellipse(1,-3,11,15,0,0,7);x.fill();
        x.fillStyle='#3a1c1440';x.fillRect(-44,-50,90,24);x.fillStyle='#fff';x.beginPath();x.ellipse(1-a*9,-14,7.5,9,0,0,7);x.fill();x.fillStyle='#ffffffb0';x.beginPath();x.arc(1+a*9,14,4,0,7);x.fill();x.restore();
        x.strokeStyle='#2c1a14';x.lineWidth=f?9:7;x.beginPath();x.moveTo(-37,10);x.bezierCurveTo(-28,-45,24,-51,41,-4);x.stroke();if(f){x.lineWidth=6;x.beginPath();x.moveTo(38,-8);x.quadraticCurveTo(46,-9,51,-17);x.stroke()}
        curve(2.4,'#8a5040a0',-26,-42,-8,-57,22,-54,38,-30);curve(2.2,'#8a504080',-14,34,0,38,22,34,33,16)}
      x.restore();x.save();x.translate(256+a*93,268);x.scale(a,1);x.globalAlpha=.86;const by=old?-60:-66*(f?1:.92);curve(f?7:11,hc,-32,by+8,-12,by-8,18,by-9,42,by+5);x.globalAlpha=1;
      if(old){curve(3,'#a8705888',50,-4,58,-2,62,-6,68,-10);curve(3,'#a8705888',50,8,58,12,62,12,68,10);curve(3.5,'#a8705880',-46,72,-34,86,-28,104,-26,122)}x.restore()}
    curve(3.5,'#b8685670',247,333,252,338,260,338,265,333);
    if(maiko){x.fillStyle='#c8242e';x.beginPath();x.moveTo(236,374);x.quadraticCurveTo(248,364,256,369);x.quadraticCurveTo(264,364,276,374);x.quadraticCurveTo(256,392,236,374);x.fill()}
    else{curve(5,f?'#b5483f':'#9a5244',230,371,242,384,270,384,282,371);blob(256,392,20,f?'#e0706a58':'#c8806a40',.45)}
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.MeshLambertMaterial({map:t,emissive:0x5c5450,emissiveMap:t})};
  return FACES[key]=[make(0),make(1)]}
// 三角形的正反面對齊法線，不然光會打在背面
function wind(p,n){for(let i=0;i<p.length;i+=9){const a=[0,1,2].map(k=>p[i+3+k]-p[i+k]),b=[0,1,2].map(k=>p[i+6+k]-p[i+k]),d=(a[1]*b[2]-a[2]*b[1])*n[i]+(a[2]*b[0]-a[0]*b[2])*n[i+1]+(a[0]*b[1]-a[1]*b[0])*n[i+2];if(d<0)for(let k=0;k<3;k++){[p[i+3+k],p[i+6+k]]=[p[i+6+k],p[i+3+k]];[n[i+3+k],n[i+6+k]]=[n[i+6+k],n[i+3+k]]}}return{p,n}}
// 一束頭髮：沿著曲線走，前端收尖
function lock(b,pts,w,th,col,o={}){const cv=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n=o.n||7,m=o.m||6,P=[],N=[],p=[],q=[],C=new T.Vector3(),S1=new T.Vector3(),U=new T.Vector3();
  for(let i=0;i<=n;i++){const t=i/n,c=cv.getPoint(t),d=cv.getTangent(t);C.set(0,Math.max(Math.min(c.y,.2),-.1),-.01);U.copy(c).sub(C).normalize();S1.crossVectors(d,U).normalize();U.crossVectors(S1,d).normalize();const k=o.full?Math.sqrt(Math.max(0,1-Math.pow(t,5))):Math.pow(Math.sin(Math.PI*Math.min(1,.2+t*.8)),.75);const a=[],e=[];
    for(let j=0;j<m;j++){const A=j/m*Math.PI*2,x=Math.cos(A),y=Math.sin(A);a.push([c.x+(S1.x*x*w+U.x*y*th)*k,c.y+(S1.y*x*w+U.y*y*th)*k,c.z+(S1.z*x*w+U.z*y*th)*k]);const nx=S1.x*x*th+U.x*y*w,ny=S1.y*x*th+U.y*y*w,nz=S1.z*x*th+U.z*y*w,l=Math.hypot(nx,ny,nz)||1;e.push([nx/l,ny/l,nz/l])}P.push(a);N.push(e)}
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=(j+1)%m;for(const[a,c]of[[i,j],[i,k],[i+1,k],[i,j],[i+1,k],[i+1,j]]){p.push(...P[a][c]);q.push(...N[a][c])}}
  b.shape(wind(p,q),col,new T.Matrix4(),{k:o.k??12})}
// 頭皮上的一層頭髮，髮際線在前面高、後面低
function scalp(b,col,r=1.07){const A=26,V=8,p=[],n=[],ss=(a,c,t)=>{t=Math.max(0,Math.min(1,(t-a)/(c-a)));return t*t*(3-2*t)},at=(i,j)=>{const az=i/A*Math.PI*2-Math.PI,a=Math.abs(az),lo=.72-.75*ss(.75,1.35,a)-.75*ss(1.5,2.1,a),el=Math.PI/2+(lo-Math.PI/2)*j/V,q=E(az,el,r*(j==V?.985:1)),l=Math.hypot(q[0],q[1]-.165,q[2]);return[q,[q[0]/l,(q[1]-.165)/l,q[2]/l]]};
  for(let i=0;i<A;i++)for(let j=0;j<V;j++)for(const[a,c]of[[i,j],[i,j+1],[i+1,j+1],[i,j],[i+1,j+1],[i+1,j]]){const[v,u]=at(a,c);p.push(...v);n.push(...u)}b.shape(wind(p,n),col,new T.Matrix4(),{k:12})}
function hairDo(b,H,col,f,hat){const L=(P,w,th=.02,o)=>lock(b,P,w,th,col,o),c2=col,up=hat?1.04:1.12,s=[-1,1];if(H=='bald')return;scalp(b,col,hat?1.05:1.075);
  const bang=(a0,a1,el,w,r=1.13)=>L([E(a0,1.25,1.05),E(a0+(a1-a0)*.35,1,hat?1.06:up+.03),E(a0+(a1-a0)*.75,.66,r),E(a1,el,r-.03)],w,.018);
  const side=(d,len,w=.03)=>L([E(d*.72,1.05,1.07),E(d*1.02,.5,1.14),E(d*1.14,-.1,1.13),[d*.142,len+.06,.052],[d*.128,len,.058]],w,.018);
  const back=(end,wide,curl,n=9)=>{for(let i=0;i<n;i++){const az=1.25+(Math.PI*2-2.5)*i/(n-1),x=Math.sin(az),z=Math.cos(az);L([E(az,.95,1.06),E(az,.25,1.13),E(az,-.35,1.14),[x*.15*wide,end+(.03-end)*.4,z*.14-.035],[x*.135*wide*curl,end+(i%2)*.025,z*.12*curl-.04]],.052,.026,{n:8})}};
  if(H=='maiko'){for(const d of s)b.ball(d*.13,.2,-.01,.055,.1,.1,col,{det:3,k:12});b.ball(0,.34,-.02,.115,.09,.12,col,{det:3,k:12}).ball(0,.13,-.15,.09,.09,.06,col,{det:3,k:12}).ball(0,.43,-.05,.07,.05,.075,col,{det:3,k:12});return}
  if(H=='topknot'){for(let i=-3;i<=3;i++)L([E(i*.3,.74,1.05),E(i*.32,1.15,1.11),[i*.008,.355,-.05]],.034,.014);b.ball(0,.36,-.05,.035,.03,.04,col,{det:2,k:12}).box(0,.37,-.03,.03,.028,.1,col,{k:12});return}
  if(!f){const part=H=='part',curl=H=='curl';
    if(curl){for(let i=0;i<30;i++){const az=i*2.4,el=1.35-i/30*1.35,q=E(az,Math.max(Math.abs(az%6.28-3.14)>1.9?.5:-.15,el),1.13);b.ball(...q,.04,.036,.04,col,{det:2,k:12})}for(let i=-3;i<=3;i++)b.ball(...E(i*.26,.52+(i&1)*.1,1.12),.034,.032,.026,col,{det:2,k:12})}
    else if(part){for(const[a,t,e]of[[-.3,-.72,.3],[-.25,-1,.12],[-.2,.2,.52],[-.15,.55,.4],[-.1,.82,.24],[-.05,1.05,.08]])bang(a,t,e,.042,1.16)}
    else for(const[a,t,e]of[[-.7,-.86,.2],[-.5,-.52,.34],[-.25,-.2,.26],[0,.1,.36],[.25,.42,.24],[.5,.7,.34],[.75,.95,.14]])bang(a,t,e,.036);
    for(const d of s)for(const[a,e]of[[1.15,-.08],[1.42,-.2]])L([E(d*(a-.15),1.05,1.07),E(d*a,.5,1.13),E(d*a,e,1.06)],.034,.018);
    if(!curl)for(let i=0;i<7;i++){const az=1.75+i*.465;L([E(az,1.2,1.06),E(az,.6,up+.03),E(az,-.1,1.12),E(az,-.78+(i%2)*.1,1.03)],.046,.022)}
    if(!hat&&!curl)for(let i=0;i<6;i++){const az=i*1.05+.4;L([E(az+2.4,1.35,1.06),E(az+1,1.42,1.2),E(az,1.02,1.17)],.036,.02)}return}
  if(H=='bob')for(const[a,t]of[[-.62,-.74],[-.42,-.5],[-.2,-.25],[0,0],[.2,.25],[.42,.5],[.62,.74]])bang(a,t,.24,.036,1.12);
  else for(const[a,t,e]of[[-.15,-.8,.16],[-.12,-.52,.3],[-.08,-.24,.4],[.02,.1,.38],[.1,.4,.32],[.14,.68,.2],[.16,.88,.08]])bang(a,t,e,.034);
  if(H=='long'){for(const d of s){side(d,-.07,.034);L([E(d*1,.95,1.07),E(d*1.3,.3,1.15),[d*.158,.03,.02],[d*.14,-.12,.045],[d*.12,-.2,.06]],.034,.022,{n:8})}back(-.27,1.02,.86,11)}
  else if(H=='bob'){for(const d of s){L([E(d*.85,1,1.07),E(d*1.1,.4,1.15),E(d*1.15,-.2,1.17),[d*.135,.022,.055]],.042,.024);L([E(d*1.1,1,1.07),E(d*1.35,.4,1.15),E(d*1.4,-.25,1.2),[d*.138,.015,.015]],.05,.026)}back(.015,1.1,.8,9)}
  else{for(const d of s){side(d,.055,.017);for(const[a,e]of[[1.1,.35],[1.4,.0],[1.75,-.35],[2.15,-.62]])L(H=='pony'?[E(d*a,e,1.05),E(d*(a+.5),.25,1.1),[0,.235,-.15]]:[E(d*a,e,1.05),E(d*(a+.4),.5,1.11),[0,.31,-.1]],.042,.014)}
    if(H=='pony'){b.ball(0,.235,-.165,.03,.03,.026,0x8a2f33,{det:2,k:0});for(const[x,w]of[[-.045,.03],[-.02,.036],[.02,.036],[.045,.03]])L([[x*.3,.24,-.17],[x*.9,.23,-.235],[x*1.3,.09,-.25],[x*.9,-.08,-.215],[x*.5,-.16,-.225]],w,.026,{n:8})}
    else{b.ball(0,.335,-.1,.066,.056,.062,col,{det:3,k:12});for(let i=0;i<4;i++){const a=i*1.57;L([[Math.cos(a)*.066,.31,-.1+Math.sin(a)*.062],[Math.cos(a+.9)*.062,.365,-.1+Math.sin(a+.9)*.058],[Math.cos(a+2)*.02,.392,-.1+Math.sin(a+2)*.02]],.026,.012)}}}}
const FEM=['bun','long','bob','pony','maiko'];
function person(o={}){
  const G=new T.Group(),Bd=new T.Group(),W=o.wear||'kimono',f=o.sex?o.sex=='f':FEM.includes(o.hair),skin=o.skin??(o.hair=='maiko'?0xfbf1ea:K.skin),soft=v=>{const h=new T.Color(v),q={};h.getHSL(q);return h.setHSL(q.h,q.s*.78,Math.min(.9,q.l*1.06+.02)).getHex()},c=soft(o.c??K.teal),c2=soft(o.c2??K.shu),dk=_mix(c,0x2a1c30,.26),lt=_mix(c,0xffffff,.2),long=W=='kimono'||W=='monk',m=f?1:1.08;
  Bd.scale.set(.95,.845,.95);G.add(Bd);
  if(o.hc!=null){const q={};new T.Color(o.hc).getHSL(q);o.old=o.hair=='gray'||q.l>.5&&q.s<.25&&o.me==null}else o.old=o.hair=='gray';
  const hc=o.hc??(o.hair=='gray'?0xb8b2aa:0x43322c),part=(fn,x=0,y=0,z=0,to=Bd)=>{const b=new Batch();b.k=8;fn(b);const g=b.build();g.position.set(x,y,z);to.add(g);return g};
  const coatW=['coat','duffle','down'].includes(W),gather=!!(o.scarf!=null);
  const torso=part(b=>{
    loft(b,[[1.3,.06,.06],[1.4,.044,.046],[1.56,.046,.05,0,.004]],skin,{k:0,seg:10});
    const sh=(r,k=1)=>[...r,[1.24,.158*m*k,.118*k],[1.31,.142*m*k,.106*k],[1.37,.1*m*k,.086*k],[1.41,.062*k,.062*k]];
    if(long){const w=W=='monk'?1.06:1,R0=sh([[.06,.15*w,.13*w],[.09,.158*w,.136*w],[.5,.158*w,.134*w],[.9,.152*m*w,.126*w],[1.05,.14*m*w,.118*w]],w);loft(b,R0,c,{seg:20});
      const sf=(x,y)=>{let i=0;while(i<R0.length-2&&y>R0[i+1][0])i++;const A=R0[i],B=R0[i+1],t=Math.max(0,Math.min(1,(y-A[0])/(B[0]-A[0]))),rx=A[1]+(B[1]-A[1])*t,rz=A[2]+(B[2]-A[2])*t;return rz*Math.sqrt(Math.max(.02,1-x*x/rx/rx))},
        strip=(p,wd,off,col,N=8)=>{const V=[];for(let i=0;i<=N;i++){const t=i/N,x=p[0]+(p[2]-p[0])*t,y=p[1]+(p[3]-p[1])*t,l=Math.hypot(p[2]-p[0],p[3]-p[1]),nx=-(p[3]-p[1])/l,ny=(p[2]-p[0])/l;V.push([-1,-.33,.33,1].map(k=>{const X=x+nx*wd/2*k,Y=y+ny*wd/2*k;return[X,Y,sf(X,Y)+off]}))}for(let i=0;i<N;i++)for(let k=0;k<3;k++)b.quad(V[i][k],V[i+1][k],V[i+1][k+1],V[i][k+1],col)};
      strip([-.056,1.4,.03,1.17],.034,.004,K.white);strip([-.074,1.39,.02,1.15],.03,.006,dk);strip([.056,1.4,-.05,1.15],.034,.009,K.white);strip([.074,1.39,-.035,1.13],.032,.012,dk);strip([.05,.9,-.03,.09],.012,.004,dk);
      if(W=='monk'){strip([.09,1.34,-.12,.8],.13,.02,c2,12);strip([.09,1.34,-.12,.8],.012,.024,dk,12)}
      else{loft(b,f?[[.94,.156*m,.13],[1.06,.156*m,.134],[1.17,.158*m,.13]]:[[.9,.162*m,.136],[.98,.16*m,.136]],c2,{seg:20});if(f){loft(b,[[1.045,.162*m,.139],[1.07,.162*m,.139]],K.white,{seg:20});b.box(0,.99,-.155,.2,.2,.08,c2).box(0,1.06,-.2,.21,.04,.03,_mix(c2,0xffffff,.3));
          for(let i=0;i<15;i++){const t=.4+i*.83,y=.12+(i*7%6)*.055,r=.011+(i%3)*.004;for(let q=0;q<5;q++)b.ball(Math.cos(t)*.156+Math.sin(t)*Math.cos(q*1.257)*r*1.3,y+Math.sin(q*1.257)*r*1.4,Math.sin(t)*.134-Math.cos(t)*Math.cos(q*1.257)*r*1.3,r,r,r*.7,i%2?lt:_mix(c2,0xffffff,.45),{k:0,det:0})}}
        if(o.haori||!f&&o.hair!='topknot')loft(b,[[.5,.186*m,.15,0,-.018],[1,.172*m,.138,0,-.018],[1.26,.172*m,.124,0,-.014],[1.36,.115*m,.092,0,-.01],[1.42,.072,.068,0,-.008]],o.haori||dk,{seg:28,open:.42})}
      if(o.shawl||f&&!o.near&&o.scarf==null&&o.hair!='maiko'&&(c&3)!=1)loft(b,[[1.12,.212,.15],[1.16,.216,.156],[1.27,.2,.145],[1.36,.14,.11],[1.42,.085,.08],[1.45,.08,.076]],o.shawl||0xf0e6da,{seg:20});
      for(const a of[-1,1])b.box(a*.066,.02,.03,.085,.03,.22,K.dark,{k:0}).ball(a*.066,.07,.035,.042,.042,.095,0xfaf6ee,{det:3,k:0})}
    else if(W=='runner'){loft(b,sh([[.84,.13*m,.105],[1,.126*m,.1]],.95),c,{seg:18});loft(b,[[.68,.155*m,.125],[.88,.135*m,.108]],0x2c3038,{seg:18});b.box(0,1.03,.106,.17,.14,.01,K.white,{k:0}).box(0,1.08,.112,.11,.045,.006,K.ai,{k:0})}
    else if(W=='happi'){loft(b,sh([[.72,.182*m,.142],[1,.162*m,.13]],1.04),c,{seg:20});for(const a of[-1,1])b.box(a*.035,.74,.134,.042,.48,.014,c2,{rx:.03}).box(a*.045,1.2,.108,.04,.17,.014,c2,{rz:-a*.12,rx:-.3});loft(b,[[.95,.168*m,.137],[1.01,.168*m,.137]],K.white,{seg:20});loft(b,[[.68,.14*m,.11],[.86,.142*m,.112]],0x333642,{seg:16})}
    else if(W=='staff'){loft(b,sh([[.78,.158*m,.126],[1,.146*m,.116]]),c,{seg:20});b.tri([-.05,1.375,.08,.05,1.375,.08,0,1.18,.126],K.white,{k:0}).box(0,1.19,.122,.028,.17,.012,c2,{rx:-.25,k:0});for(const y of[.86,.97,1.08])b.ball(0,y,.124,.011,.011,.008,K.gold,{k:0})}
    else if(W=='down'){const r=[];for(let i=0;i<=30;i++){const y=.74+i*.0205,t=y<1.02?1:1-(y-1.02)*.72,q=.016*Math.sqrt(Math.abs(Math.sin(Math.PI*i/5)));r.push([y,(.178*t+q)*m,.148*t+q])}r.push([1.4,.1,.092],[1.47,.094,.09]);loft(b,r,c,{seg:20});b.box(0,.76,.158,.014,.3,.02,dk,{k:0});for(const a of[-1,1])b.box(a*.1,.84,.15,.012,.11,.012,dk,{k:0,rz:a*.3});if(o.scarf==null)loft(b,[[1.35,.15,.1,0,-.05],[1.43,.13,.1,0,-.07],[1.48,.09,.06,0,-.1]],dk,{seg:16})}
    else if(coatW){const hem=W=='duffle'?.6:.46;loft(b,sh([[hem,.232*m,.19],[hem+.02,.234*m,.192],[.78,.186*m,.152],[1,.156*m,.128]],1.03),c,{seg:22});b.box(.014,hem+.02,.172,.01,.68-(hem-.46),.012,dk,{rx:-.09});
      if(W=='duffle'){for(const y of[.8,.95,1.1])b.box(0,y,.148,.11,.012,.014,0x5a4030,{k:0}).cyl(-.03,y-.018,.165,.012,.012,.05,0xe0c088,{rz:Math.PI/2,k:0});loft(b,[[1.29,.15,.09,0,-.055],[1.38,.135,.1,0,-.07],[1.45,.09,.06,0,-.105]],dk,{seg:16});for(const a of[-1,1])b.box(a*.115,.68,.142,.1,.11,.02,dk,{rx:-.1})}
      else{for(const a of[-1,1])b.tri([a*.01,1.08,.134,a*.1,1.25,.106,a*.042,1.39,.07],lt,{}).tri([a*.1,1.25,.108,a*.042,1.39,.072,a*.112,1.33,.075],lt,{});for(const y of[.74,.87,1])for(const a of[-1,1])b.ball(a*.04,y,.152-(y-.74)*.07,.013,.013,.008,dk,{k:0});b.box(0,.99,-.132,.2,.035,.02,dk)}}
    if(o.scarf!=null){const s=soft(o.scarf);loft(b,[[1.32,.085,.08,0,.01],[1.34,.128,.12,0,.014],[1.38,.142,.134,0,.016],[1.42,.128,.12,0,.012],[1.44,.13,.122,0,.01],[1.475,.126,.118,0,.008],[1.5,.09,.085,0,.004]],s,{seg:20});b.box(.055,1.09,.142,.08,.28,.028,s,{rx:-.1,rz:-.06}).box(.053,1.12,.16,.082,.02,.012,_mix(s,0xffffff,.4),{rx:-.1,rz:-.06});for(let i=0;i<6;i++)b.box(.022+i*.013,1.05,.155,.006,.045,.012,s,{rx:-.08})}
    if(o.bottom=='skirt'&&!long)loft(b,[[.42,.23,.19],[.44,.232,.192],[.7,.175,.145],[.92,.13,.105]],soft(o.pants??K.ai),{seg:22})});
  // 頭
  headG=headG||HEAD();const head=new T.Group();head.position.y=1.215;G.add(head);const FM=faceMat(o,f),fm=new T.Mesh(headG,FM[0]);fm.position.y=.165;fm.castShadow=true;fm.userData.keep=1;head.add(fm);
  part(b=>{const H=o.hair||'short',hat=H=='cap'||o.beanie!=null;
    for(const a of[-1,1])if(!['long','bob','maiko'].includes(H))b.ball(a*.142,.14,-.005,.016,.034,.024,skin,{det:2,k:0});
    hairDo(b,H,hc,f,hat);
    const ring=(rows,col,o2)=>loft(b,rows.map(([e,r,z=0])=>{const y=Math.sin(e);return[.165+y*.16*r,Math.cos(e)*.142*r,Math.cos(e)*.146*r,0,z-.004]}),col,{seg:22,...o2});
    if(H=='cap'){const cc=soft(o.cap??o.c??K.ai);ring([[.5,1.19],[.56,1.23],[.85,1.36],[1.12,1.36],[1.45,1.27]],cc);b.ball(0,.25,.135,.105,.012,.085,_mix(cc,0x000000,.2),{det:3,rx:.22});if(W=='staff')b.ball(0,.305,.158,.018,.018,.01,K.gold,{k:0,det:2})}
    if(o.beanie!=null){const bc=soft(o.beanie);ring([[.4,1.16],[.44,1.21],[.62,1.23],[.68,1.18]],_mix(bc,0xffffff,.16));ring([[.6,1.16],[.85,1.2],[1.15,1.21],[1.4,1.2],[1.54,1.18]],bc);for(let i=0;i<8;i++)b.ball(Math.cos(i*2.4)*.018,.372+(i%3)*.014,Math.sin(i*2.4)*.018,.026,.026,.026,0xfaf6ee,{det:1})}
    if(o.band!=null)ring([[.5,1.14],[.7,1.16]],soft(o.band));
    if(o.beard)b.ball(0,.03,.098,.055,.035,.038,hc,{det:3,k:12});
    if(o.glasses){const g=raw('ring2',()=>new T.TorusGeometry(1,.075,6,24));for(const a of[-1,1]){b.shape(g,0x3a2c28,b.loc(a*.052,.158,.141,.038,.035,.038,{ry:a*.28}),{k:0});b.box(a*.128,.166,.055,.005,.007,.11,0x3a2c28,{k:0,ry:-a*.36})}b.box(0,.162,.149,.03,.006,.006,0x3a2c28,{k:0})}
    if(H=='maiko'){for(let i=0;i<9;i++){const a=i*.7;b.ball(.125+Math.cos(a)*.032,.33+Math.sin(a)*.032,.075,.019,.019,.012,i%2?0xfaf6ee:K.plum,{det:1,k:0})}b.ball(.125,.33,.085,.014,.014,.01,K.gold,{det:1,k:0});for(let i=0;i<5;i++)b.ball(.15,.28-i*.03,.082,.01,.014,.01,i%2?0xfaf6ee:K.pink,{det:1,k:0});b.box(-.1,.36,.06,.06,.016,.012,K.gold,{k:0})}},0,0,0,head);
  // 手腳
  const pc=long?K.white:W=='runner'?skin:o.bottom=='skirt'?0x3a3440:soft(o.pants??(W=='staff'?0x2c3040:0x363c4a)),sc=o.shoe??(W=='runner'?c2:0x5a3f32),pk=W=='runner'?0:8;
  const leg=a=>{if(long)return null;const th=part(b=>loft(b,[[-.44,.05*m,.054],[-.2,.062*m,.066],[.03,.074*m,.08]],pc,{seg:14,k:pk}),a*.07,.86,0);
    const kn=part(b=>{loft(b,[[-.4,.036*m,.04],[-.3,.042*m,.046],[-.14,.05*m,.057,0,-.008],[.02,.05*m,.054]],pc,{seg:14,k:pk});if(coatW)loft(b,[[-.42,.05,.056],[-.24,.054,.06],[-.2,.06,.066],[-.17,.058,.064]],sc,{seg:14,k:0});b.ball(0,-.395,.035,.052,.05,.112,sc,{det:3,k:0}).box(0,-.44,.034,.09,.022,.21,_mix(sc,0x000000,.35),{k:0})},0,-.42,0,th);return[th,kn]};
  const slv=o.haori||c,arm=a=>{const sc2=long?slv:c,pf=W=='down',u=pf?.014:long?.012:W=='happi'?.012:.002,sl=(y0,y1,r0,r1)=>{const n=pf?12:4,R1=[];for(let i=0;i<=n;i++){const t=i/n,r=r0+(r1-r0)*t+u+(pf?.009*Math.sqrt(Math.abs(Math.sin(Math.PI*i/4)))-.003:0);R1.push([y0+(y1-y0)*t,r*m,r*1.06])}return R1};
      const up=part(b=>{if(W=='runner'){loft(b,[[-.17,.045,.048],[-.02,.052*m,.054],[.03,.03,.034]],c,{seg:14});loft(b,[[-.27,.034,.036],[-.15,.038,.04]],skin,{seg:12,k:0})}else loft(b,[...sl(-.27,-.02,.044,.054),[.02,(.044+u)*m,.048+u],[.045,.024,.026]],sc2,{seg:14})},a*.142*m,1.3,0),
        fo=part(b=>{if(W=='runner')loft(b,[[-.24,.024,.026],[-.1,.032,.034],[.02,.034,.036]],skin,{seg:12,k:0});else{loft(b,[...sl(-.2,.0,.036,.044),[.03,.036+u,.038+u]],sc2,{seg:14});if(long)loft(b,[[-.33,.016,.075,0,-.05],[-.31,.022,.1,0,-.05],[-.16,.03,.092,0,-.035],[.02,.034,.05]],sc2,{seg:14});else if(coatW)loft(b,[[-.205,.042*m+u,.045+u],[-.165,.043*m+u,.046+u]],pf?dk:lt,{seg:14})}
          const gl=coatW&&o.glove!=null?o.glove:skin;b.ball(0,-.25,.006,.026,.05,.034,gl,{det:3,k:0}).ball(-a*.014,-.235,.036,.012,.028,.014,gl,{det:2,k:0})},0,-.255,0,up);up.fore=fo;return up};
  const L=leg(-1),Rr=leg(1),A=arm(-1),Z=arm(1),ph=rnd(0,6),s=(o.s||1)*(f?1:1.05);G.scale.setScalar(s);const pose=long?.17:W=='down'?.2:.13;
  return{g:G,head,arms:[A,Z],o,yaw:0,talk:0,wave:o.wave,tick(t,v){const run=W=='runner',q=t*(run?13:10)+ph,w=v?Math.sin(q):0,k=run?.85:.5;
    if(L){L[0].rotation.x=w*k;Rr[0].rotation.x=-w*k;L[1].rotation.x=v?Math.max(.05,Math.cos(q)*-(run?1.5:.85)):.02;Rr[1].rotation.x=v?Math.max(.05,Math.cos(q)*(run?1.5:.85)):.02}
    A.rotation.set(-w*(run?.9:.4)+.05,0,-pose);Z.rotation.set(w*(run?.9:.4)+.05,0,pose);A.fore.rotation.set(run&&v?-1.5:-.28-(v?.12:0),0,.1);Z.fore.rotation.set(run&&v?-1.5:-.28-(v?.12:0),0,-.1);
    head.position.y=1.215+Math.sin(t*1.8+ph)*.003;head.rotation.z=Math.sin(t*.7+ph)*.035;torso.scale.z=1+Math.sin(t*1.8+ph)*.012;const bob=v?Math.abs(Math.cos(q))*(run?.045:.02):0;
    fm.material=FM[(t*.9+ph)%3.7<.13?1:0];
    if(this.talk>0){this.talk-=.016;head.rotation.x=Math.sin(t*6)*.04;Z.rotation.x=-.35+Math.sin(t*3.4)*.08;Z.fore.rotation.x=-1.25+Math.sin(t*4)*.18}else head.rotation.x=0;
    if(this.bow>0){this.bow-=.02;G.rotation.x=Math.sin(Math.min(1,this.bow)*Math.PI)*.35}else G.rotation.x=0;
    if(this.wave){Z.rotation.x=0;Z.rotation.z=2.2;Z.fore.rotation.set(0,0,.45+Math.sin(t*8+ph)*.35)}if(o.cheer){for(const[a,d]of[[A,-1],[Z,1]]){a.rotation.x=0;a.rotation.z=d*(2.55+Math.sin(t*8+ph)*.22);a.fore.rotation.set(0,0,d*.25)}G.position.y=this.y0+Math.abs(Math.sin(t*5+ph))*.07}else if(bob)G.position.y+=bob},y0:0}}
function fox(){const b=new Batch(),W=0xfaf4ea,C=0xf0e2d0;b.k=8;const F=(x,y,z,a,c,d,col=W,o={})=>b.ball(x,y,z,a,c,d,col,{det:3,...o}),tube=(P,w,th,n=12)=>lock(b,P,w,th,W,{n,m:14,k:8});
  tube([[0,.24,-.27],[0,.27,-.15],[0,.27,.02],[0,.3,.14],[0,.38,.21]],.098,.105);F(0,.3,.13,.082,.1,.075);F(0,.262,-.23,.085,.088,.08);for(const[x,z]of[[-.045,.13],[.045,.13],[-.055,-.16],[.055,-.16]]){b.cyl(x,.02,z,.026,.032,.24,W,{seg:12});F(x,.026,z+.015,.032,.026,.042)}
  F(0,.49,.22,.128,.112,.115);for(const a of[-1,1])F(a*.07,.455,.25,.062,.052,.06);F(0,.452,.325,.042,.034,.06);F(0,.47,.382,.015,.011,.01,0x3a2620);
  for(const a of[-1,1]){b.cyl(a*.078,.555,.2,.006,.052,.15,W,{seg:14,rz:-a*.2}).cyl(a*.08,.56,.222,.004,.034,.115,0xe9a79c,{seg:12,rz:-a*.2});F(a*.058,.5,.322,.017,.021,.01,0x2a1a16);F(a*.054,.507,.331,.005,.006,.004,0xffffff);b.box(a*.075,.532,.312,.034,.007,.008,K.shu,{rz:-a*.4});F(a*.085,.462,.302,.02,.013,.01,0xf3b8a8)}
  b.cyl(0,.375,.175,.088,.1,.03,K.shu,{seg:20,rx:.35});F(0,.35,.27,.02,.02,.02,K.gold);tube([[0,.26,-.24],[0,.3,-.36],[0,.44,-.42],[.02,.58,-.37],[.03,.66,-.28]],.09,.09,14);F(.03,.64,-.3,.035,.04,.035,C);return b.build()}
function daruma(){const b=new Batch();b.k=0;b.ball(0,.26,0,.26,.27,.25,K.shu,{det:3}).ball(0,.32,.13,.17,.14,.14,K.white,{det:3});for(const a of[-1,1])b.ball(a*.07,.34,.255,.035,.04,.02,K.black,{det:2}).box(a*.08,.41,.24,.1,.025,.03,K.black,{rz:a*.3});b.box(0,.25,.265,.08,.02,.02,K.black).box(0,.08,.24,.14,.12,.03,K.gold);return b.build()}
