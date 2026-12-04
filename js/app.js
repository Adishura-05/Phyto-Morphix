const D={
stem:{title:"Dicot Stem",sub:"Transverse and longitudinal cutaway",view:{yaw:.55,pitch:.38,k:.9},
 intro:"A young dicot stem (e.g. sunflower) shows <b>eight</b> key tissue regions from the outside in. Vascular bundles sit in a single ring (eustele).",
 parts:[
 {k:"epidermis",p:[.2745,.2692,-.0052],c:"#3f8a3a",n:"Epidermis",r:"Protective outer layer",loc:"Outermost single layer of tightly packed cells, covered by a waxy cuticle; bears multicellular hairs (trichomes) and a few stomata.",fn:["Protects inner tissues from injury and microbes","Cuticle reduces water loss by transpiration","Stomata allow gas exchange"]},
 {k:"cortex",p:[.0626,.4286,.2036],c:"#9fd38a",n:"Cortex",r:"Support and storage",loc:"Between epidermis and vascular ring: hypodermis (a few layers of collenchyma), general cortex (rounded parenchyma with intercellular spaces) and the innermost layer, the endodermis, rich in starch grains (starch sheath).",fn:["Collenchyma hypodermis gives flexible mechanical support","Parenchyma stores food; chloroplast-bearing hypodermal cells can photosynthesise","Starch sheath stores starch grains"]},
 {k:"sclerenchyma",p:[.1183,.9178,-.1313],c:"#e8949a",n:"Sclerenchyma",r:"Bundle cap",loc:"Semilunar patches of thick-walled, lignified cells (hard bast) capping each bundle on the outer side. They form part of the pericycle, which alternates with parenchyma between bundles.",fn:["Gives mechanical strength and rigidity","Protects the phloem beneath"]},
 {k:"phloem",p:[.1116,.8863,-.1176],c:"#6b8fe0",n:"Phloem",r:"Food conduction",loc:"Outer part of each vascular bundle, towards the epidermis; sieve tubes, companion cells and phloem parenchyma.",fn:["Translocates sugars from leaves to other organs","Phloem parenchyma stores food"]},
 {k:"cambium",p:[.1288,.5543,.1379],c:"#b48ee0",n:"Cambium",r:"Lateral meristem",loc:"A thin strip of meristematic cells (intrafascicular cambium) between phloem and xylem, making the bundle open. Later joined by interfascicular cambium from the medullary rays to form a complete ring.",fn:["Divides to form secondary xylem inwards and secondary phloem outwards","Enables secondary growth in girth"]},
 {k:"xylem",p:[.0014,.8809,-.0749],c:"#d2a93a",n:"Xylem",r:"Water conduction",loc:"Inner part of each bundle, towards the pith. Endarch: protoxylem faces the centre, metaxylem faces outwards.",fn:["Conducts water and minerals upward from the root","Lignified vessels and tracheids give support"]},
 {k:"bundle",p:[.006,.5542,.1197],c:"#c8c06a",n:"Vascular Bundle",r:"Conjoint, collateral, open",loc:"Wedge-shaped bundles arranged in a ring: phloem outside, xylem inside, cambium between them.",fn:["Forms the stem's conducting system","Ring arrangement allows a continuous cambium ring later"]},
 {k:"pith",p:[.0436,.7204,-.0011],c:"#cfe6b8",n:"Pith",r:"Central storage",loc:"Large central core of thin-walled parenchyma with intercellular spaces; extends between bundles as medullary rays.",fn:["Stores food and water","Medullary rays carry materials radially"]}
 ]},
root:{title:"Dicot Root",sub:"Transverse and longitudinal cutaway",view:{yaw:.785,pitch:.6,k:.9},
 intro:"A young dicot root (e.g. gram, bean) seen in the zone of maturation: <b>tetrarch</b>, <b>exarch</b> xylem, with phloem on alternate radii (radial bundles) and a distinct endodermis.",parts:rootParts()},
mono:{title:"Monocot Stem",sub:"Transverse and longitudinal cutaway",view:{yaw:.785,pitch:.6,k:.9},
 intro:"A monocot stem (e.g. maize) has <b>scattered</b>, closed vascular bundles in undifferentiated ground tissue. Each bundle looks like a skull: two metaxylem 'eyes', protoxylem 'nose' and a water cavity 'mouth'.",parts:monoParts()},
dleaf:{title:"Dicot Leaf",sub:"Dorsiventral leaf section",view:{yaw:.5,pitch:.45,k:.78},
 intro:"A dicot leaf (e.g. sunflower, mango) is <b>dorsiventral</b>: palisade mesophyll lies under the upper surface and spongy mesophyll above the lower surface. Most stomata are on the lower side.",parts:[
 {k:"cuticle",p:[.2456,.7157,.0082],c:"#9fd38a",n:"Cuticle",r:"Waxy coat",loc:"Non-cellular layer of cutin and wax over the epidermis, shown peeled back; thicker on the upper surface.",fn:["Cuts water loss by transpiration","Protects against microbes"]},
 {k:"upper",p:[-.162,.5926,-.0044],c:"#8fc96a",n:"Upper Epidermis",r:"Adaxial surface",loc:"Single layer of compactly arranged cells without chloroplasts; few or no stomata.",fn:["Protects inner tissues","Lets light pass to the mesophyll"]},
 {k:"trichome",p:[-.1122,.6108,-.0145],c:"#b5d97a",n:"Trichome",r:"Epidermal hair",loc:"Hair-like outgrowths of epidermal cells.",fn:["Reduce water loss by trapping still air","Deter insects"]},
 {k:"palisade",p:[-.1443,.5201,.2282],c:"#2f8a55",n:"Palisade Mesophyll",r:"Main site of photosynthesis",loc:"One or more layers of tall, column-shaped cells set at right angles to the upper epidermis, tightly packed with chloroplasts.",fn:["Carries out most photosynthesis"]},
 {k:"spongy",p:[.1876,.4123,.2348],c:"#c3dca0",n:"Spongy Mesophyll",r:"Gas exchange",loc:"Loosely arranged, irregular cells with large air spaces, between the palisade and the lower epidermis.",fn:["Air spaces allow CO2, O2 and water vapour to move","Also photosynthesises"]},
 {k:"sheath",p:[-.0816,.4277,.262],c:"#e8a8b4",n:"Bundle Sheath",r:"Around the vein",loc:"A layer of parenchyma cells enclosing the vascular bundle.",fn:["Supports the vein","Controls exchange between vein and mesophyll"]},
 {k:"xylem",p:[.0074,.4464,.2643],c:"#d2a93a",n:"Xylem",r:"Upper side of vein",loc:"Towards the upper (adaxial) surface of the vascular bundle.",fn:["Brings water and minerals to the leaf cells"]},
 {k:"phloem",p:[.013,.3734,.265],c:"#8fa3b8",n:"Phloem",r:"Lower side of vein",loc:"Towards the lower (abaxial) surface of the vascular bundle.",fn:["Carries sugars made in the leaf to the rest of the plant"]},
 {k:"lower",p:[.0875,.2748,.0746],c:"#5f9a48",n:"Lower Epidermis",r:"Abaxial surface",loc:"Single layer of cells on the underside; bears most of the stomata.",fn:["Protection","Site of most gas exchange"]},
 {k:"guard",p:[.2241,.3399,-.0373],c:"#7fc25a",n:"Stoma and Guard Cells",r:"Kidney-shaped",loc:"Pores in the epidermis, each bounded by two bean- or kidney-shaped guard cells containing chloroplasts.",fn:["Open and close to control gas exchange and transpiration"]}
 ]},
mleaf:{title:"Monocot Leaf",sub:"Isobilateral leaf section",view:{yaw:.5,pitch:.42,k:.74},
 intro:"A monocot leaf (e.g. maize, grass) is <b>isobilateral</b>: both surfaces are alike, the mesophyll is not divided, veins run parallel and <b>bulliform cells</b> let the leaf roll up in dry weather.",parts:[
 {k:"cuticle",p:[.1732,.3172,.0196],c:"#9fd38a",n:"Cuticle",r:"Waxy coat",loc:"Waxy layer covering the epidermis on both surfaces, shown peeled back.",fn:["Reduces water loss"]},
 {k:"upper",p:[-.15,.2585,.026],c:"#8fc96a",n:"Upper Epidermis",r:"Adaxial surface",loc:"Single layer of cells; contains bulliform cells and stomata.",fn:["Protects inner tissues"]},
 {k:"stoma",p:[.0775,.2619,-.0162],c:"#7fc25a",n:"Stoma and Guard Cells",r:"Dumbbell-shaped",loc:"Stomata occur on both surfaces in roughly equal numbers. In grasses the guard cells are dumbbell-shaped.",fn:["Gas exchange and transpiration"]},
 {k:"bulliform",p:[-.0252,.2506,.0754],c:"#b9e08a",n:"Bulliform Cells",r:"Motor cells",loc:"Large, empty, colourless cells in groups in the upper epidermis.",fn:["When they lose water the leaf rolls inward, reducing water loss","When turgid the leaf flattens again"]},
 {k:"scler",p:[.0001,.254,.0737],c:"#9ed09a",n:"Sclerenchyma",r:"Support",loc:"Patches of thick-walled cells next to the epidermis, above and below the larger veins.",fn:["Mechanical strength, keeping the thin blade from tearing"]},
 {k:"meso",p:[.039,.2297,.0731],c:"#2f7a3f",n:"Mesophyll",r:"Undifferentiated",loc:"Chlorophyll-rich cells not divided into palisade and spongy layers.",fn:["Photosynthesis"]},
 {k:"sheath",p:[.0048,.244,.0972],c:"#e8a8b4",n:"Bundle Sheath",r:"Around each vein",loc:"A distinct layer around every vascular bundle; in C4 grasses like maize its cells hold large chloroplasts (Kranz anatomy).",fn:["Supports the vein","In C4 plants, the site of the Calvin cycle"]},
 {k:"xylem",p:[.0108,.2277,.1188],c:"#d2a93a",n:"Xylem",r:"Upper side of vein",loc:"Towards the upper surface; two large metaxylem vessels with smaller protoxylem between them.",fn:["Supplies water and minerals"]},
 {k:"phloem",p:[.0028,.2006,.1164],c:"#8fa3b8",n:"Phloem",r:"Lower side of vein",loc:"Towards the lower surface of each bundle.",fn:["Exports sugars"]},
 {k:"lower",p:[.2236,.198,.072],c:"#5f9a48",n:"Lower Epidermis",r:"Abaxial surface",loc:"Similar to the upper epidermis, with stomata but without bulliform cells.",fn:["Protection and gas exchange"]}
 ]},
mroot:{title:"Monocot Root",sub:"Transverse and longitudinal cutaway",view:{yaw:.785,pitch:.6,k:.9},
 intro:"A monocot root (e.g. maize) is <b>polyarch</b>: many exarch xylem groups alternate with phloem around a <b>large pith</b>. There is no cambium and no secondary growth.",parts:mrootParts()},
tip:{title:"Dicot Root Tip",sub:"Longitudinal root tip",view:{yaw:.45,pitch:.25,k:.8},
 intro:"The growing tip of a dicot root, from root cap to the root-hair zone. Switch to <b>Root</b> for full tissue detail.",
 parts:[
 {k:"roothair",p:[.0397,-.0219,-.0768],c:"#a6c94a",n:"Root Hair",r:"Absorption",loc:"Unicellular, tubular outgrowths of epiblema cells in the zone of maturation, behind the zone of elongation.",fn:["Enormously increase surface area for absorbing water and minerals","Anchor the root among soil particles"]},
 {k:"epidermis",p:[.0455,.0078,-.0022],c:"#8fb83e",n:"Epiblema",r:"Root epidermis",loc:"Outermost single layer of thin-walled cells; no cuticle and no stomata.",fn:["Absorbs water and minerals","Protects the inner tissues"]},
 {k:"cortex",p:[-.0119,-.0071,.0331],c:"#b7d36c",n:"Cortex",r:"Parenchyma cells",loc:"Several layers of thin-walled, loosely arranged parenchyma with intercellular spaces.",fn:["Passes water inward from epiblema to stele","Stores food (often starch)"]},
 {k:"endodermis",p:[.0244,-.0749,-.0002],c:"#2f6b34",n:"Endodermis",r:"Selective barrier",loc:"Innermost cortex layer of barrel-shaped cells with Casparian strips on their radial and transverse walls; passage cells lie opposite the protoxylem. The pericycle lies just inside it.",fn:["Casparian strips force water through living cells, controlling what enters the stele","Pericycle inside it gives rise to lateral roots"]},
 {k:"phloem",p:[.0151,-.0515,0],c:"#7dc47a",n:"Phloem",r:"Food conduction",loc:"Separate patches on radii alternating with the xylem; conjunctive tissue lies between them. Protophloem matures closer to the tip than protoxylem.",fn:["Carries sugars down from shoot to root","Supplies food to growing tip and root hairs"]},
 {k:"xylem",p:[.0028,.0085,0],c:"#d7ecc4",n:"Xylem",r:"Water conduction",loc:"Central strand; matures behind the elongation zone. In the mature region it forms two to four (diarch to tetrarch) exarch arms: protoxylem at the periphery, metaxylem at the centre.",fn:["Conducts absorbed water and minerals up to the stem","Gives tensile strength"]},
 {k:"meristem",p:[.0039,-.0956,0],c:"#5c9e45",n:"Apical Meristem",r:"Zone of cell division",loc:"Dense, actively dividing cells just behind the root cap.",fn:["Produces new cells for root growth in length","Feeds the zones of elongation and maturation"]},
 {k:"cap",p:[.0039,-.1363,0],c:"#c3dc5a",n:"Root Cap",r:"Protective tip",loc:"Thimble-shaped mass of cells covering the apical meristem.",fn:["Shields the meristem as the root pushes through soil","Secretes mucilage to ease penetration","Senses gravity via statoliths"]}
 ]}};
const CMP4=[["Leaf type","Dorsiventral","Isobilateral"],["Mesophyll","Palisade and spongy","Undifferentiated"],["Stomata","Mostly on lower surface","About equal on both surfaces"],["Guard cells","Kidney- or bean-shaped","Dumbbell-shaped (grasses)"],["Bulliform cells","Absent","Present in upper epidermis"],["Venation","Reticulate","Parallel"],["Vascular bundles in section","Vary in size","Similar size, in a row (larger at midrib)"],["Bundle sheath","Present, less prominent","Prominent; Kranz in C4 grasses"],["Sclerenchyma","Mainly around the midrib","Patches above and below veins"],["Example","Sunflower, mango","Maize, grass"]];
const CMP3=[["Xylem groups","2 to 4 (diarch to tetrarch)","Many; polyarch (often more than 6)"],["Pith","Small or absent","Large, well developed"],["Cambium","Forms later from conjunctive tissue and pericycle","Never formed"],["Secondary growth","Present","Absent"],["Xylem","Exarch","Exarch"],["Metaxylem vessels","Angular or polygonal","Large, rounded or oval"],["Conjunctive tissue","Parenchyma","Often sclerenchyma"],["Pericycle gives rise to","Lateral roots, part of cambium, cork cambium","Lateral roots only"],["Endodermis","Casparian strips; passage cells","Casparian strips; older cells with thick U-shaped walls; passage cells"],["Example","Gram, bean","Maize"]];
const CMP2=[["Vascular bundles","In a ring (eustele)","Scattered (atactostele)"],["Bundle type","Conjoint, collateral, open","Conjoint, collateral, closed"],["Cambium","Present","Absent"],["Secondary growth","Present","Usually absent"],["Bundle size","Roughly equal","Small near periphery, larger in centre"],["Bundle sheath","Absent; sclerenchyma cap on phloem side","Sclerenchyma sheath around each bundle"],["Hypodermis","Collenchyma","Sclerenchyma"],["Ground tissue","Cortex, endodermis, pericycle, pith, medullary rays","Undifferentiated parenchyma"],["Pith","Large","Not distinct"],["Phloem parenchyma","Present","Absent"],["Xylem","Endarch; vessels in radial rows","Endarch; Y- or V-shaped with two metaxylem vessels"],["Water-containing cavity","Absent","Present"],["Example","Sunflower","Maize"]];
const CMP=[["Vascular bundles","Conjoint, collateral, open; in a ring","Radial; xylem and phloem on separate radii"],["Xylem","Endarch","Exarch"],["Number of bundles","Many, in a ring (count varies)","Usually 2 to 4 (diarch to tetrarch)"],["Cambium","Present between xylem and phloem","Absent at first; forms later from conjunctive tissue and pericycle"],["Outer layer","Epidermis with cuticle","Epiblema without cuticle"],["Hairs","Multicellular trichomes","Unicellular root hairs"],["Medullary rays","Present between bundles","Absent"],["Stomata","Present","Absent"],["Hypodermis","Collenchyma","Absent"],["Endodermis","Starch sheath; Casparian strips not prominent","Distinct, with Casparian strips and passage cells"],["Pericycle","Sclerenchyma patches over bundles, parenchyma between","Parenchyma; forms lateral roots"],["Pith","Large","Small or absent"]];

const sleep=ms=>new Promise(r=>setTimeout(r,ms));let busy=false,lastAct=0,intro=0,cls="d",part="stem",mode="stem",sel=-1,tab="tis",labels=false,spin=false;
const $=s=>document.querySelector(s),stage=$("#stage"),cv=$("#cv"),mkWrap=$("#mks");
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputColorSpace=THREE.SRGBColorSpace;
const S=new THREE.Scene();S.add(new THREE.HemisphereLight(0xffffff,0x3a3f45,1.45));
const L1=new THREE.DirectionalLight(0xffffff,1.7);L1.position.set(1,2,3);S.add(L1);const L2=new THREE.DirectionalLight(0xdfe8ff,.5);L2.position.set(-2,1,-2);S.add(L2);
const C=new THREE.PerspectiveCamera(30,1,.001,100);
const O=new OrbitControls(C,cv);O.enableDamping=true;O.dampingFactor=.08;O.enablePan=false;O.autoRotateSpeed=1.2;
const M={};let cur=null,fit=null,anim=null;const rc=new THREE.Raycaster();
function b64(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
function load(k){return new Promise((res,rej)=>{if(M[k])return res(M[k]);if(k==="root"){M.root=rootBuild();return res(M.root)}if(k==="mono"){M.mono=monoBuild();return res(M.mono)}if(k==="mroot"){M.mroot=mrootBuild();return res(M.mroot)}const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);
 l.parse(b64(GLB[k]),"",g=>{const o=g.scene;o.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(o);const meshes=[];o.traverse(x=>{if(x.isMesh)meshes.push(x)});
 M[k]={o,box,ctr:box.getCenter(new THREE.Vector3()),rad:box.getSize(new THREE.Vector3()).length()/2,meshes};res(M[k])},rej)})}
function size(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
function viewFor(m,v){const f=C.fov*Math.PI/360,fh=Math.atan(Math.tan(f)*C.aspect);const d=m.rad*1.08/Math.sin(Math.min(f,fh))*(C.aspect<1.3?Math.max(v.k,.95):v.k);
 return{t:m.ctr.clone(),p:new THREE.Vector3(m.ctr.x+Math.sin(v.yaw)*Math.cos(v.pitch)*d,m.ctr.y+Math.sin(v.pitch)*d,m.ctr.z+Math.cos(v.yaw)*Math.cos(v.pitch)*d),d}}
function fly(t,p,ms=700){anim={t0:performance.now(),ms,ft:O.target.clone(),fp:C.position.clone(),t,p}}
function reset(inst){const m=M[mode];if(!m)return;const v=viewFor(m,D[mode].view);O.minDistance=v.d*.22;O.maxDistance=v.d*2.2;if(inst){O.target.copy(v.t);C.position.copy(v.p)}else fly(v.t,v.p)}
function focus(i){const m=M[mode];if(!m)return;const a=new THREE.Vector3(...D[mode].parts[i].p);const t=m.ctr.clone().lerp(a,.45);
 const dir=C.position.clone().sub(O.target).normalize();const toA=a.clone().sub(m.ctr);toA.y=0;if(toA.length()>1e-4){toA.normalize();dir.lerp(new THREE.Vector3(toA.x,dir.y,toA.z).normalize(),.3).normalize()}
 const d=C.position.distanceTo(O.target)*.9;fly(t,t.clone().add(dir.multiplyScalar(Math.max(d,O.minDistance*1.4))))}
let focusI=-1,lpT=0,lpFired=false;
function setFocus(i){focusI=i;stage.classList.toggle("focus",i>=0);[...mkWrap.children].forEach((e,j)=>e.classList.toggle("fx",(j>>1)===i));[...$("#lines").children].forEach((L,j)=>L.classList.toggle("fx",j===i));
 const f=$("#fchip");if(i>=0){f.innerHTML=`<b>${D[mode].parts[i].n}</b> in focus · tap model to exit`;f.classList.add("show");if(sel!==i)pick(i,true)}else f.classList.remove("show")}
function markers(){mkWrap.innerHTML="";$("#lines").innerHTML="";D[mode].parts.forEach((p,i)=>{const e=document.createElement("div");e.className="mk"+(i===sel?" on":"");e.textContent=i+1;
 const l=document.createElement("div");l.className="lb"+(i===sel?" on":"");l.textContent=p.n;e.onclick=l.onclick=ev=>{ev.stopPropagation();if(lpFired){lpFired=false;return}if(focusI>=0){setFocus(-1)}pick(i,true)};[e,l].forEach(el=>{el.onpointerdown=ev=>{ev.stopPropagation();clearTimeout(lpT);lpT=setTimeout(()=>{lpFired=true;setFocus(focusI===i?-1:i);if(navigator.vibrate)navigator.vibrate(12)},450)};el.onpointerup=el.onpointerleave=el.onpointercancel=()=>clearTimeout(lpT)});mkWrap.append(e,l);
 $("#lines").appendChild(document.createElementNS("http://www.w3.org/2000/svg","line"))})}
const v3=new THREE.Vector3();let fc=0;
function place(){const m=M[mode];if(!m)return;const w=stage.clientWidth,h=stage.clientHeight,ps=D[mode].parts,ln=$("#lines").children;fc++;
 v3.copy(m.ctr).project(C);const cx=(v3.x*.5+.5)*w;const dC=C.position.distanceTo(m.ctr);const rpx=m.rad/(dC*Math.tan(C.fov*Math.PI/360))*h/2;
 const pts=ps.map((p,i)=>{v3.set(...p.p);const dist=v3.distanceTo(C.position);v3.project(C);const x=(v3.x*.5+.5)*w,y=(-v3.y*.5+.5)*h;
  const e=mkWrap.children[i*2];if(!e)return null;e.style.transform=`translate(${x}px,${y}px)`;
  if(fc%6===i%6){const a=new THREE.Vector3(...p.p);rc.set(C.position,a.clone().sub(C.position).normalize());rc.far=dist;const hit=rc.intersectObjects(m.meshes,false)[0];const hd=!!hit&&hit.distance<dist-m.rad*.03;e.classList.toggle("hid",hd);mkWrap.children[i*2+1].classList.toggle("hid",hd)}
  return{i,x,y,side:x<cx?0:1}}).filter(Boolean);

 if(!stage.classList.contains("labels")&&focusI<0)return;
 const off=Math.min(rpx*.85,w*.32);
 [0,1].forEach(sd=>{const g=pts.filter(p=>p.side===sd).sort((a,b)=>a.y-b.y);let prev=-1e9;g.forEach(p=>{p.ly=Math.max(p.y,prev+27);prev=p.ly});
  const over=g.length?g[g.length-1].ly-(h-16):0;if(over>0)g.forEach(p=>p.ly-=over);
  let top=16;g.forEach(p=>{if(p.ly<top)p.ly=top;top=p.ly+27});
  g.forEach(p=>{const l=mkWrap.children[p.i*2+1],lw=l.offsetWidth;let lx=sd?Math.max(cx+off,p.x+28):Math.min(cx-off,p.x-28)-lw;lx=Math.max(6,Math.min(w-lw-6,lx));
   l.style.transform=`translate(${lx}px,${p.ly}px)`;const L=ln[p.i];L.setAttribute("x1",p.x);L.setAttribute("y1",p.y);L.setAttribute("x2",sd?lx:lx+lw);L.setAttribute("y2",p.ly);L.classList.toggle("on",p.i===sel)})})}
function pick(i,fromModel){sel=sel===i?-1:i;showPop();if(tab!=="tis")setTab("tis");renderInfo();[...mkWrap.children].forEach((e,j)=>e.classList.toggle("on",(j>>1)===sel));
 if(sel>=0){focus(sel);const r=document.getElementById("t"+sel);if(r&&fromModel&&innerWidth>860)r.scrollIntoView({block:"nearest",behavior:"smooth"})}}
function showPop(){const c=$("#det");if(sel<0){c.classList.remove("show");return}const t=D[mode].parts[sel];$("#dn").textContent=sel+1;$("#dt").textContent=t.n;$("#dr").textContent=t.r;
 $("#db").innerHTML=`<dl><dt>Function</dt><dd><ul>${t.fn.map(f=>`<li>${f}</li>`).join("")}</ul></dd><dt>Location</dt><dd>${t.loc}</dd></dl>`;c.classList.remove("show");void c.offsetWidth;c.classList.add("show");
 if(innerWidth<=860)setTimeout(()=>{const r=c.getBoundingClientRect();if(r.top>innerHeight-120)scrollBy({top:r.top-innerHeight+200,behavior:"smooth"})},120)}
function renderInfo(){const b=$("#ib"),d=D[mode];
 if(tab==="tis"){$("#it").textContent=d.title+" tissues";b.innerHTML=`<p class="intro">${d.intro}</p>`+d.parts.map((p,i)=>`<div class="t${i===sel?" on":""}" id="t${i}"><button class="th" data-i="${i}"><span class="n">${i+1}</span><span class="sw" style="background:${p.c}"></span><span class="tn">${p.n}</span><span class="tr">${p.r}</span></button><dl class="td"><dt>Location</dt><dd>${p.loc}</dd><dt>Function</dt><dd><ul>${p.fn.map(f=>`<li>${f}</li>`).join("")}</ul></dd></dl></div>`).join("");
  b.querySelectorAll(".th").forEach(x=>x.onclick=()=>pick(+x.dataset.i))}
 else{const pt=part,T=pt==="stem"?CMP2:pt==="leaf"?CMP4:CMP3,nm=pt==="stem"?"Stem":pt==="leaf"?"Leaf":"Root",h=["Dicot "+nm,"Monocot "+nm],hi=cls==="m"?1:0,mono=pt==="stem",mr=pt!=="stem"&&pt!=="leaf",lf=pt==="leaf";$("#it").textContent="Dicot vs Monocot "+nm;
 b.innerHTML=`<table><thead><tr><th>Feature</th>${h.map((x,k)=>`<th${k===hi?' style="color:var(--accent2)"':""}>${x}</th>`).join("")}</tr></thead><tbody>${T.map((r,i)=>`<tr${i<2?' class="hl"':""}><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table><p class="note">${lf?"Palisade and spongy layers with most stomata below mean a dicot leaf; uniform mesophyll, bulliform cells and parallel veins mean a monocot leaf.":mr?"Many xylem groups (polyarch) around a large pith identify a monocot root; two to four groups with little or no pith identify a dicot root.":mono?"Scattered, closed bundles with a sclerenchyma sheath and a water-containing cavity identify a monocot stem; a ring of open bundles identifies a dicot stem.":"The arrangement of vascular bundles (collateral ring vs radial) and the position of protoxylem (endarch vs exarch) are the quickest ways to tell a stem section from a root section."}</p>`}}
function setTab(t){tab=t;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x.dataset.t===t));renderInfo()}
async function setMode(k){setFocus(-1);mode=k;sel=-1;$("#det").classList.remove("show");const g=$("#gsw");const was=g.classList.contains("root");g.classList.toggle("root",cls==="m");g.setAttribute("aria-checked",cls==="m");document.querySelectorAll("#pv button").forEach(b=>{b.classList.toggle("on",b.dataset.p===part);if(b.dataset.p==="tip")b.style.display=cls==="d"?"":"none"});if(was!==(cls==="m")){g.classList.add("squish");setTimeout(()=>g.classList.remove("squish"),180)}
 $("#mt").textContent=D[k].title;$("#ms").textContent=D[k].sub;renderInfo();mkWrap.innerHTML="";
 busy=true;const t0=performance.now(),need=!M[k];cv.classList.add("out");stage.classList.add("loading");if(need)showL(D[k].title);
 try{await sleep(need?140:130);const m=await load(k);if(mode!==k)return;if(need)await sleep(Math.max(0,750-(performance.now()-t0)));
  if(cur)S.remove(cur.o);cur=m;S.add(m.o);size();reset(true);markers();intro=performance.now();hideL();cv.classList.remove("out")}
 catch(e){$("#lt").textContent="Could not load model"}finally{busy=false;lastAct=performance.now()}}
const MODES={d:{stem:"stem",leaf:"dleaf",root:"root",tip:"tip"},m:{stem:"mono",leaf:"mleaf",root:"mroot",tip:"mroot"}};
function go(){if(cls==="m"&&part==="tip")part="root";setMode(MODES[cls][part])}
$("#gsw").onclick=()=>{cls=cls==="d"?"m":"d";go()};document.querySelectorAll("#pv button").forEach(b=>b.onclick=()=>{if(b.dataset.p!==part){part=b.dataset.p;go()}});$("#gsw").onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();$("#gsw").click()}};
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>setTab(b.dataset.t));
const crO=()=>{$("#cr").hidden=false;$("#crx").focus()},crC=()=>{$("#cr").hidden=true;$("#cbtn").focus()};$("#cbtn").onclick=crO;$("#crx").onclick=crC;$("#crb").onclick=crC;addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#cr").hidden)crC()});
$("#bl").onclick=()=>{labels=!labels;$("#bl").classList.toggle("on",labels);$("#bl").setAttribute("aria-checked",labels);stage.classList.toggle("labels",labels)};
$("#br").onclick=()=>{spin=!spin;$("#br").classList.toggle("on",spin);O.autoRotate=spin};
$("#dx").onclick=()=>{sel=-1;showPop();renderInfo();[...mkWrap.children].forEach(x=>x.classList.remove("on"))};
$("#bz").onclick=()=>{setFocus(-1);sel=-1;showPop();renderInfo();[...mkWrap.children].forEach(e=>e.classList.remove("on"));reset(false)};
O.addEventListener("start",()=>anim=null);let pd=null;cv.addEventListener("pointerdown",e=>pd=[e.clientX,e.clientY]);cv.addEventListener("pointerup",e=>{if(pd&&Math.hypot(e.clientX-pd[0],e.clientY-pd[1])<5&&focusI>=0)setFocus(-1);if(pd&&Math.hypot(e.clientX-pd[0],e.clientY-pd[1])<5&&sel>=0){sel=-1;showPop();renderInfo();[...mkWrap.children].forEach(x=>x.classList.remove("on"))}});
new ResizeObserver(size).observe(stage);stage.addEventListener("contextmenu",e=>e.preventDefault());
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
let LR=null;
function showL(name){$("#lt").innerHTML=`Preparing <b>${name}</b>`;$("#ldr").classList.add("on");stage.classList.add("loading");if(!LR)initL();if(LR)LR.on=true}
function hideL(){$("#ldr").classList.remove("on");stage.classList.remove("loading");if(LR)setTimeout(()=>{if(!$("#ldr").classList.contains("on"))LR.on=false},300)}
function initL(){try{const r=new THREE.WebGLRenderer({canvas:$("#lcv"),alpha:true,antialias:true});r.setPixelRatio(1);r.setSize(320,320,false);r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;
 const s=new THREE.Scene();s.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;const c=new THREE.PerspectiveCamera(35,1,.01,100);LR={r,s,c,on:false,mx:null,last:performance.now()};
 const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);l.parse(b64(GLB.loader),"",g=>{const o=g.scene;
  const bead=new THREE.MeshPhysicalMaterial({color:0x1f3a22,roughness:.14,metalness:.05,clearcoat:1,clearcoatRoughness:.06,sheen:1,sheenColor:new THREE.Color(0x8fbf6a),sheenRoughness:.35});
  o.traverse(x=>{if(x.isMesh)x.material=x.material.name==="line"?new THREE.MeshBasicMaterial({color:0x8fbf6a}):bead});s.add(o);
  const mx=new THREE.AnimationMixer(o);mx.clipAction(g.animations[0]).play();mx.setTime(0);o.updateMatrixWorld(true);
  const bx=new THREE.Box3().setFromObject(o),sz=bx.getSize(new THREE.Vector3()),ct=bx.getCenter(new THREE.Vector3()),Dd=Math.max(sz.x,sz.z)*1.55;c.position.set(ct.x,ct.y+Dd*.55,ct.z+Dd*.9);c.lookAt(ct);LR.mx=mx})}catch(e){}}
// warm the cache while the user is idle so later switches are instant
const PRE=["dleaf","root","mono","mleaf","mroot","tip"];["pointerdown","wheel","keydown"].forEach(ev=>addEventListener(ev,()=>lastAct=performance.now(),{passive:true}));
setInterval(()=>{if(busy||document.hidden||performance.now()-lastAct<2500)return;const k=PRE.find(x=>!M[x]);if(k){busy=true;load(k).catch(()=>{}).finally(()=>{busy=false})}},1500);
function loop(now){if(LR&&LR.on&&LR.mx){LR.mx.update(Math.min(.05,(now-LR.last)/1000));LR.r.render(LR.s,LR.c)}if(LR)LR.last=now;
 if(intro&&cur){const t=(now-intro)/650,sc=t>=1?1:1-.1*Math.exp(-5*t)*Math.cos(11*t);if(cur.o.userData.s0===undefined)cur.o.userData.s0=cur.o.scale.x;cur.o.scale.setScalar(cur.o.userData.s0*sc);if(t>=1)intro=0}
requestAnimationFrame(loop);if(anim){const t=Math.min(1,(now-anim.t0)/anim.ms),e=ease(t);O.target.lerpVectors(anim.ft,anim.t,e);C.position.lerpVectors(anim.fp,anim.p,e);if(t>=1)anim=null}
 O.update();R.render(S,C);place()}
size();setMode("stem");requestAnimationFrame(loop);
