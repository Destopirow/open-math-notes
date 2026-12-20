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

function pairwise(t,m){let out=[];for(let a=1;a<8;a+=2){if(a===1){const next=[];for(let j=0;j<=m;j++)next.push([t,m-t,j,m-j]);out=next;}else if(a>3){out=out.flatMap(v=>Array.from({length:m+1},(_,x)=>[...v,x,m-x]));}}return out;}
const V=[0,1,2].flatMap(a=>pairwise(a,2)),M=[[],[]];for(let r of [0,1]){M[r]=V.map(v=>[r,4-r,...v.slice(2)]).filter((v,i,a)=>a.findIndex(x=>String(x)===String(v))===i);}
const W=V.map(x=>ft(x));const result=[];
for(let r of [0,1]){
 let viable=[];for(let a of M[r]){
  const p=ft(a);if([2,4,6].some(i=>p[i]!==2)||[1,3,5,7].some(i=>p[i]>0||p[i]<-8))continue;
  for(let k=r?6:0;k<=11;k++){const R=[1,3,5,7].map(i=>row(p[i],2*k-12));if(R.some(x=>!x.length))continue;
   const maps=R.map(r=>new Map(r.map(x=>[x.slice(0,3).join(),x.slice(3)])));const h=[1,3,5,7],A=W.filter(f=>f.every((x,j)=>j===0||!(j&1)||R[h.indexOf(j)].some(v=>v[0]===x)));
   let n=0;for(let u of A)for(let v of A)for(let w of A){const K=h.map((j,i)=>maps[i].get([u[j],v[j],w[j]].join()));if(K.some(x=>!x))continue;
   if([0,1,2].every(j=>ft([8,K[0][j],0,K[1][j],0,K[2][j],0,K[3][j]]).every(x=>x>=0&&x%8===0)))n++;}
   if(n)viable.push({a,k,n});
  }
 }
 result.push(viable);
}
console.log(JSON.stringify(result));
if(result[0].length!==1||result[0][0].k!==0||result[0][0].n!==64||result[1].length)throw Error('line result');
