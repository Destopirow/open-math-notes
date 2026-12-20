'use strict';
const F=[1,1,2,6,24,120,720,5040,40320,362880],P=Array.from({length:1024},(_,m)=>m.toString(2).replaceAll('0','').length);
const digits=Array.from({length:1024},(_,m)=>Array.from({length:10},(_,i)=>i).filter(i=>m>>i&1));const H=[1,2,3,4,5],anon=[0,6,7,8,9];
function solve(r,j){
 let best=Infinity,win=null,cc=0,pruned=0;const b=10-r,repeats=7-r;
 for(let t=0;t<32;t++){
  let h=H.filter((_,i)=>t>>i&1),g=b-h.length;if(g<0||g>anon.length)continue;
  const B=h.concat(anon.slice(0,g)),Bmask=B.reduce((m,x)=>m|1<<x,0),D=1023^Bmask,A=digits[D].filter(x=>x!==1);
  function choose(P0,visit){if(P0.length===j){visit(P0);return}let v=false;for(let x of A)if(!P0.includes(x)){if(x<2||x>5){if(v)continue;v=true;}choose([...P0,x],visit);}}
  const possibilities=[];for(let x=0;x<1024;x++){let k=P[x],s=P[x&D];if(k>=2&&k<=5&&s>0&&!(x>>k&1))possibilities.push([x,s,F[k]*F[9-k]/F[s]]);}
  choose([],C=>{
   const Cm=C.reduce((m,x)=>m|1<<x,0),UU=D&~Cm,un=digits[UU];
   const edge=possibilities.filter(([x,s])=>s===1&&!(x&UU));
   const records=[];for(let R of digits[D].length===r?Array.from({length:1024},(_,z)=>z).filter(z=>!(z&~D)&&P[z]===repeats):[]){
    let t0=[],tb=Array.from({length:un.length},()=>[]);
    for(let [x,s,w]of possibilities)if((s===1||!(x&R))&&P[x&UU]<=1){
     let z=x&UU;if(!z)t0.push([x,w]);else tb[un.indexOf(31-Math.clz32(z))].push([x^z,w]);}
    records.push([R,t0,tb]);
   }
   function weights(a,l,next){if(a.length===j){tail(a,l);return;}for(let z=next;z<=l;z++)weights([...a,z],l-z,z+1);}
   function tail(c,l){
    const y=Array(10).fill(0),H=Array(16).fill(0);for(let z=0;z<j;z++){y[C[z]]=c[z];H[c[z]]=1;}
    function go(i,l0){if(i<B.length){for(let z=0;z<=l0;z++){y[B[i]]=z;go(i+1,l0-z);}return;}
     const low=Array(1024);
     function f(x){if(low[x]!==undefined)return low[x];let v=x&-x;return low[x]=v?f(x^v)+y[31-Math.clz32(v)]:0;}
     let s=0;for(let [x,_,w]of edge){if(H[f(x)])s+=w;}if(s>=best){pruned++;return;}
     for(let [R,t0,tb]of records){
      let z0=0;for(let [x,w]of t0)if(H[f(x)])z0+=w;
      if(z0>=best)continue;
      let dp=Array(l0+1).fill(0);
      for(let T of tb){let a=[];for(let j=0;j<=l0;j++){let v=0;for(let [x,w]of T)if(H[f(x)+j])v+=w;a.push(v);}
       dp=dp.map((v,k)=>Math.min(...a.slice(0,k+1).map((w,j)=>w+dp[k-j])));
      }
      cc++;let v=z0+dp[l0];if(v<best){best=v;win={B,C,c,y:[...y],R,z0,rest:dp[l0]};}
     }
    }go(0,l);
   }
   weights([],9,0);
  });
 }
 return {r,j,best,win,cc,pruned};
}
for(let [r,j]of [[5,3],[6,3],[6,4]])console.log(JSON.stringify(solve(r,j)));
