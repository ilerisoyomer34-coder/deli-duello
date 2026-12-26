/* ===== YENİ SAVAŞÇILARIN İSKELETİ, KIYAFETİ, SİLAHI ===== */
BN.bip={hip:'Bip01_Pelvis',sp:'Bip01_Spine1',ch:'Bip01_Spine2',nk:'Bip01_Neck',hd:'Bip01_Head'};
for(const s of'LR')Object.assign(BN.bip,{['cl'+s]:`Bip01_${s}_Clavicle`,['ua'+s]:`Bip01_${s}_UpperArm`,['fa'+s]:`Bip01_${s}_Forearm`,['ha'+s]:`Bip01_${s}_Hand`,['th'+s]:`Bip01_${s}_Thigh`,['ca'+s]:`Bip01_${s}_Calf`,['ft'+s]:`Bip01_${s}_Foot`,['to'+s]:`Bip01_${s}_Toe0`});
const ORD=['hip','sp','ch','nk','hd','clL','uaL','faL','haL','clR','uaR','faR','haR','thL','caL','ftL','thR','caR','ftR'],LIMB={uaL:'faL',faL:'haL',uaR:'faR',faR:'haR',thL:'caL',caL:'ftL',thR:'caR',caR:'ftR'};
const clipC={};
function retarget(M,mb,nm){const K=TP.celik.root,kb=TP.celik.b,rK=TP.celik.rest,rM={},kk={},km={};for(const n of ORD){rM[n]=wq(mb[n]);kk[n]=kb[n].quaternion.clone();km[n]=mb[n].quaternion.clone()}
 const sig=ORD.map(n=>km[n].toArray().map(v=>v.toFixed(2)).join()).join(';');if(clipC[sig])return clipC[sig];
 const al={};for(const n in LIMB){const dk=wpos(kb[LIMB[n]]).sub(wpos(kb[n])).normalize(),dm=wpos(mb[LIMB[n]]).sub(wpos(mb[n])).normalize();al[n]=new TH.Quaternion().setFromUnitVectors(dm,dk)}al.haL=al.faL;al.haR=al.faR;
 const id=new TH.Quaternion(),out=GL.king.animations.map(cl=>{const mx=new TH.AnimationMixer(K);mx.clipAction(cl).play();const N=Math.round(cl.duration*20),T=[],tr={};ORD.forEach(n=>tr[n]=[]);
  for(let i=0;i<=N;i++){mx.setTime(Math.min(cl.duration-1e-4,i/20));K.updateMatrixWorld(true);T.push(i/20);for(const n of ORD){const d=wq(kb[n]).multiply(rK[n].clone().invert());if(n==='hip'||n==='sp'||n==='ch')d.slerp(id,.3);if(al[n])d.multiply(al[n]);d.multiply(rM[n]);setWQ(mb[n],d);const q=mb[n].quaternion;tr[n].push(q.x,q.y,q.z,q.w)}}
  mx.stopAllAction();mx.uncacheRoot(K);return new TH.AnimationClip(cl.name,T[N],ORD.map(n=>new TH.QuaternionKeyframeTrack(nm[n]+'.quaternion',T,tr[n])))});
 for(const n of ORD){kb[n].quaternion.copy(kk[n]);mb[n].quaternion.copy(km[n])}K.updateMatrixWorld(true);M.updateMatrixWorld(true);return clipC[sig]=out}
// tutuş: yumruğun içinden geçen eksen (Y, silah yönü) ve elin ileri yönü (Z). Değerler modelin dinlenme duruşunda ölçüldü
const GRIP={yeniceri:{R:[[-.5443,1.042,-.0179],[.2123,.135,.9678],[-.6822,-.7231,.1472]],L:[[.594,.9588,.0696],[-.1968,-.1674,.9686],[.5448,-.778,.0201]]},
 sovalye:{R:[[-.614,1.1059,.0865],[-.9245,.0401,-.3791],[-.4164,-.7868,.4555]],L:[[.6203,1.0909,.0481],[-.8372,-.2679,.4768],[.5526,-.8326,.0369]]}};
const yz=(Y,Z)=>{const y=Y.clone().normalize(),z=Z.clone().addScaledVector(y,-Z.dot(y)).normalize(),x=y.clone().cross(z);return new TH.Quaternion().setFromRotationMatrix(new TH.Matrix4().makeBasis(x,y,z))};
function prepNew(id){const M=grp(),m0=GL[id].scene;M.add(m0);M.updateMatrixWorld(true);const st=[];m0.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh)st.push(o)});const T=TP[id]={root:M,bn:BN.bip,nw:1};for(const o of st){o.parent.remove(o);T[o.name]=o}
 T.b=findB(M,BN.bip);T.clips=retarget(M,T.b,BN.bip);const f=T.b;T.ank=Math.min(wpos(f.ftL).y,wpos(f.ftR).y);T.rest={};for(const n in f)T.rest[n]=wq(f[n]);T.g2={};for(const s of'LR'){const[p,y,z]=GRIP[id][s].map(a=>V(...a)),h=f['ha'+s];T.g2[s]={p:h.worldToLocal(p.clone()),q:wq(h).invert().multiply(yz(y,z)).invert()}}}
const MTN={yeniceri:{body:[.35,[0,34,.3],[1,.6,.5]]},sovalye:{cape:[.6,[0,20,.5],[1,.5,.4]],body:[0,[1,7,.22]],alt:[.12,[1,8,.2]],eldiven:[0,[1,7,.2]],ten:[.15,0,[1,.8,.7]]}};

const brs=()=>metal(0xc58f3c,{roughness:.26,metalness:1,map:scratch()}),stl=(c=0x8f959e)=>metal(c,{map:scratch(),roughness:.32,metalness:.95});
const bend=(k,g,f)=>G3('bn'+k,()=>{const q=g.clone(),P=q.attributes.position,v=new TH.Vector3();for(let i=0;i<P.count;i++){v.set(P.getX(i),P.getY(i),P.getZ(i));f(v);P.setXYZ(i,v.x,v.y,v.z)}q.computeVertexNormals();return q});
// kılıç: geriye kıvrılan, ucuna doğru genişleyen eğri namlu. +y uç, kabza 0 çevresinde
function kilicO(id){const g=grp(),y=id==='yatagan',s=stl(0xd6dce4),b=brs(),L=y?.62:.86;
 put(g,G3('klc'+id,()=>{const n=30,A=[],B=[],w=t=>y?.024+.008*Math.sin(t*3):t<.66?.017+.004*t:.021+.013*Math.sin((t-.66)/.34*2.2),c=t=>y?-.05*Math.sin(t*Math.PI*1.35):-(t**2.1)*.17+.02*Math.sin(t*3);for(let i=0;i<=n;i++){const t=i/n,k=t>.9?(1-t)/.1:1;A.push([c(t)-w(t)*(.35+.65*Math.sqrt(k)),.09+t*L]);B.push([c(t)+w(t)*k,.09+t*L-(t>.9?0:0)])}const h=new TH.Shape();A.forEach((p,i)=>i?h.lineTo(...p):h.moveTo(...p));B.reverse().forEach(p=>h.lineTo(...p));const q=new TH.ExtrudeGeometry(h,{depth:.0016,bevelEnabled:true,bevelSize:.0045,bevelThickness:.0038,bevelSegments:1});q.translate(0,0,-.0008);q.rotateY(-Math.PI/2);return q}),s);
 put(g,rbox(.012,.014,.17,.005),b,0,.085,0);for(const z of[-1,1]){put(g,sph(.012,14,10),b,0,.085,z*.088);put(g,rbox(.01,.05,.014,.003),b,0,.085+z*.022,0)}put(g,bend('kbz',new TH.CylinderGeometry(.0145,.0165,.15,14,8),v=>{v.x*=.8;v.z+=(v.y<0?(v.y*v.y)*4:0)}),mat(0xe6dcc8,{roughness:.35}),0,.0,0);for(const q of[-.03,.0,.03])put(g,tor(.0165,.0016,6,18),b,0,q,.001,Math.PI/2);put(g,sph(.021,16,12),b,0,-.082,.026).scale.set(.85,1,1.25);g.tip=y?.7:.95;return g}
