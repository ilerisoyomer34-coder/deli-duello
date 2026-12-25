/* ===== OYUN ===== */
let tch=matchMedia('(pointer:coarse)').matches;const LOW=tch;
/* Kalite: 0 hızlı, 1 dengeli, 2 yüksek. S.q seçilmemişse cihaza göre başlar, kare hızı düşerse kendisi iner */
let Q=1,RS=1;const DQ={value:0};
const renderer=new TH.WebGLRenderer({canvas:$('#cv'),antialias:false,alpha:true,powerPreference:'high-performance'});
renderer.outputEncoding=TH.sRGBEncoding;renderer.toneMapping=TH.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.shadowMap.enabled=true;renderer.shadowMap.type=TH.PCFShadowMap;renderer.shadowMap.autoUpdate=false;renderer.setClearColor(0,0);
let PR=1;
function setQ(q){Q=q;DQ.value=q>1?1:0;POST.on=q>0;renderer.shadowMap.enabled=true;if(G.sc)qLights()}
function qLights(){const L=[...G.A.g.children.filter(o=>o.isPointLight),...G.fx.li.map(e=>e.l)],na=[0,2,9][Q],nf=[0,1,2][Q];let a=0,f=0;for(const l of L){const fx=l.parent!==G.A.g;l.visible=fx?f++<nf:a++<na}G.A.g.children.forEach(o=>{if(o.isHemisphereLight){o.i0=o.i0||o.intensity;o.intensity=o.i0*[1.5,1.2,1][Q]}if(o.isDirectionalLight){const m=[1024,1024,2048][Q],h=o.shadow;if(h.mapSize.x!==m){h.mapSize.set(m,m);if(h.map){h.map.dispose();h.map=null}}}});G.sc.traverse(o=>{if(o.material)o.material.needsUpdate=true})}
const cam=new TH.PerspectiveCamera(62,1,.14,420);
const G={on:false,phase:'',t:0,prj:[],dec:[],task:[],nums:[],shake:0,score:[0,0]};
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const after=(t,f)=>G.task.push({t,f}),chest=f=>V(f.pos.x,f.pos.y+1.25,f.pos.z);
const DIR=(y,p)=>V(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p));

class Fighter{
 constructor(lo,auth,alt){this.lo=lo;this.C=CH[lo.k];this.gun=this.C.guns[lo.gun];this.mw=this.C.mel[lo.mel];this.auth=auth;const u=lo.up;this.max=this.C.hp+15*u.hp;this.dm=1+.05*u.dmg;this.sp=this.C.spd*(1+.03*u.spd);this.cdk=1-.05*u.cd;
  this.alt=alt;this.rig=new Rig(lo,alt);G.sc.add(this.rig.root);if(lo.k==='sirk')this.twin=new Rig(lo,alt);this.trail=new Trail(G.sc,this.C.hex);this.pos=V();this.vel=V();this.in={mx:0,mz:0,yaw:0,pitch:0};this.aim=V();this.ult=0;
  this.sh=put(this.rig.root,new TH.IcosahedronGeometry(1.25,2),addm(0xff8a30,.22),0,1.1,0,0,0,0,false);this.sh.visible=false}
 reset(x,z){this.pos.set(x,0,z);this.vel.set(0,0,0);this.in={mx:0,mz:0,yaw:Math.atan2(-x,-z),pitch:0};this.hp=this.lag=this.max;this.gnd=true;this.ammo=this.gun.mag;this.rel=this.cg=this.cm=this.c1=this.c2=this.dashT=this.shT=this.stT=this.ulT=this.burn=this.mvT=0;this.dead=false;this.net=null;
  if(this.rig.rag){G.sc.remove(this.rig.root);this.rig.free();this.rig=new Rig(this.lo,this.alt);G.sc.add(this.rig.root);this.rig.root.add(this.sh)}const b=this.rig;b.sw=b.fire=9;b.fade(1);this.trail.pts=[];b.root.position.copy(this.pos);b.root.rotation.y=this.in.yaw}
 muz(){const y=this.in.yaw,s=Math.sin(y),c=Math.cos(y);if(this.lo.k==='celik')return V(this.pos.x+s*1.02-c*.17,this.pos.y+1.46+Math.sin(this.in.pitch)*.6,this.pos.z+c*1.02+s*.17);return V(this.pos.x+s*.72+c*.2,this.pos.y+1.52,this.pos.z+c*.72-s*.2)}
 emit(e){if(NET.on&&this===G.me)NET.push(e);applyEv(this,e)}
 update(dt){const I=this.in;if(this.dead){this.vel.x*=.9;this.vel.z*=.9;this.vel.y-=G.A.grav*dt;walk(G.A,this,dt);return}
  for(const k of['cg','cm','c1','c2','dashT','shT','stT','ulT','mvT'])this[k]=Math.max(0,this[k]-dt);
  if(this.rel>0){this.rel-=dt;if(this.rel<=0){this.ammo=this.gun.mag;if(this===G.me)sfx('reload')}}
  const live=G.phase==='fight';if(live)this.ult=Math.min(100,this.ult+dt*2);
  let mx=I.mx,mz=I.mz;const L=Math.hypot(mx,mz);if(L>1){mx/=L;mz/=L}if(!live)mx=mz=0;
  let sp=this.sp*(this.shT?.65:1),fr=G.A.fric;for(const s of G.A.strips)if(this.gnd&&this.pos.y<.4&&Math.abs(this.pos.x-s.x)<s.hw&&Math.abs(this.pos.z-s.z)<s.hd)sp*=1.75;
  if(this.dashT>0){this.vel.x=this.dd.x*25;this.vel.z=this.dd.z*25;this.vel.y=Math.max(this.vel.y,0)}
  else{const k=1-Math.exp(-(this.gnd?fr:Math.min(fr,3.5))*dt);this.vel.x+=(mx*sp-this.vel.x)*k;this.vel.z+=(mz*sp-this.vel.z)*k}
  if(I.jump&&this.gnd&&live){this.vel.y=G.A.air?7.2:8.6;this.gnd=false;if(this===G.me)sfx('jump')}
  this.vel.y-=G.A.grav*dt;walk(G.A,this,dt);
  for(const p of G.A.pads)if(this.gnd&&this.pos.y<.6&&Math.hypot(this.pos.x-p.x,this.pos.z-p.z)<p.r){this.vel.y=p.v;this.gnd=false;sfx('pad');G.fx.ring(this.pos,0x7df0ff,2.4)}
  this.burn-=dt;for(const l of G.A.lava)if(live&&this.pos.y<.3&&Math.hypot(this.pos.x-l.x,this.pos.z-l.z)<l.r&&this.burn<=0){this.burn=.4;this.hurt(6,null);G.fx.a.burst(this.pos,14,4,[0xff6a1a,0xffc04a],.3,.6,4)}
  if(!live)return;
  if(I.reload&&this.rel<=0&&this.ammo<this.gun.mag)this.rel=this.gun.rel;
  if(I.fire&&!this.cg&&this.rel<=0&&this.ammo>0&&!this.dashT&&!this.shT){this.ammo--;this.cg=this.gun.rate;if(!this.ammo)this.rel=this.gun.rel;const m=this.muz(),d=this.aim.clone().sub(m).normalize();this.emit({t:'s',p:m.toArray().map(r2),d:d.toArray().map(r3),r:Math.random()*1e6|0,m:this.dm})}
  if(I.mel&&!this.cm&&!this.shT){this.cm=this.mw.cd;this.emit({t:'m',m:this.dm})}
  if(I.a1&&!this.c1){this.c1=this.C.a1.cd*this.cdk;this.a1()}
  if(I.a2&&!this.c2){this.c2=this.C.a2.cd*this.cdk;this.emit(this.lo.k==='celik'?{t:'h'}:{t:'w',p:this.pos.toArray().map(r2),y:r2(I.yaw)})}
  if(I.ult&&this.ult>=100){this.ult=0;this.emit({t:'u',m:this.dm});
   if(this.lo.k==='sirk'){const o=this.foe;for(let i=0;i<10;i++)after(.35+i*.27,()=>{if(this.dead||G.phase!=='fight')return;const tg=this.seen(),a=rnd(TAU),r=rnd(1.7);this.emit({t:'k',p:[r2(tg.pos.x+(tg.vel?tg.vel.x*.45:0)+Math.cos(a)*r),r2(tg.pos.z+(tg.vel?tg.vel.z*.45:0)+Math.sin(a)*r)],m:this.dm})})}}
 }
 seen(){return this.foe.stT>0&&G.dec.find(d=>d.own===this.foe)||this.foe} // görünmezse ikizi hedefler
 a1(){const I=this.in,L=Math.hypot(I.mx,I.mz);let d=L>.2?V(I.mx/L,0,I.mz/L):V(Math.sin(I.yaw),0,Math.cos(I.yaw));
  if(this.lo.k==='celik'){this.emit({t:'d',d:[r2(d.x),r2(d.z)],m:this.dm});return}
  const a=this.pos.clone();let b;if(L>.2)b=a.clone().addScaledVector(d,9);else{const o=this.foe,h=V(Math.sin(o.in.yaw),0,Math.cos(o.in.yaw));b=o.pos.clone().addScaledVector(h,-2.8);I.yaw=Math.atan2(o.pos.x-b.x,o.pos.z-b.z);I.pitch=0}
  G.A.keep(b,.7);
  for(let i=0;i<8;i++){if(!G.A.cols.some(c=>b.y+.4<c.top&&b.y+2>c.bot&&(c.r?Math.hypot(b.x-c.x,b.z-c.z)<c.r+.5:Math.abs(b.x-c.x)<c.hw+.5&&Math.abs(b.z-c.z)<c.hd+.5)))break;b.y+=.7}
  this.pos.copy(b);this.vel.multiplyScalar(.2);this.gnd=false;this.emit({t:'t',a:a.toArray().map(r2),b:b.toArray().map(r2),m:this.dm})}
 hurt(dm,by,dir,kb=0){if(this.dead||G.phase!=='fight'||!this.auth)return;if(this.shT>0){dm*=.2;kb*=.2}this.hp=Math.max(0,this.hp-dm);if(dir&&kb){this.vel.x+=dir.x*kb;this.vel.z+=dir.z*kb;if(kb>8)this.vel.y+=3}this.hitT=G.t;this.lkb=kb;dmgSeen(this,dm,by!==null);if(this.hp<=0)this.die()}
 die(){if(this.dead)return;this.dead=true;this.hp=0;sfx('hurt');sfx('cheer');const c=chest(this),d=c.clone().sub(chest(this.foe)).setY(0).normalize();G.fx.a.burst(c,12,3.5,[0xffc04a,0xffffff],.1,.4,8);G.slow=1.15;const kf=this===G.foe?G.me:G.foe;G.ko={f:this,t:0,a:Math.atan2(kf.pos.x-this.pos.x,kf.pos.z-this.pos.z)+.9};{const rg=this.rig,bl=(this.lkb||0)>8;rg.onFall=(p,v,fl)=>{const n=Math.min(1,v/6)*(this===G.me?1:.8),ce=this.lo.k==='celik',sd=G.A.i===2;noise(.2,sd?420:700,.55*n);tone(ce?95:75,38,.16,'sine',.4*n);if(ce)for(const z of[rnd(900,1300),rnd(1900,2600)])tone(z,z*.9,.14,'triangle',.05*n);G.fx.vapor(V(p.x,fl+.05,p.z),sd?5:2,sd?.55:.35,sd?0xc9a878:0x8a8d92,.35,1);if(!calm)G.shake=Math.max(G.shake,.12*n)};rg.die(V(this.vel.x*.6,Math.min(0,this.vel.y),this.vel.z*.6),d,bl?2.4:1);rg.rag.foe=this.foe}G.A.crowd.cheer(1.3)}
 draw(dt){const r=this.rig,I=this.in,sp=Math.hypot(this.vel.x,this.vel.z);if(!r.onStep)r.onStep=p=>{const n=this===G.me?1:.45;noise(.06,this.lo.k==='celik'?900:600,.16*n);if(this.lo.k==='celik')tone(rnd(1700,2300),1500,.04,'triangle',.018*n);G.fx.vapor(V(p.x,p.y-.02,p.z),G.A.i===2?3:1,G.A.i===2?.34:.2,G.A.i===2?0xc9a878:0x8a8d92,.25,.7);if(G.A.i===2)G.fx.print(p,I.yaw)};if(!r.rag){r.root.position.copy(this.pos);r.root.rotation.y+=angDiff(I.yaw,r.root.rotation.y)*Math.min(1,dt*20)}if(r.mel.heat)r.mel.heat.value=G.t;
  r.pose(dt,{sp,dir:angDiff(Math.atan2(this.vel.x,this.vel.z),I.yaw),air:!this.gnd,pitch:I.pitch,shield:this.shT>0,ult:this.ulT>0,dead:this.dead,dash:this.dashT>0,cols:G.A.cols,fl:this.fl||0,hit:(x,y,z)=>hitCol(G.A,x,y,z,0)});if(r.wall&&r.sw<.36&&!r.rag){G.fx.a.burst(r.wall,4,5,[0xffc04a,0xffffff],.11,.3,9);if(!r.wk){r.wk=1;sfx('clash');G.ph.debris(r.wall,2,0x77706a,.03,2)}}else if(r.sw>.36)r.wk=0;
  this.sh.visible=this.shT>0;if(this.shT>0)this.sh.material.opacity=.2+Math.sin(G.t*18)*.08;this.trail.tick(!r.rag&&this.lo.k==='sirk'&&(r.sw<.34||this.dashT>0),r.mel);
  const st=this.stT>0;r.fade(st?(this===G.me?.4:.06):1);this.trail.m.visible=this.trail.m.visible&&!st;
  if(this.dashT>0){const p=chest(this);for(let i=0;i<3;i++)G.fx.a.add(p.x+rnd(-.3,.3),p.y+rnd(-.5,.3),p.z+rnd(-.3,.3),rnd(-1,1),rnd(1),rnd(-1,1),i?0xff7a22:0xffe2a0,.5,.4,0)}
  G.fx.crawl(r,dt);if(st&&!(r.zap>0)&&rnd()<dt*5)G.fx.shock(r,.12,.7);this.lag+=(this.hp-this.lag)*Math.min(1,dt*4)}
}
const r2=v=>Math.round(v*100)/100,r3=v=>Math.round(v*1000)/1000;

function dmgSeen(f,dm,byFoe){ // hasar göründüğünde: sayı, ses, özel güç dolumu
 if(byFoe){f.foe.ult=Math.min(100,f.foe.ult+dm*.8)}f.ult=Math.min(100,f.ult+dm*.5);const p=chest(f);if(byFoe){const a=Math.atan2(f.pos.x-f.foe.pos.x,f.pos.z-f.foe.pos.z)-f.in.yaw,k=Math.min(1,.25+dm/26);f.rig.kick(Math.cos(a)*k,Math.sin(a)*k);if(dm>=17){G.stop=.055;G.A.crowd.cheer(.2)}}
 if(f===G.me){sfx('hurt');G.hurt=Math.min(1,G.hurt+dm/28);G.shake=Math.max(G.shake,Math.min(.5,dm/45))}else{if(byFoe){sfx('hit');G.hit=.12}num(p,Math.max(1,Math.round(dm)),dm>=20)}
 G.fx.a.burst(p,8+dm*.5|0,5,f.lo.k==='celik'?[0xffc04a,0xff7a22]:[0xe0a0ff,0x8fe9ff],.1,.4,8);if(byFoe){G.A.crowd.cheer(dm/40);if(dm>9)crowdUp(dm/60)}}
function num(p,v,big){const e=document.createElement('div');e.className='dn';e.textContent=v;if(big){e.style.color='#ffc933';e.style.fontSize='36px'}$('#nums').append(e);G.nums.push({e,p:p.clone().add(V(rnd(-.4,.4),.6,0)),t:0})}

/* Olaylar: iki oyuncuda da aynı şekilde oynatılır */
function applyEv(f,e){const fx=G.fx,o=f.foe,m=clamp(+e.m||1,.25,1.4);
 if(e.t==='s'){const g=f.gun,R=mulberry(e.r|0),p=V(...e.p),d=V(...e.d).normalize(),up=V(0,1,0),rt=V().crossVectors(d,up).normalize(),u2=V().crossVectors(rt,d);f.rig.fire=0;
   for(let i=0;i<(g.cnt||1);i++){const q=d.clone();if(g.fan)q.addScaledVector(rt,(i-1)*g.fan);else{q.addScaledVector(rt,(R()-.5)*2*g.sd).addScaledVector(u2,(R()-.5)*2*g.sd)}shoot(f,p,q.normalize(),g,g.dm*m)}
   const k=f.lo.k==='celik';if(k){const o=new TH.Sprite(new TH.SpriteMaterial({map:G3('mzf'+(rnd(4)|0),()=>tex(128,128,(c)=>{c.translate(64,64);const g=c.createRadialGradient(0,0,0,0,0,40);g.addColorStop(0,'#fff');g.addColorStop(.35,'rgba(255,214,130,.9)');g.addColorStop(1,'rgba(255,110,20,0)');c.fillStyle=g;c.fillRect(-64,-64,128,128);const n=5+(rnd(3)|0);for(let i=0;i<n;i++){c.rotate(TAU/n+rnd(-.25,.25));const l=rnd(34,62),h=c.createLinearGradient(0,0,l,0);h.addColorStop(0,'rgba(255,240,200,1)');h.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=h;c.beginPath();c.moveTo(0,-7);c.lineTo(l,0);c.lineTo(0,7);c.fill()}})),color:new TH.Color(3,2.4,1.7),transparent:true,depthWrite:false,blending:2,rotation:rnd(6)}));o.position.copy(p);const z=g.boom?1.1:rnd(.42,.62);o.scale.set(z,z,1);fx.obj(o,.05,(q,u)=>q.material.opacity=1-u*u);fx.light(p,3.4,.07,0xffb060)}else fx.flash(p,0x9fe8ff,.7,.07);if(!k&&g.vis==='volt'){const h=wpos(f.rig.b.haL);for(let i=0;i<3;i++)fx.bolt(h,p.clone().add(V(rnd(-.15,.15),rnd(-.15,.15),rnd(-.15,.15))),0x9ab8ff,.09,.035,.12,.4);fx.light(p,3,.12)}if(k){fx.a.burst(p,7,4,0xffc070,.09,.16,3);fx.smoke(p,d,3);if(!g.boom)G.ph.shell(p.clone().addScaledVector(d,-.95).add(V(0,.05,0)),d)}sfx(k?(g.boom?'dash':'gun'):g.vis==='volt'?'volt':'card')}
 else if(e.t==='m'){f.rig.slash();sfx('slash');const w=f.mw;after(.13,()=>{if(f.dead)return;const bd=f.pos.distanceTo(o.pos);if(o.rig.sw<.3&&!o.dead&&bd<4&&Math.abs(angDiff(Math.atan2(o.pos.x-f.pos.x,o.pos.z-f.pos.z),f.in.yaw))<1&&Math.abs(angDiff(Math.atan2(f.pos.x-o.pos.x,f.pos.z-o.pos.z),o.in.yaw))<1){const c=chest(f).lerp(chest(o),.5),n=f.pos.clone().sub(o.pos).setY(0).normalize();fx.flash(c,0xfff0c0,2.2,.16);fx.a.burst(c,46,8,[0xffd070,0xffffff],.12,.5,9);sfx('clash');G.shake=Math.max(G.shake,.25);for(const[q,k]of[[f,1],[o,-1]])if(q.auth){q.vel.x+=n.x*7*k;q.vel.z+=n.z*7*k}G.A.crowd.cheer(.3);crowdUp(.3);return}const sd=DIR(f.in.yaw,0),sp0=chest(f).addScaledVector(sd,1.1).setY(f.pos.y+.6);for(let i=0;i<3;i++)G.ph.hit(sp0,.75,sd.clone().multiplyScalar(6+w.kb*.3),1);const T=[o,...G.dec.filter(q=>q.own===o)];for(const v of T){const dx=v.pos.x-f.pos.x,dz=v.pos.z-f.pos.z,d=Math.hypot(dx,dz);if(d<w.rng&&Math.abs(v.pos.y-f.pos.y)<2.2&&(d<1.3||Math.abs(angDiff(Math.atan2(dx,dz),f.in.yaw))<1.15)){const c=chest(v);fx.flash(c,f.C.hex,2,.12);if(f.lo.k==='sirk'){const tp=f.rig.mel.localToWorld(V(0,f.rig.mel.tip,0));for(let i=0;i<3;i++)fx.bolt(tp,c.clone().add(V(rnd(-.3,.3),rnd(-.4,.4),rnd(-.3,.3))),0x8fc4ff,.16,.06,.3,.6);fx.light(c,5,.18);if(v.rig)fx.shock(v.rig,.5,1.5)}if(v===o)o.hurt(w.dm*m,f,V(dx/(d||1),0,dz/(d||1)),w.kb);else popDec(v)}}
   if(w.wave){const d=DIR(f.in.yaw,f.in.pitch);shoot(f,chest(f).addScaledVector(d,1),d,{sp:30,vis:'wave',range:20},12*m)}})}
 else if(e.t==='d'){f.dd=V(e.d[0],0,e.d[1]);f.dashT=.34;f.dashM=m;f.dashH=false;sfx('dash');fx.ring(f.pos,0xff7a22,2.6)}
 else if(e.t==='h'){f.shT=2.1;sfx('shield');fx.ring(f.pos,0xffc04a,2.6)}
 else if(e.t==='t'){const a=V(...e.a),b=V(...e.b);sfx('tele');for(const q of[a,b]){const c=q.clone().add(V(0,1.1,0));fx.vapor(c,LOW?9:16,1.15,q===a?0x2a1440:0x4a2a70,1.1,1.5);fx.a.burst(c,LOW?26:60,5,[0x8fc4ff,0xb48cff,0xffffff],.07,.6,3);fx.light(c,6,.3,0x9a8cff);fx.scorch(V(q.x,q.y,q.z),.9);for(let i=0;i<7;i++){const y=rnd(.2,1.9),n=rnd(TAU);fx.bolt(V(q.x+Math.cos(n)*.25,q.y+y,q.z+Math.sin(n)*.25),V(q.x+Math.cos(n)*rnd(.9,2.1),q.y+rnd(.02,1.2),q.z+Math.sin(n)*rnd(.9,2.1)),0x9aa8ff,rnd(.12,.3),.05,.3,.8)}}fx.shock(f.rig,.7,1.5);if(!f.auth){f.pos.copy(b);if(f.net)f.net.p.copy(b)}if(o.auth&&o.pos.distanceTo(a)<2.8)o.hurt(10*m,f,null)}
 else if(e.t==='w'){sfx('twin');const r=f.twin||new Rig(f.lo,f.alt);r.fire=9;r.root.position.set(...e.p);r.root.rotation.y=e.y;G.sc.add(r.root);G.dec.push({own:f,rig:r,pos:V(...e.p),yaw:e.y,t:4,hp:1});f.stT=1.7;fx.vapor(V(...e.p).add(V(0,1.1,0)),LOW?8:14,1.1,0x3a2050,.7,1.4);fx.shock(r,.5,1);fx.light(V(...e.p).add(V(0,1.2,0)),3,.3,0xb48cff)}
 else if(e.t==='u'){banner(f.C.ult.n,1.1);G.shake=.3;if(f.lo.k==='celik'){f.ulT=1.9;sfx('shield');for(let i=0;i<26;i++)after(.25+i*.06,()=>{if(f.dead||G.phase!=='fight')return;const y=f.in.yaw+rnd(-1,1),d=V(Math.sin(y),rnd(.05,.8),Math.cos(y)).normalize();shoot(f,chest(f).addScaledVector(d,.5),d,{sp:30,home:7,vis:'ulti',range:60},4.6*m);if(i%2)sfx('gun')})}else{f.ulT=3;sfx('zap');fx.light(chest(f).add(V(0,1,0)),6,.5);fx.shock(f.rig,3,2);for(let i=0;i<22;i++)after(i*.13,()=>{if(f.dead)return;const h=wpos(f.rig.b[i%2?'haL':'haR']);fx.bolt(h,h.clone().add(V(rnd(-1.6,1.6),rnd(2,4),rnd(-1.6,1.6))),0x9ab8ff,.14,.06,.5,1)})}}
 else if(e.t==='k'){const p=V(e.p[0],0,e.p[1]);for(const c of G.A.cols)if(c.bot===0&&(c.r?Math.hypot(p.x-c.x,p.z-c.z)<c.r:Math.abs(p.x-c.x)<c.hw&&Math.abs(p.z-c.z)<c.hd))p.y=Math.max(p.y,Math.min(c.top,2.6));
   // yerde biriken yük: önce ince kıvılcımlar, sonra asıl yıldırım
   const roof=G.A.i===0?6.5:24;for(let i=0;i<9;i++)after(i*.06,()=>{const n=rnd(TAU),d=rnd(.5,2.2);fx.bolt(V(p.x+Math.cos(n)*d,p.y+.03,p.z+Math.sin(n)*d),V(p.x+rnd(-.4,.4),p.y+.05+i*.05,p.z+rnd(-.4,.4)),0x7fb4ff,.09,.03,.25,.3)});const gl=new TH.Mesh(G3('scg',()=>{const g=new TH.PlaneGeometry(2,2);g.rotateX(-Math.PI/2);return g}),addm(0x5f9cff,.0));gl.material.map=dot();gl.position.set(p.x,p.y+.04,p.z);gl.scale.setScalar(2.5);fx.obj(gl,.55,(o2,k)=>o2.material.opacity=.12+k*k*.6);fx.vapor(V(p.x,Math.min(roof-.4,9),p.z),LOW?3:6,2.2,0x1c2030,.1,1.2);
   after(.55,()=>{const h=V(p.x+rnd(-2.5,2.5),roof,p.z+rnd(-2.5,2.5)),g=p.clone().setY(p.y+.05);fx.bolt(h,g,0x9fc4ff,.34,.16,1.5,2.4);after(.07,()=>fx.bolt(h,g,0x9fc4ff,.12,.22,1.2,1.2));for(let i=0;i<6;i++){const n=i/6*TAU+rnd(.5);fx.bolt(g,V(p.x+Math.cos(n)*rnd(1,2.4),p.y+.04,p.z+Math.sin(n)*rnd(1,2.4)),0x8fc4ff,rnd(.12,.28),.05,.3,.7)}fx.light(V(p.x,p.y+1.6,p.z),8,.34);fx.flash(p.clone().add(V(0,.5,0)),0xcfe2ff,3.4,.1);fx.scorch(p,1.5);fx.a.burst(g,LOW?30:70,8,[0xffffff,0xffd9a0,0xff9a4a],.06,.9,12);fx.smoke(g,V(0,1,0),6,1);G.ph.blast(g,2.8,.8);G.ph.debris(g.clone().add(V(0,.1,0)),5,0x3a3634,.05,4);tone(70,24,.9,'sine',.5);noise(1.3,420,.45,.05);noise(.08,9000,.6,0,'highpass');if(!o.dead&&Math.hypot(o.pos.x-p.x,o.pos.z-p.z)<2.5)fx.shock(o.rig,.8,2);sfx('zap');G.shake=Math.max(G.shake,.18);if(o.auth&&Math.hypot(o.pos.x-p.x,o.pos.z-p.z)<2.3&&o.pos.y<p.y+4)o.hurt(14*m,f,null)})}
 else if(e.t==='p')takePick(f,e.i|0)}

function shoot(own,p,d,g,dm){const o=grp(G.sc),v=g.vis||'bul';
 if(v==='bul'||v==='ulti'){put(o,G3('bul',()=>{const q=new TH.CylinderGeometry(.035,.035,.9,6);q.rotateX(Math.PI/2);return q}),glow(0xffe6b0),0,0,0,0,0,0,false);put(o,G3('bul2',()=>{const q=new TH.CylinderGeometry(.09,.05,1.3,6);q.rotateX(Math.PI/2);return q}),addm(0xff7a22,.6),0,0,-.1,0,0,0,false)}
 else if(v==='rocket'){put(o,cyl(.11,.11,.5,10),metal(0x8b8f98),0,0,0,Math.PI/2);put(o,G3('rk',()=>new TH.ConeGeometry(.11,.25,10)),mat(0xc81e1e),0,0,.37,Math.PI/2);halo(o,0xff8a2a,1.3,0,0,-.4,.9)}
 else if(v==='volt'){halo(o,0x5f9cff,.7,0,0,0,.75);put(o,sph(.055,14,10),glow(new TH.Color(2.6,3.2,4.4)),0,0,0,0,0,0,false)}
 else if(v==='card'){put(o,rbox(.26,.38,.015,.005),mat(0xffffff,{emissive:0xffffff,emissiveIntensity:.25}));put(o,rbox(.1,.1,.02,.004),glow(0xd3202b),0,0,0,0,0,.78);halo(o,0xff6fb0,.7,0,0,0,.4)}
 else if(v==='ring'){put(o,tor(.42,.05,8,24),glow(0xffd070),0,0,0,Math.PI/2,0,0,false);put(o,tor(.42,.13,8,24),addm(0xff6a1a,.5),0,0,0,Math.PI/2,0,0,false)}
 else if(v==='ball')ballModel(o,.24);
 else if(v==='wave'){put(o,tor(1.1,.07,6,20,Math.PI),glow(0xffd0e0),0,0,0,Math.PI/2,0,Math.PI,false);put(o,tor(1.1,.2,6,20,Math.PI),addm(0xff2f6d,.5),0,0,0,Math.PI/2,0,Math.PI,false)}
 o.position.copy(p);o.lookAt(p.clone().add(d));G.prj.push({own,o,p:p.clone(),v:d.clone().multiplyScalar(g.sp),g,dm,vis:v,t:0,life:g.range?g.range/g.sp:v==='ball'?2.2:v==='ring'?1.7:1.8,r:v==='ring'||v==='ball'||v==='wave'?.85:v==='volt'||v==='card'?.68:.6,hitT:-1})}
function boomAt(b){const p=b.p,o=b.own.foe,r=b.g.boom;G.fx.boom(p,b.own.lo.k==='celik'?0xff7a22:b.vis==='card'?0xff6fb0:0xffb040,r);G.ph.blast(p,r*1.3,r>2?1:.4);if(r>2){G.ph.debris(p,8,0x5a564f,.07,5);G.fx.smoke(p,V(0,1,0),14,.9)}for(const l of G.lamps)l.kick(p,l.p.clone().sub(p).normalize().multiplyScalar(14),r*1.6);if(b.vis==='ball')G.fx.confetti(p,40);if(r>2){sfx('boom');G.shake=Math.max(G.shake,clamp(.6-G.me.pos.distanceTo(p)*.03,0,.45))}else sfx('hit');
 if(o.auth){const c=chest(o),d=Math.max(0,c.distanceTo(p)-.6);if(d<r){const q=c.sub(p);q.y=0;o.hurt(b.dm*(1-.55*d/r),b.own,q.normalize(),r>2?11:3)}}G.dec.filter(q=>q.own===o&&q.pos.distanceTo(p)<r+.8).forEach(popDec)}
function tickPrj(dt){G.prj=G.prj.filter(b=>{b.t+=dt;const o=b.own.foe;let end=b.t>b.life;
 if(b.g.home&&!o.dead&&b.t>.12){const s=b.own.seen(),c=V(s.pos.x,s.pos.y+1.25,s.pos.z).sub(b.p);if(c.length()<34){const L=b.v.length(),w=b.v.clone().normalize();if(b.vis==='ulti'||w.dot(c.clone().normalize())>.86){w.lerp(c.normalize(),Math.min(1,b.g.home*dt)).normalize();b.v.copy(w.multiplyScalar(L))}}}
 if(b.g.grav)b.v.y-=b.g.grav*dt*(G.A.air?.4:1);
 if(b.g.ret&&b.t>.6){const c=chest(b.own).sub(b.p),d=c.length();if(!b.bk){b.bk=true;b.hitT=-1}b.v.lerp(c.normalize().multiplyScalar(34),Math.min(1,dt*7));if(d<1.1)end=true}
 const n=Math.max(1,Math.ceil(b.v.length()*dt/.45));
 for(let i=0;i<n&&!end;i++){b.p.addScaledVector(b.v,dt/n);
  for(const q of[o,...G.dec]){if(q!==o&&q.own!==o||q.dead)continue;if((b.p.x-q.pos.x)**2+(b.p.z-q.pos.z)**2<b.r*b.r&&b.p.y>q.pos.y-.1&&b.p.y<q.pos.y+2.25){if(q!==o){popDec(q);end=true;if(b.g.boom)boomAt(b);break}
    if(b.g.boom){boomAt(b);end=true}else if(b.g.ret||b.vis==='wave'){if(b.hitT<0){b.hitT=b.t;const d=b.v.clone().setY(0).normalize();o.hurt(b.dm,b.own,d,4);G.fx.flash(b.p,0xffb040,1.6)}}else{o.hurt(b.dm,b.own,b.v.clone().setY(0).normalize(),1.2);G.fx.a.burst(b.p,6,4,b.vis==='volt'?0x8fe9ff:0xffc04a,.2,.25,5);if(b.vis==='volt'){G.fx.shock(o.rig,.45,1.4);G.fx.light(b.p,4.5,.16)}end=true}break}}
  if(end)break;{const e=G.ph.hit(b.p,.08,b.v.clone().multiplyScalar(b.vis==='bul'||b.vis==='ulti'?.05:.14),1);if(e){G.fx.a.burst(b.p,5,4,0xffc04a,.1,.25,8);if(b.g.boom)boomAt(b);end=true;b.done=true;break}for(const l of G.lamps)if(l.kick(b.p,b.v,.34)){G.fx.a.burst(b.p,4,3,0xffd090,.1,.25,8);sfx('shell')}}
  if(hitCol(G.A,b.p.x,b.p.y,b.p.z,.03)&&!(b.g.ret&&b.bk)){if(b.g.bounce&&b.p.y<.35&&b.v.y<0){b.p.y=.36;b.v.y=Math.abs(b.v.y)*.72+2;b.v.x*=.86;b.v.z*=.86;continue}
   if(b.g.bounce){b.p.addScaledVector(b.v,-dt/n*1.5);b.v.x*=-.6;b.v.z*=-.6;continue}
   if(b.g.boom)boomAt(b);else if(b.g.ret){b.t=Math.max(b.t,.6);continue}else{G.fx.a.burst(b.p,7,5,b.vis==='volt'?0x8fe9ff:0xffc04a,.08,.3,9);if(b.vis==='bul'){G.fx.hole(b.p,hitN(G.A,b.p),b.v);G.ph.debris(b.p.clone().addScaledVector(b.v,-.006),2,0x8a857c,.022,2.4);G.fx.smoke(b.p,V(0,.4,0),2,.35)}}end=true;b.done=true}}
 if(b.t>b.life&&b.g.boom&&!b.done)boomAt(b);
 b.o.position.copy(b.p);if(b.vis==='ring'){b.o.rotation.y+=dt*16}else if(b.vis==='ball'){b.o.rotation.x+=dt*9}else{b.o.lookAt(b.p.clone().add(b.v));if(b.vis==='card')b.o.rotateZ(b.t*22)}
 if(b.vis==='rocket'||b.vis==='ring')G.fx.a.add(b.p.x,b.p.y,b.p.z,rnd(-.6,.6),rnd(.8),rnd(-.6,.6),0xff8a3a,.4,.4,0);else if(b.vis==='volt'){for(let j=0;j<2;j++)G.fx.bolt(b.p,b.p.clone().add(V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).setLength(rnd(.2,.5))),0x8fc4ff,.045,.03,.12,.3);G.fx.bolt(b.p,b.p.clone().addScaledVector(b.v,-.03),0x8fc4ff,.07,.04,.12,0);const l=G.fx.li[0];if(l.t<.05){l.l.position.copy(b.p);l.l.color.setHex(0x9ab8ff);l.k=2.2;l.t=l.m=.05}}if(b.vis==='ring'&&!end){for(let j=0;j<3;j++){const n=rnd(TAU);G.fx.a.add(b.p.x+Math.cos(n)*.42,b.p.y,b.p.z+Math.sin(n)*.42,rnd(-.3,.3),rnd(.8,2),rnd(-.3,.3),[0xffd080,0xff8a30,0xff5010][j],.22,.35,0)}}
 if(end){G.sc.remove(b.o);return false}return true})}
function popDec(d){if(d.t<=0)return;d.t=0;const c=V(d.pos.x,d.pos.y+1.2,d.pos.z);G.fx.confetti(c,50);G.fx.vapor(c,LOW?8:16,1.3,0x3a2050,1,1.4);G.fx.light(c,5,.25,0xff8ad0);G.ph.blast(c,2.6,.7);sfx('boom');const o=d.own.foe;if(o.auth&&o.pos.distanceTo(d.pos)<2.6)o.hurt(9,d.own,null)}

/* Canlandırıcı kutular */
function pickSpot(n){for(let k=0;k<20;k++){const a=(n*2.4+k*.7)%TAU,r=6+((n*3+k)%4)*3,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!hitCol(G.A,x,.3,z,1)&&!G.A.lava.some(l=>Math.hypot(x-l.x,z-l.z)<l.r+1))return V(x,0,z)}return V(0,3,0)}
function tickPick(){const el=90-G.timer,n=Math.floor(el/13);if(n>0&&n!==G.pn){G.pn=n;if(G.pk)G.sc.remove(G.pk.o);const hp=n%2===1,o=grp(G.sc),p=pickSpot(n+G.round*3+G.ar),c=hp?0x5aff8a:0xffd040;put(o,rbox(.7,.7,.7,.12),mat(hp?0x1e9e4a:0xc98a12,{emissive:c,emissiveIntensity:.25}),0,.9,0);if(hp){put(o,rbox(.74,.18,.4,.02),glow(0xffffff),0,.9,0);put(o,rbox(.74,.4,.18,.02),glow(0xffffff),0,.9,0);put(o,rbox(.18,.4,.74,.02),glow(0xffffff),0,.9,0);put(o,rbox(.4,.18,.74,.02),glow(0xffffff),0,.9,0)}else put(o,G3('oc',()=>new TH.OctahedronGeometry(.62)),glow(0xfff0a0),0,.9,0,0,0,0,false).scale.setScalar(.8);
   halo(o,c,2.6,0,.9,0,.6);put(o,cyl(.5,.5,9,16,true),addm(c,.13),0,4.5,0,0,0,0,false);o.position.copy(p);G.pk={o,p,n,hp}}
 if(G.pk){G.pk.o.rotation.y=G.t*1.6;for(const f of[G.me,G.foe])if(f.auth&&!f.dead&&G.pk&&f.pos.distanceTo(G.pk.p)<1.7)f.emit({t:'p',i:G.pk.n})}}
function takePick(f,n){const k=G.pk;if(!k||k.n!==n)return;G.pk=null;G.sc.remove(k.o);sfx('pick');G.fx.ring(k.p,k.hp?0x5aff8a:0xffd040,3);if(k.hp){if(f.auth)f.hp=Math.min(f.max,f.hp+40)}else f.ult=Math.min(100,f.ult+35)}

/* ===== BOT ===== */
const BD=[{err:1.55,duty:.55,re:.36,lead:.35,sp:.9,dm:.3,hp:.7},{err:1.15,duty:.64,re:.31,lead:.5,sp:.95,dm:.45,hp:.85},{err:.7,duty:.76,re:.24,lead:.8,sp:1,dm:.8,hp:1}]; // kolay, orta, zor: hız doğal, isabet ve hasar düşük
function botThink(f,dt){const q=BD[G.diff],I=f.in,b=f.b||(f.b={t:0,s:1,st:0,fd:0,ex:0,ey:0,ez:0,rush:0,stuck:0}),tg=f.seen(),real=tg===f.foe,dx=tg.pos.x-f.pos.x,dz=tg.pos.z-f.pos.z,D=Math.hypot(dx,dz)||1,c=f.lo.k==='celik';
 I.a1=I.a2=I.ult=I.jump=I.mel=I.fire=I.reload=false;const vy=tg.vel?tg.vel:V();
 b.t-=dt;if(b.t<=0){b.t=q.re*rnd(.7,1.4);b.ex=rnd(-1,1)*q.err;b.ey=rnd(-.6,.6)*q.err;b.ez=rnd(-1,1)*q.err;let los=true;const a=f.muz(),e=V(tg.pos.x,tg.pos.y+1.3,tg.pos.z),n=Math.ceil(D/.6);for(let i=1;i<n;i++){const k=i/n;if(hitCol(G.A,lerp(a.x,e.x,k),lerp(a.y,e.y,k),lerp(a.z,e.z,k),0)){los=false;break}}b.los=los;b.fire=los&&rnd()<q.duty;
  if(rnd()<.16)b.s*=-1;if(b.rush<=0&&rnd()<(c?.12:.06)*(1+G.diff*.4))b.rush=rnd(1.2,2.6);if(D<f.mw.rng&&rnd()<.35+G.diff*.25)I.mel=true;
  const hot=f.hitT&&G.t-f.hitT<.7;if(!f.c1&&(c?(D>5&&D<12&&los&&rnd()<.3+.1*G.diff):(hot&&rnd()<.4+.15*G.diff)||rnd()<.03)){I.a1=true}if(!f.c2&&(hot&&rnd()<.3+.2*G.diff))I.a2=true;if(f.ult>=100&&los&&rnd()<.4)I.ult=true;if(rnd()<.05+.05*G.diff)I.jump=true}
 b.rush-=dt;const want=b.rush>0?2:f.gun.range?6.5:c?11:13,y=Math.atan2(dx,dz);let mx=0,mz=0,fw=clamp((D-want)/3,-1,1);if(!b.los&&D>3)fw=.8;const st=b.rush>0?.25:.85;mx=Math.sin(y)*fw-Math.cos(y)*b.s*st;mz=Math.cos(y)*fw+Math.sin(y)*b.s*st;
 if(G.A.out(f.pos.x*1.24,f.pos.z*1.24)){const R=Math.hypot(f.pos.x,f.pos.z)||1;mx-=f.pos.x/R*.9;mz-=f.pos.z/R*.9;if(rnd()<dt*2)b.s*=-1}
 if(G.pk&&(!G.pk.hp||f.hp<f.max*.75)&&G.pk.p.distanceTo(f.pos)<13&&G.diff){const p=G.pk.p.clone().sub(f.pos).setY(0).normalize();mx=p.x;mz=p.z}
 for(const l of G.A.lava){const lx=f.pos.x-l.x,lz=f.pos.z-l.z,d=Math.hypot(lx,lz)||1;if(d<l.r+1.8){mx+=lx/d*2.4;mz+=lz/d*2.4}}
 if(Math.hypot(f.vel.x,f.vel.z)<1.4){b.stuck+=dt;if(b.stuck>.35){I.jump=true;b.s*=-1;b.stuck=0}}else b.stuck=0;
 const L=Math.hypot(mx,mz)||1;I.mx=mx/Math.max(1,L)*q.sp;I.mz=mz/Math.max(1,L)*q.sp;
 I.yaw+=angDiff(y,I.yaw)*Math.min(1,dt*(6+G.diff*4));const tt=D/f.gun.sp*q.lead;f.aim.set(tg.pos.x+vy.x*tt+b.ex*D/11,tg.pos.y+1.25+b.ey*D/11+(f.gun.grav?D*.09:0),tg.pos.z+vy.z*tt+b.ez*D/11);I.pitch=Math.atan2(f.aim.y-f.pos.y-1.4,D);
 I.fire=!!b.fire&&D<36&&(real||G.dec.length>0)&&Math.abs(angDiff(y,I.yaw))<.5}

/* ===== KONTROLLER ===== */
const K={},look={x:0,y:0,t:0},stick={id:null,x:0,y:0},held={};
const playing=()=>G.on&&!G.paused&&$('#end').hidden;
addEventListener('keydown',e=>{if(!G.on||e.target.tagName==='INPUT')return;if(e.code==='Escape'||e.code==='KeyP'){if($('#end').hidden)pause(!G.paused);return}K[e.code]=true;if(playing()&&/Space|Arrow|Tab/.test(e.code))e.preventDefault()});
addEventListener('keyup',e=>K[e.code]=false);addEventListener('blur',()=>{for(const k in K)K[k]=false;for(const k in held)held[k]=false});
addEventListener('mousemove',e=>{if(playing()&&!tch){look.x+=e.movementX;look.y+=e.movementY}});
addEventListener('mousedown',e=>{if(!playing()||tch||e.target.closest('button,.ov'))return;if(document.pointerLockElement!==document.body){try{const p=document.body.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(_){}}K['M'+e.button]=true});
addEventListener('mouseup',e=>K['M'+e.button]=false);addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&G.on&&!G.paused&&$('#end').hidden&&G.phase==='fight'&&!NET.on)pause(true)});
addEventListener('touchstart',()=>{if(!tch){tch=true;hudSetup()}},{passive:true});
{const T=$('#touch'),pts={},SR=52;const base=$('#stick');
 T.addEventListener('pointerdown',e=>{const b=e.target.closest('button');T.setPointerCapture(e.pointerId);if(b){held[b.dataset.k]=true;b.classList.add('dn1')}const p=pts[e.pointerId]={x:e.clientX,y:e.clientY,b};if(!b&&e.clientX<innerWidth*.42&&stick.id===null){stick.id=e.pointerId;p.s=true;stick.cx=e.clientX;stick.cy=e.clientY;base.style.left=e.clientX-64+'px';base.style.top=e.clientY-64+'px';base.style.bottom='auto'}});
 T.addEventListener('pointermove',e=>{const p=pts[e.pointerId];if(!p)return;if(p.s){let x=e.clientX-stick.cx,y=e.clientY-stick.cy;const d=Math.hypot(x,y);if(d>SR){x*=SR/d;y*=SR/d}stick.x=x/SR;stick.y=y/SR;base.firstChild.style.transform=`translate(${x}px,${y}px)`}else{look.x+=(e.clientX-p.x)*2.1;look.y+=(e.clientY-p.y)*1.7;if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>1)look.t=G.t;p.x=e.clientX;p.y=e.clientY}});
 const up=e=>{const p=pts[e.pointerId];if(!p)return;delete pts[e.pointerId];if(p.b){held[p.b.dataset.k]=false;p.b.classList.remove('dn1')}if(p.s){stick.id=null;stick.x=stick.y=0;base.firstChild.style.transform='';base.style.cssText=''}};T.addEventListener('pointerup',up);T.addEventListener('pointercancel',up)}
function readInput(f,dt){const I=f.in,s=.0023*S.sens;I.yaw-=look.x*s;I.pitch=clamp(I.pitch-look.y*s,-1.1,.9);look.x=look.y=0;const kt=(K.ArrowLeft?1:0)-(K.ArrowRight?1:0);I.yaw+=kt*dt*2.4;I.pitch=clamp(I.pitch+((K.ArrowUp?1:0)-(K.ArrowDown?1:0))*dt*1.4,-1.1,.9);
 let w=(K.KeyW?1:0)-(K.KeyS?1:0),d=(K.KeyD?1:0)-(K.KeyA?1:0);if(stick.id!==null){w=-stick.y;d=stick.x}const y=I.yaw;I.mx=Math.sin(y)*w-Math.cos(y)*d;I.mz=Math.cos(y)*w+Math.sin(y)*d;
 I.fire=K.M0||K.KeyJ||held.fire;I.mel=K.M2||K.KeyF||held.mel;I.jump=K.Space||held.jump;I.a1=K.KeyQ||held.a1;I.a2=K.KeyE||held.a2;I.ult=K.KeyR||held.ult;I.reload=K.KeyT;
 const o=f.seen(),vis=!(f.foe.stT>0)||o!==f.foe;
 if(tch&&vis&&!f.foe.dead&&G.t-look.t>.35){const dx=o.pos.x-f.pos.x,dz=o.pos.z-f.pos.z,D=Math.hypot(dx,dz);if(D>1.2){I.yaw+=angDiff(Math.atan2(dx,dz)+.9/Math.max(D,3)*.9,I.yaw)*Math.min(1,dt*4.5);I.pitch+=(clamp(Math.atan2(o.pos.y-f.pos.y-.75,D+4.4),-.6,.6)-I.pitch)*Math.min(1,dt*3)}}
 // nişan: kameradan çizilen ışın + hafif yardım
 const dir=DIR(I.yaw,I.pitch),cp=cam.position,ec=V(o.pos.x,o.pos.y+1.25,o.pos.z);G.lock=false;if(vis&&!f.foe.dead){const te=ec.clone().sub(cp),D=te.length();if(te.normalize().dot(dir)>Math.cos(tch?.2:Math.min(.09,.9/D+.02))){let ok=true;const m=f.muz();for(let i=1;i<D*1.5;i++){const k=i/(D*1.5);if(hitCol(G.A,lerp(m.x,ec.x,k),lerp(m.y,ec.y,k),lerp(m.z,ec.z,k),0)){ok=false;break}}if(ok){G.lock=true;const v=o.vel||V(),tt=m.distanceTo(ec)/f.gun.sp*(tch?.85:.55);f.aim.set(ec.x+v.x*tt,ec.y+(f.gun.grav?D*.07:0),ec.z+v.z*tt);return}}}
 let t=5;for(;t<60;t+=.4)if(hitCol(G.A,cp.x+dir.x*t,cp.y+dir.y*t,cp.z+dir.z*t,0))break;f.aim.copy(cp).addScaledVector(dir,t)}
// giriş: önce rakip, sonra sen, sonra omuz kamerası. Nakavtta ağır çekim yörünge
function cine(dt){const po=innerHeight>innerWidth;let f,p,l,fov=34,on=false;
 if(G.phase==='count'&&G.round===1&&G.pt>3.05){const T=5.9-G.pt,u=T<1.42?T/1.42:(T-1.42)/1.43;f=T<1.42?G.foe:G.me;const y=f.in.yaw,s=T<1.42?1:-1,a=y+s*(.62-.34*u),d=(po?3.6:2.35)-.28*u;p=V(f.pos.x+Math.sin(a)*d,f.pos.y+1.05+.5*u,f.pos.z+Math.cos(a)*d);l=V(f.pos.x,f.pos.y+1.42,f.pos.z);const rt=V(-Math.cos(a),0,Math.sin(a)).multiplyScalar(po?0:-.42*s);p.add(rt);l.add(rt);on=true;if(G.ltf!==f){G.ltf=f;const e=$('#lt');e.className='';void e.offsetWidth;e.style.setProperty('--c',f.C.c);e.children[0].textContent=f.C.name;e.children[1].textContent=f===G.me?'Sen':G.mode==='bot'?'Rakip':'Arkadaşın';e.className='on'+(s<0?' r':'');sfx('whoosh')}}
 else if(G.ko&&G.ko.t<3.7){const k=G.ko;k.t+=dt;f=k.f;const h=f.rig.rag?f.rig.rag.p.ch.p:chest(f),a=k.a+k.t*.3;p=V(h.x+Math.sin(a)*(po?4.6:3.3),Math.max(.55,f.pos.y+.75+k.t*.35),h.z+Math.cos(a)*(po?4.6:3.3));l=V(h.x,h.y+.1,h.z);fov=38;on=true}
 $('#lb').classList.toggle('on',on);if(!on){if(G.ltf){G.ltf=null;$('#lt').className=''}POST.dof=Math.max(0,POST.dof-dt*4);return false}
 G.A.keep(p,.35);for(let i=0;i<8&&hitCol(G.A,p.x,p.y,p.z,.2);i++)p.lerp(l,.16);cam.position.copy(p);cam.lookAt(l);cam.fov=po?fov*1.5:fov;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();POST.dof=1;POST.foc=p.distanceTo(l);return true}
function camera(dt){if(cine(dt))return;const f=G.me,I=f.in,po=innerHeight>innerWidth,back=po?4.9:3.85,sd=po?.5:.78,y=I.yaw,d=DIR(y,I.pitch),h=V(f.pos.x-Math.cos(y)*sd,f.pos.y+2.05,f.pos.z+Math.sin(y)*sd);
 G.ch=G.ch===undefined?h.y:lerp(G.ch,h.y,1-Math.exp(-14*dt));h.y=G.ch;let k=.4;for(;k<back;k+=.25){const x=h.x-d.x*k,yy=h.y-d.y*k,z=h.z-d.z*k;if(yy<.25||hitCol(G.A,x,yy,z,.38)||hitCol(G.A,x,Math.max(.1,yy-.35),z,.38))break}k=Math.max(.7,Math.min(k-.2,back));G.cb=G.cb===undefined?k:k<G.cb?k:lerp(G.cb,k,1-Math.exp(-5*dt));
 cam.position.copy(h).addScaledVector(d,-G.cb);cam.position.y=Math.max(.3,cam.position.y);const sh=calm?0:G.shake*.35,wb=calm?0:Math.min(1,Math.hypot(f.vel.x,f.vel.z)/7)*(f.gnd?1:0);G.bob=(G.bob||0)+dt*(8+wb*4);cam.up.set(Math.sin(G.bob*.5)*.006*wb+(f.rig.fl?f.rig.fl.z*.12:0),1,0);h.y+=Math.abs(Math.sin(G.bob*.5))*.045*wb;cam.lookAt(h.clone().addScaledVector(d,20));cam.position.x+=rnd(-sh,sh);cam.position.y+=rnd(-sh,sh);G.shake=Math.max(0,G.shake-dt*1.4);
 cam.fov=(po?72:60)+(f.dashT>0&&!calm?9:0);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}

/* ===== MAÇ AKIŞI ===== */
function startMatch(o){ // o:{me,foe,ar,mode,host,id}
 endMatch();firstQ();G.sc=new TH.Scene();G.t=0;G.ar=o.ar;G.A=buildArena(o.ar,G.sc);renderer.toneMappingExposure=G.A.exp||1.05;G.fx=new FX(G.sc);G.ph=new Phys(G.A,G.sc);G.lamps=(G.A.lampAt||[]).map(p=>new Lamp(G.A,p,G.sc));G.mode=o.mode;G.host=o.host;G.id=o.id||0;G.diff=S.diff;G.idx=o.host?0:1;
 const same=o.me.k===o.foe.k&&o.me.skin===o.foe.skin;G.me=new Fighter(o.me,true,false);G.foe=new Fighter(o.foe,o.mode==='bot',same);G.foe.alt=same;if(o.mode==='bot'){const q=BD[G.diff];G.foe.dm*=q.dm;G.foe.max=Math.round(G.foe.max*q.hp);G.foe.cdk*=[1.35,1.2,1][G.diff]}G.me.foe=G.foe;G.foe.foe=G.me;G.score=[0,0];G.on=true;G.paused=false;G.hurt=G.hit=0;look.t=-9;
 $('#h0 b').textContent=G.me.C.name;$('#h1 b').textContent=G.foe.C.name;$('#h0').style.setProperty('--c',G.me.C.c);$('#h1').style.setProperty('--c',G.foe.C.c);
 for(const e of['#home','#lobby','#shop','#net','#end','#pause','#bg'])$(e).hidden=true;$('#hud').hidden=false;$('#hud').style.setProperty('--c',G.me.C.c);RIM.value.setRGB(...[[.30,.42,.60],[.42,.46,.85],[.75,.55,.34]][G.A.i]);hudSetup();newRound(1);qLights();POST.init();size();if(POST.on&&POST.ok)renderer.toneMapping=TH.NoToneMapping;renderer.compile(G.sc,cam)}
function newRound(n){G.round=n;G.timer=90;G.phase='count';G.pt=n===1?5.9:3.2;G.ko=null;G.slow=G.stop=0;G.ltf=null;G.pn=0;G.cd=4;G.prj.forEach(b=>G.sc.remove(b.o));G.prj=[];G.dec.forEach(d=>G.sc.remove(d.rig.root));G.dec=[];G.task=[];if(G.pk){G.sc.remove(G.pk.o);G.pk=null}G.ch=G.cb=undefined;G.ph.reset();const a=G.idx?-1:1,q=G.A.sp;G.me.reset(q[0]*a,q[1]*a);G.foe.reset(-q[0]*a,-q[1]*a);G.foe.b=null}
function setPhase(p){if(G.phase===p)return;G.phase=p;if(p==='fight'){banner('Düello!',.9);sfx('bell');G.A.crowd.cheer(1);crowdUp(.8)}}
function roundOver(w){ // w: 0 kurucu, 1 diğeri, -1 berabere
 G.phase='over';G.pt=4.6;if(w>=0)G.score[w]++;showOver(w)}
function showOver(w){banner(w<0?'Berabere':w===G.idx?'Raunt senin!':'Raunt rakibin',2.2);sfx('bell');G.A.crowd.wave();crowdUp(1);if(w>=0){const L=w===G.idx?G.foe:G.me;if(L.auth&&!L.dead&&L.hp<=0)L.die()}}
function finish(win,left){G.phase='end';if(document.exitPointerLock)document.exitPointerLock();const r=G.score[G.idx],c=(G.mode==='bot'?(win?[90,140,220][G.diff]:30):(win?160:60))+r*20;S.coin+=c;save();$('#et').textContent=win?'Kazandın!':'Kaybettin';$('#es').textContent=left?'Rakibin maçtan ayrıldı.':`${G.score[G.idx]} – ${G.score[1-G.idx]}  ·  ${G.foe.C.name} karşısında`;$('#ec').textContent='+'+c+' para';$('#again').textContent=G.mode==='net'?'Odaya dön':'Tekrar oyna';$('#pause').hidden=true;$('#end').hidden=false;$('#eshop').hidden=G.mode==='net';sfx(win?'win':'lose')}
function endMatch(){if(!G.sc)return;G.on=false;G.nums.forEach(n=>n.e.remove());G.nums=[];G.task=[];G.prj=[];G.dec=[];G.pk=null;G.A.free();G.me.rig.free();G.foe.rig.free();G.lamps=[];G.sc=null;renderer.toneMappingExposure=1.12;$('#hud').hidden=true;$('#bg').hidden=false;if(document.exitPointerLock)document.exitPointerLock();size()}
function pause(v){if(!G.on)return;G.paused=v;$('#pause').hidden=!v;$('#sens').value=S.sens;for(const k in K)K[k]=false;if(v&&document.exitPointerLock)document.exitPointerLock();$('#keys').textContent=tch?'Sol tarafla koş, sağ tarafı sürükleyerek bak.':'WASD koş, fare bak, sol tık ateş, sağ tık ya da F yakın vuruş, boşluk zıpla, Q E R yetenek, T doldur.'}
let banT;function banner(t,s=1,sm=''){const b=$('#ban');b.textContent=t;if(sm){const q=document.createElement('small');q.textContent=sm;b.append(q)}b.classList.add('on');clearTimeout(banT);banT=setTimeout(()=>b.classList.remove('on'),s*1000)}
function step(dt){G.t+=dt;const me=G.me,foe=G.foe;
 if(G.phase==='count'){G.pt-=dt;const n=Math.ceil(G.pt);if(n!==G.cd&&n>0&&n<4){G.cd=n;banner(String(n),.8,G.round===1&&n===3?AR[G.ar].t:'');sfx('ui')}if(G.pt<=0&&G.host)setPhase('fight')}
 else if(G.phase==='fight'){G.timer=Math.max(0,G.timer-dt);if(G.host){const a=me.hp<=0,b=foe.hp<=0;if(a||b||G.timer<=0){const d=me.hp/me.max-foe.hp/foe.max;roundOver(a&&b?-1:a?1:b?0:Math.abs(d)<.005?-1:d>0?0:1)}}}
 else if(G.phase==='over'){G.pt-=dt;if(G.pt<=0&&G.host){if(G.score[0]>1||G.score[1]>1){G.phase='end';finish(G.score[G.idx]>1)}else newRound(G.round+1)}}
 if(!me.dead&&!G.paused)readInput(me,dt);else{const I=me.in;I.mx=I.mz=0;I.fire=I.mel=I.jump=I.a1=I.a2=I.ult=false;look.x=look.y=0}
 if(G.mode==='bot'&&!foe.dead&&G.phase==='fight')botThink(foe,dt);
 me.update(dt);if(foe.auth)foe.update(dt);else netFoe(foe,dt);
 for(const f of[me,foe])if(f.dashT>0&&!f.dashH&&f.pos.distanceTo(f.foe.pos)<2){f.dashH=true;f.dashT=Math.min(f.dashT,.03);f.vel.multiplyScalar(.2);const d=f.dd;f.foe.hurt(20*f.dashM,f,d,15);G.fx.boom(chest(f.foe),0xff7a22,1.6)}
 G.ph.body(me,dt);G.ph.body(foe,dt);
 // çarpışmasınlar
 {const dx=me.pos.x-foe.pos.x,dz=me.pos.z-foe.pos.z,d=Math.hypot(dx,dz)||.01;if(d<1.08&&Math.abs(me.pos.y-foe.pos.y)<1.8&&!me.dead&&!foe.dead){const k=(1.08-d)/d*(foe.auth?.5:1);me.pos.x+=dx*k;me.pos.z+=dz*k;if(foe.auth){foe.pos.x-=dx*k;foe.pos.z-=dz*k}}}
 const run=G.task;G.task=[];for(const k of run){k.t-=dt;if(k.t<=0)k.f();else G.task.push(k)}
 tickPrj(dt);if(G.phase==='fight')tickPick();
 G.dec=G.dec.filter(d=>{if(d.t>0){d.t-=dt;G.fx.crawl(d.rig,dt);d.rig.pose(dt,{sp:0,cols:G.A.cols,hit:()=>false,fl:d.pos.y});const o=d.own.foe,y=Math.atan2(o.pos.x-d.pos.x,o.pos.z-d.pos.z);d.rig.root.rotation.y+=angDiff(y,d.rig.root.rotation.y)*dt*5;if(rnd()<dt*2)d.rig.fire=0;if(d.t<=0){d.t=.01;popDec(d)}}if(d.t<=0){G.sc.remove(d.rig.root);return false}return true})}
function netFoe(f,dt){for(const k of['dashT','shT','stT','ulT'])f[k]=Math.max(0,f[k]-dt);const n=f.net;if(!n)return;n.p.x+=n.v.x*dt;n.p.z+=n.v.z*dt;const k=1-Math.exp(-15*dt);if(f.pos.distanceTo(n.p)>7)f.pos.copy(n.p);else f.pos.lerp(n.p,k);f.vel.copy(n.v);f.in.yaw+=angDiff(n.y,f.in.yaw)*k;f.in.pitch+=(n.pt-f.in.pitch)*k;f.gnd=n.g}

/* ===== GÖSTERGE ===== */
const BT=[['fire',96,22,46],['mel',72,124,24],['jump',62,30,150],['a1',62,106,112],['a2',62,176,86],['ult',66,100,186]];
function hudSetup(){if(!G.on)return;document.body.classList.toggle('tch',tch);const C=G.me.C,ic={fire:C===CH.celik?'gun':'hand',mel:C===CH.celik?'butt':'blade',jump:'jump',a1:C.a1.i,a2:C.a2.i,ult:C.ult.i};
 $('#acts').innerHTML=`<div id="ammo"></div>`+['a1','a2','ult'].map((k,i)=>`<div class="ab ${k}" data-b="${k}">${svg(ic[k])}<u>${'QER'[i]}</u></div>`).join('');
 const T=$('#touch');T.hidden=!tch;T.querySelectorAll('button').forEach(b=>b.remove());if(tch)for(const[k,s,r,b]of BT){const e=document.createElement('button');e.dataset.k=k;e.dataset.b=k;e.className=k;e.style.cssText=`width:${s}px;height:${s}px;right:${r}px;bottom:${b}px`;e.setAttribute('aria-label',{fire:'Ateş',mel:'Yakın saldırı',jump:'Zıpla',a1:C.a1.n,a2:C.a2.n,ult:C.ult.n}[k]);e.innerHTML=svg(ic[k]);T.append(e)}}
const pv=V();
function hud(dt){const m=G.me,o=G.foe;[[m,'#h0'],[o,'#h1']].forEach(([f,s],j)=>{const e=$(s),t=e.querySelectorAll('.tr i');t[0].style.transform=`scaleX(${clamp(f.lag/f.max,0,1)})`;t[1].style.transform=`scaleX(${clamp(f.hp/f.max,0,1)})`;const sc=G.score[j?1-G.idx:G.idx];e.querySelectorAll('.pp i').forEach((q,i)=>q.classList.toggle('f',i<sc))});
 $('#tm').textContent=Math.ceil(G.timer);const A={a1:m.c1/(m.C.a1.cd*m.cdk),a2:m.c2/(m.C.a2.cd*m.cdk),ult:1-m.ult/100,fire:m.rel>0?m.rel/m.gun.rel:0};$$('#hud [data-b]').forEach(e=>{const p=A[e.dataset.b];if(p===undefined)return;e.style.setProperty('--p',p.toFixed(3));if(e.dataset.b!=='fire')e.classList.toggle('rdy',p<=0)});
 const am=m.rel>0?'…':String(m.ammo);if(G.am!==am){G.am=am;const a=$('#ammo');a.textContent=am+' ';const s=document.createElement('small');s.textContent='/ '+m.gun.mag;a.append(s)}
 G.hurt=Math.max(0,G.hurt-dt*2);$('#hurt').style.opacity=Math.max(G.hurt,m.hp<m.max*.25&&!m.dead?.35+Math.sin(G.t*6)*.12:0);G.hit=Math.max(0,G.hit-dt);const c=$('#cross');G.spr=lerp(G.spr||0,(m.rig.fire<.12?9:0)+Math.min(1,Math.hypot(m.vel.x,m.vel.z)/8)*7+(m.gnd?0:8),Math.min(1,dt*14));c.style.setProperty('--s',(5+G.spr).toFixed(1)+'px');c.style.opacity=$('#lb').classList.contains('on')||m.dead?0:1;c.classList.toggle('on',!!G.lock);c.classList.toggle('hit',G.hit>0);
 G.nums=G.nums.filter(n=>{n.t+=dt;pv.copy(n.p);pv.y+=n.t*1.4;pv.project(cam);const v=pv.z<1;n.e.style.transform=`translate(${(pv.x+1)/2*innerWidth}px,${(1-pv.y)/2*innerHeight}px) translate(-50%,-50%)`;n.e.style.opacity=v?1-n.t:0;if(n.t>1){n.e.remove();return false}return true})}

/* ===== ÇEVRİM İÇİ ODA ===== */
// Yayın sayfasında "room" özelliğini, başka bir sitede (ör. GitHub Pages) PeerJS'i kullanır.
const NET={on:false,q:[],seq:0,last:0,got:0,n:0,
 async open(host,code){this.close();const me=this.tk={};this.host=host;this.code=code;this.rdy=false;this.peer=null;this.seen=0;this.t0=performance.now();msg('Bağlanıyor…');
  const ok=()=>this.tk===me;
  try{if(window.claude&&claude.use){const r=await Promise.race([claude.use('room'),new Promise(q=>setTimeout(q,20000,null))]);if(!ok())return;if(!r)throw 0;const rm=await r.join('deli3-'+code.toLowerCase());if(!ok()){rm.leave();return}let lock=null;
     this.tx=p=>rm.presence({d:p}).catch(()=>{});this.bye=()=>rm.leave().catch(()=>{});
     rm.onPeers(c=>{if(!ok())return;const mine=c.peers.find(p=>p.sameTab);if(mine)this.pid=mine.peer;const L=c.peers.filter(p=>!p.sameTab&&p.kind==='viewer'&&p.presence&&p.presence.d);let o=lock&&L.find(p=>p.peer===lock);if(lock&&!o){lock=null;this.lost();return}if(!o){o=L.find(p=>p.presence.d.r===(host?'g':'h'));if(o)lock=o.peer}if(o){this.to=o.peer;if(!host&&o.presence.d.to&&this.pid&&o.presence.d.to!==this.pid){msg('Bu oda dolu.');this.close();roomUI();return}if(this.lp!==o.presence.d){this.lp=o.presence.d;this.rx(o.presence.d)}}},()=>{if(ok()){msg('Bağlantı koptu.');this.lost()}})}
   else{if(!window.Peer)await new Promise((y,n)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js';s.onload=y;s.onerror=n;document.head.append(s)});if(!ok())return;
     const id='deliduello3-'+code.toLowerCase(),P=host?new Peer(id,window.PEER_OPT):new Peer(window.PEER_OPT);this.bye=()=>P.destroy();let c=null;const wire=k=>{c=k;c.on('data',d=>ok()&&this.rx(d));c.on('close',()=>ok()&&this.lost())};this.tx=p=>{if(c&&c.open&&!(c.dataChannel&&c.dataChannel.bufferedAmount>60000))c.send(p)};
     P.on('error',e=>{if(!ok())return;msg(e.type==='peer-unavailable'?'Bu kodla açık oda yok.':e.type==='unavailable-id'?'Bu kod dolu, yeniden dene.':'Bağlantı kurulamadı.');if(!this.peer){this.close();roomUI()}});
     await new Promise(y=>P.on('open',y));if(!ok()){P.destroy();return}if(host)P.on('connection',k=>{if(c&&c.open){k.on('open',()=>k.close());return}wire(k)});else wire(P.connect(id,{serialization:'json',reliable:true}))}
   this.on=true;msg(host?'Arkadaşın bekleniyor…':'Oda aranıyor…');roomUI();
   if(!host)setTimeout(()=>{if(ok()&&!this.peer){msg('Bu kodla açık oda bulunamadı.');this.close();roomUI()}},12000)
  }catch(e){if(ok()){msg('Çevrim içi bağlantı burada kurulamadı. Arkadaşının ve senin bu sayfayı giriş yapmış olarak açmanız gerekiyor.');this.close();roomUI()}}},
 push(e){this.q.push([++this.seq,G.id*100+G.round,e,performance.now()])},
 send(now){const f=G.on&&G.mode==='net';if(!this.on||now-this.last<(f?36:220))return;this.last=now;this.q=this.q.filter(q=>now-q[3]<1200).slice(-24);
  const p={r:this.host?'h':'g',n:++this.n,lo:loadout(S.kind),y:this.rdy?1:0,ar:S.arena,to:this.to||'',e:this.q.map(q=>q.slice(0,3)),x:this.done||0};
  if(this.host&&f)p.m={id:G.id,ar:G.ar,ph:G.phase,rd:G.round,tm:r2(G.timer),sc:G.score,me:G.me.lo,you:G.foe.lo};
  if(f){const m=G.me;p.s=[G.id*100+G.round,r2(m.pos.x),r2(m.pos.y),r2(m.pos.z),r2(m.vel.x),r2(m.vel.z),r2(m.in.yaw%TAU),r2(m.in.pitch),r2(m.hp),(m.gnd?1:0)|(m.dead?2:0)]}
  this.tx(p)},
 rx(p){if(!p||typeof p!=='object')return;this.got=performance.now();const first=!this.peer;this.peer={lo:cleanLo(p.lo),y:!!p.y,ar:clamp(p.ar|0,0,2)};if(first){msg('Arkadaşın geldi!');sfx('pick');this.seen=0}
  if(!this.host&&p.m&&typeof p.m==='object')this.follow(p.m);
  if(G.on&&G.mode==='net'){const key=G.id*100+G.round,s=p.s,f=G.foe;if(Array.isArray(s)&&s.length>9&&s.every(Number.isFinite)&&s[0]===key){const nx=clamp(s[1],-28,28),nz=clamp(s[3],-28,28);if(!f.net)f.net={p:V(),v:V()};f.net.p.set(nx,clamp(s[2],0,60),nz);f.net.v.set(clamp(s[4],-40,40),0,clamp(s[5],-40,40));f.net.y=s[6];f.net.pt=s[7];f.net.g=!!(s[9]&1);const h=clamp(s[8],0,f.max);if(h<f.hp-.05&&!f.dead)dmgSeen(f,f.hp-h,true);f.hp=h;if(h<=0||s[9]&2)f.die()}
   if(Array.isArray(p.e))for(const q of p.e){if(!Array.isArray(q)||!(q[0]>this.seen))continue;if(q[1]>key)continue;this.seen=q[0];if(q[1]!==key||f.dead)continue;const e=q[2],num3=a=>Array.isArray(a)&&a.length<4&&a.every(Number.isFinite);if(!e||typeof e!=='object'||['p','d','a','b'].some(k=>e[k]!==undefined&&!num3(e[k])))continue;try{applyEv(f,e)}catch(_){}}}
  else if(Array.isArray(p.e))for(const q of p.e)if(q&&q[0]>this.seen)this.seen=q[0];
  if($('#net').hidden===false)roomUI()},
 follow(m){if(!(m.id>0))return;if((!G.on||G.id!==m.id)&&m.ph!=='end'&&this.done!==m.id){startMatch({me:cleanLo(m.you),foe:cleanLo(m.me),ar:clamp(m.ar|0,0,2),mode:'net',host:false,id:m.id});this.rdy=false}
  if(!G.on||G.id!==m.id||G.phase==='end')return;const sc=Array.isArray(m.sc)?[m.sc[0]|0,m.sc[1]|0]:[0,0];if((m.rd|0)>G.round){newRound(m.rd|0)}if((m.rd|0)<G.round)return;
  if(m.ph==='fight'){if(G.phase==='count')setPhase('fight');if(Math.abs(G.timer-m.tm)>.6&&Number.isFinite(m.tm))G.timer=clamp(m.tm,0,90)}
  if((m.ph==='over'||m.ph==='end')&&(G.phase==='fight'||G.phase==='count')){const w=sc[0]>G.score[0]?0:sc[1]>G.score[1]?1:-1;G.phase='over';G.pt=4.6;G.score=sc;showOver(w)}
  if(m.ph==='end'){G.score=sc;finish(sc[1]>1)}},
 lost(){const was=this.peer;this.peer=null;this.to='';if(G.on&&G.mode==='net'){if(G.phase!=='end')finish(true,true)}else if(was)msg('Arkadaşın odadan ayrıldı.');if(!this.host)this.close();roomUI()},
 tick(now){if(!this.on)return;this.send(now);if(this.peer){const g=now-this.got;$('#lagm').hidden=!(G.on&&G.mode==='net'&&G.phase!=='end'&&g>1500);if(g>14000)this.lost()}},
 start(){if(!this.host||!this.peer||!this.peer.y)return;this.rdy=false;startMatch({me:loadout(S.kind),foe:this.peer.lo,ar:S.arena,mode:'net',host:true,id:(Date.now()/1000|0)%1e6+1})},
 close(){this.tk=null;this.on=false;this.peer=null;this.to='';this.q=[];this.lp=null;this.pid=null;if(this.bye){try{this.bye()}catch(e){}this.bye=null}$('#lagm').hidden=true}};
setInterval(()=>{if(document.hidden&&NET.on){NET.last=0;NET.tick(performance.now())}},900);
const msg=t=>$('#nmsg').textContent=t;
function roomUI(){const o=NET.on;$('#nstart').hidden=o;$('#nroom').hidden=!o;if(!o)return;$('#code').textContent=NET.code;const seat=(e,lo,t)=>{e.className='seat '+(lo?lo.k:'');e.children[1].textContent=lo?CH[lo.k].name:'Boş';e.children[2].textContent=t};
 seat($('#s0'),loadout(S.kind),NET.host?'Oda sahibi':NET.rdy?'Hazır':'Hazır değil');const p=NET.peer;seat($('#s1'),p&&p.lo,!p?'Bekleniyor':NET.host?(p.y?'Hazır':'Hazır değil'):'Oda sahibi');
 $$('#nk button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.kind));$('#nah').textContent=NET.host?'Arenayı seç':'Arenayı oda sahibi seçiyor';arenaUI(NET.host?S.arena:p?p.ar:-1,!NET.host);
 const b=$('#nready');b.disabled=!p||(NET.host&&!p.y);b.textContent=NET.host?(p&&p.y?'Düelloyu başlat':'Arkadaşının hazır olması bekleniyor'):NET.rdy?'Hazırım, vazgeç':'Hazırım'}

/* ===== EKRANLAR ===== */
let scr='home';const menu={sc:new TH.Scene(),cam:new TH.PerspectiveCamera(30,1,.1,60)};
{const s=menu.sc;s.add(new TH.HemisphereLight(0xffffff,0x402040,.28));const d=new TH.DirectionalLight(0xfff2e0,.95);d.position.set(3,6,7);d.castShadow=true;d.shadow.mapSize.set(1024,1024);d.shadow.camera.left=d.shadow.camera.bottom=-3;d.shadow.camera.right=d.shadow.camera.top=3;d.shadow.camera.far=20;d.shadow.normalBias=.02;d.shadow.radius=3;s.add(d);const ped=metal(0x2a2430,{roughness:.35}),pg=metal(0xe0a93a,{roughness:.25});for(const[r,h,y,m]of[[1.15,.14,-.07,ped],[1.17,.03,-.02,pg],[1.3,.16,-.22,ped]]){const o=put(s,cyl(r,r+.03,h,56),m,0,y,0);o.receiveShadow=true}const b=menu.bk=new TH.DirectionalLight(0xffd0a0,2.6);b.position.set(-4,4,-6);s.add(b);const t=tex(256,128,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#b8b0c0');q.addColorStop(.3,'#6a5f78');q.addColorStop(.5,'#a89a90');q.addColorStop(.56,'#2a1c28');q.addColorStop(1,'#120a14');c.fillStyle=q;c.fillRect(0,0,w,h)});t.mapping=TH.EquirectangularReflectionMapping;const pm=new TH.PMREMGenerator(renderer);s.environment=pm.fromEquirectangular(t).texture;pm.dispose()}
function menuRigs(){for(const k in CH){const key=JSON.stringify(loadout(k));if(menu[k]&&menu[k].key===key)continue;if(menu[k]){menu.sc.remove(menu[k].root);menu[k].free()}const r=menu[k]=new Rig(loadout(k));r.key=key;menu.sc.add(r.root)}}
function go(s){scr=s;for(const n of['home','lobby','shop','net'])$('#'+n).hidden=n!==s;const bg=$('#bg');bg.hidden=false;bg.className=s==='home'?'':S.kind;menuRigs();
 if(s==='lobby'){const C=CH[S.kind];$('#lname').textContent=C.name;$('#moves').innerHTML=[C.a1,C.a2,C.ult].map(a=>`<div>${svg(a.i)}<span><b>${a.n}.</b> ${a.t}</span></div>`).join('');arenaUI(S.arena);$$('#diff button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===S.diff))}
 if(s==='shop')shopUI(S.kind);if(s==='net'){roomUI()}save()}
function arenaUI(sel,dis){$$('[data-arenas]').forEach(e=>{if(!e.children.length){e.innerHTML=AR.map((a,i)=>`<button data-ar="${i}" style="background:${a.g}">${a.n}</button>`).join('');e.onclick=q=>{const b=q.target.closest('button');if(!b||b.disabled)return;S.arena=+b.dataset.ar;sfx('ui');save();NET.on?roomUI():arenaUI(S.arena)}}[...e.children].forEach((b,i)=>{b.setAttribute('aria-pressed',i===sel);b.disabled=!!dis})});if(sel>=0)$('#anote').textContent=AR[sel].t}
let sk='celik';
function shopUI(k){sk=k;const C=CH[k],eq=S.eq[k];$('#shop').style.setProperty('--c',C.c);$$('#shopk button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
 const it=(t,id,o,own,on,ex='')=>`<div class="item ${on?'on':''}">${ex}<b>${o.n}</b><p>${o.t||''}</p><button class="btn ${own?'':'gold'}" data-t="${t}" data-id="${id}" ${on||(!own&&S.coin<o.p)?'disabled':''}>${on?'Kuşanıldı':own?'Kuşan':o.p+' para'}</button></div>`;
 const sec=(h,l)=>`<h3>${h}</h3><div class="grid">${l.join('')}</div>`;
 $('#shopb').innerHTML=sec(k==='celik'?'Silahlar':'Sihirli silahlar',Object.entries(C.guns).map(([i,o])=>it('gun',i,o,S.own.includes(i),eq.gun===i)))+sec(k==='celik'?'Yakın darbe':'Yakın silahlar',Object.entries(C.mel).map(([i,o])=>it('mel',i,o,S.own.includes(i),eq.mel===i)))
 +sec('Güçlendirme',Object.entries(UP).map(([i,o])=>{const l=S.up[k][i];return`<div class="item"><b>${o.n}</b><p>${o.t}</p><div class="pips">${[0,1,2,3,4].map(q=>`<i class="${q<l?'f':''}"></i>`).join('')}</div><button class="btn gold" data-t="up" data-id="${i}" ${l>4||S.coin<upCost(l)?'disabled':''}>${l>4?'En üst seviye':upCost(l)+' para'}</button></div>`}))
 +(k==='sirk'?sec('Şapka',[1,0].map(h=>`<div class="item ${(S.hat?1:0)===h?'on':''}"><b>${h?'Silindir şapka':'Şapkasız'}</b><p>${h?'Mor kurdeleli sihirbaz şapkası.':'Pembe saçları ortaya çıkar.'}</p><button class="btn" data-t="hat" data-id="${h}" ${(S.hat?1:0)===h?'disabled':''}>${(S.hat?1:0)===h?'Kuşanıldı':'Kuşan'}</button></div>`)):'')+sec('Kostümler',Object.entries(C.skins).map(([i,o])=>it('skin',i,o,S.own.includes(k+'.'+i),eq.skin===i,`<div class="sw" style="background:linear-gradient(100deg,#${o.a.toString(16).padStart(6,'0')} 62%,#${o.b.toString(16).padStart(6,'0')} 63%)"></div>`)))}
$('#shopb').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const{t,id}=b.dataset,C=CH[sk];
 if(t==='hat'){S.hat=+id;sfx('ui')}else if(t==='up'){const l=S.up[sk][id],c=upCost(l);if(l>4||S.coin<c)return;S.coin-=c;S.up[sk][id]++;sfx('buy')}
 else{const L={gun:C.guns,mel:C.mel,skin:C.skins}[t],key=t==='skin'?sk+'.'+id:id;if(!S.own.includes(key)){if(S.coin<L[id].p)return;S.coin-=L[id].p;S.own.push(key);sfx('buy')}else sfx('ui');S.eq[sk][t]=id}save();const y=$('#shop .body').scrollTop;shopUI(sk);$('#shop .body').scrollTop=y};
$('#shopk').onclick=e=>{const b=e.target.closest('button');if(b){sfx('ui');shopUI(b.dataset.k)}};
const muteUI=()=>{$('#mute').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#fff"/>${S.mute?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 8.5a5 5 0 010 7M19.5 6a9 9 0 010 12"/>'}</svg>`;if(master)master.gain.value=S.mute?0:.5};
addEventListener('pointerdown',audio,true);addEventListener('keydown',audio,true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-pick],[data-go]');if(!b)return;sfx('ui');if(b.dataset.pick){S.kind=b.dataset.pick;go('lobby')}else go(b.dataset.go)});
$('#crb').onclick=()=>$('#cred').hidden=false;$('#crx').onclick=()=>$('#cred').hidden=true;
$('#mute').onclick=()=>{S.mute=!S.mute;save();muteUI()};
$('#diff').onclick=e=>{const b=e.target.closest('button');if(b){S.diff=+b.dataset.d;sfx('ui');go('lobby')}};
function vsBot(){const k=G.nk||(S.kind==='celik'?'sirk':'celik'),C=CH[k],d=S.diff,any=o=>{const q=Object.keys(o);return q[Math.min(q.length-1,Math.floor(rnd(d===0?1:d===1?2.2:q.length)))]},l=[0,0,2][d];startMatch({me:loadout(S.kind),foe:{k,gun:any(C.guns),mel:any(C.mel),skin:'ana',up:{hp:l,dmg:l,spd:l,cd:l}},ar:S.arena,mode:'bot',host:true})}
$('#goBot').onclick=()=>{G.nk=null;vsBot()};$('#goNet').onclick=()=>{msg('');go('net')};
$('#netback').onclick=()=>{sfx('ui');NET.close();go('lobby')};
$('#mk').onclick=()=>{const a='ABCDEFGHJKLMNPRSTUVYZ23456789';NET.open(true,[0,0,0,0].map(()=>a[Math.floor(rnd(a.length))]).join(''))};
$('#jf').onsubmit=e=>{e.preventDefault();const c=$('#jcode').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==4){msg('Kod 4 karakter olmalı.');return}NET.open(false,c)};
$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(NET.code);msg('Kod kopyalandı.')}catch(e){msg('Kopyalanamadı, kodu elle yaz.')}};
$('#nk').onclick=e=>{const b=e.target.closest('button');if(b){S.kind=b.dataset.k;sfx('ui');save();$('#bg').className=S.kind;roomUI()}};
$('#nready').onclick=()=>{sfx('ui');if(NET.host)NET.start();else{NET.rdy=!NET.rdy;NET.last=0;roomUI()}};
$('#pz').onclick=()=>pause(true);$('#resume').onclick=()=>pause(false);$('#sens').oninput=e=>{S.sens=+e.target.value;save()};
const leave=s=>{NET.done=G.id;const net=G.mode==='net';endMatch();if(net&&s!=='net')NET.close();go(s)};
$('#quit').onclick=()=>leave('lobby');$('#emenu').onclick=()=>leave('home');$('#eshop').onclick=()=>leave('shop');$('#again').onclick=()=>{if(G.mode==='net'){leave('net')}else vsBot()};

/* ===== DÖNGÜ ===== */
function size(){PR=!G.on?Math.min(Math.max(devicePixelRatio||1,1.7),2,Math.sqrt(3e6/(innerWidth*innerHeight))):Math.min(devicePixelRatio||1,[1.5,1.5,2][Q],Math.sqrt([.62e6,1.35e6,2.8e6][Q]/(innerWidth*innerHeight)))*RS;renderer.setPixelRatio(PR);renderer.setSize(innerWidth,innerHeight,false);POST.size();if(G.fx)G.fx.a.mt.uniforms.h.value=G.fx.b.mt.uniforms.h.value=G.A.P.mt.uniforms.h.value=innerHeight*PR*.8}
addEventListener('resize',size);
function drawMenu(dt){const W=innerWidth,H=innerHeight,po=H>W;renderer.setScissorTest(true);renderer.setViewport(0,0,W,H);renderer.setScissor(0,0,W,H);renderer.clear();
 const one=(k,x,y,w,h,ry,cy=1.25,d=6.6)=>{for(const q in CH)menu[q].root.visible=q===k;menu.bk.color.setHex(k==='celik'?0xff5a30:0xa050ff);RIM.value.setRGB(...(k==='celik'?[1.1,.5,.34]:[.8,.5,1.25]));const r=menu[k];if(r.mel.heat)r.mel.heat.value=r.t;r.root.rotation.y=ry+(calm?0:Math.sin(r.t*.6)*.18);r.pose(dt,{sp:0,menu:1});const c=menu.cam;c.aspect=w/h;const f=Math.max(1,.78/c.aspect);c.position.set(0,cy+.15,d*f);c.lookAt(0,cy,0);c.updateProjectionMatrix();renderer.setViewport(x,y,w,h);renderer.setScissor(x,y,w,h);renderer.render(menu.sc,c)};renderer.autoClear=false;renderer.clearDepth();
 if(scr==='home'){if(po){one('celik',W*.1,H*.5,W*1.1,H*.42,-.3,1.08,5.2);renderer.clearDepth();one('sirk',-W*.2,H*.04,W*1.1,H*.44,.3,1.12,5.4)}else{one('celik',0,0,W/2,H,.3,.76,6.3);renderer.clearDepth();one('sirk',W/2,0,W/2,H,-.3,.76,6.3)}}
 else if(scr==='lobby'){if(po)one(S.kind,0,H*.62,W,H*.33,-.25,1.1,5);else{const p=Math.min(560,W*.56);one(S.kind,0,0,W-p,H*.95,.3,1.05,5.6)}}
 renderer.autoClear=true;renderer.setScissorTest(false);renderer.setViewport(0,0,W,H)}
let lt=0,ac=0,an=0;
function frame(dt){crowdTick(dt,G.on);const rt=dt;if(G.on){if(G.slow>0){G.slow-=dt;dt*=calm?1:.27}else if(G.stop>0&&G.mode==='bot'){G.stop-=dt;dt*=.08}}if(G.on){if(!(G.paused&&G.mode==='bot')&&!(G.phase==='end'&&G.mode==='bot'&&!G.sc)){let r=Math.min(dt,.1);while(r>0&&G.on){const h=Math.min(r,1/60);step(h);r-=h}if(!G.on)return;G.ph.step(Math.min(dt,.05));for(const l of G.lamps)l.tick(Math.min(dt,.033),G.A.grav*.62);G.me.draw(dt);G.foe.draw(dt);G.A.tick(G.t,dt);G.fx.tick(dt)}camera(rt);G.fn=(G.fn||0)+1;if(Q>1||G.fn&1)renderer.shadowMap.needsUpdate=true;POST.render(G.sc,cam);hud(rt)}else{renderer.toneMapping=TH.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;renderer.shadowMap.needsUpdate=true;drawMenu(dt)}}
function loop(t){requestAnimationFrame(loop);if(window.STOP)return;const dt=Math.min(.1,(t-lt)/1000||.016);lt=t;NET.tick(performance.now());frame(dt);
 if(G.on&&!document.hidden&&!G.paused){if(G.id0!==G.sc){G.id0=G.sc;ac=0;an=-50}an++;if(an>0)ac+=Math.min(.045,dt);if(an>=45){const m=ac/an;ac=0;an=-12;if(m>.0205)slower()}}}
// akıcı değilse bir kademe in ve bunu sonraki maç için hatırla
function slower(){const auto=S.q===undefined||S.q===null;if(auto&&Q>0){setQ(Q-1);S.aq=Q;size()}else if(RS>.6){RS=Math.max(.6,RS-.14);S.rs=RS;size()}else if(auto&&renderer.shadowMap.enabled){renderer.shadowMap.enabled=false;G.sc.traverse(o=>{if(o.material)o.material.needsUpdate=true})}else return;save()}
const firstQ=()=>{setQ(clamp(S.q??S.aq??(LOW?0:1),0,2));RS=S.q==null?clamp(S.rs||1,.6,1):1};
function qUI(){document.querySelectorAll('#qs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.q===(S.q==null?'a':String(S.q)))))}
$('#qs').onclick=e=>{const q=e.target.dataset.q;if(!q)return;if(q==='a'){delete S.q;delete S.aq;delete S.rs}else S.q=+q;save();firstQ();size();an=-50;ac=0;qUI()};
async function boot(){const L=$('#lmsg'),B=$('#lbar i'),tot=Object.values(FILES).reduce((a,b)=>a+b),got={};const up=()=>{const v=Object.values(got).reduce((a,b)=>a+b,0)/1e6;B.style.width=Math.min(100,v/tot*100)+'%';L.textContent=`Modeller iniyor… ${Math.min(v,tot).toFixed(1)} / ${tot.toFixed(1)} MB`};
 try{const cn=import(window.CANNON_URL||'https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/dist/cannon-es.js').then(m=>CN=m).catch(()=>{});await Promise.all(Object.keys(FILES).map(n=>loadGLB(n,b=>{got[n]=b;up()})));L.textContent='Karakterler hazırlanıyor…';await cn;await new Promise(r=>setTimeout(r,30));img('seyirci.webp');img('beton.webp',1);prepModels();firstQ();qUI();size();save();muteUI();go('home');$('#load').hidden=true;requestAnimationFrame(loop)}catch(e){console.error(e);L.textContent='Modeller yüklenemedi. İnternetini kontrol edip sayfayı yenile.'}}
boot();
