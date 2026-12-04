// Procedural monocot (maize-type) stem cutaway, styled to match the dicot stem model
const MR=.24,MH=.8,MH1=.45,MW=Math.PI/2;
const MDEG=Math.PI/180;
const MONO=(()=>{const rnd=(a=>()=>(a=(a*16807)%2147483647)/2147483647)(11);const B=[];
 const tryAdd=(fmin,fmax,smin,smax,n)=>{for(let t=0;t<n;t++){const f=fmin+(fmax-fmin)*Math.sqrt(rnd()),a=rnd()*2*Math.PI,s=smin+rnd()*(smax-smin),x=f*Math.cos(a),y=f*Math.sin(a);
  if(B.every(b=>Math.hypot(b.x-x,b.y-y)>(b.s+s)*1.45))B.push({f,a,s,x,y,h:0})}};
 tryAdd(.81,.87,.02,.026,2500);tryAdd(.6,.81,.03,.04,3500);tryAdd(.05,.6,.05,.068,4000);
 const pick=(f,deg)=>{const x=f*Math.cos(deg*MDEG),y=f*Math.sin(deg*MDEG);let best=null,bd=9;B.forEach(b=>{if(b.a<MW+.05&&b.a>-.0)return;const d=Math.hypot(b.x-x,b.y-y);if(d<bd){bd=d;best=b}});return best};
 // raise a few large bundles above the top face, like the dicot model's columns
 B.filter(b=>b.s>.052&&b.a>MW+.12&&b.a<2*Math.PI-.12).sort((p,q)=>q.s-p.s).slice(0,7).forEach((b,i)=>b.h=.025+(i%3)*.014);
 const st=B.filter(b=>b.a>.2&&b.a<MW-.2&&b.s>.048).sort((p,q)=>Math.abs(p.f-.45)-Math.abs(q.f-.45))[0];const L={step:st,phloem:pick(.5,330),meta:pick(.3,200),proto:pick(.55,130),cav:pick(.12,250),sheath:pick(.72,285)};
 return{B,L}})();
function monoPeel(){const a=332*MDEG,ph=.85*1.5,r=MR*CK.wob(a)+.0015+.11*(1-Math.cos(ph))*(1+.25*Math.sin(1.55));return[r*Math.cos(a),MH-.1+.11*Math.sin(ph),r*Math.sin(a)]}
function monoParts(){const L=MONO.L,W=(b,dx,dy)=>{const c=Math.cos(b.a),s=Math.sin(b.a);const f=x=>x;const X=b.x+(c*dx-s*dy)*b.s,Y=b.y+(s*dx+c*dy)*b.s;return[MR*X,MH+b.h,MR*Y]};return[
 {k:"cuticle",p:monoPeel(),c:"#d8efc0",n:"Cuticle",r:"Waxy layer",loc:"Thick, waxy, non-cellular layer over the epidermis, shown peeled back.",fn:["Cuts water loss","Protects against microbes"]},
 {k:"epidermis",p:[MR*Math.cos(15*MDEG),.3,MR*Math.sin(15*MDEG)],c:"#3f8a3a",n:"Epidermis",r:"Outer covering",loc:"Single layer of tightly packed cells with a thick cuticle; hairs are absent or rare.",fn:["Protects inner tissues","Thick cuticle cuts water loss"]},
 {k:"hypodermis",p:[MR*.93,MH-.06,0],c:"#e8949a",n:"Hypodermis",r:"Sclerenchyma",loc:"Two to three layers of thick-walled, lignified sclerenchyma just beneath the epidermis (collenchyma in a dicot stem).",fn:["Gives mechanical strength so the stem resists bending in wind"]},
 {k:"ground",p:[0,MH-.2,MR*.45],c:"#a9d48a",n:"Ground Tissue",r:"Undifferentiated",loc:"Parenchyma with intercellular spaces filling the whole stem. Not divided into cortex, endodermis, pericycle, pith or medullary rays.",fn:["Stores food","Intercellular spaces allow gas exchange"]},
 {k:"bundles",p:[MR*L.step.x,MH1,MR*L.step.y],c:"#c8c06a",n:"Vascular Bundles",r:"Scattered, closed",loc:"Numerous bundles scattered through the ground tissue (atactostele): smaller and crowded near the periphery, larger and fewer towards the centre. Conjoint, collateral and closed.",fn:["Conduct water, minerals and food","No cambium, so no secondary growth"]},
 {k:"sheath",p:W(L.sheath,.86,.45),c:"#e8949a",n:"Bundle Sheath",r:"Sclerenchyma",loc:"A sheath of sclerenchyma around each bundle, thicker on the outer and inner sides.",fn:["Supports and protects the vascular tissue"]},
 {k:"phloem",p:W(L.phloem,.5,0),c:"#6b8fe0",n:"Phloem",r:"Towards periphery",loc:"Outer part of each bundle: sieve tubes and companion cells only. Phloem parenchyma is absent; outer protophloem is often crushed.",fn:["Translocates sugars"]},
 {k:"metaxylem",p:W(L.meta,-.06,.4),c:"#d2a93a",n:"Metaxylem",r:"Two large vessels",loc:"Two large vessels side by side, forming the arms of the Y- or V-shaped xylem.",fn:["Main channel for water and minerals"]},
 {k:"protoxylem",p:W(L.proto,-.34,0),c:"#e6c35a",n:"Protoxylem",r:"Endarch",loc:"One or two small vessels at the base of the V, facing the centre (endarch). Annular and spiral thickenings.",fn:["Conducts water while the stem elongates"]},
 {k:"cavity",p:W(L.cav,-.6,0),c:"#3d3214",n:"Water-containing Cavity",r:"Lysigenous",loc:"Space formed by breakdown of protoxylem and nearby parenchyma (protoxylem lacuna); remnants of annular rings may line it.",fn:["Holds water"]}
];}
async function monoBuild(){
 CK.reseed(5);const {voronoi,cells,region}=CK;
 const T=THREE,rnd=(a=>()=>(a=(a*16807)%2147483647)/2147483647)(5),g=new T.Group(),{B}=MONO;
 const cv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d")]};
 const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
 const rgb=(c,k=1)=>`rgb(${c.map(v=>Math.max(0,Math.min(255,Math.round(v*k)))).join(",")})`;
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 await CK.Y();
 // ---- Voronoi (half-plane clipping with a spatial hash) ----
 await CK.Y();
 // draw cells on colour + height canvases
 const sc=(f,a)=>[f*Math.cos(a),f*Math.sin(a)];
 await CK.Y();
 // ================= cross-section =================
 const S=CK.TEX,[cX,x]=cv(S,S),[cHt,hX]=cv(S,S),C0=S/2,RP=S/2-2,P=f=>f*RP,TP=(f,a)=>[C0+P(f)*Math.cos(a),C0+P(f)*Math.sin(a)];
 const GROUND=hx("#6fb24a"),GROUNDC=hx("#9ccd70"),WALL="#4a6e30",SCL=hx("#e3a6b3"),PHL=hx("#9fb1b8"),XYL=hx("#d8ad3c");
 const circ=f=>C=>{C.beginPath();C.arc(C0,C0,P(f),0,7)};
 await CK.Y();
 // ground parenchyma: cells larger towards centre
 {const pts=[];for(let f=.03;f<.92;){const sp=.034+.03*(1-f);const n=Math.max(6,Math.round(2*Math.PI*f/sp)),o=rnd()*7;for(let i=0;i<n;i++){const a=o+(i+(rnd()-.5)*.6)/n*2*Math.PI,ff=f+(rnd()-.5)*sp*.5;pts.push(TP(ff,a))}f+=sp*.87}
  pts.push([C0,C0]);const pol=voronoi(pts,P(.075));
  region(x,hX,circ(.92),WALL,"#d8d8d8",()=>cells(x,hX,pol,{wall:3.2,nuc:.25,dome:1,col:(cx,cy)=>{const f=Math.hypot(cx-C0,cy-C0)/RP;return mix(GROUNDC,GROUND,Math.min(1,f*1.2))}}));
  // intercellular spaces at some junctions
  x.fillStyle="rgba(70,92,40,.55)";pts.forEach((p,i)=>{if(i%3)return;const [q]=[pts[(i+1)%pts.length]];const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;if(Math.hypot(mx-C0,my-C0)<P(.9)){x.beginPath();x.arc(mx+(rnd()-.5)*6,my+(rnd()-.5)*6,2.5+rnd()*2,0,7);x.fill()}})}
 await CK.Y();
 // hypodermis: small thick-walled sclerenchyma
 {const pts=[];for(let f=.895;f<.965;f+=.014){const n=Math.round(2*Math.PI*f/.014),o=rnd()*7;for(let i=0;i<n;i++)pts.push(TP(f+(rnd()-.5)*.006,o+i/n*2*Math.PI))}
  const pol=voronoi(pts,P(.03));region(x,hX,C=>{C.beginPath();C.arc(C0,C0,P(.965),0,2*Math.PI);C.moveTo(C0+P(.9),C0);C.arc(C0,C0,P(.9),2*Math.PI,0,true)},"#b97a86","#eeeeee",()=>cells(x,hX,pol,{wall:4.5,lumen:"rgba(90,40,44,.85)",lr:.32,hi:.3,col:()=>SCL}))}
 await CK.Y();
 // epidermis with cuticle
 {const pts=[],n=Math.round(2*Math.PI/.016);for(let i=0;i<n;i++)pts.push(TP(.982,i/n*2*Math.PI));const pol=voronoi(pts,P(.03));
  region(x,hX,C=>{C.beginPath();C.arc(C0,C0,P(1),0,2*Math.PI);C.moveTo(C0+P(.965),C0);C.arc(C0,C0,P(.965),2*Math.PI,0,true)},"#2f5d27","#dddddd",()=>cells(x,hX,pol,{wall:3,col:()=>hx("#6cc03e")}));
  x.strokeStyle="rgba(235,245,200,.9)";x.lineWidth=6;x.beginPath();x.arc(C0,C0,RP-3,0,7);x.stroke()}
 await CK.Y();
 // vascular bundles
 function bundle(b){const [bx,by]=[C0+P(b.x),C0+P(b.y)],s=P(b.s),ca=Math.cos(b.a),sa=Math.sin(b.a),L=(u,v)=>[bx+(u*ca-v*sa)*s,by+(u*sa+v*ca)*s];
  const ell=(u,v,rx,ry)=>C=>{C.beginPath();C.ellipse(...L(u,v),rx*s,ry*s,b.a,0,7)};
  // sheath (thick-walled fibres, thicker at the poles)
  {const pts=[];for(const k of[.92,.8]){const n=Math.round(30*k*(s/40+.6));for(let i=0;i<n;i++){const t=i/n*2*Math.PI,pole=Math.abs(Math.cos(t));pts.push(L(Math.cos(t)*(k+.0*pole),Math.sin(t)*.84*k))}}
   [[1.08,0],[1.16,0],[-1.08,0],[-1.15,.08],[-1.15,-.08]].forEach(([u,v])=>pts.push(L(u*.9,v)));
   const pol=voronoi(pts,s*.5);region(x,hX,ell(0,0,1.04,.88),"#b97a86","#eeeeee",()=>cells(x,hX,pol,{wall:Math.max(1.2,s*.035),lumen:"rgba(110,50,55,.8)",lr:.3,hi:.3,col:()=>SCL}))}
  // inner parenchyma background
  region(x,hX,ell(-.04,0,.74,.62),"#e9e2c3","#cfcfcf",()=>{});
  // phloem: sieve tubes + small companion cells
  {const pts=[];for(let i=0;i<34;i++){const t=rnd()*2*Math.PI,r=Math.sqrt(rnd());pts.push(L(.46+Math.cos(t)*r*.27,Math.sin(t)*r*.4))}
   const pol=voronoi(pts,s*.35);region(x,hX,ell(.46,0,.3,.43),"#55666e","#e0e0e0",()=>cells(x,hX,pol,{wall:Math.max(1,s*.02),col:(cx,cy,n)=>n%4?PHL:hx("#7d8f98")}))}
  // xylem parenchyma
  {const pts=[];for(let i=0;i<26;i++){const u=-.55+rnd()*.55,v=(rnd()-.5)*1.05;pts.push(L(u,v))}const pol=voronoi(pts,s*.4);
   region(x,hX,ell(-.25,0,.4,.56),"#cfc39a","#cccccc",()=>cells(x,hX,pol,{wall:Math.max(1,s*.02),col:()=>hx("#ece0b4"),hi:.15}))}
  // vessels: thick lignified wall, dark lumen
  const vessel=(u,v,r)=>{const [px,py]=L(u,v),R=r*s,gw=x.createRadialGradient(px-R*.3,py-R*.3,R*.2,px,py,R);gw.addColorStop(0,rgb(mix(XYL,[255,240,190],.4)));gw.addColorStop(.7,rgb(XYL));gw.addColorStop(1,rgb(XYL,.6));
   x.fillStyle=gw;x.beginPath();x.arc(px,py,R,0,7);x.fill();const gl=x.createRadialGradient(px+R*.15,py+R*.15,0,px,py,R*.66);gl.addColorStop(0,"#5a4a20");gl.addColorStop(1,"#241c0a");x.fillStyle=gl;x.beginPath();x.arc(px,py,R*.66,0,7);x.fill();
   hX.fillStyle="#ffffff";hX.beginPath();hX.arc(px,py,R,0,7);hX.fill();hX.fillStyle="#000";hX.beginPath();hX.arc(px,py,R*.66,0,7);hX.fill()};
  vessel(-.06,.4,.22);vessel(-.06,-.4,.22);vessel(-.34,0,.1);vessel(-.22,.16,.055);vessel(-.22,-.16,.055);
  // lysigenous cavity with remnant annular rings
  {const [px,py]=L(-.6,0);x.save();x.translate(px,py);x.rotate(b.a);x.beginPath();for(let i=0;i<=20;i++){const t=i/20*2*Math.PI,r=1+(rnd()-.5)*.25;x.lineTo(Math.cos(t)*.17*s*r,Math.sin(t)*.24*s*r)}
   const gc=x.createRadialGradient(0,0,0,0,0,.24*s);gc.addColorStop(0,"#1a150a");gc.addColorStop(1,"#3a3016");x.fillStyle=gc;x.fill();
   x.strokeStyle="#d6b34a";x.lineWidth=Math.max(1.5,s*.03);for(const [a0,a1] of[[.4,1.6],[3.4,4.6]]){x.beginPath();x.arc(0,0,.12*s,a0,a1);x.stroke()}x.restore();
   hX.fillStyle="#000";hX.beginPath();hX.ellipse(px,py,.17*s,.24*s,b.a,0,7);hX.fill()}}
 for(let i=0;i<B.length;i++){bundle(B[i]);await CK.Y()}
 const tex=(c,srgb=true)=>{const t=new T.CanvasTexture(c);t.flipY=false;if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
 const tX=tex(cX),hXt=tex(cHt,false);
 await CK.Y();
 // ================= longitudinal faces =================
 function longTex(phi){const LW=1024,LH=Math.round(LW*(MH-MH1)/MR),[c,l]=cv(LW,LH),[ch,lh]=cv(LW,LH),U=f=>f*LW;
  const stretched=(f0,f1,cw,ch2,o)=>{const pts=[];for(let y=-ch2;y<LH+ch2;y+=ch2*.85)for(let u=f0+cw/2;u<f1;u+=cw)pts.push([U(u+(rnd()-.5)*cw*.4),y+(rnd()-.5)*ch2*.5]);
   const k=U(cw)/ch2,sp=pts.map(p=>[p[0],p[1]*k]),pol=voronoi(sp,U(cw)*1.8).map(pl=>pl.map(q=>[q[0],q[1]/k]));
   region(l,lh,C=>{C.beginPath();C.rect(U(f0),0,U(f1-f0),LH)},o.wallc,"#dddddd",()=>cells(l,lh,pol,o))};
  stretched(0,.9,.05,LW*.16,{wallc:WALL,wall:2.6,nuc:.2,dome:1,col:(cx)=>mix(GROUNDC,GROUND,Math.min(1,cx/LW*1.2))});
  stretched(.9,.965,.013,LW*.3,{wallc:"#b97a86",wall:3,lumen:"rgba(90,40,44,.85)",lr:.3,hi:.3,col:()=>SCL});
  stretched(.965,1,.035,LW*.12,{wallc:"#2f5d27",wall:2.5,col:()=>hx("#6cc03e")});
  l.strokeStyle="rgba(235,245,200,.9)";l.lineWidth=4;l.beginPath();l.moveTo(LW-2,0);l.lineTo(LW-2,LH);l.stroke();
  B.forEach(b=>{const da=b.a-phi,d=b.f*Math.sin(da),u=b.f*Math.cos(da);if(u<=0||Math.abs(d)>b.s*.95)return;const hw=Math.sqrt(b.s*b.s-d*d)*1.02,x0=U(u-hw),x1=U(u+hw),w=x1-x0;
   const strip=(a,bw,base,wallc,cwf,chf,o={})=>{const X0=x0+w*a,W=w*bw;if(W<2)return;const pts=[];const cwp=Math.max(3,W*cwf),chp=LW*chf;for(let y=-chp;y<LH+chp;y+=chp*.8)for(let xx=X0+cwp/2;xx<X0+W;xx+=cwp)pts.push([xx+(rnd()-.5)*cwp*.3,y+(rnd()-.5)*chp*.6]);
    const k=cwp/chp,pol=voronoi(pts.map(p=>[p[0],p[1]*k]),cwp*1.8).map(pl=>pl.map(q=>[q[0],q[1]/k]));region(l,lh,C=>{C.beginPath();C.rect(X0,0,W,LH)},wallc,"#e0e0e0",()=>cells(l,lh,pol,{wall:1.6,col:()=>base,...o}))};
   strip(0,1,SCL,"#b97a86",.12,.22,{lumen:"rgba(110,50,55,.8)",lr:.25,hi:.3});
   strip(.1,.8,hx("#ece0b4"),"#cfc39a",.25,.06,{hi:.15});
   strip(.6,.26,PHL,"#55666e",.34,.1);
   l.strokeStyle="rgba(40,60,120,.8)";l.lineWidth=2;for(let y=10;y<LH;y+=LW*.1){l.beginPath();l.moveTo(x0+w*.6,y);l.lineTo(x0+w*.86,y);l.stroke()}
   const vessel=(a,bw,kind)=>{const X0=x0+w*a,W=w*bw;const gr=l.createLinearGradient(X0,0,X0+W,0);gr.addColorStop(0,rgb(XYL,.6));gr.addColorStop(.25,rgb(mix(XYL,[255,240,190],.35)));gr.addColorStop(.75,rgb(XYL));gr.addColorStop(1,rgb(XYL,.6));
    l.fillStyle=gr;l.fillRect(X0,0,W,LH);const m=W*.2,lg=l.createLinearGradient(X0+m,0,X0+W-m,0);lg.addColorStop(0,"#241c0a");lg.addColorStop(.5,"#4a3c18");lg.addColorStop(1,"#241c0a");l.fillStyle=lg;l.fillRect(X0+m,0,W-2*m,LH);
    lh.fillStyle="#fff";lh.fillRect(X0,0,W,LH);lh.fillStyle="#111";lh.fillRect(X0+m,0,W-2*m,LH);
    l.strokeStyle=rgb(mix(XYL,[255,240,190],.3));l.lineWidth=Math.max(2,W*.07);
    if(kind==="ring")for(let y=6;y<LH;y+=W*.9){l.beginPath();l.moveTo(X0+m,y);l.lineTo(X0+W-m,y);l.stroke()}
    else if(kind==="spiral"){l.beginPath();for(let y=0;y<LH;y+=W*.6){l.moveTo(X0+m,y);l.lineTo(X0+W-m,y+W*.3)}l.stroke()}
    else{l.fillStyle=rgb(mix(XYL,[255,240,190],.25));for(let y=6;y<LH;y+=W*.28)for(let xx=X0+m+W*.12;xx<X0+W-m-2;xx+=W*.2){l.beginPath();l.ellipse(xx,y,W*.05,W*.03,0,0,7);l.fill()}}};
   if(Math.abs(d)>b.s*.3)vessel(.36,.22,"pit");else{vessel(.34,.12,"spiral");const X0=x0+w*.14,W=w*.15,cg=l.createLinearGradient(X0,0,X0+W,0);cg.addColorStop(0,"#3a3016");cg.addColorStop(.5,"#1a150a");cg.addColorStop(1,"#3a3016");l.fillStyle=cg;l.fillRect(X0,0,W,LH);lh.fillStyle="#000";lh.fillRect(X0,0,W,LH);
    l.strokeStyle="#d6b34a";l.lineWidth=2.5;for(let y=10;y<LH;y+=W*1.4){l.beginPath();l.moveTo(X0,y);l.lineTo(X0+W*.3,y);l.stroke();l.beginPath();l.moveTo(X0+W*.7,y+W*.7);l.lineTo(X0+W,y+W*.7);l.stroke()}}});
  return[tex(c),tex(ch,false)]}
 await CK.Y();
 // ================= outer epidermis: long cells in rows, with stomata =================
 const [cE,e]=cv(1024,1024),[cEh,eh]=cv(1024,1024);e.fillStyle="#b4d98c";e.fillRect(0,0,1024,1024);eh.fillStyle="#141414";eh.fillRect(0,0,1024,1024);
 const EW=1024/24;for(let col=0;col<24;col++){let y=-rnd()*160;const st=col%6===3;while(y<1024+160){const h=st?70:120+rnd()*90,X0=col*EW;
  for(const yy of[y,y-1024,y+1024]){const gr=e.createLinearGradient(X0,0,X0+EW,0);gr.addColorStop(0,rgb(hx("#6fae45"),.85));gr.addColorStop(.45,rgb(mix(hx("#6cc03e"),[230,245,200],.2)));gr.addColorStop(1,rgb(hx("#6fae45"),.8));
   e.fillStyle=gr;e.beginPath();e.roundRect(X0+2,yy+2,EW-4,h-4,8);e.fill();eh.fillStyle="#c8c8c8";eh.beginPath();eh.roundRect(X0+2,yy+2,EW-4,h-4,8);eh.fill();
   if(st){const cx=X0+EW/2,cy=yy+h/2;e.fillStyle="#7fb85a";e.beginPath();e.ellipse(cx-EW*.16,cy,EW*.14,h*.36,0,0,7);e.ellipse(cx+EW*.16,cy,EW*.14,h*.36,0,0,7);e.fill();e.fillStyle="#1d3a17";e.fillRect(cx-1.5,cy-h*.22,3,h*.44)}}
  y+=h}}
 const tE=new T.CanvasTexture(cE),tEh=new T.CanvasTexture(cEh);[tE,tEh].forEach(t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8});tE.colorSpace=T.SRGBColorSpace;
 await CK.Y();
 // sheath fibres for raised bundles
 const [cF,fx]=cv(256,512);fx.fillStyle="#b97a86";fx.fillRect(0,0,256,512);for(let c=0;c<10;c++){let y=-rnd()*200;while(y<512){const h=120+rnd()*120;for(const yy of[y,y-512,y+512]){const gr=fx.createLinearGradient(c*25.6,0,c*25.6+25.6,0);gr.addColorStop(0,rgb(SCL,.82));gr.addColorStop(.4,rgb(mix(SCL,[255,235,230],.3)));gr.addColorStop(1,rgb(SCL,.8));fx.fillStyle=gr;fx.beginPath();fx.roundRect(c*25.6+1.5,yy+1.5,22.6,h-3,11);fx.fill()}y+=h}}
 const tF=new T.CanvasTexture(cF);tF.wrapS=tF.wrapT=T.RepeatWrapping;tF.colorSpace=T.SRGBColorSpace;
 await CK.prep(cHt);await CK.prep(cEh);
 const mat=(map,bump)=>CK.mat(map,bump?bump.image:null);
 function mesh(pos,uv,idx,m){const G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(pos,3));G.setAttribute("uv",new T.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeVertexNormals();const o=new T.Mesh(G,m);g.add(o);return o}
 const mX=mat(tX,hXt,2.5);
 function disk(a0,a1,y,cx=0,cz=0,r=MR,m=mX){const n=96,pos=[cx,y,cz],uv=[.5+cx/MR*.5,.5+cz/MR*.5],idx=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,wr=(cx||cz)?1:CK.wob(a),px=cx+r*Math.cos(a),pz=cz+r*Math.sin(a);pos.push(cx+(px-cx)*wr,y,cz+(pz-cz)*wr);uv.push(.5+px/MR*.5,.5+pz/MR*.5);if(i)idx.push(0,i+1,i)}return mesh(pos,uv,idx,m)}
 const mE=mat(tE,tEh,2.4);function side(a0,a1,y0,y1){const o=new T.Mesh(CK.gSide(a0,a1,y0,y1,MR,.26,.3),CK.mat(tE,cEh,{disp:.0016}));g.add(o);return o}
 function plane(a){const [t,h]=longTex(a),o=new T.Mesh(CK.gPlane(a,MR,MH,MH1),CK.mat(t,h.image,{disp:.0024}));g.add(o);return o}
 [[MW,2*Math.PI,MH],[0,MW,MH1],[0,2*Math.PI,0]].forEach(([a0,a1,y])=>g.add(new T.Mesh(CK.gDisk(a0,a1,y,MR,y>0),CK.mat(tX,cHt,{disp:y>0?.0024:0}))));side(MW,2*Math.PI,MH1,MH);side(0,2*Math.PI,0,MH1);plane(0);await CK.Y();plane(MW);
 const pm=CK.mat(tF,null);
 B.filter(b=>b.h>0).forEach(b=>{const r=MR*b.s*1.02,cx=MR*b.x,cz=MR*b.y,G=new T.CylinderGeometry(r,r,b.h,40,1,true);const uv=G.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2*Math.PI*r/.02,uv.getY(i)*b.h/.04);
  const o=new T.Mesh(G,pm);o.position.set(cx,MH+b.h/2,cz);o.scale.z=.86;o.rotation.y=-b.a;g.add(o);
  const top=disk(0,2*Math.PI,MH+b.h,cx,cz,r*.99),pa=top.geometry.attributes.position,c=Math.cos(b.a),s=Math.sin(b.a);
  for(let i=0;i<pa.count;i++){const dx=pa.getX(i)-cx,dz=pa.getZ(i)-cz,u=dx*c+dz*s,v=-dx*s+dz*c,v2=v*.86;pa.setX(i,cx+u*c-v2*s);pa.setZ(i,cz+u*s+v2*c)}
  const uva=top.geometry.attributes.uv;for(let i=0;i<pa.count;i++)uva.setXY(i,.5+pa.getX(i)/MR*.5,.5+pa.getZ(i)/MR*.5);pa.needsUpdate=uva.needsUpdate=true;top.geometry.computeVertexNormals()});
 {const cm=new T.MeshStandardMaterial({map:tE,color:0xeaf7d8,transparent:true,opacity:.82,roughness:.35,side:T.DoubleSide});g.add(new T.Mesh(CK.gPeel(312*MDEG,350*MDEG,MH-.1,MR),cm))}
 g.updateMatrixWorld(true);const meshes=[];g.traverse(o=>o.isMesh&&meshes.push(o));
 const core=new T.Box3(new T.Vector3(-MR,0,-MR),new T.Vector3(MR,MH+.04,MR));
 return{o:g,box:core,ctr:core.getCenter(new T.Vector3()),rad:core.getSize(new T.Vector3()).length()/2*1.05,meshes,ray:CK.proxy(MR,MH,MH1,MW)}}
