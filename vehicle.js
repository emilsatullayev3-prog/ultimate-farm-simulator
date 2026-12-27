// Vehicle Agent: detallı traktor, sükan, protektorlu təkərlər, alətlər
function buildTractor(scene,w){
 const g=new THREE.Group();scene.add(g);const wheels=[],front=[],G=0x2e8b3a,D=0x222629,Y=0xf2c14e;
 const grp=(x,y,z,p=g)=>{const o=new THREE.Group();o.position.set(x,y,z);p.add(o);return o};
 const cyl=(a,b,h,c,x,y,z,p=g,n=14)=>w.add(new THREE.CylinderGeometry(a,b,h,n),c,x,y,z,p);
 w.box(1.1,.6,3.6,D,0,1.05,.2,g);w.box(1.15,.75,1.7,G,0,1.7,1.15,g);w.box(1,.12,1.6,G,0,2.13,1.1,g).rotation.x=.04;
 for(let i=0;i<4;i++)w.box(.9,.07,.05,D,0,1.45+i*.16,2.02,g);
 for(const x of [-.42,.42])w.box(.2,.18,.06,0xfff3b0,x,2,2.02,g);
 cyl(.09,.09,1.5,D,.62,2.7,.5);cyl(.13,.13,.4,0x555555,.62,2.35,.5);
 w.box(1.7,.2,1.7,D,0,1.55,-.75,g);
 for(const x of [-.8,.8])for(const z of [-1.55,.05])w.box(.09,1.8,.09,D,x,2.55,z,g);
 w.box(1.9,.16,1.95,G,0,3.52,-.75,g);cyl(.12,.14,.14,0xff9d1f,.6,3.68,-.75);
 const glass=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.45,1.6),new THREE.MeshLambertMaterial({color:0xaee0ff,transparent:true,opacity:.18,depthWrite:false}));glass.position.set(0,2.7,-.75);g.add(glass);
 w.box(.6,.15,.5,D,0,1.95,-1.05,g);w.box(.6,.7,.12,D,0,2.3,-1.32,g);
 const driver=grp(0,0,0);w.box(.55,.7,.35,0xb03a2e,0,2.38,-1.05,driver);w.add(new THREE.SphereGeometry(.23,12,10),0xe0ac85,0,2.98,-1.02,driver);cyl(.34,.34,.05,0xcfa85a,0,3.14,-1.02,driver);
 const col=grp(0,2.3,-.45);col.rotation.x=-1.05;const wheel=grp(0,0,0,col);
 w.add(new THREE.TorusGeometry(.3,.04,8,20),D,0,0,0,wheel);w.box(.56,.05,.04,D,0,0,0,wheel);
 for(const [x,z,r,width] of [[-1.15,-.95,1.15,.6],[1.15,-.95,1.15,.6],[-1.02,1.55,.68,.42],[1.02,1.55,.68,.42]]){
  const p=grp(x,r,z),s=grp(0,0,0,p);
  cyl(r-.08,r-.08,width,0x161616,0,0,0,s,20).rotation.z=Math.PI/2;cyl(r*.56,r*.56,width+.04,Y,0,0,0,s).rotation.z=Math.PI/2;
  w.box(width+.08,r*.9,.12,D,0,0,0,s);w.box(width+.08,.12,r*.9,D,0,0,0,s);
  const lugs=new THREE.InstancedMesh(new THREE.BoxGeometry(width,.11,.17),new THREE.MeshLambertMaterial({color:0x101010}),16),o=new THREE.Object3D();
  for(let i=0;i<16;i++){const a=i/16*6.283;o.position.set(0,Math.cos(a)*(r-.05),Math.sin(a)*(r-.05));o.rotation.set(a,0,0);o.updateMatrix();lugs.setMatrixAt(i,o.matrix)}
  lugs.frustumCulled=false;s.add(lugs);wheels.push([s,r]);
  if(z>0)front.push(p);else w.box(width+.14,.12,1.5,G,x,2.45,z,g)}
 const tools=[grp(0,0,-2.6),grp(0,0,-2.6),grp(0,0,-2.6)];
 for(const t of tools){w.box(3.4,.18,.3,0xb03a2e,0,1,0,t);w.box(.15,.15,1,D,0,1,.5,t)}
 for(let x=-1.5;x<=1.5;x+=.6){w.box(.1,.8,.2,D,x,.6,-.1,tools[0]);w.box(.35,.25,.5,0x9aa0a6,x,.22,-.25,tools[0]).rotation.y=.5}
 w.box(3.2,.6,.6,Y,0,1.4,0,tools[1]);for(let x=-1.5;x<=1.5;x+=.5)w.box(.07,.9,.07,D,x,.55,-.2,tools[1]);
 cyl(.35,.35,3.3,Y,0,.75,-.45,tools[2],6).rotation.z=Math.PI/2;
 return{g,wheels,front,wheel,driver,tools}
}
