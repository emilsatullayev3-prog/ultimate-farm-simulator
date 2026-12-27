// Vehicle, Farming və Economy rollarının təmiz məntiqi (test edilə bilir)
const Logic={
 SIZE:12,CELL:4,
 drive(v,gas,steer,brake,offroad,dt){
  gas=Math.max(-1,Math.min(1,gas));steer=Math.max(-1,Math.min(1,steer));
  const top=offroad?9:15;
  v.speed+=gas*(gas*v.speed<0?14:6)*dt;
  const drag=brake?18:(gas?0.4:3)+(offroad?1:0);
  v.speed=Math.sign(v.speed)*Math.max(0,Math.abs(v.speed)-drag*dt);
  v.speed=Math.max(-5,Math.min(top,v.speed));
  v.heading-=v.speed/3.2*Math.tan(steer*0.55)*dt;
  v.x+=Math.sin(v.heading)*v.speed*dt;v.z+=Math.cos(v.heading)*v.speed*dt;return v},
 // 0 ot, 1 şumlanmış, 2 əkilmiş, 3 yetişmiş
 work(s,i,tool){const c=s.field[i];
  if(tool==0&&c==0)s.field[i]=1;
  else if(tool==1&&c==1&&s.money>=2){s.money-=2;s.field[i]=2;s.age[i]=0}
  else if(tool==2&&c==3){s.field[i]=0;s.grain++}
  else return false;return true},
 grow(s,dt,rain){s.field.forEach((c,i)=>{if(c==2){s.age[i]+=dt*(rain?2:1);if(s.age[i]>=30)s.field[i]=3}})},
 sell(s){const v=s.grain*9;s.money+=v;s.grain=0;return v},
 fresh(){return{money:500,grain:0,field:Array(144).fill(0),age:Array(144).fill(0)}}
};
if(typeof module!="undefined")module.exports=Logic;
