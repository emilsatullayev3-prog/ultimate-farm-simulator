// Farming Agent: şırımlar, cücərtilər və sünbüllər (InstancedMesh)
function buildField(scene){
 const N=Logic.SIZE,C=Logic.CELL,n=N*N,o=new THREE.Object3D(),last=Array(n).fill("");
 const inst=(geo,color,per)=>{const m=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color}),n*per);m.frustumCulled=false;scene.add(m);return m};
 const ground=inst(new THREE.BoxGeometry(C-.06,.12,C-.06),0xffffff,1),ridge=inst(new THREE.CylinderGeometry(.34,.34,C-.1,3),0x7a5030,4),
  sprout=inst(new THREE.ConeGeometry(.16,.5,4),0x58b53f,16),stalk=inst(new THREE.CylinderGeometry(.03,.04,1,3),0xc9a23c,25),ear=inst(new THREE.ConeGeometry(.11,.45,4),0xf0c84e,25);
 const col=[0x86a94f,0x5a3a22,0x4e3420,0x8a6a35].map(c=>new THREE.Color(c));
 const put=(m,i,x,y,z,s,rx=0,ry=0)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.scale.set(s,s,s);o.updateMatrix();m.setMatrixAt(i,o.matrix)};
 return s=>{let changed=false;for(let i=0;i<n;i++){const c=s.field[i],grow=c==2?Math.min(3,Math.floor(s.age[i]/8)):0,key=c+":"+grow;if(key==last[i])continue;last[i]=key;changed=true;
  const x=(i%N)*C-20,z=Math.floor(i/N)*C-20;put(ground,i,x,.04,z,1);ground.setColorAt(i,col[c]);
  for(let r=0;r<4;r++)put(ridge,i*4+r,x-1.5+r,.08,z,c==1||c==2?1:0,-Math.PI/2);
  for(let k=0;k<16;k++)put(sprout,i*16+k,x-1.5+(k%4),.4,z-1.5+Math.floor(k/4),c==2?.5+grow*.3:0);
  for(let k=0;k<25;k++){const px=x-1.6+(k%5)*.8+((k*7)%5)*.05,pz=z-1.6+Math.floor(k/5)*.8+((k*3)%5)*.05,v=c==3?1:0;put(stalk,i*25+k,px,.6,pz,v,0,k);put(ear,i*25+k,px,1.25,pz,v,0,k)}}
  if(changed){for(const m of [ground,ridge,sprout,stalk,ear])m.instanceMatrix.needsUpdate=true;ground.instanceColor.needsUpdate=true}}
}
