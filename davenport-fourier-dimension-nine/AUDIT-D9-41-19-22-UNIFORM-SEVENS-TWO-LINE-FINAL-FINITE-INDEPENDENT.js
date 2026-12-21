'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function bits(n){let z=0;for(;n;n&=n-1)z++;return z;}
const V=Array.from({length:8},(_,i)=>i), nonzero=V.slice(1);
function chi(h,x){return bits(h&x)%2?-1:1;}
function W(a){return V.map(h=>a.reduce((s,v,t)=>s+v*chi(h,t),0));}
function cnv(A,B){
 const z=V.map(()=>0);for(const x of V)if(A[x])for(const y of V)z[x^y]+=A[x]*B[y];return z;
}
function xor(a){return a.reduce((s,v,i)=>v%2?s^i:s,0);}
function translate(A,w){return V.map(t=>A[t^w]);}
function vector(m,emit,tmp=[],i=0){
 if(i===7){emit(tmp.concat(m));return;}
 for(let n=0;n<=m;n++)vector(m-n,emit,tmp.concat(n),i+1);
}
function perms(a,emit,acc=[]){
 if(!a.length){emit(acc);return;}
 for(let i=0;i<a.length;i++)perms(a.slice(0,i).concat(a.slice(i+1)),emit,acc.concat(a[i]));
}
const bases={A:[-7,5,1,1],B:[-7,-3,-3,-3],C:[1,5,5,5]},type={};
for(const [k,u] of Object.entries(bases)){
 const M=new Map();perms(u,w=>M.set(w.join(','),w));type[k]=[...M.values()];
}
check(Object.values(type).map(x=>x.length).join(',')==='12,4,4','complete normalized magnitude permutations');
const pair=(a,b)=>a+','+b;
function spectra(z){
 const m=V.map(h=>!h?null:[...type.B,...(chi(h,z)>0?type.C:type.A)]);
 const maps=m.map(R=>{
  if(!R)return null;
  let T=new Map;
  for(const [a,b,c,d] of R){
    const k=pair(b,c);if(!T.has(k))T.set(k,new Map());
    const F=T.get(k);check(!F.has(d)||F.get(d)===a,'unique actual normalized P coefficient');F.set(d,a);
  }
  return T;
 });
 const allowable=m.map(R=>R?new Set(R.map(a=>a[1])):null);
 let arbitrary=0,xor0=0,pool=[];
 vector(7,r=>{
   arbitrary++;if(xor(r)!==0)return;xor0++;
   const s=W(r).map(x=>-x);
   if(nonzero.every(i=>allowable[i].has(s[i])))pool.push({r,s});
 });
 check(arbitrary===3432,'all integer mass-seven exterior distributions');
 return {m,maps,pool,arbitrary,xor0};
}
function exhaustive(z){
 const {m,maps,pool,arbitrary,xor0}=spectra(z), L=pool.length;
 const bitsA=pool.map((_,i)=>1n<<BigInt(i)),rbit=new Map(bitsA.map((t,i)=>[t,i])),FULL=(1n<<BigInt(L))-1n;
 const rs=V.map(()=>new Map);
 for(let i=0;i<L;i++)for(const h of nonzero){const a=pool[i].s[h];rs[h].set(a,(rs[h].get(a)||0n)|bitsA[i]);}
 const mask=maps.map((M,h)=>{
   if(!h)return null;
   const T=new Map;
   for(const [k,F] of M){let b=0n;for(const x of F.keys())b|=rs[h].get(x)||0n;T.set(k,b);}
   return T;
 });
 let joined=0,inverse=0,trials=0,passed=0,frac=0,neg=0,qualified=0,byW={},roles={},witnesses=[];
 const choices=z?[0,1,2]:[0,1];
 for(let i=0;i<L;i++)for(let j=z?i:0;j<L;j++){
   const B=pool[i],C=pool[j];
   let D=FULL;
   const slots=nonzero.map(h=>pair(B.s[h],C.s[h]));
   for(const h of nonzero){
     D&=mask[h].get(slots[h-1])||0n;
     if(!D)break;
   }
   for(let v=D;v;v&=v-1n){
    const Q3=pool[rbit.get(v&-v)];joined++;
    const Â=[21,...nonzero.map(h=>maps[h].get(slots[h-1]).get(Q3.s[h]))];
    check(Â.every(x=>Number.isInteger(x)),'same common seven actual dual slots');
    const numerator=W(Â);
    if(numerator.some(x=>x<0||x%8!==0))continue;
    const A=numerator.map(x=>x/8);inverse++;
    check(A.reduce((n,x)=>n+x,0)===21&&xor(A)===0,'true augmented P mass/XOR inverse');
    for(const w of choices){
      if(A[w]<2)continue;
      trials++;
      const stat=byW[w]??=[0,0];stat[0]++;
      const P=translate(A,w);P[0]-=2;
      const Q=[B.r,C.r,translate(Q3.r,w^z)];
      check(P.every(x=>x>=0)&&P.reduce((s,x)=>s+x,0)===19&&xor(P)===w,'actual centered singleton subtraction');
      check(Q.every((r,i)=>r.reduce((n,x)=>n+x,0)===7&&xor(r)===(i===2?(w^z):0)),'one actual shared role shift');
      const p2=cnv(P,P),qq=Q.map(q=>cnv(q,q));
      check(V.every(t=>p2[t]+4*P[t]+qq.reduce((s,u)=>s+u[t],0)===64+72*Number(!t)),'actual projected common central equation');
      const F=P.map((a,t)=>2*a+Number(!t)),K=[];
      let wrong=false,low=false;
      for(let i=0;i<3;i++){
       const L=cnv(F,Q[i]),J=cnv(Q[(i+1)%3],Q[(i+2)%3]);
       const M=V.map(t=>L[t]+J[t]-32);
       if(M.some(t=>t%3))wrong=true;if(M.some(t=>t<0))low=true;
       K.push(M.map(x=>x/3));
      }
      if(wrong)frac++;if(low)neg++;if(wrong||low)continue;
      passed++;stat[1]++;
      check(K.every(r=>r.reduce((a,b)=>a+b,0)===22),'three actual nonnegative physical defect marginals');
      let credits=[];
      for(let i=0;i<3;i++)for(let t=0;t<8;t++)if(K[i][t]===0&&Q[i][t]===1){
       const j=(i+1)%3,k=(i+2)%3;
       const pieces=V.filter(x=>Q[j][x]&&Q[k][t^x]).map(x=>[x,t^x,Q[j][x],Q[k][t^x]]);
       const kind=pieces.map(p=>p.slice(2).sort((a,b)=>a-b).join(',')).sort().join(';');
       if(kind==='1,1;4,5')credits.push({i,t,j,k,pieces});
      }
      if(credits.length)qualified++;
      roles[credits.length]=(roles[credits.length]||0)+1;
      witnesses.push({w,P,Q,K,credits});
    }
   }
 }
 return {z,arbitrary,xor0,pool:L,joined,inverse,trials,passed,frac,neg,qualified,byW,roles,witnesses};
}
const inside=exhaustive(0),outside=exhaustive(1);
check(inside.inverse===1050&&inside.trials===1950&&inside.passed===144&&inside.qualified===144,'complete z=0 and actual terminal profiles');
check(outside.pool===429&&outside.inverse===562&&outside.trials===996&&outside.passed===0,'complete z!=0 legal signed spectral pool and exact exterior tests');
let masks=0,parities={};
for(let M=0;M<1<<16;M++)if(bits(M)===5){
 masks++;
 for(let g=0;g<16;g++){
  let N=0;for(let i=0;i<16;i++)if(M>>i&1)N|=1<<(i^g);
  const c=bits(M^N);parities[c]=(parities[c]||0)+1;
  check(c!==4&&(!g?c===0:c%4===2),'same-set translate difference odd-pair obstruction');
 }
}
check(masks===4368,'all physical five point local masks in a W box');
console.log(JSON.stringify({tupleTypes:Object.fromEntries(Object.entries(type).map(([k,a])=>[k,a.length])),inside,outside,parity:{masks,tests:16*masks,parities}}));
