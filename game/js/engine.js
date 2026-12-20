'use strict';
// 3D 引擎：積木 Batch（整個場景合成一個模型）、材質（木紋、瓦、石、雪、水）、屋頂、樹、招牌、天空。人物在 people3d.js
const T=THREE;
const K={shu:0xc4482f,ai:0x232c40,paper:0xefe4cd,sand:0xcdb48c,wood:0x8a6046,dark:0x6a4e40,tile:0x66707c,tile2:0x57606c,white:0xf4ecdc,stone:0xb8b2a8,stone2:0x9c978e,
  green:0x64825a,pine:0x4a6e56,moss:0x72804f,gold:0xd3a238,gold2:0xb58528,plum:0xcf5674,plumw:0xf3e1e3,water:0x4a93a8,snow:0xf3f5f7,lamp:0xffb866,skin:0xf9d6ba,brown:0x54402f,black:0x202126,pink:0xdf95a2,teal:0x3b6a78,road:0xcfc3b0};
// 顏色對應的材質：1 瓦 2 木 3 石 4 灰泥 5 葉 6 路面 7 水 8 布 9 草地
const KIND={};for(const[k,l]of[[1,[K.tile,K.tile2,0x5f6b80,0x6a5f5a,0x7a6350,0x6e5140,0x553c30,0x5a4536]],[2,[K.wood,K.dark,K.brown,0x5e4030,0xa9764f,0xb58259,0xc39a6b,0xb88d5e,0x8f6242,0xa87850,0xb07a4c,0xa57045,0x8a5a3c,0xa87146,0x3d2a22,0x6b4a34,0xc9a66a]],[3,[K.stone,K.stone2,0xc9bda2,0xd2c7ad,0xbfb296,0xc6baa0]],[4,[K.white,0xe8cfa0,0xe3cfa4,0xcfd3cc]],[5,[K.pine,K.green,K.moss,0x55805f]],[6,[K.road]],[11,[0xd8c9a4,0xdcd0b2,0xe4d8ba,0xe8ddc0,0xe6d8b4,0xd9ccac,0x8b8e94]],[7,[K.water]],[9,[0x9da777,0x9c9a74,0xa3a67a,0xb5b083]]])for(const c of l)KIND[c]=k;
const _c=new T.Color(),_v=new T.Vector3(),_n=new T.Matrix3();
const GC={};
function raw(key,make){ // 共用的基本形：頂點、法線、邊線
  if(GC[key])return GC[key];
  let g=make();if(g.index)g=g.toNonIndexed();if(key=='m')g.computeVertexNormals();if(key=='leaf'){const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){_v.fromBufferAttribute(p,i).normalize();n.setXYZ(i,_v.x,_v.y,_v.z)}}
  return GC[key]={p:g.attributes.position.array,n:g.attributes.normal.array};
}
class Batch{
  constructor(){this.m=new T.Matrix4();this.s={p:[],n:[],c:[],k:[]};this.g={p:[],n:[],c:[],k:[]};this.signs=[];this.blocks=[]}
  at(x,y,z,ry,f){const o=this.m.clone();this.m.multiply(new T.Matrix4().makeRotationY(ry||0).setPosition(x,y,z));f(this);this.m.copy(o);return this}
  shape(r,col,loc,o={}){
    const M=new T.Matrix4().multiplyMatrices(this.m,loc),t=o.glow?this.g:this.s;_n.getNormalMatrix(M);_c.set(col);let kd=o.k??this.k??KIND[col]??0;if(this.indoor&&kd!=2&&kd!=4)kd=0;
    for(let i=0;i<r.p.length;i+=3){_v.set(r.p[i],r.p[i+1],r.p[i+2]).applyMatrix4(M);t.p.push(_v.x,_v.y,_v.z);_v.set(r.n[i],r.n[i+1],r.n[i+2]).applyMatrix3(_n).normalize();t.n.push(_v.x,_v.y,_v.z);t.c.push(_c.r,_c.g,_c.b);t.k.push(kd)}
    return this}
  loc(x,y,z,sx,sy,sz,o={}){return new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0)),new T.Vector3(sx,sy,sz))}
  // y 都是「底部」的高度（ball 是中心）
  box(x,y,z,w,h,d,col,o){return this.shape(raw('box',()=>new T.BoxGeometry(1,1,1)),col,this.loc(x,y+h/2,z,w,h,d,o),o)}
  cyl(x,y,z,r0,r1,h,col,o={}){const s=o.seg||10,k=r1?r0/r1:0,b=r1||r0;return this.shape(raw('c'+s+'_'+k.toFixed(2)+(r1?'':'x'),()=>new T.CylinderGeometry(r1?k:1,r1?1:0,1,s)),col,this.loc(x,y+h/2,z,b,h,b,o),o)}
  ball(x,y,z,a,b,c,col,o={}){if(!this.indoor&&this.k==null&&a>.28&&KIND[col]==5)return this.shape(raw('leaf',leaf),col,this.loc(x,y,z,a*1.06,b*1.06,c*1.06,{ry:x*3+z}),o);return this.shape(raw('i'+(o.det??1),()=>new T.IcosahedronGeometry(1,o.det??1)),col,this.loc(x,y,z,a,b,c,o),{noline:1,...o})}
  tri(pts,col,o={}){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.computeVertexNormals();const p=g.attributes.position.array;
    return this.shape({p,n:g.attributes.normal.array},col,new T.Matrix4(),o)}
  quad(a,b,c,d,col,o){return this.tri([...a,...b,...c,...a,...c,...d],col,{edge:[...a,...b,...b,...c,...c,...d,...d,...a],...o})}
  // 不能走的方塊，會跟著目前的位置與旋轉
  block(x,z,w,d){let a=1e9,b=1e9,c=-1e9,e=-1e9;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){_v.set(x+i*w/2,0,z+j*d/2).applyMatrix4(this.m);a=Math.min(a,_v.x);c=Math.max(c,_v.x);b=Math.min(b,_v.z);e=Math.max(e,_v.z)}this.blocks.push([a,b,c,e]);return this}
  sign(txt,x,y,z,w,h,o={}){const M=new T.Matrix4().multiplyMatrices(this.m,this.loc(x,y,z,1,1,1,o));this.signs.push({txt,w,h,o,M});return this}
  build(shadow=true){
    const G=new T.Group(),mk=(t,mat)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(t.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(t.n,3));g.setAttribute('color',new T.Float32BufferAttribute(t.c,3));g.setAttribute('kd',new T.Float32BufferAttribute(t.k,1));return new T.Mesh(g,mat)};
    if(this.s.p.length){const m=mk(this.s,MAT);m.castShadow=m.receiveShadow=shadow;G.add(m)}
    if(this.g.p.length)G.add(mk(this.g,GLOW));
    for(const s of this.signs){const m=new T.Mesh(new T.PlaneGeometry(s.w,s.h),new T.MeshBasicMaterial({map:text(s.txt,s.w,s.h,s.o),transparent:!!s.o.clear,side:s.o.two?T.DoubleSide:T.FrontSide}));m.applyMatrix4(s.M);m.userData.sign=1;G.add(m)}
    return G}
}
// 樹葉：表面凹凸不平的團塊
const leaf=()=>{const g=new T.IcosahedronGeometry(1,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.13*Math.sin(x*7+y*5)*Math.cos(z*8-y*4)+.07*Math.sin(x*17+z*13+y*11);p.setXYZ(i,x*k,y*k,z*k)}return g};
// 雜訊貼圖：四個通道是粗細不同的雜訊，左右上下可以接起來
const NOISE=(()=>{const n=256,d=new Uint8Array(n*n*4);let s=91;const rd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let ch=0;ch<4;ch++){const o=new Float32Array(n*n);let amp=1,sum=0;for(let c=[4,8,32,2][ch],k=0;k<4&&c<=128;k++,c*=2,amp*=.5){const g=Array.from({length:c*c},rd);sum+=amp;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*c,v=y/n*c,a=u|0,b=v|0,f=u-a,h=v-b,F=f*f*(3-2*f),G=h*h*(3-2*h),q=(i,j)=>g[(j%c)*c+i%c];o[y*n+x]+=amp*((q(a,b)*(1-F)+q(a+1,b)*F)*(1-G)+(q(a,b+1)*(1-F)+q(a+1,b+1)*F)*G)}}for(let i=0;i<n*n;i++)d[i*4+ch]=Math.max(0,Math.min(255,((o[i]/sum-.5)*1.7+.5)*255))}
  const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();
const UNI={uN:{value:NOISE},uSnow:{value:1},uT:{value:0},uSky:{value:new T.Color(0xbfd0da)}};
const MAT=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),GLOW=new T.MeshBasicMaterial({vertexColors:true});
MAT.onBeforeCompile=h=>{Object.assign(h.uniforms,UNI);
  h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nattribute float kd;varying float vK;varying vec3 vW,vWN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvK=kd;vW=(modelMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*normal;');
  h.fragmentShader=h.fragmentShader.replace('#include <common>','#include <common>\nvarying float vK;varying vec3 vW,vWN;uniform sampler2D uN;uniform float uSnow,uT;uniform vec3 uSky;').replace('#include <color_fragment>',`#include <color_fragment>
  float K=floor(vK+.5);vec3 Nw=normalize(vWN);if(!gl_FrontFacing)Nw=-Nw;vec3 aN=abs(Nw);
  vec2 q=aN.y>.7?vW.xz:(aN.x>aN.z?vW.zy:vW.xy);
  vec4 big=texture2D(uN,q*.045),mid=texture2D(uN,q*.31);float sn=0.;
  if(K==1.){ // 瓦：順著斜面一條條
    vec2 d=vec2(-Nw.z,Nw.x)/max(.001,length(Nw.xz));float t=dot(vW.xz,d)*3.4,w=clamp(1.25-fwidth(t)*2.,0.,1.),c=abs(fract(t)-.5)*2.;float y=vW.y*5.2,wy=clamp(1.-fwidth(y)*2.,0.,1.);
    float on=step(.12,length(Nw.xz))*step(.2,Nw.y);diffuseColor.rgb*=.82+.36*mid.g;diffuseColor.rgb*=mix(1.,mix(.5,1.22,smoothstep(.05,.8,c)),w*on)*mix(1.,mix(.62,1.,smoothstep(0.,.22,fract(y))),wy*w*on);
    sn=smoothstep(.4,.62,Nw.y)*smoothstep(.3,.44,big.r*.6+mid.r*.4+.07*(1.-c)*w)*.97;
  }else if(K==2.){vec4 g=texture2D(uN,vec2(q.x*1.7+q.y*.02,q.y*.09)),g2=texture2D(uN,vec2(q.x*6.,q.y*.2));diffuseColor.rgb*=.84+.26*g.g+.12*g2.b;}
  else if(K==3.){diffuseColor.rgb*=.84+.2*mid.g+.1*texture2D(uN,q*1.6).b;sn=smoothstep(.75,.95,Nw.y)*smoothstep(.44,.74,big.g*.85+mid.r*.15)*.85;}
  else if(K==4.){diffuseColor.rgb*=.96+.06*big.g;}
  else if(K==5.){float n=texture2D(uN,(q+vW.zy*.3)*1.1).b;diffuseColor.rgb*=.75+.45*n;sn=smoothstep(.1,.62,Nw.y+(n-.5)*.5)*.96;}
  else if(K==6.){ // 石板路：掃過雪，縫裡留一點
    vec2 g=vW.xz/vec2(1.5,.95);g.x+=.5*mod(floor(g.y),2.);vec2 id=floor(g),fr=abs(fract(g)-.5),fw=fwidth(g);float r=fract(sin(dot(id,vec2(12.98,78.23)))*4375.5),far=clamp(1.2-max(fw.x,fw.y)*3.,0.,1.),ln=max(smoothstep(.485-fw.x,.5,fr.x),smoothstep(.476-fw.y,.5,fr.y))*far;
    diffuseColor.rgb*=.93+.12*mid.g+(r-.5)*.13*far;diffuseColor.rgb*=1.-.26*ln;sn=ln*smoothstep(.45,.62,big.g)*.7+smoothstep(.6,.82,big.r)*.5;}
  else if(K==11.){diffuseColor.rgb*=.94+.1*mid.g;sn=smoothstep(.36,.66,big.r*.8+mid.r*.2)*.85;}
  else if(K==9.){diffuseColor.rgb*=.8+.25*mid.g;sn=.72+.28*smoothstep(.36,.54,big.r*.8+mid.g*.2);}
  else if(K==10.){float a=texture2D(uN,vec2(vW.x+vW.z,vW.y*.6)*.012).r,b=texture2D(uN,vec2(vW.x-vW.z,vW.y*.5)*.05).g;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.38,.47),.6)*(.85+.3*b);sn=smoothstep(.12,.75,vW.y*.022+(a-.5)*.9+(b-.5)*.5)*.92;}
  else if(K==7.){vec3 V=normalize(cameraPosition-vW);vec2 r=(texture2D(uN,vW.xz*.12+vec2(uT*.012,uT*.03)).gb+texture2D(uN,vW.xz*.27-vec2(uT*.02,uT*.012)).bg-1.)*.35;vec3 n=normalize(vec3(r.x*.5,1.,r.y*.5));float f=.06+.94*pow(1.-max(0.,dot(V,n)),3.);diffuseColor.rgb=mix(diffuseColor.rgb*(.8+.5*big.g),uSky,clamp(f*.75+.04,0.,.6));}
  else if(K==8.){diffuseColor.rgb*=.97+.06*texture2D(uN,vec2(q.x+q.y,q.y-q.x)*3.).b;diffuseColor.rgb*=1.+.45*pow(1.-abs(dot(normalize(cameraPosition-vW),Nw)),3.);}
  else if(K==12.){vec3 V=normalize(cameraPosition-vW);float h=dot(Nw,normalize(V+vec3(0.,1.1,0.)));diffuseColor.rgb*=.82+.3*max(0.,Nw.y);diffuseColor.rgb+=(diffuseColor.rgb*1.5+vec3(.035,.026,.022))*smoothstep(.9,.99,h);diffuseColor.rgb*=1.+.5*pow(1.-abs(dot(V,Nw)),3.);}
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.8,.86,.96),vec3(.95,.95,.95),smoothstep(.3,.62,big.g*.65+mid.r*.35)),clamp(sn*uSnow,0.,1.));`)};
MAT.shadowSide=T.BackSide;
const JP='"Shippori Mincho","Yu Mincho","Hiragino Mincho ProN","Noto Serif TC",serif';
function text(txt,w,h,o={}){ // 招牌：bg 底色、fg 字色、v 直書
  const u=Math.min(256,1024/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*u);c.height=Math.round(h*u);const x=c.getContext('2d');
  if(!o.clear){x.fillStyle=o.bg||'#f3e7cf';x.fillRect(0,0,c.width,c.height)}
  if(o.rim){x.strokeStyle=o.rim;x.lineWidth=c.height*.05;x.strokeRect(x.lineWidth,x.lineWidth,c.width-2*x.lineWidth,c.height-2*x.lineWidth)}
  x.fillStyle=o.fg||'#1f2a44';x.textAlign='center';x.textBaseline='middle';
  if(o.draw)o.draw(x,c.width,c.height);
  else if(o.v){const a=[...txt],s=Math.min(c.width*.78,c.height*.9/a.length);x.font=`800 ${s}px ${JP}`;a.forEach((t,i)=>x.fillText(t,c.width/2,c.height/2+(i-(a.length-1)/2)*s*1.02))}
  else{let s=c.height*.66;x.font=`800 ${s}px ${JP}`;const m=x.measureText(txt).width;if(m>c.width*.88){s*=c.width*.88/m;x.font=`800 ${s}px ${JP}`}x.fillText(txt,c.width/2,c.height*.53)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}

// ───── 建築 ─────
function roof(B,x,y,z,w,d,h,col=K.tile,o={}){ // 寄棟／入母屋風的反翹屋頂；ridge 是屋脊佔寬度的比例
  const rg=o.ridge??.55,up=o.up??Math.min(w,d)*.045,N=4,ring=t=>{const k=1-t,a=w/2*(rg+(1-rg)*k),b=d/2*k+(o.top||0)*t,yy=y+h*Math.pow(t,1.45);
    const u=up*k*k;return[[-a,yy+u,-b],[0,yy,-b],[a,yy+u,-b],[a,yy,0],[a,yy+u,b],[0,yy,b],[-a,yy+u,b],[-a,yy,0]].map(p=>[p[0]+x,p[1],p[2]+z])};
  const pts=[],edge=[];let p=ring(0);
  for(let i=1;i<=N;i++){const q=ring(i/N);for(let j=0;j<8;j++){const k=(j+1)%8;pts.push(...p[k],...p[j],...q[j],...p[k],...q[j],...q[k]);if(j%2==0)edge.push(...p[j],...q[j]);if(i==1||i==N)edge.push(...(i==1?p:q)[j],...(i==1?p:q)[k])}p=q}
  B.tri(pts,col,{edge});const r=ring(0),un=[];for(let j=0;j<8;j++)un.push(x,y+.02,z,...r[j],...r[(j+1)%8]);B.tri(un,o.under||K.dark,{noline:1});
  if(!o.noridge)B.box(x,y+h-.04,z,w*rg+.2,Math.max(.12,h*.1),.22+(o.top||0)*2,o.rc||K.tile2);
  return B}
function pagoda(B,x,z,n,s,o={}){const red=o.red??K.wood;B.at(x,o.y||0,z,o.ry||0,()=>{
  B.box(0,0,0,5*s,.5*s,5*s,K.stone);let y=.5*s;
  for(let i=0;i<n;i++){const w=(3.4-i*.28)*s,h=(i?1.15:1.9)*s;B.box(0,y,0,w,h,w,K.white);
    for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])B.box(a*w/2,y,b*w/2,.2*s,h,.2*s,red);for(const a of[-1,1]){B.box(a*w/6,y,0,.12*s,h,w+.06*s,red);B.box(0,y,a*w/6,w+.06*s,h,.12*s,red)}
    if(i)B.box(0,y+.05*s,0,w+.5*s,.12*s,w+.5*s,red);B.box(0,y+h-.2*s,0,w+.7*s,.2*s,w+.7*s,red);
    y+=h;roof(B,0,y,0,w+2.3*s,w+2.3*s,.85*s,K.tile,{ridge:.3,top:w*.15,up:.2*s,noridge:1});y+=.5*s}
  B.cyl(0,y,0,.09*s,.12*s,3*s,K.gold2);for(let i=0;i<6;i++)B.cyl(0,y+(.7+i*.28)*s,0,.34*s-i*.03*s,.34*s-i*.03*s,.08*s,K.gold);B.ball(0,y+3*s,0,.15*s,.2*s,.15*s,K.gold)});
  B.at(0,0,0,0,()=>B.block(x,z,4.6*s,4.6*s))}
function machiya(B,x,z,ry,o={}){ // 町家：正面朝 +z
  const w=o.w||5,d=o.d||4.5,h=o.h||4.2,wall=o.wall||K.wood;B.at(x,o.y||0,z,ry,()=>{
    B.box(0,0,0,w,h,d,o.plaster||K.white).box(0,0,d/2,w,2.3,.16,wall);
    B.box(0,2.95,d/2,w*.86,.95,.12,K.dark);for(let i=0;i<9;i++)B.box(-w*.4+i*w*.1,2.98,d/2+.08,.09,.9,.06,wall,{noline:1});
    const dx=(o.door??1)*w*.24;B.box(dx,0,d/2+.06,1.25,2,.12,K.dark,{noline:1});
    if(o.kind)front(B,o.kind,dx,w,d/2,o);else{B.box(-dx,.55,d/2+.07,w*.42,1.35,.1,o.lit||0xf7dc9e,{glow:1});for(let i=0;i<8;i++)B.box(-dx-w*.2+i*w*.4/7,.5,d/2+.14,.07,1.45,.06,K.dark,{noline:1})}
    roof(B,0,2.35,d/2+.35,w+.3,1.5,.42,K.tile,{ridge:.94,noridge:1,up:.03});roof(B,0,h,0,w+.8,d+1.2,1.5,K.tile,{ridge:.9,up:.06});
    if(o.noren&&!o.kind){B.sign(o.noren,dx,1.72,d/2+.2,1.4,.62,{bg:o.nb||'#1f2a44',fg:'#fbf4e4'})}
    if(o.name&&o.kind){B.box(dx,2.86,d/2+.95,2.1,.7,.12,K.dark);B.sign(o.name,dx,3.21,d/2+1.02,1.95,.56,{bg:'#f3e7cf'})}
    else if(o.name){B.box(0,2.92,d/2+.95,Math.min(w*.72,3.4),.72,.12,K.dark);B.sign(o.name,0,3.28,d/2+1.02,Math.min(w*.68,3.2),.6,{bg:'#f3e7cf'})}
    if(o.lamp!==0)chochin(B,dx+(dx>0?-1.05:1.05),1.35,d/2+.55,.8,o.lampc);
    if(o.snow)B.box(0,h+1.42,0,w*.8,.12,.5,K.snow,{noline:1});
    B.block(0,.25,w,d+.6)})}
function chochin(B,x,y,z,s=1,col=K.lamp){B.cyl(x,y,z,.12*s,.12*s,.08*s,K.dark).ball(x,y+.36*s,z,.24*s,.32*s,.24*s,col,{glow:1,det:2}).cyl(x,y+.65*s,z,.12*s,.12*s,.08*s,K.dark)}
function toro(B,x,z,s=1,y=0){B.at(x,y,z,0,()=>{B.cyl(0,0,0,.35*s,.45*s,.25*s,K.stone,{seg:6}).cyl(0,.25*s,0,.14*s,.17*s,.9*s,K.stone,{seg:8}).cyl(0,1.15*s,0,.36*s,.22*s,.18*s,K.stone,{seg:6}).box(0,1.33*s,0,.36*s,.36*s,.36*s,0xf7dc9e,{glow:1}).cyl(0,1.69*s,0,.1*s,.52*s,.3*s,K.stone2,{seg:6}).ball(0,2.08*s,0,.1*s,.13*s,.1*s,K.stone2);B.block(0,0,.6*s,.6*s)})}
function torii(B,x,z,s=1,ry=0,o={}){const c=o.col||K.shu;B.at(x,o.y||0,z,ry,()=>{for(const a of[-1,1]){B.cyl(a*1.7*s,0,0,.17*s,.21*s,3.6*s,c).cyl(a*1.7*s,0,0,.25*s,.27*s,.4*s,K.ai);B.block(a*1.7*s,0,.5*s,.5*s)}
  B.box(0,2.75*s,0,4.3*s,.24*s,.2*s,c).box(0,3.55*s,0,4.9*s,.26*s,.36*s,c).box(0,3.8*s,0,5.3*s,.16*s,.46*s,K.ai).box(0,3*s,0,.5*s,.55*s,.14*s,K.ai);if(o.t)B.sign(o.t,0,3.28*s,.09*s,.42*s,.5*s,{v:1,bg:'#1f2a44',fg:'#e3b23c'})})}
function gate(B,x,z,s=1,ry=0,o={}){const c=o.col||K.shu;B.at(x,o.y||0,z,ry,()=>{B.box(0,0,0,7.4*s,.18,4.2*s,K.stone);
  for(const a of[-3,-1.15,1.15,3])for(const b of[-1.5,1.5])B.cyl(a*s,.18,b*s,.2*s,.22*s,3.1*s,c);for(const a of[-1,1]){B.box(a*2.1*s,.18,0,1.9*s,2.8*s,2.6*s,o.wall||K.white);B.box(a*2.1*s,.5*s,1.34*s,1.4*s,1.9*s,.1,K.dark);for(let i=0;i<6;i++)B.box((a*2.1-.55+i*.22)*s,.5*s,1.42*s,.07*s,1.9*s,.05,c,{noline:1});B.block(a*2.1*s,0,2.3*s,3.4*s)}
  B.box(0,3.1*s,0,6.9*s,.35*s,3.6*s,c);if(o.two!==0){B.box(0,3.45*s,0,7.6*s,.14*s,4.3*s,c);B.box(0,3.6*s,0,5.6*s,1.3*s,2.5*s,K.white);for(const a of[-2.8,-1.4,0,1.4,2.8])B.box(a*s,3.6*s,0,.18*s,1.3*s,2.6*s,c);B.box(0,3.6*s,2*s,7.4*s,.4*s,.08,c);roof(B,0,4.9*s,0,8.8*s,5.4*s,1.9*s,o.rc||K.tile,{ridge:.62,up:.4*s})}
  else roof(B,0,3.45*s,0,8.8*s,5.4*s,1.9*s,o.rc||K.tile,{ridge:.62,up:.4*s});
  if(o.t){B.box(0,3.35*s,1.98*s,2*s,.85*s,.14,K.dark);B.sign(o.t,0,3.78*s,2.06*s+.03,1.8*s,.7*s,{bg:'#1f2a44',fg:'#e3b23c'})}})}
function hall(B,x,z,w,d,h,o={}){const c=o.col||K.dark;B.at(x,o.y||0,z,o.ry||0,()=>{B.box(0,0,0,w+1.4,.5,d+1.4,K.stone).box(0,.5,0,w,h,d,K.white);const n=Math.round(w/2.2);
  for(let i=0;i<=n;i++)B.box(-w/2+i*w/n,.5,0,.24,h,d+.16,c);for(let i=0;i<n;i++)if(i%2==(n%4==1?0:1)||n<4){const X=-w/2+(i+.5)*w/n;B.box(X,.6,d/2+.03,w/n*.78,h*.66,.1,o.door||K.wood);for(let j=1;j<4;j++)B.box(X-w/n*.39+j*w/n*.195,.6,d/2+.1,.05,h*.66,.04,K.dark,{noline:1})}
  B.box(0,.5+h*.74,0,w+.1,.2,d+.24,c);roof(B,0,h+.5,0,w+3.4,d+3.4,o.rh||3.2,o.rc||K.tile,{ridge:.6,up:.5});if(o.t){B.box(0,h-.35,d/2+.25,1.9,.75,.12,K.dark);B.sign(o.t,0,h+.02,d/2+.33,1.7,.6,{bg:'#1f2a44',fg:'#e3b23c'})}
  B.block(0,0,w+1.4,d+1.4)})}

// ───── 植物、山 ─────
const rnd=(()=>{let s=7;return(a=0,b=1)=>{s=(s*16807)%2147483647;return a+(b-a)*(s/2147483647)}})();
function pine(B,x,z,s=1,y=0){B.at(x,y,z,rnd(0,6),()=>{B.cyl(0,0,0,.12*s,.2*s,1.7*s,K.brown,{rz:.12,seg:7,noline:1});for(const[a,b,c,r]of[[.1,1.5,.2,1.15],[-.45,2.2,-.1,.95],[.3,2.85,0,.72]])B.ball(a*s,b*s,c*s,r*s,.42*s,r*s*.9,K.pine).ball(a*s,(b+.16)*s,c*s,r*.8*s,.32*s,r*s*.7,0x55805f);B.block(0,0,.5*s,.5*s)})}
function plum(B,x,z,s=1,col=K.plum,y=0){B.at(x,y,z,rnd(0,6),()=>{B.cyl(0,0,0,.09*s,.18*s,1.3*s,K.brown,{seg:7,noline:1});for(let i=0;i<5;i++){const a=i*1.26,r=.75*s;B.cyl(Math.cos(a)*r*.45,1.15*s,Math.sin(a)*r*.45,.04*s,.08*s,1.2*s,K.brown,{noline:1,seg:5,rz:-Math.cos(a)*.7,rx:Math.sin(a)*.7});for(let j=0;j<17;j++){const q=rnd(.05,.1)*s,k=r*rnd(.4,1.4),e=a+rnd(-.6,.6);B.ball(Math.cos(e)*k,(1.5+rnd(0,1.1))*s,Math.sin(e)*k,q,q*.9,q,_mix(col,0xffffff,[.12,.3,.55][j%3]),{det:j%2})}}B.block(0,0,.4*s,.4*s)})}
function limb(B,a,b,r0,r1,col,seg=5){const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());B.shape(raw('c'+seg+'_'+(r1/r0).toFixed(2),()=>new T.CylinderGeometry(+(r1/r0).toFixed(2),1,1,seg)),col,new T.Matrix4().compose(new T.Vector3((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),q,new T.Vector3(r0,L,r0)),{k:2})}
// 落葉樹：二月只剩枝條
function tree(B,x,z,s=1,y=0){const col=0x6b5c50;B.at(x,y,z,rnd(0,6),()=>{limb(B,[0,-.2,0],[.06*s,1.5*s,0],.17*s,.11*s,col,7);for(let i=0;i<6;i++){const a=i*1.05+rnd(-.3,.3),h=(1.1+i*.09)*s,r=rnd(.7,1.15)*s,e=[Math.cos(a)*r,h+rnd(1,1.7)*s,Math.sin(a)*r];limb(B,[.05*s,h,0],e,.07*s,.025*s,col);for(let j=0;j<3;j++){const b=a+(j-1)*.75,q=rnd(.45,.8)*s,m=[e[0]*(.55+j*.2),h+(e[1]-h)*(.55+j*.2),e[2]*(.55+j*.2)];limb(B,m,[m[0]+Math.cos(b)*q*.6,m[1]+q,m[2]+Math.sin(b)*q*.6],.026*s,.008*s,col,4)}}})}
function cedar(B,x,z,s=1,y=0){B.cyl(x,y,z,.16*s,.2*s,1*s,K.brown,{seg:6,noline:1});for(let i=0;i<5;i++)B.cyl(x,y+(.65+i*.72)*s,z,.05*s,(1.12-i*.18)*s,1.15*s,_mix(K.pine,0x000000,.12-i*.03),{seg:9,k:5,ry:i})}
function _mix(a,b,t){return new T.Color(a).lerp(new T.Color(b),t).getHex()}
function mountain(B,x,z,r,h,col,y=0){ // 遠山：只有剪影，像版畫一樣一層層
  B.shape(raw('m',()=>{const g=new T.ConeGeometry(1,1,18,5),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),t=Y+.5,k=1+Math.sin(Math.atan2(Z,X)*3)*.1;const s=t<1?Math.pow(1-t,1.35)/(1-t):1;p.setXYZ(i,X*k*s,Y,Z*k*s)}return g}),col,B.loc(x,y+h/2,z,r,h,r),{k:10})}
function ground(B,x0,z0,x1,z1,h,col,step=2){if(typeof h!='function'){B.quad([x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0],col,{k:9});return}
  for(let z=z0;z<z1-.01;z+=step){const e=Math.min(z1,z+step),a=h(0,z),b=h(0,e);B.quad([x0,b,e],[x1,b,e],[x1,a,z],[x0,a,z],col,{k:9})}}
function fence(B,x0,z0,x1,z1,h=1,col=K.shu,y=0,gap=1.6){const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/gap)),a=-Math.atan2(z1-z0,x1-x0);for(let i=0;i<=n;i++)B.box(x0+(x1-x0)*i/n,y,z0+(z1-z0)*i/n,.13,h,.13,col);for(const k of[.45,.92])B.box((x0+x1)/2,y+h*k,(z0+z1)/2,L,.09,.09,col,{ry:a})}

// ───── 天空、光線 ─────
const SKY={ // 二月的光：太陽低、顏色淡
  dawn:{top:0x5b7896,mid:0xd9b9a6,low:0xf0cda6,sun:0xffd2a0,sp:[1,.16,-.25],sr:15,l:[2.5,0xffd2a8],h:[1.75,0xc3d2e6,0x9c8f84],fog:0xdcc6b8},
  morning:{top:0x6fa6d4,mid:0xbfdaea,low:0xfbe6d2,sun:0xfff0d2,sp:[.72,.3,-.62],sr:9,l:[2.5,0xffecd0],h:[2.05,0xcadcee,0xa89f92],fog:0xd3dbe0},
  noon:{top:0x5f9fd6,mid:0xaed4ec,low:0xfaeadb,sun:0xfff6e4,sp:[-.6,.6,-.7],sr:8,l:[2.5,0xffe6c4],h:[2.05,0xc6d8f4,0xc4b0a4],fog:0xd2dde4},
  gold:{top:0x5a7399,mid:0xe0ae84,low:0xf6cf98,sun:0xffc27a,sp:[-.75,.17,-.75],sr:17,l:[3,0xffc088],h:[1.6,0xc9cfe2,0xa88c74],fog:0xe3bd9a},
  night:{top:0x0b1224,mid:0x1b2a45,low:0x33435f,sun:0xf4f0e0,sp:[.45,.5,-.8],sr:6,l:[.8,0xa9bfe8],h:[1.05,0x8194c4,0x4c4660],fog:0x232f48,night:1}};
const scene=new T.Scene(),camera=new T.PerspectiveCamera(50,1,.1,420);let R,SUN,HEMI,DOME,DISC,MIST;
function initGL(cv){R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
  HEMI=new T.HemisphereLight();SUN=new T.DirectionalLight();SUN.castShadow=true;const big=Math.min(innerWidth,innerHeight)>600;SUN.shadow.mapSize.set(big?2048:1024,big?2048:1024);Object.assign(SUN.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:120});SUN.shadow.bias=-.0006;SUN.shadow.normalBias=.04;
  const g=new T.SphereGeometry(300,24,20);g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3),3));DOME=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false}));DOME.renderOrder=-3;
  const soft=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
  DISC=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:soft(256,256,x=>{const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'#fff');g.addColorStop(.17,'#fff');g.addColorStop(.21,'#ffffff70');g.addColorStop(.5,'#ffffff20');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,0,256,256)}),transparent:true,fog:false,depthWrite:false}));DISC.renderOrder=-2;
  // 冬天薄薄的雲
  const cm=[0,1].map(k=>new T.MeshBasicMaterial({map:soft(512,160,x=>{let a=7+k*31;const q=()=>(a=(a*16807)%2147483647)/2147483647;for(let i=0;i<90;i++){const X=90+q()*332,Y=80+(q()-.5)*52*(1-Math.abs(X-256)/256),r=16+q()*44;const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'#ffffff2a');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)}}),transparent:true,fog:false,depthWrite:false,side:T.DoubleSide}));
  MIST=new T.Group();MIST.material={set opacity(v){cm.forEach(m=>m.opacity=v)}};for(let i=0;i<13;i++){const a=i*.49,m=new T.Mesh(new T.PlaneGeometry(130+(i*37)%90,34+(i*13)%22),cm[i%2]);m.position.set(Math.cos(a)*250,48+(i*29)%70,Math.sin(a)*250);m.lookAt(0,20,0);m.renderOrder=-1;MIST.add(m)}
  scene.add(HEMI,SUN,SUN.target,DOME,DISC,MIST);size();addEventListener('resize',size)}
let PR=2; // 畫面解析度上限；跑不動時 core.js 會自動調低
function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,PR));R.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<h?62:50;camera.updateProjectionMatrix()}
let NIGHT=false;
function setSky(k){const s=SKY[k];NIGHT=!!s.night;const a=new T.Color(s.top),b=new T.Color(s.mid),c=new T.Color(s.low),p=DOME.geometry.attributes.position,q=DOME.geometry.attributes.color,r=new T.Color();for(let i=0;i<p.count;i++){const t=p.getY(i)/300;t<0?r.copy(c):t<.22?r.copy(c).lerp(b,t/.22):r.copy(b).lerp(a,Math.min(1,(t-.22)/.45));q.setXYZ(i,r.r,r.g,r.b)}q.needsUpdate=true;
  scene.fog=new T.Fog(s.fog,38,175);SUN.intensity=s.l[0];SUN.color.set(s.l[1]);HEMI.intensity=s.h[0];HEMI.color.set(s.h[1]);HEMI.groundColor.set(s.h[2]);DISC.material.color.set(s.sun);SUN.userData.d=new T.Vector3(s.sp[0],Math.max(.55,s.sp[1]*1.4),s.sp[2]*.4+.75).normalize();DISC.userData.d=new T.Vector3(...s.sp).normalize();DISC.scale.setScalar(s.sr*3.2);MIST.material.opacity=NIGHT?.12:.8;UNI.uSky.value.set(s.mid);R.toneMappingExposure=NIGHT?1.25:1.05;GLOW.color.set(NIGHT?0xffffff:0xd8ccb6)}
