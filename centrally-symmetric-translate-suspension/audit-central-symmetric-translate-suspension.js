'use strict';
// Finite diagnostic from the exact support/interface geometry, using doubled coordinates.
const centers=[[3,0],[0,3],[-3,0],[0,-3]],r=2;
const ids=(n)=>Array.from({length:n},(_,i)=>i);
const ck=(p,m)=>{if(!p)throw Error(m);};
function boxesMeet(indices){return [0,1].every(d=>
  Math.max(...indices.map(i=>centers[i][d]-r))<=Math.min(...indices.map(i=>centers[i][d]+r)));}
function nerve(n,ok){
 const F=[];
 for(let b=1;b<(1<<n);b++){
   const ix=ids(n).filter(i=>b&(1<<i));
   if(ok(ix)) (F[ix.length-1]??(F[ix.length-1]=[])).push(b);
 }
 return F;
}
function rank2(cols){
 const piv=new Map();
 for(let x of cols){
   while(x){
     const lowest=x&(-x);
     if(piv.has(lowest))x^=piv.get(lowest);
     else {piv.set(lowest,x);break;}
   }
 }
 return piv.size;
}
function betti(F){
 const R=[0];
 for(let k=1;k<F.length;k++){
   const index=new Map(F[k-1].map((b,i)=>[b,BigInt(i)]));
   R[k]=rank2(F[k].map(b=>{
      let col=0n;
      for(let v=b;v;v&=v-1){const row=b^(v&(-v));ck(index.has(row),'downward closure');col|=1n<<index.get(row);}
      return col;
   }));
 }
 return F.map((s,k)=>s.length-(R[k]??0)-(R[k+1]??0));
}
const U=nerve(4,boxesMeet);
const X=nerve(8,ids=>{
 const up=ids.some(i=>i<4),down=ids.some(i=>i>=4);
 return !(up&&down)||boxesMeet(ids.map(i=>i%4));
});
const bu=betti(U),bx=betti(X);
ck(JSON.stringify(bu)==='[1,1]','base circle');
ck(JSON.stringify(bx)==='[1,0,1,0]','lifted sphere');
console.log(JSON.stringify({baseFaces:U.map(t=>t.length),liftedFaces:X.map(t=>t.length),baseBetti:bu,liftedBetti:bx}));
// Separately replay the dimension-three input's COMBINATORIAL nerve (ACDG Lemma 6).
// This does not check its upstream geometric intersection proof.
function acdg(m){
 const bits=ids(3*m),max=[(1<<(2*m))-1,((1<<(2*m))-1)<<m];
 for(let i=0;i<m;i++)for(let k=0;k<m;k++){
   if(k+1<m)max.push((1<<i)|(1<<(2*m+k))|(1<<(2*m+k+1)));
   for(let j=0;j<m;j++)max.push((1<<i)|(1<<(m+j))|(1<<(2*m+k)));
 }
 const F=nerve(bits.length,keys=>{const b=keys.reduce((a,i)=>a|(1<<i),0);return max.some(c=>(b&c)===b);});
 const h=betti(F);ck((h[2]??0)===m*m*m-m,'ACDG input β2');
 return {m,faces:F.map(t=>t.length),beta2:h[2]??0};
}
console.log(JSON.stringify([1,2,3,4,5].map(acdg)));
