// Procedural monocot (maize-type) root cutaway: polyarch, exarch, large pith
const QR=.24,QH=.6,QH1=.3,QW=Math.PI/2,QD=Math.PI/180,QN=16;
const QARMS=[...Array(QN)].map((_,i)=>i*2*Math.PI/QN);
const QF={epi:.965,cor:.5,end:.47,per:.445,px:.425,mx:.35,pith:.3,ph:.41};
// raised metaxylem tubes (indexes of arms on the visible cap, away from the wedge)
const QRAISE=QARMS.map((a,i)=>({a,i,h:a>QW+.2&&a<2*Math.PI-.2&&i%2===0?.02+(i%4)*.006:0}));
function mrootParts(){const P=(f,deg,y=QH)=>[QR*f*Math.cos(deg*QD),y,QR*f*Math.sin(deg*QD)];const mt=QRAISE.find(r=>r.h>0&&Math.abs(r.a-270*QD)<.01)||QRAISE[12];return[
 {k:"roothair",p:[QR*Math.cos(-25*QD)+.07,.15,QR*Math.sin(-25*QD)-.02],c:"#a6c94a",n:"Root Hair",r:"Absorption",loc:"Unicellular tubular outgrowths of epiblema cells in the root-hair zone.",fn:["Increase the absorbing surface for water and minerals"]},
 {k:"epiblema",p:peelPt(QR,QH-.1),c:"#5d9a43",n:"Epiblema",r:"Piliferous layer",loc:"Outermost single layer of thin-walled cells; no cuticle and no stomata. A strip is shown peeled back.",fn:["Absorbs water and minerals","Bears root hairs"]},
 {k:"cortex",p:[QR*.74,QH-.12,0],c:"#a9d48a",n:"Cortex",r:"Parenchyma",loc:"Many layers of thin-walled, rounded parenchyma with intercellular spaces. In older roots the outer layers may become a thick-walled exodermis.",fn:["Passes water inward to the stele","Stores food"]},
 {k:"endodermis",p:P(.485,120),c:"#3c7d3f",n:"Endodermis",r:"Casparian strips",loc:"Barrel-shaped cells with Casparian strips. In older monocot roots most cells also thicken their radial and inner walls (U-shaped in section).",fn:["Forces water through living cells, controlling entry into the stele"]},
 {k:"passage",p:P(.485,180),c:"#cde8b0",n:"Passage Cells",r:"Opposite protoxylem",loc:"Endodermal cells opposite the protoxylem that stay thin-walled, keeping only the Casparian strip.",fn:["Allow water and minerals to reach the xylem"]},
 {k:"pericycle",p:P(.457,335),c:"#e8e2b0",n:"Pericycle",r:"Lateral roots",loc:"Single layer of parenchyma just inside the endodermis.",fn:["Gives rise to lateral roots","Forms no cambium: monocot roots have no secondary growth"]},
 {k:"phloem",p:P(QF.ph,303.75),c:"#6b8fe0",n:"Phloem",r:"Alternate radii",loc:"Small patches lying between the xylem groups on alternate radii (radial bundles).",fn:["Carries food down to the root"]},
 {k:"protoxylem",p:P(QF.px,202.5),c:"#e6c35a",n:"Protoxylem",r:"Exarch",loc:"Small vessels at the outer end of each xylem group, touching the pericycle (exarch).",fn:["First water-conducting elements"]},
 {k:"metaxylem",p:P(QF.mx,mt.a/QD,QH+mt.h),c:"#d2a93a",n:"Metaxylem",r:"Polyarch",loc:"Large, rounded vessels on the inner side of each xylem group. Many groups (polyarch, often more than six; sixteen shown, as in maize).",fn:["Main water channel to the shoot"]},
 {k:"conjunctive",p:P(.385,146),c:"#e3b9bb",n:"Conjunctive Tissue",r:"Often sclerenchyma",loc:"Tissue between xylem and phloem; in many monocot roots it becomes thick-walled sclerenchyma.",fn:["Mechanical support"]},
 {k:"pith",p:P(.12,200),c:"#c9dc95",n:"Pith",r:"Large",loc:"Large, well-developed central parenchyma (small or absent in a dicot root).",fn:["Stores food"]}
];}
async function mrootBuild(){
 CK.reseed(9);const {voronoi,cells,region}=CK;
 const T=THREE,rnd=(a=>()=>(a=(a*16807)%2147483647)/2147483647)(9),g=new T.Group();
 const cv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d")]};
 const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},rgb=(c,k=1)=>`rgb(${c.map(v=>Math.max(0,Math.min(255,Math.round(v*k)))).join(",")})`,mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const tex=(c,srgb=true)=>{const t=new T.CanvasTexture(c);t.flipY=false;if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
 const COR=hx("#6fb24a"),CORI=hx("#93c868"),WALL="#56733a",PITH=hx("#b6d88e"),SCL=hx("#e3a6b3"),PHL=hx("#9fb1b8"),XYL=hx("#d8ad3c"),END=hx("#3f8a4f"),PAS=hx("#cde8b0"),PER=hx("#e8e2b0"),EPI=hx("#6cc03e");
 const nearArm=a=>QARMS.some(b=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))<.07);
 await CK.Y();
 // ================= cross-section =================
 const S=CK.TEX,[cX,x]=cv(S,S),[cH,h]=cv(S,S),C0=S/2,RP=S/2-2,P=f=>f*RP,TP=(f,a)=>[C0+P(f)*Math.cos(a),C0+P(f)*Math.sin(a)];
 const ann=(f0,f1)=>C=>{C.beginPath();C.arc(C0,C0,P(f1),0,2*Math.PI);C.moveTo(C0+P(f0),C0);C.arc(C0,C0,P(f0),2*Math.PI,0,true)};
 const ringPts=(f0,f1,sp,jit=.5)=>{const pts=[];for(let f=f0+sp/2;f<f1;f+=sp*.87){const n=Math.max(6,Math.round(2*Math.PI*f/sp)),o=rnd()*7;for(let i=0;i<n;i++)pts.push(TP(f+(rnd()-.5)*sp*jit*.6,o+(i+(rnd()-.5)*jit)/n*2*Math.PI))}return pts};
 x.fillStyle="#2c5326";x.beginPath();x.arc(C0,C0,RP,0,7);x.fill();
 await CK.Y();
 // cortex: big rounded cells with clear intercellular spaces
 region(x,h,ann(QF.cor,QF.epi),"#4f7a35","#333",()=>cells(x,h,voronoi(ringPts(QF.cor,QF.epi,.062),P(.11)),{wall:6.5,nuc:.25,col:(cx,cy)=>mix(CORI,COR,(Math.hypot(cx-C0,cy-C0)/RP-.5)*2)}));
 await CK.Y();
 // epiblema
 {const n=Math.round(2*Math.PI/.018),pts=[];for(let i=0;i<n;i++)pts.push(TP(.982,i/n*2*Math.PI));region(x,h,ann(QF.epi,1),"#2f5d27","#ddd",()=>cells(x,h,voronoi(pts,P(.03)),{wall:3,col:()=>EPI}))}
 await CK.Y();
 // endodermis: thick inner + radial walls (U-shaped), passage cells opposite protoxylem
 {const n=Math.round(2*Math.PI*.485/.022),pts=[];for(let i=0;i<n;i++)pts.push(TP(.485,i/n*2*Math.PI));
  region(x,h,ann(QF.end,QF.cor),"#1f3d1d","#eee",()=>cells(x,h,voronoi(pts,P(.04)),{wall:2.5,hi:.15,col:(cx,cy)=>nearArm(Math.atan2(cy-C0,cx-C0))?PAS:END,
   post:(X,cx,cy,r)=>{const a=Math.atan2(cy-C0,cx-C0);if(nearArm(a))return;X.save();X.translate(cx,cy);X.rotate(a);X.strokeStyle="#e9dfa8";X.lineWidth=r*.42;X.lineCap="round";X.beginPath();X.moveTo(r*.55,-r*.75);X.lineTo(-r*.55,-r*.75);X.lineTo(-r*.6,0);X.lineTo(-r*.55,r*.75);X.lineTo(r*.55,r*.75);X.stroke();X.restore()}}));
  x.strokeStyle="#7a4a1f";x.lineWidth=6;for(let i=0;i<n;i++){const a=(i+.5)/n*2*Math.PI,[p1x,p1y]=TP(.479,a),[p2x,p2y]=TP(.493,a);x.beginPath();x.moveTo(p1x,p1y);x.lineTo(p2x,p2y);x.stroke()}}
 await CK.Y();
 // pericycle
 {const n=Math.round(2*Math.PI*.457/.02),pts=[];for(let i=0;i<n;i++)pts.push(TP(.457,i/n*2*Math.PI));region(x,h,ann(QF.per,QF.end),"#9c9466","#eee",()=>cells(x,h,voronoi(pts,P(.035)),{wall:2.2,col:()=>PER}))}
 await CK.Y();
 // conjunctive tissue (sclerenchyma) band
 region(x,h,ann(QF.pith,QF.per),"#9a5a5e","#eee",()=>cells(x,h,voronoi(ringPts(QF.pith,QF.per,.016),P(.03)),{wall:3.2,lumen:"rgba(120,60,64,.75)",lr:.3,hi:.3,col:()=>SCL}));
 await CK.Y();
 // pith: large thin-walled parenchyma
 {const pts=ringPts(.02,QF.pith,.05);pts.push([C0,C0]);region(x,h,C=>{C.beginPath();C.arc(C0,C0,P(QF.pith),0,7)},WALL,"#ddd",()=>cells(x,h,voronoi(pts,P(.09)),{wall:3.5,nuc:.3,col:()=>PITH}))}
 await CK.Y();
 // phloem patches
 QARMS.forEach(a0=>{const a=a0+Math.PI/QN,[bx,by]=TP(QF.ph,a),s=P(.032),pts=[];for(let i=0;i<14;i++){const t=rnd()*2*Math.PI,r=Math.sqrt(rnd());pts.push([bx+Math.cos(t)*r*s,by+Math.sin(t)*r*s*.8])}
  region(x,h,C=>{C.beginPath();C.ellipse(bx,by,s,s*.8,a,0,7)},"#55666e","#ddd",()=>cells(x,h,voronoi(pts,s*.8),{wall:1.6,col:(cx,cy,n)=>n%4?PHL:hx("#7d8f98")}))});
 await CK.Y();
 // xylem groups: protoxylem outside, one large rounded metaxylem inside
 const vessel=(px,py,R)=>{const gw=x.createRadialGradient(px-R*.3,py-R*.3,R*.2,px,py,R);gw.addColorStop(0,rgb(mix(XYL,[255,240,190],.4)));gw.addColorStop(.7,rgb(XYL));gw.addColorStop(1,rgb(XYL,.6));x.fillStyle=gw;x.beginPath();x.arc(px,py,R,0,7);x.fill();
  const gl=x.createRadialGradient(px+R*.15,py+R*.15,0,px,py,R*.7);gl.addColorStop(0,"#5a4a20");gl.addColorStop(1,"#241c0a");x.fillStyle=gl;x.beginPath();x.arc(px,py,R*.7,0,7);x.fill();
  h.fillStyle="#fff";h.beginPath();h.arc(px,py,R,0,7);h.fill();h.fillStyle="#000";h.beginPath();h.arc(px,py,R*.7,0,7);h.fill()};
 QARMS.forEach(a=>{vessel(...TP(QF.px,a),P(.011));vessel(...TP(.4,a),P(.014));vessel(...TP(.378,a+.012),P(.011));vessel(...TP(QF.mx,a),P(.03))});
 const tX=tex(cX),tH=tex(cH,false);
 await CK.Y();
 // ================= longitudinal face (plane through a xylem group) =================
 const LW=1024,LH=Math.round(LW*(QH-QH1)/QR),[cL,l]=cv(LW,LH),[cLh,lh]=cv(LW,LH),U=f=>f*LW;
 const band=(f0,f1,cw,chf,wallc,o)=>{const ch=LW*chf,pts=[];for(let y=-ch;y<LH+ch;y+=ch*.85)for(let u=f0+cw/2;u<f1;u+=cw)pts.push([U(u+(rnd()-.5)*cw*.35),y+(rnd()-.5)*ch*.5]);
  const k=U(cw)/ch,pol=voronoi(pts.map(p=>[p[0],p[1]*k]),U(cw)*1.8).map(pl=>pl.map(q=>[q[0],q[1]/k]));region(l,lh,C=>{C.beginPath();C.rect(U(f0),0,U(f1-f0),LH)},wallc,"#ddd",()=>cells(l,lh,pol,o))};
 await CK.Y();band(0,QF.pith,.07,.14,WALL,{wall:3,nuc:.25,col:()=>PITH});
 await CK.Y();band(QF.pith,QF.per,.016,.25,"#9a5a5e",{wall:2,lumen:"rgba(120,60,64,.75)",lr:.25,hi:.3,col:()=>SCL});
 await CK.Y();band(QF.per,QF.end,.025,.1,"#9c9466",{wall:2,col:()=>PER});
 await CK.Y();band(QF.end,QF.cor,.03,.07,"#1f3d1d",{wall:2,col:()=>PAS});
 await CK.Y();band(QF.cor,QF.epi,.075,.15,"#4f7a35",{wall:5,nuc:.2,col:()=>COR});
 await CK.Y();band(QF.epi,1,.035,.1,"#2f5d27",{wall:2.5,col:()=>EPI});
 l.fillStyle="#7a4a1f";for(let y=0;y<LH;y+=LW*.07)l.fillRect(U(QF.end),y,U(QF.cor-QF.end),5);
 const lv=(fc,fr,kind)=>{const X0=U(fc-fr),W=U(2*fr),gr=l.createLinearGradient(X0,0,X0+W,0);gr.addColorStop(0,rgb(XYL,.6));gr.addColorStop(.3,rgb(mix(XYL,[255,240,190],.35)));gr.addColorStop(1,rgb(XYL,.6));l.fillStyle=gr;l.fillRect(X0,0,W,LH);
  const m=W*.18,lg=l.createLinearGradient(X0+m,0,X0+W-m,0);lg.addColorStop(0,"#241c0a");lg.addColorStop(.5,"#4a3c18");lg.addColorStop(1,"#241c0a");l.fillStyle=lg;l.fillRect(X0+m,0,W-2*m,LH);
  lh.fillStyle="#fff";lh.fillRect(X0,0,W,LH);lh.fillStyle="#111";lh.fillRect(X0+m,0,W-2*m,LH);l.strokeStyle=rgb(mix(XYL,[255,240,190],.3));l.lineWidth=Math.max(2,W*.08);
  if(kind==="ring")for(let y=5;y<LH;y+=W*1.1){l.beginPath();l.moveTo(X0+m,y);l.lineTo(X0+W-m,y);l.stroke()}
  else if(kind==="spiral"){l.beginPath();for(let y=0;y<LH;y+=W*.7){l.moveTo(X0+m,y);l.lineTo(X0+W-m,y+W*.35)}l.stroke()}
  else{l.fillStyle=rgb(mix(XYL,[255,240,190],.25));for(let y=6;y<LH;y+=W*.22)for(let xx=X0+m+W*.1;xx<X0+W-m-2;xx+=W*.16){l.beginPath();l.ellipse(xx,y,W*.045,W*.028,0,0,7);l.fill()}}};
 lv(QF.mx,.03,"pit");lv(.378,.011,"spiral");lv(.4,.014,"spiral");lv(QF.px,.011,"ring");
 const tL=tex(cL),tLh=tex(cLh,false);
 await CK.Y();
 // ================= outer epiblema =================
 const [cE,e]=cv(1024,1024),[cEh,eh]=cv(1024,1024);e.fillStyle="#b4d98c";e.fillRect(0,0,1024,1024);eh.fillStyle="#141414";eh.fillRect(0,0,1024,1024);
 const EW=1024/20;for(let c=0;c<20;c++){let y=-rnd()*120;while(y<1024+120){const hh=70+rnd()*70,X0=c*EW;for(const yy of[y,y-1024,y+1024]){const gr=e.createLinearGradient(X0,0,X0+EW,0);gr.addColorStop(0,rgb(EPI,.82));gr.addColorStop(.45,rgb(mix(EPI,[230,245,200],.2)));gr.addColorStop(1,rgb(EPI,.8));e.fillStyle=gr;e.beginPath();e.roundRect(X0+2,yy+2,EW-4,hh-4,10);e.fill();eh.fillStyle="#c8c8c8";eh.beginPath();eh.roundRect(X0+2,yy+2,EW-4,hh-4,10);eh.fill()}y+=hh}}
 const tE=new T.CanvasTexture(cE),tEh=new T.CanvasTexture(cEh);[tE,tEh].forEach(t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8});tE.colorSpace=T.SRGBColorSpace;
 await CK.Y();
 await CK.prep(cH);await CK.prep(cLh);await CK.prep(cEh);
 // ================= geometry =================
 const mat=(map,bump)=>CK.mat(map,bump?bump.image:null);
 function mesh(pos,uv,idx,m){const G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(pos,3));G.setAttribute("uv",new T.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeVertexNormals();const o=new T.Mesh(G,m);g.add(o);return o}
 const mX=mat(tX,tH,2.5);
 function disk(a0,a1,y){const o=new T.Mesh(CK.gDisk(a0,a1,y,QR,y>0),CK.mat(tX,cH,{disp:y>0?.0026:0}));g.add(o);return o}
 const mE=mat(tE,tEh,2.4);function side(a0,a1,y0,y1){const o=new T.Mesh(CK.gSide(a0,a1,y0,y1,QR,.22,.22),CK.mat(tE,cEh,{disp:.0016}));g.add(o);return o}
 const mL=mat(tL,tLh,2.5);function plane(a){const o=new T.Mesh(CK.gPlane(a,QR,QH,QH1),CK.mat(tL,cLh,{disp:.0026}));g.add(o);return o}
 disk(QW,2*Math.PI,QH);disk(0,QW,QH1);disk(0,2*Math.PI,0);side(QW,2*Math.PI,QH1,QH);side(0,2*Math.PI,0,QH1);plane(0);plane(QW);
 await CK.Y();
 // raised metaxylem vessels
 const ym=new T.MeshStandardMaterial({color:0xd2a93a,roughness:.5,side:T.DoubleSide}),ymd=new T.MeshStandardMaterial({color:0x2a2010,roughness:.9});
 {const vt=CK.vesselTex(),ft=CK.fibreTex("#e3a6b3"),vm=new T.MeshStandardMaterial({map:vt,roughness:.6,side:T.DoubleSide}),sm=new T.MeshStandardMaterial({map:ft,roughness:.7,side:T.DoubleSide}),pk=new T.MeshStandardMaterial({color:0xe3a6b3,roughness:.7,side:T.DoubleSide}),yl=new T.MeshStandardMaterial({color:0xd8ad3c,roughness:.6,side:T.DoubleSide}),dk=new T.MeshStandardMaterial({color:0x2a2010,roughness:.9});
 QRAISE.filter(r=>r.h>0).forEach(({a,h:hh})=>{const r=QR*.03,px=QR*QF.mx*Math.cos(a),pz=QR*QF.mx*Math.sin(a),add=(geo,m,y,rx)=>{const o=new T.Mesh(geo,m);o.position.set(px,y,pz);if(rx)o.rotation.x=-Math.PI/2;g.add(o)};
  add(new T.CylinderGeometry(r*1.45,r*1.45,hh*.7,32,1,true),sm,QH+hh*.35);add(new T.RingGeometry(r,r*1.45,32),pk,QH+hh*.7,1);
  add(new T.CylinderGeometry(r,r,hh,32,1,true),vm,QH+hh/2);add(new T.RingGeometry(r*.7,r,32),yl,QH+hh,1);add(new T.CircleGeometry(r*.7,32),dk,QH+hh*.5,1)})}
 {const pe=new T.Mesh(CK.gPeel(312*QD,350*QD,QH-.1,QR),CK.mat(tE,cEh,{ds:1}));g.add(pe)}
 await CK.Y();
 // root hairs
 const HG=[],hm=new T.MeshStandardMaterial({color:0xb5d06a,roughness:.45});
 const HS=[];for(let i=0;i<40;i++){let a=rnd()*2*Math.PI,y=.03+rnd()*.55;if(y>QH1-.02&&a<QW+.1)y=.03+rnd()*(QH1-.08);HS.push([a,y])}HS.push([-25*QD,.15]);
 HS.forEach(([a,y])=>{const c=Math.cos(a),s=Math.sin(a),t=[-s,c],L=.09+rnd()*.07,bend=(rnd()-.5)*.06,dr=-.02-rnd()*.03,pts=[];
  for(let k=0;k<=6;k++){const u=k/6,r=QR*.985+L*u;pts.push(new T.Vector3(r*c+t[0]*bend*Math.sin(u*3)*u,y+dr*u*u,r*s+t[1]*bend*Math.sin(u*3)*u))}
  HG.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts),16,.0036,6,false))});g.add(new T.Mesh(CK.merge(HG),hm));
 g.updateMatrixWorld(true);const meshes=[];g.traverse(o=>o.isMesh&&meshes.push(o));
 const core=new T.Box3(new T.Vector3(-QR,0,-QR),new T.Vector3(QR,QH+.03,QR));
 return{o:g,box:core,ctr:core.getCenter(new T.Vector3()),rad:core.getSize(new T.Vector3()).length()/2*1.05,meshes,ray:CK.proxy(QR,QH,QH1,QW)}}
