'use strict';
const F=[1,1,2,6,24,120,720,5040,40320,362880];
const G=[1,2,3,4,5],plain=[0,6,7,8,9];
function pc(n){return n.toString(2).replaceAll('0','').length}
const S={};for(let b=1;b<=7;b++)for(let j of [3,4]){
 let best=Infinity,win=null,count=0;
 for(let M=0;M<32;M++){let T=G.filter((_,i)=>M>>i&1),a=b-T.length;if(a<0||a>plain.length)continue;
  const B=T.concat(plain.slice(0,a)),A=[...Array(10).keys()].filter(x=>x!==1&&!B.includes(x)),Bset=new Set(B);
  function chosen(P,f){if(P.length===j){f(P);return}let seen0=false;for(let x of A)if(!P.includes(x)){if(x<2||x>5){if(seen0)continue;seen0=true;}chosen([...P,x],f);}}
  const BM=[];for(let z=1;z<1<<b;z++){let k=1+pc(z);if(k<=5&&(!Bset.has(k)||(z>>B.indexOf(k)&1)===0))BM.push([z,k,F[k]*F[9-k]]);}
  function weights(v,l,next,f){if(v.length===j){f(v,l);return}for(let h=next;h<=l;h++)weights([...v,h],l-h,h+1,f);}
  weights([],9,0,(v,left)=>chosen([],A0=>{
    const f0=Array(10).fill(false);for(let z of v)f0[z]=true;
    let u=Array(b).fill(0);
    function go(i,l){if(i===b){count++;let E=0;
      for(let [m,k,w] of BM){let s=0;for(let z=m;z;z&=z-1)s+=u[31-Math.clz32(z&-z)];for(let q=0;q<j;q++)if(A0[q]!==k&&f0[v[q]+s])E+=w;}
      if(E<best){best=E;win={B,A0,v,u:[...u]};}return;
    }for(let z=0;z<=l;z++){u[i]=z;go(i+1,l-z);}}
    go(0,left);
  }));
 }
 if(Number.isFinite(best))S[(10-b)+':'+j]={best,win,count};
}
const caps={};for(let r=1;r<=9;r++){let g=11*322560;for(let j=0;j<=Math.min(r,4);j++){let z=S[r+':'+j];if(j>=3&&!z)continue;
g=Math.max(g,11*(362880+40320*(j+Math.min(3,10-r)))-4*(z?.best||0));}caps[r]=g;}
console.log(JSON.stringify({S,caps}));
