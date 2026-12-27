// QA Agent: node test.js
const L=require("./logic.js"),ok=require("assert");
let v={x:0,z:0,heading:0,speed:0};for(let i=0;i<300;i++)L.drive(v,1,0,false,false,1/60);ok(v.speed>10&&v.speed<=15&&v.z>20);
for(let i=0;i<120;i++)L.drive(v,0,0,true,false,1/60);ok.strictEqual(v.speed,0);
const s=L.fresh();ok(L.work(s,0,0));ok(L.work(s,0,1));L.grow(s,31,false);ok(L.work(s,0,2));ok.strictEqual(L.sell(s),9);ok.strictEqual(s.money,507);
console.log("Bütün testlər keçdi");

// Tüstü testi: bütün fayllar saxta brauzerdə işə düşür
const fs=require("fs"),vm=require("vm");
const any=()=>{const c={};return new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k in c?c[k]:(c[k]=any()),set:(t,k,x)=>(c[k]=x,true),apply:()=>any(),construct:()=>any()})};
const els={};let frame,T=0;
const box={Logic:L,THREE:any(),document:{getElementById:i=>els[i]||(els[i]=any()),hidden:false},devicePixelRatio:2,localStorage:any(),requestAnimationFrame:f=>frame=f,Math,JSON,Float32Array,Array,Object};
vm.createContext(box);
vm.runInContext(["world","vehicle","environment","field","main"].map(f=>fs.readFileSync(__dirname+"/"+f+".js","utf8")).join("\n")+";keys.KeyW=1",box);
for(let i=0;i<300;i++)frame(T+=16);
ok(vm.runInContext("v.z>-30",box));console.log("Tüstü testi keçdi");
