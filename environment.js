// Environment Agent: gecə-gündüz və yağış
function buildEnvironment(scene){
 const sun=new THREE.DirectionalLight(0xfff0d0,1),amb=new THREE.HemisphereLight(0xcfe8ff,0x55683a,.6);sun.position.set(80,120,40);scene.add(sun,amb);
 const day=new THREE.Color(0xa6d0ee),night=new THREE.Color(0x14203a),grey=new THREE.Color(0x87939c);
 scene.background=day.clone();scene.fog=new THREE.Fog(day.clone(),90,420);
 const pos=new Float32Array(2400);for(let i=0;i<2400;i+=3){pos[i]=Math.random()*60-30;pos[i+1]=Math.random()*30;pos[i+2]=Math.random()*60-30}
 const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
 const rain=new THREE.Points(geo,new THREE.PointsMaterial({color:0xcfe0ff,size:.15}));scene.add(rain);
 return(t,dt,at)=>{const d=Math.max(0,Math.min(1,.7+Math.sin(t/60))),wet=t%150>110;
  sun.intensity=(.1+.9*d)*(wet?.5:1);amb.intensity=.25+.4*d;scene.background.copy(night).lerp(wet?grey:day,d);scene.fog.color.copy(scene.background);
  rain.visible=wet;if(wet){rain.position.set(at.x,0,at.z);for(let i=1;i<2400;i+=3){pos[i]-=25*dt;if(pos[i]<0)pos[i]+=30}geo.attributes.position.needsUpdate=true}
  return{wet,night:d<.3}}
}
