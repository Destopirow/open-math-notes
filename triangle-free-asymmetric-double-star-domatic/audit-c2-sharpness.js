'use strict';
function checks(r){
 const N=4*r;
 const adj=(a,b)=>(a<2*r)!==(b<2*r)&&(Math.floor(a/2)%r)!==(Math.floor(b/2)%r);
 const V=Array.from({length:N},(_,i)=>i), rows=[];
 const dom=(S,total)=>V.every(v=>(!total&&S.includes(v))||S.some(w=>adj(v,w)));
 function subsets(n,k,a=[],at=0){if(!k){rows.push(a);return;}for(let i=at;i+k<=n;i++)subsets(n,k-1,[...a,i],i+1);}
 for(let k=1;k<=3;k++)subsets(N,k);
 if(rows.some(S=>dom(S,false)))throw Error('short dominating set');
 const S=Array.from({length:r},(_,i)=>[2*i,2*((i+1)%r)+1,2*r+2*i,2*r+2*((i+1)%r)+1]);
 if(new Set(S.flat()).size!==N||S.some(x=>!dom(x,true)))throw Error('bad partition');
 return [r,rows.length,S.length];
}
console.log(JSON.stringify([2,3,4,5].map(checks)));
