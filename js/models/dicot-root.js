// Procedural dicot root (tetrarch, exarch) cutaway, styled to match the stem model
const RR=.24,RH=.6,RH1=.3,RW=Math.PI/2; // radius, height, step height, wedge 0..90deg removed above step
const rpol=(f,a,y)=>[RR*f*Math.cos(a),y,RR*f*Math.sin(a)];
const DEG=Math.PI/180;
const ARMS=[0,90,180,270].map(a=>a*DEG);
function peelPt(R,y0){const a=331*DEG,ph=.85*1.5,r=R*CK.wob(a)+.0015+.11*(1-Math.cos(ph))*(1+.25*Math.sin(1.55));return[r*Math.cos(a),y0+.11*Math.sin(ph),r*Math.sin(a)]}
function rootParts(){return[
 {k:"roothair",p:[RR*Math.cos(-25*DEG)+.07,.15,RR*Math.sin(-25*DEG)-.02],c:"#a6c94a",n:"Root Hair",r:"Absorption",loc:"Unicellular, tubular outgrowths of epiblema cells, formed in the root-hair zone (zone of maturation) behind the zone of elongation. Short-lived; older regions lose them.",fn:["Enormously increase surface area for absorbing water and minerals","Anchor the root among soil particles"]},
 {k:"epiblema",p:peelPt(RR,RH-.1),c:"#6fa84a",n:"Epiblema",r:"Piliferous layer",loc:"Outermost single layer of thin-walled cells; no cuticle and no stomata. A strip is shown peeled back.",fn:["Absorbs water and minerals","Produces root hairs","Protects the inner tissues"]},
 {k:"cortex",p:[RR*.74,RH-.12,0],c:"#a9d48a",n:"Cortex",r:"Parenchyma cells",loc:"Many layers of thin-walled, rounded parenchyma cells with large intercellular spaces.",fn:["Passes water inward from epiblema to stele","Stores food, often as starch"]},
 {k:"endodermis",p:rpol(.485,120*DEG,RH),c:"#3c7d3f",n:"Endodermis",r:"Casparian strips",loc:"Innermost layer of the cortex: one ring of barrel-shaped cells without intercellular spaces. Their radial and transverse walls carry a band of suberin and lignin, the Casparian strip (shown in brown).",fn:["Blocks the apoplast (cell-wall) route, so water and ions must cross living cell membranes","Lets the root select which solutes enter the stele and helps build root pressure"]},
 {k:"passage",p:rpol(.485,180*DEG,RH),c:"#cde8b0",n:"Passage Cells",r:"Gateway cells",loc:"Endodermal cells lying opposite the protoxylem arms. They keep only the Casparian strip and do not develop the later suberin and wall thickening of their neighbours.",fn:["Let water and minerals pass more freely from cortex to the protoxylem","Remain active after neighbouring endodermal cells thicken"]},
 {k:"pericycle",p:rpol(.455,335*DEG,RH),c:"#e8e2b0",n:"Pericycle",r:"Origin of lateral roots",loc:"Outermost layer of the stele, just inside the endodermis; usually one layer of parenchyma (NCERT describes a few layers of thick-walled parenchyma).",fn:["Gives rise to lateral roots (endogenous origin)","During secondary growth, cells opposite the protoxylem join the vascular cambium; the cork cambium also arises here"]},
 {k:"phloem",p:rpol(.3,315*DEG,RH),c:"#6b8fe0",n:"Phloem",r:"Food conduction",loc:"Separate patches lying between the xylem arms, on alternate radii. Xylem and phloem are not in the same bundle: radial vascular bundles.",fn:["Carries sugars down from shoot to root","Supplies the growing tip and root hairs"]},
 {k:"protoxylem",p:[0,RH-.15,RR*.39],c:"#e6c35a",n:"Protoxylem",r:"Exarch, towards periphery",loc:"Small, first-formed elements at the tips of the four xylem arms, next to the pericycle (exarch: development is centripetal). Walls have annular and spiral thickenings.",fn:["Conducts water during early growth","Ring and spiral walls can stretch as cells elongate"]},
 {k:"metaxylem",p:[0,RH+.05,0],c:"#d2a93a",n:"Metaxylem",r:"Large central vessels",loc:"Large, later-formed vessels towards the centre, where the arms meet; walls are reticulate or pitted. Shown tetrarch (four arms), common in gram and bean; dicot roots are usually diarch to tetrarch.",fn:["Main channel for water and minerals up to the stem","Lignified walls give strength"]},
 {k:"conjunctive",p:rpol(.24,157*DEG,RH),c:"#dfeccb",n:"Conjunctive Tissue",r:"Between xylem and phloem",loc:"Parenchyma filling the space between xylem and phloem; pith is small or absent.",fn:["Stores food","Cells just inside the phloem become the first vascular cambium in secondary growth"]}
];}
async function rootBuild(){
 const T=THREE,rnd=(a=>()=>(a=(a*16807)%2147483647)/2147483647)(7);
 const g=new T.Group();
 await CK.Y();
 // ---------- textures (realistic cells, shared kit) ----------
 CK.reseed(21);const {voronoi,cells,region,hx,rgb,mix,cv}=CK;
 const tex=(c,srgb=true)=>{const t=new T.CanvasTexture(c);t.flipY=false;if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
 const COR=hx("#6fb24a"),CORI=hx("#93c868"),EPI=hx("#6cc03e"),END=hx("#3f8a4f"),PAS=hx("#cfe8b0"),PER=hx("#ece2b8"),CONJ=hx("#d3e6b0"),PHL=hx("#9fb1b8"),XYL=hx("#d8ad3c");
 const S=CK.TEX,[cX,x]=cv(S,S),[cH,h]=cv(S,S),C0=S/2,RP=S/2-2,P=f=>f*RP,TP=(f,a)=>[C0+P(f)*Math.cos(a),C0+P(f)*Math.sin(a)];
 const ann=(f0,f1)=>C=>{C.beginPath();C.arc(C0,C0,P(f1),0,2*Math.PI);C.moveTo(C0+P(f0),C0);C.arc(C0,C0,P(f0),2*Math.PI,0,true)};
 const ringPts=(f0,f1,sp,jit=.5)=>{const pts=[];for(let f=f0+sp/2;f<f1;f+=sp*.87){const n=Math.max(6,Math.round(2*Math.PI*f/sp)),o=rnd()*7;for(let i=0;i<n;i++)pts.push(TP(f+(rnd()-.5)*sp*jit*.6,o+(i+(rnd()-.5)*jit)/n*2*Math.PI))}return pts};
 const nearArm=a=>ARMS.some(b=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))<.075);
 x.fillStyle="#2c5326";x.beginPath();x.arc(C0,C0,RP,0,7);x.fill();
 region(x,h,ann(.5,.955),"#3f6a2c",0,()=>cells(x,h,voronoi(ringPts(.5,.955,.058),P(.1)),{wall:5,nuc:.25,col:(cx,cy)=>mix(CORI,COR,(Math.hypot(cx-C0,cy-C0)/RP-.5)*2.2)}));
 {const n=Math.round(2*Math.PI/.02),pts=[];for(let i=0;i<n;i++)pts.push(TP(.977,i/n*2*Math.PI));region(x,h,ann(.955,1),"#2f5d27",0,()=>cells(x,h,voronoi(pts,P(.035)),{wall:2.6,col:()=>EPI}))}
 {const n=Math.round(2*Math.PI*.485/.024),pts=[];for(let i=0;i<n;i++)pts.push(TP(.485,(i+.5)/n*2*Math.PI));
  region(x,h,ann(.47,.5),"#1f3d1d",0,()=>cells(x,h,voronoi(pts,P(.04)),{wall:2,hi:.18,col:(cx,cy)=>nearArm(Math.atan2(cy-C0,cx-C0))?PAS:END}));
  x.fillStyle="#7a4a1f";for(let i=0;i<n;i++){const a=i/n*2*Math.PI,[px,py]=TP(.485,a);x.beginPath();x.ellipse(px,py,P(.009),P(.004),a,0,7);x.fill()}}
 {const n=Math.round(2*Math.PI*.455/.022),pts=[];for(let i=0;i<n;i++)pts.push(TP(.455,i/n*2*Math.PI));region(x,h,ann(.44,.47),"#8a8258",0,()=>cells(x,h,voronoi(pts,P(.035)),{wall:2,col:()=>PER}))}
 {const pts=ringPts(.03,.44,.03);pts.push([C0,C0]);region(x,h,C=>{C.beginPath();C.arc(C0,C0,P(.44),0,7)},"#8d9c74",0,()=>cells(x,h,voronoi(pts,P(.06)),{wall:2.4,col:()=>CONJ,hi:.15}))}
 await CK.Y();
 // phloem patches (sieve tubes + companion cells)
 ARMS.forEach(a0=>{const a=a0+Math.PI/4,[bx,by]=TP(.3,a),s=P(.075),pts=[];for(let i=0;i<46;i++){const t=rnd()*2*Math.PI,r=Math.sqrt(rnd());pts.push([bx+Math.cos(t)*r*s*.75,by+Math.sin(t)*r*s*.75])}
  region(x,h,C=>{C.beginPath();C.ellipse(bx,by,s*.75,s,a,0,7)},"#55666e",0,()=>cells(x,h,voronoi(pts,s*.5),{wall:1.6,col:(cx,cy,n)=>n%4?PHL:hx("#7d8f98")}))});
 await CK.Y();
 // xylem arms: angular vessels, small protoxylem outside, large metaxylem inside
 const V=[[.39,.018],[.345,.023],[.295,.03],[.235,.039],[.165,.048],[.085,.056]];
 const vessel=(px,py,R,rot)=>{const sides=6,pp=[];for(let i=0;i<sides;i++){const t=rot+i/sides*2*Math.PI;pp.push([px+Math.cos(t)*R*(.92+rnd()*.12),py+Math.sin(t)*R*(.92+rnd()*.12)])}
  const rp=(C,Q)=>{C.beginPath();Q.forEach((q,i)=>{const b=Q[(i+1)%Q.length],m=[(q[0]+b[0])/2,(q[1]+b[1])/2];if(!i)C.moveTo(...m);else C.lineTo(...m);C.quadraticCurveTo(b[0],b[1],(b[0]+Q[(i+2)%Q.length][0])/2,(b[1]+Q[(i+2)%Q.length][1])/2)});C.closePath()};
  const gw=x.createRadialGradient(px-R*.3,py-R*.3,R*.2,px,py,R);gw.addColorStop(0,rgb(mix(XYL,[255,240,190],.4)));gw.addColorStop(.7,rgb(XYL));gw.addColorStop(1,rgb(XYL,.6));rp(x,pp);x.fillStyle=gw;x.fill();
  const inn=pp.map(q=>[px+(q[0]-px)*.64,py+(q[1]-py)*.64]),gl=x.createRadialGradient(px+R*.15,py+R*.15,0,px,py,R*.64);gl.addColorStop(0,"#5a4a20");gl.addColorStop(1,"#241c0a");rp(x,inn);x.fillStyle=gl;x.fill();
  rp(h,pp);h.fillStyle="#fff";h.fill();rp(h,inn);h.fillStyle="#222";h.fill()};
 ARMS.forEach(a=>{const pts=[];for(let k=0;k<40;k++){const f=.07+rnd()*.36;pts.push(TP(f,a+(rnd()-.5)*(.07/f)))}
  region(x,h,C=>{const p1=TP(.43,a-.035),p2=TP(.43,a+.035),p3=TP(.05,a+.75),p4=TP(.05,a-.75);C.beginPath();C.moveTo(...p1);C.lineTo(...p2);C.lineTo(...p3);C.lineTo(...p4);C.closePath()},"#a08a4a",0,()=>cells(x,h,voronoi(pts,P(.04)),{wall:1.6,col:()=>hx("#e4d49a"),hi:.15}));
  V.forEach(([f,r])=>vessel(...TP(f,a),P(r),rnd()*3))});
 vessel(C0,C0,P(.055),.3);
 const tX=tex(cX);tX.__h=cH;
 await CK.Y();
 // longitudinal plane through a xylem arm
 const LW=1024,LH=Math.round(LW*(RH-RH1)/RR),[cL,l]=cv(LW,LH),[cLh,lh]=cv(LW,LH),U=f=>f*LW;
 const band=(f0,f1,cw,chf,wallc,o)=>{const ch=LW*chf,pts=[];for(let y=-ch;y<LH+ch;y+=ch*.85)for(let u=f0+cw/2;u<f1;u+=cw)pts.push([U(u+(rnd()-.5)*cw*.35),y+(rnd()-.5)*ch*.5]);
  const k=U(cw)/ch,pol=voronoi(pts.map(p=>[p[0],p[1]*k]),U(cw)*1.8).map(pl=>pl.map(q=>[q[0],q[1]/k]));region(l,lh,C=>{C.beginPath();C.rect(U(f0),0,U(f1-f0),LH)},wallc,0,()=>cells(l,lh,pol,o))};
 await CK.Y();band(0,.44,.03,.06,"#a08a4a",{wall:1.6,col:()=>hx("#e4d49a"),hi:.15});
 await CK.Y();band(.44,.47,.03,.09,"#8a8258",{wall:2,col:()=>PER});
 await CK.Y();band(.47,.5,.03,.07,"#1f3d1d",{wall:2,col:()=>PAS});
 await CK.Y();band(.5,.955,.07,.13,"#3f6a2c",{wall:4,nuc:.2,col:()=>COR});
 await CK.Y();band(.955,1,.045,.1,"#2f5d27",{wall:2.4,col:()=>EPI});
 l.fillStyle="#7a4a1f";for(let y=0;y<LH;y+=LW*.07)l.fillRect(U(.47),y,U(.03),5);
 const lv=(fc,fr,kind)=>{const X0=U(Math.max(0,fc-fr)),W=U(fc+fr)-X0,gr=l.createLinearGradient(X0,0,X0+W,0);gr.addColorStop(0,rgb(XYL,.6));gr.addColorStop(.3,rgb(mix(XYL,[255,240,190],.35)));gr.addColorStop(1,rgb(XYL,.6));l.fillStyle=gr;l.fillRect(X0,0,W,LH);
  const m=W*.18,lg=l.createLinearGradient(X0+m,0,X0+W-m,0);lg.addColorStop(0,"#241c0a");lg.addColorStop(.5,"#4a3c18");lg.addColorStop(1,"#241c0a");l.fillStyle=lg;l.fillRect(X0+m,0,W-2*m,LH);
  lh.fillStyle="#fff";lh.fillRect(X0,0,W,LH);lh.fillStyle="#222";lh.fillRect(X0+m,0,W-2*m,LH);l.strokeStyle=rgb(mix(XYL,[255,240,190],.3));l.lineWidth=Math.max(2,W*.08);
  if(kind==="ring")for(let y=5;y<LH;y+=W*1.1){l.beginPath();l.moveTo(X0+m,y);l.lineTo(X0+W-m,y);l.stroke()}
  else if(kind==="spiral"){l.beginPath();for(let y=0;y<LH;y+=W*.7){l.moveTo(X0+m,y);l.lineTo(X0+W-m,y+W*.35)}l.stroke()}
  else{l.fillStyle=rgb(mix(XYL,[255,240,190],.25));for(let y=6;y<LH;y+=W*.22)for(let xx=X0+m+W*.1;xx<X0+W-m-2;xx+=W*.16){l.beginPath();l.ellipse(xx,y,W*.045,W*.028,0,0,7);l.fill()}}};
 lv(0,.055,"pit");V.slice().reverse().forEach(([f,r],i)=>lv(f,r,i>4?"ring":i>3?"spiral":"pit"));
 const tL=tex(cL);tL.__h=cLh;
 await CK.Y();
 // outer epiblema: columnar cells
 const [cE,e]=cv(1024,1024),[cEh,eh]=cv(1024,1024);e.fillStyle="#b4d98c";e.fillRect(0,0,1024,1024);eh.fillStyle="#141414";eh.fillRect(0,0,1024,1024);
 const EW=1024/20;for(let c=0;c<20;c++){let y=-rnd()*120;while(y<1024+120){const hh=70+rnd()*70,X0=c*EW;for(const yy of[y,y-1024,y+1024]){const gr=e.createLinearGradient(X0,0,X0+EW,0);gr.addColorStop(0,rgb(EPI,.72));gr.addColorStop(.45,rgb(mix(EPI,[230,245,200],.22)));gr.addColorStop(1,rgb(EPI,.7));e.fillStyle=gr;e.beginPath();e.roundRect(X0+2.5,yy+2.5,EW-5,hh-5,12);e.fill();
   for(let t=0;t<5;t++){const v=Math.round(70+150*Math.sqrt((t+1)/5)),d=2.5+t*2.2;eh.fillStyle=`rgb(${v},${v},${v})`;eh.beginPath();eh.roundRect(X0+d,yy+d,EW-2*d,hh-2*d,12);eh.fill()}}y+=hh}}
 const tE=new T.CanvasTexture(cE);tE.wrapS=tE.wrapT=T.RepeatWrapping;tE.colorSpace=T.SRGBColorSpace;tE.anisotropy=8;tE.__h=cEh;
 const mat=map=>CK.mat(map,map.__h);
 await CK.Y();
 await CK.prep(cH);await CK.prep(cLh);await CK.prep(cEh);
 // ---------- geometry ----------
 function mesh(pos,uv,idx,m){const G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(pos,3));G.setAttribute("uv",new T.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeVertexNormals();const o=new T.Mesh(G,m);g.add(o);return o}
 function disk(a0,a1,y){const o=new T.Mesh(CK.gDisk(a0,a1,y,RR,y>0),CK.mat(tX,tX.__h,{disp:y>0?.0026:0}));g.add(o);return o}
 function side(a0,a1,y0,y1){const o=new T.Mesh(CK.gSide(a0,a1,y0,y1,RR,.16,.25),CK.mat(tE,tE.__h,{disp:.0016}));g.add(o);return o}
 function plane(a){const o=new T.Mesh(CK.gPlane(a,RR,RH,RH1),CK.mat(tL,tL.__h,{disp:.0026}));g.add(o);return o}
 disk(RW,2*Math.PI,RH);disk(0,RW,RH1);disk(0,2*Math.PI,0);
 side(RW,2*Math.PI,RH1,RH);side(0,2*Math.PI,0,RH1);plane(0);await CK.Y();plane(RW);
 await CK.Y();
 // raised vessel tubes on the top face (like the stem's columns)
 const vt=CK.vesselTex();vt.repeat.set(2,1);const ym=new T.MeshStandardMaterial({map:vt,roughness:.6}),ymd=new T.MeshStandardMaterial({color:0x3d3214,roughness:.9});
 function tube(px,pz,r,h){const o=new T.Mesh(new T.CylinderGeometry(r,r,h,28,1,true),ym);o.material.side=T.DoubleSide;o.position.set(px,RH+h/2,pz);g.add(o);
  const cap=new T.Mesh(new T.RingGeometry(r*.62,r,28),ym);cap.rotation.x=-Math.PI/2;cap.position.set(px,RH+h,pz);g.add(cap);
  const hole=new T.Mesh(new T.CircleGeometry(r*.62,28),ymd);hole.rotation.x=-Math.PI/2;hole.position.set(px,RH+h*.6,pz);g.add(hole)}
 tube(0,0,RR*.055,.05);[180,270].forEach(d=>{const a=d*DEG;V.forEach(([f,r],i)=>tube(RR*f*Math.cos(a),RR*f*Math.sin(a),RR*r,.012+i*.006))});
 {const pe=new T.Mesh(CK.gPeel(312*DEG,350*DEG,RH-.1,RR),CK.mat(tE,tE.__h,{ds:1}));g.add(pe)}
 await CK.Y();
 // root hairs
 const HG=[],hm=new T.MeshStandardMaterial({color:0xa6c94a,roughness:.45});
 const H=[];for(let i=0;i<40;i++){let a=rnd()*2*Math.PI,y=.03+rnd()*.55;if(y>RH1-.02&&a<RW+.1)y=.04+rnd()*(RH1-.1);H.push([a,y])}H.push([-25*DEG,.15]);
 H.forEach(([a,y])=>{const c=Math.cos(a),s=Math.sin(a),t=[-s,c],L=.09+rnd()*.07,bend=(rnd()-.5)*.06,dr=-.02-rnd()*.03;const pts=[];
  for(let k=0;k<=6;k++){const u=k/6,r=RR*.985+L*u;pts.push(new T.Vector3(r*c+t[0]*bend*Math.sin(u*3)*u,y+dr*u*u,r*s+t[1]*bend*Math.sin(u*3)*u))}
  HG.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts),16,.0036,6,false))});g.add(new T.Mesh(CK.merge(HG),hm));
 g.updateMatrixWorld(true);const box=new T.Box3().setFromObject(g),meshes=[];g.traverse(o=>o.isMesh&&meshes.push(o));
 const core=new T.Box3(new T.Vector3(-RR,0,-RR),new T.Vector3(RR,RH+.05,RR));
 return{o:g,box,ctr:core.getCenter(new T.Vector3()),rad:core.getSize(new T.Vector3()).length()/2*1.05,meshes,ray:CK.proxy(RR,RH,RH1,RW)}}
