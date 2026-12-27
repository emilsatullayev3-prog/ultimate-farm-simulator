// World Agent: 600 x 600 Avropa kəndi
function buildWorld(scene){
 const solids=[],mats={},mat=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:c}));
 const add=(geo,c,x,y,z,p=scene)=>{const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);p.add(m);return m};
 const box=(w,h,d,c,x,y,z,p)=>add(new THREE.BoxGeometry(w,h,d),c,x,y,z,p);
 box(620,1,620,0x6c9c46,0,-.5,0);
 const crops=[0xc9b257,0x8a6a42,0x7fae3f,0xd8c93c,0x5d8f3a];
 for(let x=-4;x<5;x++)for(let z=-4;z<5;z++)if(Math.abs(x)>1||Math.abs(z)>1)box(52,.04,52,crops[(x*3+z*7+70)%5],x*60+30,.02,z*60+30);
 for(const k of [-60,60]){box(600,.1,8,0x55585c,0,.05,k);box(8,.11,600,0x55585c,k,.05,0)}
 box(14,.12,600,0x3d86b5,150,.06,0);box(18,.3,10,0x8d8d88,150,.15,-60);box(18,.3,10,0x8d8d88,150,.15,60);
 function house(x,z,w,h,d,wall){box(w,h,d,wall,x,h/2,z);const r=add(new THREE.CylinderGeometry(d*.68,d*.68,w+1,3),0xa4452f,x,h+d*.33,z);r.rotation.z=Math.PI/2;r.rotation.y=0;r.rotation.x=0;r.geometry.rotateY(Math.PI/2);
  for(let i=-w/2+2;i<w/2-1;i+=3)box(1.2,1.4,d+.2,0x33485a,x+i,h*.55,z);solids.push([x,z,w/2+1.6,d/2+1.6])}
 for(let i=0;i<6;i++){house(-100+i*16,-76,10,5,8,i%2?0xf1e3c4:0xe6c9a8);house(-100+i*16,-44,10,4,8,i%2?0xd9d9d2:0xf1e3c4)}
 house(30,-42,12,7,9,0xd8cfbe);box(6,20,6,0xd8cfbe,42,10,-42);add(new THREE.ConeGeometry(5,10,4),0x46525e,42,25,-42);solids.push([42,-42,4.5,4.5]);
 house(-38,30,14,6,12,0xb4533c);house(-38,8,10,5,8,0xf1e3c4);
 const n=500,trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.3,.4,2,6),mat(0x67492f),n),crown=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.2,0),mat(0x2f6a34),n),m=new THREE.Matrix4();
 for(let i=0;i<n;i++){const a=i*2.39996,far=i<380,x=far?Math.cos(a)*(270+i%30):170+(i%12)*6,z=far?Math.sin(a)*(270+i%23):-200+(i-380)*3.3;m.makeTranslation(x,1,z);trunk.setMatrixAt(i,m);m.makeTranslation(x,3.5,z);crown.setMatrixAt(i,m)}
 trunk.frustumCulled=crown.frustumCulled=false;scene.add(trunk,crown);
 for(let i=380;i<n;i++)solids.push([170+(i%12)*6,-200+(i-380)*3.3,1.6,1.6]);
 for(let i=0;i<16;i++){const a=i/16*6.283;add(new THREE.ConeGeometry(70,45+i%4*15,8),0x6d8272,Math.cos(a)*380,18,Math.sin(a)*380)}
 return{solids,box,add}
}
