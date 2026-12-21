"use strict";
const I=n=>Array.from({length:n},(_,i)=>i);
const sum=a=>a.reduce((s,v)=>s+v,0);
function pop(x){let w=0;for(;x;x&=x-1)w++;return w;}
function rank(A){const s=new Set([0]);for(const x of A)for(const y of [...s])s.add(x^y);return Math.log2(s.size);}
function aff(A){return A.length?rank(A.map(x=>x^A[0])):-1;}
function comb(A,n,f){
 const W=[];
 function go(i){if(W.length===n){f(W);return;}for(let j=i;j<=A.length-(n-W.length);j++){W.push(A[j]);go(j+1);W.pop();}}
 go(0);
}
function cost(load,parity){
 const start=Math.max(0,Math.ceil((load-2)/3));
 return start+((start^parity)&1);
}
function localFibre(){
 const list=[], hist={}, exceptional=[];
 for(let f=0;f<=4;f++)for(let g=0;g<=4;g++){
  const p=cost(f+2*g,f%2),q=cost(g+2*f,g%2);
  if(p+q<f+g)throw Error("actual pair underestimate");
  hist[p+q-f-g]=(hist[p+q-f-g]??0)+1;
  const toggleF=cost(f+2*g+1,(f+1)%2),toggleG=cost(g+2*f+1,(g+1)%2);
  if(Math.min(toggleF-p,toggleG-q)<-1)throw Error("single actual toggle cheaper than one");
  if(toggleF-p===-1||toggleG-q===-1)exceptional.push([f,g,toggleF-p,toggleG-q]);
  list.push({f,g,p,q,slack:p+q-f-g,afterF:toggleF,afterG:toggleG});
 }
 // Independent literal verification of the F contribution: on F2^3, L={0,1,2,3}, choose the unequal quotient label q=4.
 const cube=I(8), A=[0,1,2,3], X=[4,5,6,7];
 let masks=0, compared=0;
 for(let m=0;m<256;m++){
  const S=cube.filter(i=>m>>i&1);masks++;
  const ordinary=t=>sum(S.map(f=>Number(A.includes(t^f)))), pair=t=>sum(S.map(f=>Number(X.includes(t^f))));
  for(const t of cube){
   compared++;
   if(ordinary(t)!==S.filter(f=>(f>>2)===(t>>2)).length||
      pair(t)!==S.filter(f=>(f>>2)!==(t>>2)).length)throw Error("bad true complete-fibre occupancy");
  }
 }
 // Where C, T_b A4 and X*C are absent, maintain pointwise F support 0/1, not a free density.
 let physicalHoleStates=0, holePass=0, maxHole=0;
 for(let bs=0;bs<16;bs++)if(pop(bs)<=3)for(let fs=0;fs<16;fs++)if((bs&fs)===0){
  physicalHoleStates++;const count=2*pop(bs)+pop(fs);
  if(count>=8)holePass++;maxHole=Math.max(maxHole,count);
 }
 return {list,hist,exceptional,masks,compared,physicalHoleStates,holePass,maxHole,physicalF13Klower:4*13-1};
}
function neighbours(d,m){
 const V=I(1<<d), sides=[V.filter(i=>pop(i)%2===0),V.filter(i=>pop(i)%2===1)];
 const outcomes=[];
 for(let p=0;p<2;p++){
  const E=sides[p], O=sides[p^1], rows=[];
  for(let n=1;n<=m;n++){
   let c=0,min=Infinity,witness=[],nWitness=null,by={};
   comb(E,n,S=>{
    c++;
    // Explicit Hamming graph, from fixed chosen vertices to actual opposite labels.
    const N=O.filter(v=>S.some(x=>pop(x^v)===1)), k=N.length;
    by[k]=(by[k]??0)+1;
    if(k<min){min=k;witness=S.slice();nWitness=N;}
   });
   rows.push({n,choices:c,min,mixedMaxUpper:n+O.length-min,witness,nWitness,by});
  }
  outcomes.push(rows);
 }
 return {d,outcomes};
}
function cubeMax(d){
 const size=1<<d, V=I(size), edges=[];
 for(const a of V)for(const b of V)if(a<b&&pop(a^b)===1)edges.push([a,b]);
 const counts={}, maxSets=[], maxInd={v:0};
 for(let mask=0;mask<(1<<size);mask++){
  if(edges.some(([a,b])=>(mask>>a&1)&&(mask>>b&1)))continue;
  const n=pop(mask);counts[n]=(counts[n]??0)+1;
  if(n>maxInd.v){maxInd.v=n;maxSets.splice(0);}
  if(n===maxInd.v)maxSets.push(V.filter(x=>mask>>x&1));
 }
 return {d,counts,max:maxInd.v,maxSets};
}
function shiftControl(){
 const C=[0,4,8,13,14,16,19,21,22,24,27,29,30], W=I(32), masks=I(32).map(q=>C.map(x=>x^q));
 const D=W.filter(q=>masks[q].every(x=>!C.includes(x)));
 const filled=W.filter(v=>D.some(q=>masks[q].includes(v)));
 const uncovered=W.filter(v=>!C.includes(v)&&!filled.includes(v));
 const basis=[];
 for(const q of D)if(rank(basis.concat(q))>basis.length)basis.push(q);
 const O=I(1<<basis.length).map(k=>basis.reduce((u,v,i)=>u^((k>>i&1)?v:0),0));
 const cosets=[], used=new Set();
 for(const x of W)if(!used.has(x)){
  const P=O.map(z=>z^x);for(const q of P)used.add(q);
  const c=P.filter(q=>C.includes(q));cosets.push({x,c,parity:[0,1].map(p=>P.filter((v,i)=>pop(i)%2===p))});
 }
 const full=cosets.filter(o=>o.c.length===O.length/2);
 const always=filled.filter(t=>D.every(q=>C.includes(t^q)));
 return {C,CaffineRank:aff(C),D,rank:rank(D),basis,holes:uncovered,full,always};
}
const t=Date.now(), local=localFibre(), N4=neighbours(4,4), N5=neighbours(5,6),
 max3=cubeMax(3),max4=cubeMax(4),control=shiftControl();
if(local.holePass||local.maxHole!==7||local.physicalF13Klower!==51||
 N4.outcomes.some(L=>L.map(q=>q.min).join()!=="4,6,7,7")||
 N5.outcomes.some(L=>L.map(q=>q.min).join()!=="5,8,10,11,11,13")||
 max3.max!==4||max4.max!==8||max3.maxSets.length!==2||max4.maxSets.length!==2||
 control.holes.length!==0||control.CaffineRank!==5||!control.always.length)throw Error("certificate");
const result={local,N4,N5,max3,max4,control,elapsedMs:Date.now()-t};
if(typeof module!=="undefined"&&module.exports)process.stdout.write(JSON.stringify(result)+"\n");
return result;