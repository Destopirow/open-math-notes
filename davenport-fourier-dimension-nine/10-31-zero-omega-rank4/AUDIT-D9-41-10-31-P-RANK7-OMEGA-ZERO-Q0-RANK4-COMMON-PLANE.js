'use strict';
function comps(n,k,visit){let a=[];function go(i,r){if(i===k-1){visit([...a,r]);return;}for(let z=0;z<=r;z++){a.push(z);go(i+1,r-z);a.pop();}}go(0,n);}
const H=Array.from({length:8},(_,r)=>Array.from({length:8},(_,x)=>{let b=r&x,s=0;while(b){b&=b-1;s^=1;}return s?-1:1}));
const ft=a=>H.slice(0,a.length).map(s=>a.reduce((z,x,i)=>z+s[i]*x,0));
const cache=new Map();
function row(p,z){let key=p+','+z;if(cache.has(key))return cache.get(key);let cands=[];
 for(let a=-8;a<=8;a+=2)for(let b=-8;b<=8;b+=2)for(let c=-8;c<=8;c+=2){
  if(p*p+28*p+49+a*a+b*b+c*c!==37+6*z)continue;
  const u=[(2*p+7)*a+b*c,(2*p+7)*b+a*c,(2*p+7)*c+a*b];if(u.some(x=>x%3||Math.abs(x)>24))continue;
  cands.push([a,b,c,...u.map(x=>x/3)]);
 }cache.set(key,cands);return cands;}
const pCache=new Map;
function paired(p0,p1,z){let key=[p0,p1,z].join();if(pCache.has(key))return pCache.get(key);
const out=[];for(let a of row(p0,z))for(let b of row(p1,z)){
 if(a.some((x,i)=>(x+b[i])%4||(x-b[i])%4||Math.abs(x+b[i])>8||Math.abs(x-b[i])>8))continue;
 out.push([...a.map((x,i)=>(x+b[i])/2),...a.map((x,i)=>(x-b[i])/2)]);
}pCache.set(key,out);return out;}
const admiss=new Set();comps(4,4,a=>{let b=ft(a);admiss.add([b[2],b[1],b[3]].join());});
const M=[[],[]];comps(10,8,a=>{if(a[0]>1)return;let p=ft(a);if(p[4]!==2||[1,2,3,5,6,7].some(i=>p[i]>0||p[i]<-8))return;
if(a[0]===1){if(![1,2].every(i=>a[i]===2)||[0,3,4,5,6,7].some(i=>a[i]!==1))return;}
M[a[0]].push(p);});
const outputs=[], phys=[];
for(let r=0;r<=1;r++){
 let records=0,pools=0,total=0,live=[];
 comps(12,4,N=>{let [k,A,B,C]=N;if((r&&k<6)||A>B||(!r&&B>C)||[A,B,C].filter(x=>x).length<2)return;
 let v=ft(N);
 for(let p of M[r]){
  records++;let x=paired(p[2],p[6],v[2]),y=paired(p[1],p[5],v[1]),z=paired(p[3],p[7],v[3]);if(!x.length||!y.length||!z.length)continue;pools++;
  let n=0;for(let a of x)for(let b of y)for(let c of z)if(a.every((i,j)=>admiss.has([i,b[j],c[j]].join()))){n++;if(r===0){let F=[];for(let j=0;j<6;j++){let q=[];for(let h=0;h<2;h++)q.push(...ft([4,b[j+6*h],a[j+6*h],c[j+6*h]]).map(x=>x/4));F.push(q);}phys.push({P:[...ft(p).map(x=>x/8),...Array(24).fill(0)],Q:[7,0,0,0,0,0,0,0,...F.slice(0,3).flat()],K:[...N,0,0,0,0,...F.slice(3).flat()]});}}
  if(n||r){live.push([N,n,[x.length,y.length,z.length]]);total+=n;}
 }});
 outputs.push({r,records,pools,total,live});
}
if(outputs[0].records!==5162||outputs[0].pools!==20||outputs[0].total!==11640||outputs[0].live.length!==7||outputs[1].records!==37||outputs[1].pools!==2||outputs[1].total!==0)throw Error(JSON.stringify(outputs));
console.log(JSON.stringify(outputs));
let oddQ={};
for(let m=0;m<1<<15;m++){
 let a=[];for(let j=0;j<15;j++)if(m>>j&1)a.push(j+1);if(a.length!==7)continue;
 let D=Array(16).fill(0);for(let i=0;i<7;i++)for(let j=0;j<i;j++)D[a[i]^a[j]]++;
 let d=D.slice(1).map((x,i)=>(8-x-2*a.includes(i+1))%3).reduce((x,y)=>x+y,0);oddQ[d]=(oddQ[d]??0)+1;
}
if(oddQ[13]!==2520||oddQ[16]!==3915)throw Error(JSON.stringify(oddQ));
console.log(JSON.stringify({oddQ}));

module.exports=phys;
