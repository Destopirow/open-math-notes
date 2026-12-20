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

const vals=[];comps(8,8,x=>vals.push({x,f:ft(x).slice(1)}));
const types=[[-6,-2,-2,0,0,0,0],[-2,-2,-2,-4,0,0,0]];
const counts=[0,0];let survivors=[],top=0;let norm=(x,y)=>{for(let i=0;i<7;i++)if(x[i]!==y[i])return x[i]-y[i];return 0;};
comps(12,8,N=>{
 const z=ft(N).slice(1);if(z.includes(12))return;
 for(let tt=0;tt<2;tt++){
  const p=types[tt],R=z.map((a,i)=>row(p[i],a));if(R.some(r=>!r.length))continue;counts[tt]++;
  const allowed=R.map(r=>new Set(r.map(x=>x[0]))),V=vals.filter(o=>o.f.every((x,i)=>allowed[i].has(x))).sort((a,b)=>norm(a.f,b.f));
  top=Math.max(top,V.length);
  const keys=R.map(a=>new Map(a.map(x=>[x.slice(0,3).join(','),x.slice(3)])));
  const pair=R.map(r=>new Set(r.map(x=>x.slice(0,2).join(','))));
  for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){
    const a=V[i].f,b=V[j].f;if(a.some((x,l)=>!pair[l].has(x+','+b[l])))continue;
    for(let k=j;k<V.length;k++){
     const c=V[k].f,K=a.map((x,l)=>keys[l].get(x+','+b[l]+','+c[l]));if(K.some(x=>!x))continue;
     let Kphys=[];for(let r=0;r<3;r++)Kphys.push(ft([8,...K.map(x=>x[r])]).map(x=>x/8));
     if(Kphys.flat().some(x=>x<0||!Number.isInteger(x)))continue;
     survivors.push({tt,N,cols:[V[i].x,V[j].x,V[k].x],K:Kphys});
    }
  }
 }
});
const names=new Set(survivors.map(x=>x.N.join()));const stat={counts,top,names:[...names],survive:survivors.length,actualFibre:survivors.every(x=>x.cols.flat().filter(x=>x>1).join()==='2,2,2,2,2,2')};
if(String(counts)!=='63,285'||survivors.length!==32||String([...names])!=='0,1,1,1,0,3,3,3'||!stat.actualFibre)throw Error(JSON.stringify(stat));console.log(JSON.stringify(stat));module.exports=survivors;
