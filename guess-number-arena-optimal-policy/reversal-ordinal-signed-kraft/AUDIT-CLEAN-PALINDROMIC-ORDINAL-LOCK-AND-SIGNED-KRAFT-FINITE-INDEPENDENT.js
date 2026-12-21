"use strict";
// Independent first-root certificate, not strategy search.
const ok=(b,s)=>{if(!b)throw Error(s);};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const digits="0123456789";
const fact=Array(11).fill(1);for(let i=1;i<=10;i++)fact[i]=i*fact[i-1];
const choose=(n,k)=>k<0||k>n?0:fact[n]/fact[k]/fact[n-k];
const D=[0,0,2,3,7,7,7,7,7,7],shapes=[];
const pop=x=>{let i=0;for(;x;x&=x-1)i++;return i;};
function allPartitions(h,visit){
  function go(i,B){
    if(i===h){visit(B);return;}
    for(const x of B){x.push(i);go(i+1,B);x.pop();}
    B.push([i]);go(i+1,B);B.pop();
  }
  go(0,[]);
}
for(let m=1;m<=9;m++){
  const h=(m+1)>>1;
  allPartitions(h,B=>{
    const a=Array(m);
    for(let r=0;r<B.length;r++)for(const p of B[r])a[p]=a[m-1-p]=r;
    shapes.push({q:a,n:B.length});
  });
}
ok(shapes.length===98,"Bell mirror count");
const halfWidthCounts=Array.from({length:9},(_,i)=>shapes.filter(x=>x.q.length===i+1).length);
const bestKraft=[];
for(const b of [9,10]){
  const T=Array(10);
  for(let k=2;k<=9;k++){
    const d=D[k],a=T[k]=new Int32Array(fact[k]/2+1);
    let pw=1,h=0;
    for(let p=1;p<a.length;p++){
      while(pw<p){pw*=d;h++;}
      a[p]=Math.max(a[p-1],(b-1-h)*p+Math.floor((pw-p)/(d-1)));
    }
  }
  bestKraft[b]=T;
}
function makePal(q,n){
  const R=[];
  for(let len=2;len<=q.length;len++)for(let i=0;i+len<=q.length;i++){
    const w=q.slice(i,i+len);
    // Repeated digits never form a true contiguous substring of a distinct-digit target.
    if(new Set(w).size===len)R.push({w,c:16**(len-2)});
  }
  const tails=new Int8Array(n);
  function r(P){
    let out=0;
    for(const {w,c} of R){
      const x=P[w[0]];
      if(x<0)continue;
      let j=1;while(j<w.length&&P[w[j]]===x+j)j++;
      if(j===w.length)out+=c;
    }
    return out;
  }
  function l(P){
    let z=0;
    for(const role of q){
      const v=P[role];
      if(v<0)continue;
      let j=0;while(j<z&&tails[j]<v)j++;
      tails[j]=v;if(j===z)z++;
    }
    return z;
  }
  return {r,l};
}
const arR=Array(10).fill(0),arL=Array(10).fill(0),whichR=Array(10).fill(null),whichL=Array(10).fill(null);
let collapsedTotal=0;
const maxs={R:{raw:0},L:{raw:0}},allAssignments={R:0,L:0};
function push(shape,mode,V){
  // Literal injective name assignments, not dynamic-programming digit maxima.
  const {q,n}=shape,sel=Array(n);let base=0;
  for(let k=2;k<=9;k++)base+=V[k][n];
  let max=-1,mx=null;
  function go(role,bits,val){
    if(role===n){allAssignments[mode]++;if(val>max){max=val;mx=sel.slice();}return;}
    for(let k=0;k<10;k++)if(!(bits>>k&1)){
      sel[role]=k;
      const adj=k<2?0:V[k][role]-V[k][n];
      go(role+1,bits|(1<<k),val+adj);
    }
  }
  go(0,0,base);
  if(max+6531840>maxs[mode].raw){
    maxs[mode]={raw:max+6531840,n,shape:q.join(""),assignment:mx,word:q.map(x=>mx[x]).join(""),
      layers:V.slice(2).map((w,j)=>{const a=mx.indexOf(j+2);return w[a<0?n:a];})};
  }
}
for(const shape of shapes){
  const {q,n}=shape,{r,l}=makePal(q,n), VR=Array(10),VL=Array(10);
  for(let k=2;k<=9;k++){
    const vpR=VR[k]=Array(n+1).fill(0), vpL=VL[k]=Array(n+1).fill(0);
    for(let mask=0;mask<(1<<n);mask++){
      const len=pop(mask), ng=k-len;
      if(ng<0||ng>10-n)continue;
      const list=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1);
      const H=new Map,J=new Map,P=new Int8Array(n).fill(-1);
      let c=0;
      function embeds(a,used){
        if(a===len){
          const x=r(P),y=l(P);
          H.set(x,(H.get(x)??0)+1);J.set(y,(J.get(y)??0)+1);c++;
          return;
        }
        const t=list[a];
        for(let i=0;i<k;i++)if(!(used>>i&1)){P[t]=i;embeds(a+1,used|(1<<i));P[t]=-1;}
      }
      embeds(0,0);collapsedTotal+=c;
      ok(c===fact[k]/fact[ng],"actual gap placement cardinality");
      if(H.size>arR[k]){arR[k]=H.size;whichR[k]={q:q.join(""),mask};}
      if(J.size>arL[k]){arL[k]=J.size;whichL[k]={q:q.join(""),mask};}
      let R=0,L=0;
      for(const v of H.values()){
        ok((v*fact[ng])%2===0,"R true reversal pairs");
        R+=bestKraft[9][k][v*fact[ng]/2]*fact[9-k];
      }
      for(const v of J.values()){
        ok((v*fact[ng])%2===0,"L true reversal pairs");
        L+=bestKraft[9][k][v*fact[ng]/2]*fact[9-k];
      }
      for(let d=0;d<=n;d++){
        if(d<n&&(mask>>d&1))continue;
        const mult=choose(10-n-(d===n?1:0),ng);
        vpR[d]+=R*mult;vpL[d]+=L*mult;
      }
    }
  }
  push(shape,"R",VR);push(shape,"L",VL);
}
function forY(b){
  const byK=[];
  for(let k=2;k<=9;k++)byK.push(choose(9,k)*fact[9-k]*bestKraft[b][k][fact[k]/2]);
  return {raw:6531840+byK.reduce((x,y)=>x+y,0),byK};
}
const Y=forY(9),coarse=forY(10);
ok(same(arR.slice(2),[1,3,7,7,7,7,7,7]),"R max in pattern superset");
ok(same(arL.slice(2),[1,2,2,3,3,3,3,3]),"L max in pattern superset");
ok(same([Y.raw,maxs.L.raw,maxs.R.raw],[13892569,14187170,14318507]),"exact broad named-root maxima");
ok(coarse.raw===15344089,"coarse relaxation");
console.log(JSON.stringify({shapes:shapes.length,halfWidthCounts,collapsedTotal,nameInjections:allAssignments,
 arity:{R:arR.slice(2),L:arL.slice(2),whichR:whichR.slice(2),whichL:whichL.slice(2)},maxs,Y,coarse},null,2));
