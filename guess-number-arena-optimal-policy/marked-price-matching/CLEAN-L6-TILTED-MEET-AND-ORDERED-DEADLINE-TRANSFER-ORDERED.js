'use strict';
const B=5,N=40,W=[0,1,1,1,1,1],actions=[[0,2,1],[2,3,2]];
function solve(w,repeat,finite,s0=0){
 const G=t=>w.slice(t).reduce((a,b)=>a+b,0),M=new Map;
 function D(s,t,n){
  if(n===0)return 0;
  let key=[s,t,n].join();if(M.has(key))return M.get(key);let v=G(t);
  for(let i=0;i<2;i++){
   let [r,b,c]=actions[i],d=t+c+(repeat&&((s>>i)&1)),s1=s|1<<i;if(d>B)continue;
   if(!finite){v=Math.max(v,r*G(d)+b*D(s1,d,n));continue;}
   if(i===0){for(let j=1;j<n;j++)v=Math.max(v,D(s1,d,j)+D(s1,d,n-j));}
   else for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)
    v=Math.max(v,2*G(d)+D(s1,d,j)+D(s1,d,k-j-1)+D(s1,d,n-k-1));
  }M.set(key,v);return v;
 }return D(s0,0,N);
}
const got={joint:solve(W,true,true),abstract:solve(W,true,false),
 erased:solve(W,false,false),erasedFinite:solve(W,false,true),
 histories:[0,1,2,3].map(s=>solve(W,true,true,s)),
 marginal:W.slice(1).map((_,i)=>solve(W.map((_,j)=>+(j===i+1)),true,true))};
const expected={joint:30,abstract:30,erased:42,erasedFinite:42,histories:[30,23,20,15],marginal:[2,5,10,10,20]};
if(JSON.stringify(got)!==JSON.stringify(expected))throw Error(JSON.stringify(got));
console.log(JSON.stringify(got));