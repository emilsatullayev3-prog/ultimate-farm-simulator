// Birləşdirmə: idarəetmə, kamera, oyun dövrü
const $=i=>document.getElementById(i),KEY="ufs-eu",TOOLS=["Kotan","Səpən","Biçən"];
let s=Logic.fresh();try{Object.assign(s,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const R=new THREE.WebGLRenderer({antialias:false,powerPreference:"high-performance"});$("g").prepend(R.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(65,1,.5,900),W=buildWorld(scene),T=buildTractor(scene,W),env=buildEnvironment(scene);
const N=Logic.SIZE,C=Logic.CELL,drawField=buildField(scene);
const v={x:-16,z:-30,heading:0,speed:0},market={x:30,z:-55};W.box(5,3,3,0xf2c14e,30,1.5,-52);
let tool=0,view=0,jx=0,jy=0,brake=false,last=0,time=0,saveT=0,keys={},camPos=null;
// Joystik: sol yarıda barmağın toxunduğu yerdə açılır
const joy=$("joy"),pad=$("pad");let id=null,ox0=0,oy0=0,steerNow=0,shown="",slow=0,ratio=Math.min(devicePixelRatio,1.25);R.setPixelRatio(ratio);
const curve=a=>Math.abs(a)<.12?0:Math.sign(a)*Math.pow((Math.abs(a)-.12)/.88,1.4);
function move(e){let x=(e.clientX-ox0)/55,y=(e.clientY-oy0)/55,l=Math.max(1,Math.hypot(x,y));x/=l;y/=l;jx=curve(x);jy=curve(y);$("knob").style.transform=`translate(${x*42}px,${y*42}px)`}
function release(e){if(e&&e.pointerId!==id)return;id=null;jx=jy=0;brake=false;joy.style.cssText="";$("knob").style.transform=""}
pad.onpointerdown=e=>{if(id!==null)return;id=e.pointerId;pad.setPointerCapture(id);const r=$("g").getBoundingClientRect();ox0=e.clientX;oy0=e.clientY;joy.style.left=e.clientX-r.left-65+"px";joy.style.top=e.clientY-r.top-65+"px";joy.style.bottom="auto"};
pad.onpointermove=e=>{if(e.pointerId===id)move(e)};pad.onpointerup=pad.onpointercancel=release;onblur=()=>{release();keys={}};
$("brake").onpointerdown=()=>brake=true;$("brake").onpointerup=$("brake").onpointercancel=$("brake").onpointerleave=()=>brake=false;
$("tool").onclick=()=>tool=(tool+1)%3;$("view").onclick=()=>view=(view+1)%3;$("sell").onclick=()=>Logic.sell(s);
onkeydown=e=>keys[e.code]=1;onkeyup=e=>keys[e.code]=0;
function size(){const w=$("g").clientWidth,h=$("g").clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}onresize=size;size();
function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05);last=now;time+=dt;
 if(document.hidden)return;
 // zəif telefonda keyfiyyəti azalt
 slow=dt>.035?slow+1:Math.max(0,slow-1);if(slow>90&&ratio>.8){ratio-=.2;R.setPixelRatio(ratio);size();slow=0}
 const gas=-jy+(keys.KeyW?1:0)-(keys.KeyS?1:0),steer=jx+(keys.KeyD?1:0)-(keys.KeyA?1:0),off=Math.abs(Math.abs(v.x)-60)>4&&Math.abs(Math.abs(v.z)-60)>4;
 steerNow+=(Math.max(-1,Math.min(1,steer))-steerNow)*Math.min(1,dt*6);
 const ox=v.x,oz=v.z;Logic.drive(v,gas,steerNow,brake||keys.Space,off,dt);
 const river=Math.abs(v.x-150)<8&&Math.abs(Math.abs(v.z)-60)>4;
 if(river||Math.abs(v.x)>250||Math.abs(v.z)>250||W.solids.some(([x,z,a,b])=>Math.abs(v.x-x)<a&&Math.abs(v.z-z)<b)){v.x=ox;v.z=oz;v.speed*=-.2}
 T.g.position.set(v.x,0,v.z);T.g.rotation.y=v.heading;for(const [w,r] of T.wheels)w.rotation.x+=v.speed/r*dt;for(const p of T.front)p.rotation.y=-steerNow*.55;T.wheel.rotation.z=steerNow*2.2;T.tools.forEach((t,k)=>t.visible=k==tool);T.driver.visible=view!=2;
 const i=Math.round((v.x-Math.sin(v.heading)*2.8+20)/C),j=Math.round((v.z-Math.cos(v.heading)*2.8+20)/C),e=env(time,dt,v);
 if(i>=0&&i<N&&j>=0&&j<N&&Math.abs(v.speed)>.5)Logic.work(s,j*N+i,tool);
 Logic.grow(s,dt,e.wet);drawField(s);
 const [d,h]=[[12,7],[2,34],[-.3,3.6]][view],fx=Math.sin(v.heading),fz=Math.cos(v.heading),want=new THREE.Vector3(v.x-fx*d,h,v.z-fz*d);
 if(!camPos||view==2)camPos=want.clone();else camPos.lerp(want,1-Math.pow(.02,dt));cam.position.copy(camPos);cam.lookAt(v.x+fx*(view==2?10:0),2.5,v.z+fz*(view==2?10:0));
 if(shown!==TOOLS[tool]){shown=TOOLS[tool];$("tool").textContent="Alət: "+shown}$("sell").hidden=Math.hypot(v.x-market.x,v.z-market.z)>14;
 $("hud").textContent=`${s.money} ₼ | Taxıl ${s.grain} | ${Math.round(Math.abs(v.speed)*3.6)} km/saat | ${e.wet?"Yağış":e.night?"Gecə":"Gündüz"}`;
 if((saveT+=dt)>2){saveT=0;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(x){}}
 R.render(scene,cam)}
requestAnimationFrame(loop);
