/* A map of the agents in a made-up company, and of the meshes that gather them.
   Plain canvas, no libraries. index.html holds its controls. */
{
const BASE=1797267600,END=697024,$=i=>document.getElementById("mm-"+i),calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const U=34,C=U*.866,S=U*.5;
const W=(x,y,z=0)=>[(x-y)*C,(x+y)*S-z];              /* floor to flat */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=k=>k<.5?4*k**3:1-((2-2*k)**3)/2;
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ── the sample companies ── */
const DEPTS={Marketing:[13,"Copywriter,Designer,Editor,Campaign manager,Audience manager,Email producer,Event planner,Brand checker"],Sales:[14,"Lead scorer,Account researcher,Quote builder,Pipeline analyst,Renewal manager,Deal desk,Territory planner"],Support:[17,"Case manager,Reply writer,Triage,Refund checker,Escalation watcher,Knowledge editor"],Engineering:[15,"Code reviewer,Test writer,Incident recorder,Release manager,Dependency checker,Doc writer"],Finance:[11,"Invoice reader,Expense checker,Forecaster,Close manager,Collections,Payment matcher"],Operations:[10,"Order tracker,Stock planner,Route planner,Supplier monitor,Returns manager"],People:[7,"Interview scheduler,Policy answerer,Onboarding guide,Benefits helper"],Product:[6,"Feedback sorter,Study manager,Roadmap keeper,Statistician"],Legal:[4,"Contract reader,Clause checker,Consent manager"],IT:[3,"Access manager,Asset keeper,Password helper"]};
const FOLK="Ana,Ben,Chloe,Dev,Elena,Farid,Grace,Hugo,Ines,Jonas,Kira,Liam,Maya,Noor,Omar,Pia,Quinn,Rosa,Sami,Tess".split(",");
function company(n){
 const r=rnd(n),ds=Object.entries(DEPTS).slice(0,n===80?4:10),tot=ds.reduce((a,d)=>a+d[1][0],0);let left=n;
 const groups=ds.map(([name,[w,roles]],gi)=>{const c=gi===ds.length-1?left:Math.round(n*w/tot);left-=c;const R=roles.split(","),busy=.6+r()*.9;
  return{name,list:Array.from({length:c},(_,i)=>{const runs=[];for(let d=0;d<9;d++){const wk=d===5||d===6?.12:1,k=Math.round(7*busy*wk*(.5+r()));for(let j=0;j<k;j++){const s=d*86400-3*3600+(r()+r())/2*11.5*3600,l=240+r()*1500;if(s>0&&s<END)runs.push([Math.round(s),Math.round(l)])}}
   runs.sort((a,b)=>a[0]-b[0]);const nr=Math.floor(i/R.length)+1;return{name:R[i%R.length]+(c>R.length?" "+nr:""),ready:7+r()*10,runs}})}});
 const q=n/80,vn=(a,k)=>[a,Array.from({length:k},(_,i)=>"Agent "+(i+1))];
 const vendors=[vn("Vendor A",30),vn("Vendor B",25),vn("Vendor C",15)];
 return{F:1.7,groups,vendors,pcs:24,fleet:4,speed:500}}
/* The meshes of this made-up company: which roles each one gathers. One role can be in several. */
const MESHES={"Spring launch":"Copywriter,Designer,Campaign manager,Email producer,Event planner,Brand checker,Clause checker,Feedback sorter,Forecaster,Lead scorer","Customer renewals":"Renewal manager,Deal desk,Quote builder,Account researcher,Case manager,Contract reader,Collections,Invoice reader","Month-end close":"Close manager,Invoice reader,Expense checker,Payment matcher,Collections,Order tracker,Contract reader,Benefits helper"},MN=Object.keys(MESHES);
const inNamed=(a,m)=>MESHES[m].split(",").includes(a.name.replace(/ \d+$/,""))&&+(a.name.match(/ (\d+)$/)?.[1]||1)<=2;

/* ── where everything stands ── */
let M,agents,zones,wires,objs,box0;
const PX=x=>-2.1+(x+2.1)*M.F,PY=y=>1.6+(y-1.6)*M.F;
function lay(n){
 M=company(n);M.n=n;const F=M.F,one=n===18,gap=one?0:8.6,X0=one?0:3.4,AX=one?-1:.2,ST=one?-1.7:-4.3;
 zones=[];wires=[];objs=[];agents=[];
 const big=M.fleet>1,pd=7.9;
 zones.push({k:"plat",x:PX(-10.3),y:1.6,w:8.2*F,d:pd*F,name:"The mesh host",sub:"Runs every mesh"});
 const hub=[PX(-6.2),PY(4.85)],out=[PX(-7.55),PY(2.8)];
 const O=(id,x,y,w,d,h,floors,label,kind)=>objs.push({id,x:PX(x),y:PY(y),w:w*F,d:d*F,h:h*F,floors,label,kind});
 O("mesh",-8.9,2.8,2.7,2.7,25,5,null,"tower");O("db",-8.2,7.6,1.2,1.2,44,1,"Database","drum");O("naming",-4.3,2.75,1.3,1.3,26,1,"Names","box");
 O("fleet",-5.1,6.3,2.2,2.2,big?18:25,big?4:2,"Machines","tower2");
 M.plat={db:[[PX(-7.6),PY(5.5)],[PX(-7.6),PY(7.4)]],naming:[[PX(-6.2),PY(3.4)],[PX(-4.3),PY(3.4)]],fleet:[hub,[PX(-4),PY(4.85)],[PX(-4),PY(6.3)]]};
 wires.push(...Object.values(M.plat));
 /* neighborhoods, on shelves */
 const G=M.groups.map((g,i)=>{const c=Math.max(1,Math.round(Math.sqrt(g.list.length*.46)));return{...g,cols:c,rows:Math.ceil(g.list.length/c),w:c*4.2+.4,d:Math.ceil(g.list.length/c)*1.5+.8,i}}).sort((a,b)=>b.d*b.w-a.d*a.w);
 const wide=Math.sqrt(G.reduce((a,g)=>a+(g.w+gap)*(g.d+gap),0))*1.22;let x=X0,y=0,deep=0;
 for(const g of G){if(x>X0&&x+g.w>X0+wide){x=X0;y+=deep+gap;deep=0}
  g.k="dept";g.x=x;g.y=y;x+=g.w+gap;deep=Math.max(deep,g.d);zones.push(g);
  const sy=y-4.3,gx=g.x+.45;g.way=one?[hub,[AX,hub[1]],[AX,.38],[g.x+.45,.38]]:[hub,[AX,hub[1]],[AX,sy],[gx,sy],[gx,g.y+.38]];wires.push(g.way);
  g.inner=[];for(let c=0;c<g.cols;c++)g.inner.push([[g.x+c*4.2+.45,g.y+.38],[g.x+c*4.2+.45,g.y+.8+1.5*(g.rows-1)+.5]]);g.inner.push([[gx,g.y+.38],[g.x+(g.cols-1)*4.2+.45,g.y+.38]]);
  g.list.forEach((a,i)=>{const c=i%g.cols,r=Math.floor(i/g.cols);Object.assign(a,{g,x:g.x+.85+c*4.2,y:g.y+.75+r*1.5,h:9,to:9,s:0,was:0,id:"a"+agents.length});a.stub=[[a.x-.4,a.y+.55],[a.x,a.y+.55]];agents.push(a)})}
 /* vendors and models, along the first street */
 const VS=2.9*F,VY=ST-1.8-VS;let vx=one?-3.6:X0-2;M.vw={};
 const put=(k,name,list)=>{const z={k,x:vx,y:VY,w:VS,d:VS,name,list,id:k+name};zones.push(z);const m=[vx+VS/2,ST],p=[out,[out[0],ST],m,[m[0],VY+VS]];M.vw[z.id]=p;wires.push(p);vx+=VS+1.5*F+(one?0:2.6)};
 M.vendors.forEach(v=>put("vendor",v[0],v[1]));put("models","Models",[]);
 /* people's computers */
 if(M.pcs){const c=Math.max(2,Math.round(Math.sqrt(M.pcs*.55))),rw=Math.ceil(M.pcs/c),z={k:"pcs",name:"People’s computers",w:c*2.6+.6,d:rw*1.9+.6,list:[]};z.x=PX(-2.1)-z.w;z.y=1.6+pd*F+6.5;const r=rnd(7);
  for(let i=0;i<M.pcs;i++)z.list.push({name:FOLK[i%20]+"’s laptop"+(i>=20?" "+(Math.floor(i/20)+1):""),x:z.x+.6+(i%c)*2.6,y:z.y+.6+Math.floor(i/c)*1.9,on:r()<.6,id:"p"+i,pc:1});
  z.way=[[PX(-7.55),PY(5.5)],[PX(-9.6),PY(5.5)],[PX(-9.6),z.y-2.6],[z.x+z.w/2,z.y-2.6],[z.x+z.w/2,z.y]];wires.push(z.way);zones.push(z)}
 M.meshOf=(a,m)=>inNamed(a,MN[m-1]);
 let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const z of zones){const L=W(z.x,z.y+z.d),R=W(z.x+z.w,z.y),T=W(z.x,z.y),B=W(z.x+z.w,z.y+z.d);a=Math.min(a,L[0]);c=Math.max(c,R[0]);b=Math.min(b,T[1]-(z.k==="plat"?120*F:z.k==="dept"?0:60*F));d=Math.max(d,B[1])}
 const pad=one?20:0;box0=[a-pad,b,c+pad+(one?70:0),d];
 mesh=0;
 hours=Array.from({length:Math.floor(END/3600)+1},()=>0);for(const q of agents){let was=-1;for(const r of q.runs){const h=Math.floor(r[0]/3600);if(h!==was){hours[h]++;was=h}}}
 M.flat=agents.flatMap(q=>q.runs.map(r=>[r[0],r[1]])).sort((p,q)=>p[0]-q[0]);
}

/* ── camera ── */
const cv=$("cv"),cx=cv.getContext("2d");
let VWd=1000,VH=700,dpr=1,cam={x:0,y:0,k:1},fly=null,vel=[0,0],hours=[],mesh=0,sel=null,hov=null,t=END,playing=false,live=[],sick=0;
const sc=(p)=>[(p[0]-cam.x)*cam.k+VWd/2,(p[1]-cam.y)*cam.k+VH/2],P=(x,y,z)=>sc(W(x,y,z));
const floor=(X,Y)=>{const a=((X-VWd/2)/cam.k+cam.x)/C,b=((Y-VH/2)/cam.k+cam.y)/S;return[(a+b)/2,(b-a)/2]};
const KMIN=()=>Math.min(.05,home().k*.5);
function home(){const w=box0[2]-box0[0],h=box0[3]-box0[1],top=20,bot=VWd<700?70:58,L=VWd<700?10:130,k=Math.min((VWd-40-L)/w,(VH-top-bot)/h,1.25);return{x:(box0[0]+box0[2])/2-L/2/k,y:(box0[1]+box0[3])/2-(top-bot)/2/k,k}}
function go(to,ms=850){vel=[0,0];if(calm){cam={...to};fly=null}else fly={a:{...cam},b:to,s:performance.now(),ms}}
const zoneView=z=>{const L=W(z.x,z.y+z.d),R=W(z.x+z.w,z.y),T=W(z.x,z.y),B=W(z.x+z.w,z.y+z.d);return{x:(L[0]+R[0])/2,y:(T[1]+B[1])/2,k:clamp(Math.min((VWd-160)/(R[0]-L[0]+60),(VH-190)/(B[1]-T[1]+40)),.05,1.5)}};
function zoomAt(f,X=VWd/2,Y=VH/2){fly=null;const k=clamp(cam.k*f,KMIN(),3),wx=(X-VWd/2)/cam.k+cam.x,wy=(Y-VH/2)/cam.k+cam.y;cam={k,x:wx-(X-VWd/2)/k,y:wy-(Y-VH/2)/k}}

/* ── drawing ── */
const mix=(a,b,t)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,"0")).join("");
const OFF=["#24464E","#18323A","#132930","#54808A"],ON=["#FFD07A","#D98A1E","#A9650F","#FFF0CF"],PAL=Array.from({length:21},(_,i)=>OFF.map((o,j)=>mix(o,ON[j],i/20)));
const BAD=["#FF9C8F","#B8493D","#8E342B","#FFE0DB"],SLAB=["#17313A","#0E2127","#0B1A1F","#35525A"],TEAL=["#2C5A5C","#1B3E42","#163338","#6FA8A0"],MINT=["#43D6A6","#23866A","#1A6A54","#A8F5DC"],ICE=["#C9D9F2","#7E93B8","#64789C","#FFFFFF"],LILAC=["#D9CDF2","#8E7FB5","#73659A","#FFFFFF"];
const poly=(p,f,s,w)=>{cx.beginPath();cx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)cx.lineTo(p[i][0],p[i][1]);cx.closePath();if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=w||1.1;cx.stroke()}};
function box(x,y,w,d,z,h,f,edge=true,hot=false){const a=P(x,y,z+h),b=P(x+w,y,z+h),c=P(x+w,y+d,z+h),e=P(x,y+d,z+h),b0=P(x+w,y,z),c0=P(x+w,y+d,z),e0=P(x,y+d,z),s=edge?(hot?"#fff":f[3]):null,l=hot?2:1.1;poly([e,c,c0,e0],f[1],s,l);poly([c,b,b0,c0],f[2],s,l);poly([a,b,c,e],f[0],s,l)}
const line=(p,col,w)=>{cx.beginPath();p.forEach((q,i)=>{const s=P(q[0],q[1]);i?cx.lineTo(s[0],s[1]):cx.moveTo(s[0],s[1])});cx.strokeStyle=col;cx.lineWidth=w;cx.lineJoin=cx.lineCap="round";cx.stroke()};
const sprite=(w,h,fn)=>{const c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"));return c};
const disc=(r,g,b)=>sprite(128,128,c=>{const q=c.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,`rgba(${r},${g},${b},.62)`);q.addColorStop(1,`rgba(${r},${g},${b},0)`);c.fillStyle=q;c.fillRect(0,0,128,128)});
const GLOW=disc(242,169,59),GREEN=disc(67,214,166),RED=disc(255,110,95);
const BEAM=sprite(66,240,c=>{const q=c.createLinearGradient(0,220,0,0);q.addColorStop(0,"rgba(255,197,95,.46)");q.addColorStop(1,"rgba(255,197,95,0)");c.fillStyle=q;c.beginPath();c.moveTo(0,0);c.lineTo(66,0);c.lineTo(66,221);c.lineTo(33,240);c.lineTo(0,221);c.fill()});
const glow=(g,x,y,r,al)=>{const s=P(x,y);cx.globalAlpha=al;cx.drawImage(g,s[0]-r*cam.k,s[1]-r*.58*cam.k,2*r*cam.k,2*r*.58*cam.k);cx.globalAlpha=1};
let taken=[],farK=0;
const FB="'IBM Plex Sans',system-ui,sans-serif",FD="'Space Grotesk',Arial,sans-serif";
function text(s,x,y,o={}){const f=`${o.w||550} ${o.px||15}px ${o.d?FD:FB}`;cx.font=f;const w=cx.measureText(s).width,px=o.px||15,L=o.a==="center"?x-w/2:o.a==="right"?x-w:x;
 if(L>VWd||L+w<0||y<-20||y>VH+20)return false;const r=[L-3,y-px*.85,L+w+3,y+px*.3];
 if(o.fit!==false&&taken.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])){if(!o.must)return false}
 taken.push(r);cx.textAlign="left";cx.lineJoin="round";cx.strokeStyle="rgba(9,23,28,.92)";cx.lineWidth=4;cx.strokeText(s,L,y);cx.fillStyle=o.c||"#D5E2DE";cx.fillText(s,L,y);return true}
const inView=(z,m=0)=>{const L=P(z.x,z.y+z.d),R=P(z.x+z.w,z.y),T=P(z.x,z.y),B=P(z.x+z.w,z.y+z.d);return R[0]>-m&&L[0]<VWd+m&&B[1]>-m&&T[1]-120*cam.k<VH+m};
const inMesh=a=>!mesh||M.meshOf(a,mesh);

function grid(){
 const g=cx.createRadialGradient(VWd*.55,VH*.45,0,VWd*.55,VH*.45,Math.max(VWd,VH)*.75);g.addColorStop(0,"#17343B");g.addColorStop(.55,"#0D2026");g.addColorStop(1,"#081418");cx.fillStyle=g;cx.fillRect(0,0,VWd,VH);
 let st=2;while(st*S*2*cam.k<26)st*=2;const c=[floor(0,0),floor(VWd,0),floor(0,VH),floor(VWd,VH)],x0=Math.floor(Math.min(...c.map(p=>p[0]))/st)*st,x1=Math.max(...c.map(p=>p[0])),y0=Math.floor(Math.min(...c.map(p=>p[1]))/st)*st,y1=Math.max(...c.map(p=>p[1]));
 cx.beginPath();for(let x=x0;x<=x1;x+=st){const a=P(x,y0),b=P(x,y1);cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1])}for(let y=y0;y<=y1;y+=st){const a=P(x0,y),b=P(x1,y);cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1])}cx.strokeStyle="rgba(151,190,184,.055)";cx.lineWidth=1;cx.stroke()}

function draw(now){
 cx.setTransform(dpr,0,0,dpr,0,0);taken=[];grid();const k=cam.k,F=M.F,far=farK,names=k>.62;
 for(const z of zones){if(!inView(z,60))continue;const o=16+8*F;poly([P(z.x+.5,z.y+.5,-o),P(z.x+z.w+.5,z.y+.5,-o),P(z.x+z.w+.5,z.y+z.d+.5,-o),P(z.x+.5,z.y+z.d+.5,-o)],"rgba(0,0,0,.28)");box(z.x,z.y,z.w,z.d,-12*F**.5,12*F**.5,SLAB,true,hov===z)}
 const ww=clamp(2.2*k*F**.6,1,3);for(const w of wires)line(w,mesh?"#2B4A50":"#3F6A70",ww);if(mesh)for(const z of zones)if(z.k==="dept"&&z.count){line(z.way,"rgba(242,169,59,.28)",ww*3.4);line(z.way,"#F2A93B",ww*1.25)}
 for(const z of zones)if(z.inner&&k>.3&&inView(z))for(const w of z.inner)line(w,"rgba(63,106,112,.75)",clamp(1.8*k,.8,2));
 glow(GREEN,PX(-7.55),PY(4.15),150*F,.8);
 /* lit pools first, so blocks stand on them */
 const lit=M.n>300?.55:.95;if(far<1)for(const a of agents){if(a.h>10&&!a.bad){const q=mesh&&inMesh(a)?1:(a.h-9)/31;glow(mesh&&inMesh(a)&&!a.s?GREEN:GLOW,a.x+.55,a.y+.55,88,q*lit*(1-far)*(inMesh(a)?1:.12))}if(a.bad)glow(RED,a.x+.55,a.y+.55,80,inMesh(a)?.9:.1)}
 const mv=[...objs,...zones.filter(z=>z.k!=="dept"&&z.k!=="plat"&&z.k!=="pcs")].sort((a,b)=>a.x+a.y-b.x-b.y);
 for(const o of mv){const hot=sel===o.id||hov===o;cx.globalAlpha=mesh&&o.k?.3:1;
  if(o.k){const n=o.list.length;if(o.k==="models")for(let i=0;i<3;i++)box(o.x+(.75+i*.52)*F,o.y+.75*F,.34*F,1.4*F,0,(22+i*12)*F,LILAC,true,hot);
   else{const c=n===1?1:n<=4?2:n<=9?3:n<=36?4:6,s=n===1?1.3:2.2/c*.78,g=n===1?.8:.35,m=Math.min(n,c*c);for(let i=0;i<m;i++)box(o.x+(g+(i%c)*2.2/c)*F,o.y+(g+Math.floor(i/c)*2.2/c)*F,s*F,s*F,0,s*23*F,ICE,s*F*k*30>8,hot)}continue}
  if(o.kind==="drum"){const c=P(o.x+o.w/2,o.y+o.d/2),rx=33*F*k,ry=19*F*k,e=hot?"#fff":TEAL[3];for(const z of[0,16]){const y=c[1]-(z+14)*F*k;cx.beginPath();cx.ellipse(c[0],y+12*F*k,rx,ry,0,0,Math.PI);cx.lineTo(c[0]-rx,y);cx.ellipse(c[0],y,rx,ry,0,Math.PI,0,true);cx.closePath();cx.fillStyle=TEAL[1];cx.fill();cx.strokeStyle=e;cx.lineWidth=hot?2:1.1;cx.stroke();cx.beginPath();cx.ellipse(c[0],y,rx,ry,0,0,7);cx.fillStyle=TEAL[0];cx.fill();cx.stroke()}continue}
  for(let i=0;i<o.floors;i++)box(o.x,o.y,o.w,o.d,i*o.h,o.h*(o.floors>1?.77:1),o.kind==="sick"?BAD:o.kind==="tower"&&!i?MINT:TEAL,true,hot)}
 for(const z of zones)if(z.k==="pcs"&&inView(z))for(const p of z.list){const hot=sel===p.id||hov===p,e=k>.25,q=[P(p.x,p.y,2),P(p.x+1.3,p.y,2),P(p.x+1.3,p.y,28),P(p.x,p.y,28)];cx.globalAlpha=mesh?.25:1;box(p.x,p.y,1.3,.9,0,3,p.on?TEAL:OFF,e,hot);poly(q,p.on?"#5FE3B7":"#1A343B",e?(hot?"#fff":p.on?"#D2FFF0":"#54808A"):null,1);cx.globalAlpha=1}
  cx.globalAlpha=1;
 /* the agents */
 for(const z of zones){if(z.k!=="dept"||!inView(z,40))continue;
  if(far<1){for(const a of z.list){const s=P(a.x+.55,a.y+.55);if(s[0]<-60||s[0]>VWd+160||s[1]<-20||s[1]>VH+160*k+60)continue;const q=clamp((a.h-9)/31,0,1),dim=inMesh(a)?1:.16;cx.globalAlpha=dim*(1-far);
    if(a.s&&q>.35&&k>.22){const w=1.1*C*2*k;cx.globalAlpha=dim*(q*1.5-.5)*(M.n>18?.6:1)*(1-far);cx.drawImage(BEAM,s[0]-w/2,s[1]+1.1*S*k-(38+110)*k-w*.29,w,(110)*k+w*.29);cx.globalAlpha=dim*(1-far)}
    box(a.x,a.y,1.1,1.1,0,a.h,mesh&&inMesh(a)&&!a.s?MINT:PAL[Math.round(q*20)],k>.24,sel===a.id||hov===a)}cx.globalAlpha=1}
  if(far>0){const q=z.up/Math.max(1,z.count);cx.globalAlpha=far*(z.count?1:.2);box(z.x+.8,z.y+.8,z.w-1.6,z.d-1.6,0,(26+q*620)*clamp(M.n/2000,.5,1),PAL[Math.round(clamp(q*2.6,0,1)*20)],true,hov===z);cx.globalAlpha=1}}
 /* pulses */
 live=live.filter(p=>{const q=(now-p.s)/p.ms;if(q>=1)return false;let D=p.len*q,i=1;while(p.d[i]<D)i++;const f=(D-p.d[i-1])/((p.d[i]-p.d[i-1])||1),a=p.p[i-1],b=p.p[i],s=sc([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]);for(const[r,al]of[[9,.25],[3.6,1]]){cx.globalAlpha=al;cx.beginPath();cx.arc(s[0],s[1],r*clamp(k*1.1,.62,1.2),0,7);cx.fillStyle=p.c;cx.fill()}cx.globalAlpha=1;return true});
 /* words */
 const zp=clamp(19*k**.3,VWd<700?14:16,25);
 for(const z of zones){if(!inView(z,120))continue;const B=P(z.x+z.w,z.y+z.d,-12);
  if(z.k==="plat"||z.k==="pcs"){if(VWd<700&&k<.2)continue;const L=P(z.x,z.y+z.d);text(z.name,L[0]+6,L[1]-34,{a:"right",px:zp,w:700,d:1,must:1});text(z.k==="pcs"?`${z.list.filter(p=>p.on).length} of ${z.list.length} online`:z.sub,L[0]+6,L[1]-14,{a:"right",c:"#A9BEB9",must:1})}
  else if(z.k==="plat"){text(z.name,B[0]-16,B[1]+16,{a:"right",px:zp,w:700,d:1,must:1});if(k>.3)text(z.sub,B[0]-16,B[1]+37,{a:"right",c:"#97AEA8",must:1})}
  else if(z.k==="dept"){const m=far>.5?P(z.x+z.w/2,z.y+z.d/2,(26+z.up/Math.max(1,z.count)*620)*clamp(M.n/2000,.5,1)):null,X=m?m[0]:B[0],Y=m?m[1]-2:B[1]+24;text(z.name,X,Y,{a:"center",px:zp,w:700,d:1,c:"#F3F8F6",must:1});if(z.count&&!(VWd<700&&k<.2))text(mesh?z.count+(z.count===1?" agent":" agents"):`${z.up} of ${z.count} working`,X,Y+20,{a:"center",c:z.ill?"#FFC4BB":m?"#fff":"#A9BEB9",must:1})}
  else if(z.k!=="dept"&&VWd<700&&k<.2);
  else if(z.k!=="dept"&&(z.k==="models"?M.n>18:z.list.length>1)){const R=P(z.x+z.w,z.y),w=z.list.length;text(z.name+(w?`, ${w} agents`:""),R[0]+7,R[1]-3,{px:clamp(17*k**.2,15,18),w:650,must:1})}
  else if(z.k==="models"){text("Models",B[0],B[1]+22,{a:"center",px:zp,w:700,d:1});}
  else{const R=P(z.x+z.w*.77,z.y+z.w*.23,30*F),T=P(z.x+z.w,z.y,30*F);{text(z.name,R[0]+4,R[1]-14*k,{px:zp,w:700,d:1});text(z.list[0],R[0]+4,R[1]-14*k+20,{})}}}
 for(const o of objs)if(o.label&&(k*F>.62||o.kind==="sick")){const c=P(o.x+o.w/2,o.y+o.d/2);text(o.label,c[0],c[1]+(o.w*S)*k+22,{a:"center",px:clamp(15*k*F,14,17),c:o.kind==="sick"?"#FFB3A8":undefined,must:o.kind==="sick"})}
 if(25*F*k>16)["Messages","Gateway","Directory","Records","App"].forEach((s,i)=>{const o=objs[0],q=P(o.x,o.y+o.d,(i*25+10)*F);cx.beginPath();cx.moveTo(q[0]-3,q[1]);cx.lineTo(q[0]-20,q[1]);cx.strokeStyle="#5D857F";cx.lineWidth=1.2;cx.stroke();text(s,q[0]-26,q[1]+5,{a:"right",px:clamp(15*k*F,14,17),must:1})});
 if(far<.5){const px=clamp(15.5*k,14,19),say=(a,o)=>{const s=P(a.x+1.1,a.y);text((a.bad?"▲ ":"")+a.name,s[0]+7,P(a.x+.55,a.y+.55)[1]+4,{px,...o})};
  const top=agents.concat(zones.find(z=>z.k==="pcs")?.list||[]).filter(a=>sel===a.id||hov===a);for(const a of top)say(a,{w:700,c:"#fff",must:1});
  for(const a of agents)if(a.bad&&inMesh(a)&&k>.12&&!top.includes(a))say(a,{w:700,c:"#FFB3A8"});
  if(k>.42)for(const a of agents)if(a.s===2&&inMesh(a)&&!top.includes(a))say(a,{w:700,c:"#FFD28A",must:names});
  if(names)for(const a of agents)if(a.s!==2&&!a.bad&&inMesh(a)&&!top.includes(a))say(a,{must:1});
  if(k>.8)for(const z of zones)if(z.k==="pcs")for(const p of z.list)if(!top.includes(p)){const s=P(p.x+.65,p.y+.9);text(p.name,s[0],s[1]+18*k,{a:"center",px:14})}}
}
/* ── time ── */
const fmt=(s,o)=>new Date((BASE+s)*1000).toLocaleString("en-US",{timeZone:"America/Denver",...o});
const at=(a,t)=>{let lo=0,hi=a.runs.length-1,b=-1;while(lo<=hi){const m=lo+hi>>1;a.runs[m][0]<=t?(b=m,lo=m+1):hi=m-1}for(let i=b;i>=0&&i>b-3;i--){const r=a.runs[i];if(t<r[0]+r[1])return t<r[0]+a.ready?1:2}return 0};
function pulse(path,c="#FFD07A",ms=900){if(calm||live.length>26)return;const p=path.map(q=>W(...q)),d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));live.push({p,d,len:d[d.length-1],c,s:performance.now(),ms})}
const wayTo=a=>[...a.g.way.slice(0,-1),[a.g.way.at(-1)[0],a.g.y+.38],[a.x-.4,a.g.y+.38],[a.x-.4,a.y+.55],[a.x,a.y+.55]];
let words0="";
const NUM=["no","one","two","three","four","five","six","seven","eight","nine","ten"],num=n=>NUM[n]||n;
function words(jump){
 let on=0,n=0;for(const z of zones)if(z.k==="dept"){z.up=z.ill=z.count=0}
 for(const a of agents){const s=at(a,t);a.bad=false;a.s=s;if(s&&!a.was&&!jump&&playing&&inMesh(a))pulse(wayTo(a),"#FFD07A",1100);a.was=s;a.to=s===2?40:s===1?22:mesh&&inMesh(a)?20:9;if(inMesh(a)){n++;a.g.count++;if(s){on++;a.g.up++}}}
 const now=t>=END,d=zones.filter(z=>z.k==="dept"&&z.count).length,are=on===1?"is":"are",h=(mesh?`${MN[mesh-1]} gathers ${n} agents from ${num(d)} departments.`:`This company has ${n} agents of its own in ${num(d)} departments.`)+` ${on} ${now?are:on===1?"was":"were"} working ${now?"now":"then"}.`,c=now?"Now":fmt(t,{weekday:"long"})+", "+fmt(t,{hour:"numeric",minute:"2-digit"});
 if(words0!==h+c){words0=h+c;$("said").textContent=h;$("clock").textContent=c;const T=$("track");T.setAttribute("aria-valuenow",Math.round(t));T.setAttribute("aria-valuemax",END);T.setAttribute("aria-valuetext",c)}
 head.setAttribute("transform",`translate(${t/END*TW})`);if(sel)card()}
let TW=800,head={setAttribute(){}};
function timeline(){const T=$("tl");TW=T.clientWidth||800;const m=Math.max(...hours,1),X=s=>s/END*TW;let h=`<line x1="0" x2="${TW}" y1="50.5" y2="50.5" stroke="#35525A"/>`;hours.forEach((n,i)=>{if(n){const v=4+n/m*40;h+=`<rect x="${X(i*3600)}" width="${Math.max(3,X(3600)-1.5)}" y="${50-v}" height="${v}" rx="2" fill="#F2A93B"/>`}});
 for(let d=0;d<=8;d++){const s=d*86400-10*3600;if(s>END)break;const x=X(Math.max(0,s));if(d)h+=`<line x1="${x}" x2="${x}" y1="50" y2="56" stroke="#5D857F"/>`;const l=d?x+5:0;if(TW-l>42&&(TW>560||d%2===0))h+=`<text x="${l}" y="70">${fmt(Math.max(0,s)+60,{weekday:"short"})}</text>`}
 T.innerHTML=h+`<g id="mm-ph"><line y1="-2" y2="56" stroke="#fff" stroke-width="2"/><circle cy="-2" r="6" fill="#fff"/></g>`;head=$("ph");head.setAttribute("transform",`translate(${t/END*TW})`)}
const play=on=>{playing=on;$("play").innerHTML=on?'<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>';$("play").setAttribute("aria-label",on?"Pause":"Play")};
const from=()=>END-4.2*3600;
$("play").onclick=()=>{if(!playing&&t>=END){t=from();words(1)}play(!playing)};
const seek=e=>{const r=$("track").getBoundingClientRect();t=clamp((e.clientX-r.left)/r.width,0,1)*END;if(M.n===18&&t<END){const n=M.flat.reduce((a,x)=>Math.abs(x[0]+40-t)<Math.abs(a[0]+40-t)?x:a);if(Math.abs(n[0]-t)/END*TW<7)t=n[0]+60}words(1)};
$("track").onpointerdown=e=>{play(false);$("track").setPointerCapture(e.pointerId);seek(e)};$("track").onpointermove=e=>{if(e.buttons)seek(e)};
$("track").onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();play(false);t=clamp(t+d*3600,0,END);words(1)}};

/* ── details ── */
const thing=id=>agents.find(a=>a.id===id)||objs.find(o=>o.id===id)||zones.find(z=>z.id===id)||zones.find(z=>z.k==="pcs")?.list.find(p=>p.id===id);
function info(){const o=thing(sel);
 if(o.g){const l=MN.filter(m=>inNamed(o,m));return[o.name,o.s?"● Working":"○ Waiting for a message","The "+o.g.name+" department brought this agent in. "+(l.length?"It works in "+(l.length===1?"one mesh: ":num(l.length)+" meshes: ")+l.join(" and ")+".":"It is not in any of the three meshes shown here.")]}
 if(o.pc)return[o.name,o.on?"● Online":"○ Offline","Agents can run on a person’s own computer and still work in a mesh."];
 if(o.k==="vendor")return[o.name,"● Working","This vendor runs "+o.list.length+" agents for the company. They reach the meshes through the gateway."];
 return{mesh:["The mesh host","● Working","It carries messages between agents, and it enforces each mesh’s rules."],fleet:["Machines","● Working","The host’s own machines."],db:["Database","● Working","It keeps the records and files of every mesh."],naming:["Names","● Working","It gives each agent a name that other agents can reach."],modelsModels:["Models","● Working","A mesh can hold agents that use different models."]}[sel]}
let drawn="";
function card(){const[a,b,c]=info(),h=`<button type="button" class="mm-x" aria-label="Close">×</button><h3>${a}</h3><p class="mm-st">${b}</p><p>${c}</p>`;if(h===drawn)return;drawn=h;$("card").innerHTML=h;$("card").querySelector(".mm-x").onclick=()=>pick(null)}
function pick(id){sel=id;drawn="";$("card").hidden=!id;if(!id)return;card();const o=thing(id),p=o.g?wayTo(o):M.vw[id]||M.plat[id];p&&pulse(p,"#fff",900)}
function visit(a){pick(a.id);const p=W(a.x+.5,a.y+.5);go({x:p[0],y:p[1],k:Math.max(cam.k,1)},1100)}

/* ── hands ── */
function hit(X,Y){const k=cam.k,F=M.F,far=farK>.5,[fx,fy]=floor(X,Y);
 for(const o of[...objs,...zones.filter(z=>z.k==="vendor"||z.k==="models")].sort((a,b)=>b.x+b.y-a.x-a.y)){const c=P(o.x+o.w/2,o.y+o.d/2),h=(o.k?34*F:o.h*o.floors)*k,r=o.w*C*k*(o.k?.62:1);if(Math.abs(X-c[0])<Math.max(r,9)&&Y<c[1]+o.w*S*k*.8&&Y>c[1]-h-o.w*S*k*.8)return o}
 if(!far){let best=null;for(const a of agents.concat(zones.find(z=>z.k==="pcs")?.list||[])){const c=P(a.x+.55,a.y+.55),h=(a.h||26)*k,tall=1.1*S*k,w=1.1*C*k;if(Math.abs(X-c[0])<w&&Y<c[1]+tall&&Y>c[1]-h-tall&&(!best||a.x+a.y>best.x+best.y))best=a}if(best&&k>.2)return best}
 return zones.find(z=>(z.k==="dept"||z.k==="pcs"||z.k==="plat")&&fx>z.x&&fx<z.x+z.w&&fy>z.y&&fy<z.y+z.d)||null}
const pts=new Map();let moved=0,lastT=0,pinch=0;
const xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,xy(e));fly=null;vel=[0,0];moved=0;pinch=0;cv.classList.add("drag")};
cv.onpointermove=e=>{const p=xy(e),q=pts.get(e.pointerId);if(!q){const h=hit(...p);hov=h&&(h.k!=="dept"&&h.k!=="pcs"&&h.k!=="plat"||cam.k<.5)?h:null;cv.classList.toggle("point",!!hov);return}
 if(pts.size===2){const o=[...pts.entries()].find(x=>x[0]!==e.pointerId)[1],d=Math.hypot(p[0]-o[0],p[1]-o[1]);if(pinch)zoomAt(d/pinch,(p[0]+o[0])/2,(p[1]+o[1])/2);pinch=d;moved=9;pts.set(e.pointerId,p);return}
 const dx=p[0]-q[0],dy=p[1]-q[1];moved+=Math.abs(dx)+Math.abs(dy);if(moved>4){cam.x-=dx/cam.k;cam.y-=dy/cam.k;vel=[dx,dy];lastT=performance.now()}pts.set(e.pointerId,p)};
const up=e=>{const had=pts.delete(e.pointerId);pinch=0;if(pts.size)return;cv.classList.remove("drag");if(!had)return;if(performance.now()-lastT>60)vel=[0,0];if(moved<=4&&e.type==="pointerup"){const h=hit(...xy(e));if(!h)pick(null);else if(h.k==="dept"||h.k==="pcs"||h.k==="plat"){cam.k<zoneView(h).k*.8?go(zoneView(h)):pick(null)}else pick(h.id===sel?null:h.id)}};
cv.onpointerup=up;cv.onpointercancel=up;cv.onpointerleave=()=>{hov=null};
const full=()=>document.fullscreenElement===$("stage");
cv.addEventListener("wheel",e=>{if(!e.ctrlKey&&!e.metaKey&&!full())return;e.preventDefault();const[X,Y]=xy(e);zoomAt(Math.exp(-clamp(e.deltaY*(e.deltaMode?30:1),-240,240)*(e.ctrlKey?.008:.0016)),X,Y)},{passive:false});
cv.ondblclick=e=>go({...(()=>{const[X,Y]=xy(e),k=clamp(cam.k*2,.05,3),x=(X-VWd/2)/cam.k+cam.x,y=(Y-VH/2)/cam.k+cam.y;return{x:x-(X-VWd/2)/k,y:y-(Y-VH/2)/k,k}})()},400);
cv.onkeydown=e=>{const s=90/cam.k,m={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];if(m)go({...cam,x:cam.x+m[0],y:cam.y+m[1]},220);else if(e.key==="+"||e.key==="=")zoomAt(1.3);else if(e.key==="-")zoomAt(1/1.3);else if(e.key==="0")go(home());else if(e.key==="Escape")pick(null);else return;e.preventDefault()};
$("in").onclick=()=>go({...cam,k:clamp(cam.k*1.6,KMIN(),3)},300);$("out").onclick=()=>go({...cam,k:clamp(cam.k/1.6,KMIN(),3)},300);$("fit").onclick=$("back").onclick=()=>go(home());
if($("stage").requestFullscreen){$("full").onclick=()=>full()?document.exitFullscreen():$("stage").requestFullscreen().catch(()=>{});document.addEventListener("fullscreenchange",()=>{$("full").textContent=full()?"Close full screen":"Full screen";setTimeout(()=>{fitAll();go(home(),400)},60)})}else $("full").hidden=true;
document.querySelectorAll("[data-mm]").forEach(b=>b.onclick=()=>{mesh=+b.dataset.mm;pick(null);document.querySelectorAll("[data-mm]").forEach(x=>x.setAttribute("aria-pressed",x===b));words(1);go(home(),500);if(mesh)agents.filter(inMesh).slice(0,18).forEach((a,i)=>setTimeout(()=>pulse(wayTo(a),"#FFD07A",1100),i*50))});
function size(n){play(false);t=END;lay(n);words(1);agents.forEach(a=>a.h=a.to);timeline()}

/* ── run ── */
function fitAll(){const r=cv.getBoundingClientRect();if(!r.width)return;const same=cam.k&&M&&!fly&&Math.abs(cam.k-home().k)<1e-6;dpr=Math.min(2,devicePixelRatio||1);VWd=r.width;VH=r.height;cv.width=VWd*dpr;cv.height=VH*dpr;timeline();if(same)cam=home();draw(performance.now())}
let then=performance.now(),idle=0;
function tick(n){const dt=clamp((n-then)/1000,0,.1);then=n;
 if(playing){t+=dt*M.speed;if(M.n===18&&!agents.some(a=>at(a,t))&&!M.flat.some(r=>r[0]>=t&&r[0]<t+30)){const nx=M.flat.find(r=>r[0]>t);t=nx?nx[0]-3:END}if(t>=END){t=END;play(false)}words()}
 for(const a of agents)if(a.h!==a.to){const d=a.to-a.h;a.h=calm||Math.abs(d)<.2?a.to:a.h+d*Math.min(1,dt*7)}
 if(fly){const q=clamp((n-fly.s)/fly.ms,0,1),e=ease(q),a=fly.a,b=fly.b;const k=a.k*(b.k/a.k)**e,w=Math.abs(b.k-a.k)<1e-6*a.k?e:(1/a.k-1/k)/(1/a.k-1/b.k);cam={k,x:a.x+(b.x-a.x)*w,y:a.y+(b.y-a.y)*w};if(q>=1){cam={...b};fly=null}}
 else if(!pts.size&&(Math.abs(vel[0])>.2||Math.abs(vel[1])>.2)){cam.x-=vel[0]/cam.k;cam.y-=vel[1]/cam.k;const f=calm?0:.84**(dt*60);vel=[vel[0]*f,vel[1]*f]}
 if(!playing&&!calm&&n-idle>(M.n>18?420:2600)){idle=n;const w=agents.filter(a=>a.s===2&&inMesh(a));if(w.length&&Math.random()<.8)pulse(wayTo(w[Math.floor(Math.random()*w.length)]),"#FFD07A",1500);else pulse(Object.values(M.plat)[Math.floor(Math.random()*3)],"#5FE3B7",900)}
 const ft=cam.k<.09?1:0;farK=calm||Math.abs(ft-farK)<.02?ft:farK+(ft-farK)*Math.min(1,dt*7);
 $("back").hidden=!!fly||pts.size>0||zones.some(z=>inView(z,-30));
 draw(n)}
function measure(){const r=cv.getBoundingClientRect();VWd=r.width;VH=r.height}
measure();size(400);cam=home();
const ro=new ResizeObserver(()=>{fitAll();if(!fly)cam=home()});ro.observe(cv);ro.observe($("track"));
/* it draws only while it can be seen */
let seen=false,frame=0;const loop=n=>{frame=0;tick(n);if(seen)frame=requestAnimationFrame(loop)};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!frame){then=performance.now();frame=requestAnimationFrame(loop)}}).observe(cv);
}
