// Shared cell-texture kit
// Shared cell-texture kit: Voronoi cells with bevelled relief, groove AO and normal maps
const CK=(()=>{let seed=3;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},rgb=(c,k=1)=>`rgb(${c.map(v=>Math.max(0,Math.min(255,Math.round(v*k)))).join(",")})`,mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const TEX=Math.min(screen.width,screen.height)<820?1536:2048;
 const cv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d",{willReadFrequently:true})]};
 function voronoi(pts,reach){const H=new Map(),k=(i,j)=>i*100003+j;pts.forEach((p,n)=>{const key=k(Math.floor(p[0]/reach),Math.floor(p[1]/reach));(H.get(key)||H.set(key,[]).get(key)).push(n)});
  return pts.map((p,n)=>{let poly=[[p[0]-reach,p[1]-reach],[p[0]+reach,p[1]-reach],[p[0]+reach,p[1]+reach],[p[0]-reach,p[1]+reach]];const ci=Math.floor(p[0]/reach),cj=Math.floor(p[1]/reach);
   for(let i=ci-1;i<=ci+1;i++)for(let j=cj-1;j<=cj+1;j++){const L=H.get(k(i,j));if(!L)continue;for(const m of L){if(m===n)continue;const q=pts[m],nx=q[0]-p[0],ny=q[1]-p[1],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,out=[];
    for(let a=0;a<poly.length;a++){const A=poly[a],B=poly[(a+1)%poly.length],da=(A[0]-mx)*nx+(A[1]-my)*ny,db=(B[0]-mx)*nx+(B[1]-my)*ny;if(da<=0)out.push(A);if((da<=0)!==(db<=0)){const t=da/(da-db);out.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}}poly=out;if(poly.length<3)break}}return poly})}
 function inset(poly,d){let cx=0,cy=0;poly.forEach(q=>{cx+=q[0];cy+=q[1]});cx/=poly.length;cy/=poly.length;return{cx,cy,P:poly.map(q=>{const dx=q[0]-cx,dy=q[1]-cy,l=Math.hypot(dx,dy)||1,f=Math.max(.08,(l-d)/l);return[cx+dx*f,cy+dy*f]})}}
 function rpath(C,P){C.beginPath();P.forEach((q,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],m1=[(a[0]+q[0])/2,(a[1]+q[1])/2],m2=[(q[0]+b[0])/2,(q[1]+b[1])/2];if(!i)C.moveTo(...m1);else C.lineTo(...m1);C.quadraticCurveTo(q[0],q[1],m2[0],m2[1])});C.closePath()}
 // o: wall(px groove half-width), bev(px bevel), col(cx,cy,n)->[r,g,b], hi, lumen, lr, nuc, post(X,cx,cy,r,n)
 function cells(X,Hc,polys,o){const bev=o.bev??Math.max(2,o.wall*2.2);polys.forEach((poly,n)=>{if(poly.length<3)return;const {cx,cy,P}=inset(poly,o.wall);let r=0;P.forEach(q=>r=Math.max(r,Math.hypot(q[0]-cx,q[1]-cy)));if(r<1)return;
   const base=o.col(cx,cy,n),j=.9+rnd()*.18;
   // groove ambient occlusion halo
   rpath(X,P);X.fillStyle=rgb(mix(base,[236,248,214],.22),j);X.fill();
   const P2=inset(poly,o.wall+bev*.55).P;const gr=X.createRadialGradient(cx-r*.3,cy-r*.35,r*.05,cx,cy,r*1.05);
   gr.addColorStop(0,rgb(mix(base,[255,255,235],o.hi??.28),j));gr.addColorStop(.6,rgb(base,j));gr.addColorStop(1,rgb(base,j*.8));rpath(X,P2);X.fillStyle=gr;X.fill();
   if(o.lumen){X.fillStyle=o.lumen;X.beginPath();X.ellipse(cx,cy,r*o.lr,r*o.lr*.9,0,0,7);X.fill()}
   if(o.nuc&&rnd()<o.nuc){const nx=cx+(rnd()-.5)*r*.7,ny=cy+(rnd()-.5)*r*.7,nr=Math.max(1.5,r*.13);const ng=X.createRadialGradient(nx-nr*.3,ny-nr*.3,0,nx,ny,nr);ng.addColorStop(0,"rgba(120,140,80,.55)");ng.addColorStop(1,"rgba(40,60,20,.55)");X.fillStyle=ng;X.beginPath();X.arc(nx,ny,nr,0,7);X.fill()}
   if(o.post)o.post(X,cx,cy,r,n);
   if(Hc){const N=5;for(let t=0;t<N;t++){const Q=t?inset(poly,o.wall+bev*t/N).P:P;const v=Math.round(70+150*Math.sqrt((t+1)/N));rpath(Hc,Q);Hc.fillStyle=`rgb(${v},${v},${v})`;Hc.fill()}
    const Q=inset(poly,o.wall+bev).P,hg=Hc.createRadialGradient(cx,cy,0,cx,cy,r);hg.addColorStop(0,"#f4f4f4");hg.addColorStop(1,"#dcdcdc");rpath(Hc,Q);Hc.fillStyle=hg;Hc.fill();
    if(o.lumen){Hc.fillStyle="#303030";Hc.beginPath();Hc.arc(cx,cy,r*o.lr,0,7);Hc.fill()}}})}
 function region(X,Hc,clip,wall,_h,fn){[X,Hc].forEach((C,i)=>{if(!C)return;C.save();clip(C);C.clip();C.fillStyle=i?"#2a2a2a":rgb(mix(hx(wall),[226,240,200],.32));C.fillRect(0,0,C.canvas.width,C.canvas.height)});fn();[X,Hc].forEach(C=>C&&C.restore())}
 // height canvas -> tangent-space normal map canvas
 function normal(hc,k=3){const w=hc.width,h=hc.height,src=hc.getContext("2d",{willReadFrequently:true}).getImageData(0,0,w,h).data,[c,x]=cv(w,h),out=x.createImageData(w,h),d=out.data,H=new Float32Array(w*h);
  for(let i=0;i<w*h;i++)H[i]=src[i*4]/255;
  for(let y=0;y<h;y++){const ym=(y?y-1:y)*w,yp=(y<h-1?y+1:y)*w,y0=y*w;for(let xx=0;xx<w;xx++){const xm=xx?xx-1:xx,xp=xx<w-1?xx+1:xx;
   const dx=(H[y0+xp]-H[y0+xm])*k,dy=(H[yp+xx]-H[ym+xx])*k,l=1/Math.hypot(dx,dy,1),i=(y0+xx)*4;d[i]=(-dx*l*.5+.5)*255;d[i+1]=(-dy*l*.5+.5)*255;d[i+2]=(l*.5+.5)*255;d[i+3]=255}}
  x.putImageData(out,0,0);return c}
 const MC=new Map();
 function mat(map,hcan,o={}){const T=THREE,key=(map.uuid||"")+"|"+(o.disp||0)+"|"+(o.k||"")+"|"+(o.ds?1:0);if(MC.has(key))return MC.get(key);
  const m=new T.MeshStandardMaterial({map,roughness:o.rough??.7,metalness:0,side:o.ds?T.DoubleSide:T.FrontSide});
  if(hcan){if(!hcan.__n)hcan.__n=normal(hcan,o.k??2.2);const n=new T.CanvasTexture(hcan.__n);n.flipY=map.flipY;n.wrapS=map.wrapS;n.wrapT=map.wrapT;n.anisotropy=8;m.normalMap=n;
   if(o.disp){const d=new T.CanvasTexture(hcan);d.flipY=map.flipY;d.wrapS=map.wrapS;d.wrapT=map.wrapT;m.displacementMap=d;m.displacementScale=o.disp;m.displacementBias=-o.disp*.55}}
  MC.set(key,m);return m}
 // dense geometry so displacement can raise real cell relief
 function build(pos,uv,idx,want){const T=THREE,G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(pos,3));G.setAttribute("uv",new T.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeVertexNormals();
  if(want){const n=G.attributes.normal;let s=0;for(let i=0;i<n.count;i++)s+=n.getX(i)*want[0]+n.getY(i)*want[1]+n.getZ(i)*want[2];if(s<0){for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+1];idx[i+1]=t}G.setIndex(idx);G.computeVertexNormals()}}return G}
 function gDisk(a0,a1,y,R,up=true,NA=128,NR=44){const pos=[],uv=[],idx=[];for(let j=0;j<=NR;j++){const t=j/NR;for(let i=0;i<=NA;i++){const a=a0+(a1-a0)*i/NA,c=Math.cos(a),s=Math.sin(a),r=R*t*wob(a);pos.push(r*c,y,r*s);uv.push(.5+c*.5*t,.5+s*.5*t)}}
  const W=NA+1;for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const p=j*W+i;idx.push(p,p+W,p+1,p+1,p+W,p+W+1)}return build(pos,uv,idx,[0,up?1:-1,0])}
 function gSide(a0,a1,y0,y1,R,uA,uY,NA=144,NY=20){const pos=[],uv=[],idx=[];for(let j=0;j<=NY;j++){const y=y0+(y1-y0)*j/NY;for(let i=0;i<=NA;i++){const a=a0+(a1-a0)*i/NA,r=R*wob(a);pos.push(r*Math.cos(a),y,r*Math.sin(a));uv.push(a*R/uA,y/uY)}}
  const W=NA+1;for(let j=0;j<NY;j++)for(let i=0;i<NA;i++){const p=j*W+i;idx.push(p,p+W,p+1,p+1,p+W,p+W+1)}const G=build(pos,uv,idx,null);
  const n=G.attributes.normal,P=G.attributes.position;let s=0;for(let i=0;i<n.count;i++)s+=n.getX(i)*P.getX(i)+n.getZ(i)*P.getZ(i);if(s<0){for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+1];idx[i+1]=t}G.setIndex(idx);G.computeVertexNormals()}return G}
 function gPlane(a,R,H,H1,NU=56,NV=84){const w=R*wob(a),c=Math.cos(a),s=Math.sin(a),pos=[],uv=[],idx=[];for(let j=0;j<=NV;j++){const v=j/NV,y=H-(H-H1)*v;for(let i=0;i<=NU;i++){const u=i/NU;pos.push(w*u*c,y,w*u*s);uv.push(u,v)}}
  const W=NU+1;for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const p=j*W+i;idx.push(p,p+W,p+1,p+1,p+W,p+W+1)}const b=Math.PI/4;return build(pos,uv,idx,[Math.cos(b),0,Math.sin(b)])}
 // peeled strip (cuticle / epidermis) curling away from the top rim
 function gPeel(a0,a1,y0,R,Rc=.11,sweep=1.5,NA=40,NV=40){const pos=[],uv=[],idx=[];for(let j=0;j<=NV;j++){const v=j/NV,ph=v*sweep;for(let i=0;i<=NA;i++){const u=i/NA,a=a0+(a1-a0)*u,r=R*wob(a)+.0015+Rc*(1-Math.cos(ph))*(1+.25*Math.sin(u*3.1)),y=y0+Rc*Math.sin(ph);
   pos.push(r*Math.cos(a),y,r*Math.sin(a));uv.push(a*R/.26,y/.3)}}const W=NA+1;for(let j=0;j<NV;j++)for(let i=0;i<NA;i++){const p=j*W+i;idx.push(p,p+W,p+1,p+1,p+W,p+W+1)}return build(pos,uv,idx,null)}
 // textures for raised tubes
 function vesselTex(){const [cn,x]=cv(256,256),Y=hx("#d8ad3c");x.fillStyle=rgb(Y);x.fillRect(0,0,256,256);
  for(let i=0;i<256;i+=4){x.fillStyle=rgb(Y,.9+.2*Math.sin(i*.2));x.fillRect(i,0,4,256)}
  x.fillStyle="rgba(90,70,20,.55)";for(let r=0;r<16;r++)for(let q=0;q<12;q++){x.beginPath();x.ellipse(q*21.3+(r%2)*10+6,r*16+8,5,3,0,0,7);x.fill()}
  const t=new THREE.CanvasTexture(cn);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
 function fibreTex(hex){const [cn,x]=cv(256,512),B=hx(hex);x.fillStyle=rgb(B,.7);x.fillRect(0,0,256,512);for(let c=0;c<10;c++){let y=-rnd()*200;while(y<512){const h=120+rnd()*120;for(const yy of[y,y-512,y+512]){const gr=x.createLinearGradient(c*25.6,0,c*25.6+25.6,0);gr.addColorStop(0,rgb(B,.82));gr.addColorStop(.4,rgb(mix(B,[255,240,235],.3)));gr.addColorStop(1,rgb(B,.8));x.fillStyle=gr;x.beginPath();x.roundRect(c*25.6+1.5,yy+1.5,22.6,h-3,11);x.fill()}y+=h}}
  const t=new THREE.CanvasTexture(cn);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
 // cooperative yielding so long builds never freeze the page for more than ~12 ms
 let yt=performance.now(),hold=()=>false;function holdIf(f){hold=f}
 async function Y(){if(performance.now()-yt<10)return;await new Promise(r=>setTimeout(r,0));while(hold())await new Promise(r=>setTimeout(r,120));yt=performance.now()}
 async function prep(hc,k=2.2){if(!hc||hc.__n)return;const w=hc.width,h=hc.height,src=hc.getContext("2d",{willReadFrequently:true}).getImageData(0,0,w,h).data;await Y();
  const [cn,x]=cv(w,h),out=x.createImageData(w,h),d=out.data,H=new Float32Array(w*h);for(let i=0;i<w*h;i++)H[i]=src[i*4]/255;
  for(let y=0;y<h;y++){const ym=(y?y-1:y)*w,yp=(y<h-1?y+1:y)*w,y0=y*w;for(let xx=0;xx<w;xx++){const xm=xx?xx-1:xx,xp=xx<w-1?xx+1:xx,dx=(H[y0+xp]-H[y0+xm])*k,dy=(H[yp+xx]-H[ym+xx])*k,l=1/Math.hypot(dx,dy,1),i=(y0+xx)*4;d[i]=(-dx*l*.5+.5)*255;d[i+1]=(-dy*l*.5+.5)*255;d[i+2]=(l*.5+.5)*255;d[i+3]=255}if((y&31)===31)await Y()}
  x.putImageData(out,0,0);hc.__n=cn;await Y()}
 // merge many small meshes that share one material into a single draw call
 function merge(geos){const T=THREE;let nv=0,ni=0;geos.forEach(g=>{nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),I=new Uint32Array(ni);let ov=0,oi=0;
  geos.forEach(g=>{const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;P.set(p.array,ov*3);if(n)N.set(n.array,ov*3);if(u)U.set(u.array,ov*2);const ix=g.index?g.index.array:[...Array(p.count).keys()];for(let k=0;k<ix.length;k++)I[oi+k]=ix[k]+ov;ov+=p.count;oi+=ix.length;g.dispose()});
  const G=new T.BufferGeometry();G.setAttribute("position",new T.BufferAttribute(P,3));G.setAttribute("normal",new T.BufferAttribute(N,3));G.setAttribute("uv",new T.BufferAttribute(U,2));G.setIndex(new T.BufferAttribute(I,1));return G}
 // low-poly stand-ins used only for label occlusion rays (cheap to test every frame)
 function proxy(R,H,H1,W){const T=THREE,m=new T.MeshBasicMaterial({side:T.DoubleSide}),L=[gDisk(W,2*Math.PI,H,R,true,36,2),gDisk(0,W,H1,R,true,12,2),gSide(W,2*Math.PI,H1,H,R,1,1,36,1),gSide(0,2*Math.PI,0,H1,R,1,1,48,1),gPlane(0,R,H,H1,2,2),gPlane(W,R,H,H1,2,2)];
  return L.map(G=>{const o=new T.Mesh(G,m);o.updateMatrixWorld(true);return o})}
 const wob=a=>1+.02*Math.sin(3*a+.7)+.012*Math.sin(7*a+2.1);
 return{proxy,merge,TEX,holdIf,Y,prep,vesselTex,fibreTex,gDisk,gSide,gPlane,gPeel,rnd,wob,hx,rgb,mix,cv,voronoi,cells,region,normal,mat,reseed:s=>seed=s}})();
