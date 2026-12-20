
'use strict';
function weave(k){let V=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let p=2,t='';for(let d=0;d<k;d++)t+=d===i?'0':d===j?'1':String(p++);V.push(t);}return V;}
function frontier(k,m){
 let W=weave(k),n=W.length,C=[],best=Array.from({length:9},()=>({z:-1})),count=0,labels=0,sing=0,lex=null;
 const poss=Array.from({length:k},(_,i)=>['9',...new Set(W.map(t=>t[i]))]);
 function track(l,r){
  const A=new Map(),cnt=Array(n).fill(0);
  function go(p,q){
   if(p===r){
    const R=Array(k+1).fill(-1);let j=0,V=cnt.map(c=>{if(R[c]<0)R[c]=j++;return R[c];});
    const key=V.join('');if(!A.has(key))A.set(key,{q,V});return;
   }
   for(let d of poss[p]){
    for(let i=0;i<n;i++)if(W[i][p]===d)cnt[i]++;
    go(p+1,q+d);
    for(let i=0;i<n;i++)if(W[i][p]===d)cnt[i]--;
   }
  }
  go(l,'');return [...A.values()];
 }
 const len=Math.min(k,m),old=new Map;
 function get(i,j){let s=i+':'+j;if(!old.has(s))old.set(s,track(i,j));return old.get(s);}
 const H=new Int16Array(100),M=new Int16Array(n+1);
 for(let c=1;c<m;c++){
   const l=Math.min(c,len),A=get(0,l),B=get(l,len);
   C.push([c,A.length,B.length]);
   for(let x of A)for(let y of B){
    count++;
    H.fill(0);M.fill(0);let q=null;
    for(let i=0;i<n;i++)H[10*x.V[i]+y.V[i]]++;
    let z=0;for(let t of H)if(t){z++;M[t]++;}
    if(z>labels){labels=z;lex=[x.q+y.q+'9'.repeat(m-len),c];}
    if(M[1]>sing)sing=M[1];
    let S=0,v=0;
    for(let b=1;b<9;b++){
      S+=M[b]??0;v+=S;
      if(v>best[b].z){q??=x.q+y.q+'9'.repeat(m-len);best[b]={z:v,q,c,M:[...M]};}
    }
   }
 }
 return {k,m,n,C,count,labels,sing,lex,best:best.slice(1).map(x=>[x.z,x.q,x.c])};
}
for(let k of [4,5,6,7,8,9])console.log(JSON.stringify(frontier(k,k)));
