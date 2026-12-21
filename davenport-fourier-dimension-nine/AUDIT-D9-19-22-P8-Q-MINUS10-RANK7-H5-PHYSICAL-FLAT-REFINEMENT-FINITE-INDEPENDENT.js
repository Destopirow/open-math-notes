"use strict";
// Independent bounded screen: node auditor.js. No author code/data executed.
function main(){
 const begin=Date.now(), mod=(x,m)=>((x%m)+m)%m, sum=a=>a.reduce((s,n)=>s+n,0);
 const par=v=>{let b=0;while(v){v&=v-1;b^=1;}return b;}, W=(a,x)=>a.reduce((s,n,y)=>s+(par(x&y)?-n:n),0);
 const ck=(test,what)=>{if(!test)throw Error(what);};
 function hist(n,d=4){
   if(d===1)return [[n]];
   const out=[]; for(let j=0;j<=n;j++)for(const p of hist(n-j,d-1))out.push([...p,j]); return out;
 }
 function delta(n,i,v){return Array.from({length:n},(_,j)=>i===j?v:0);}
 function conv(u,v){const n=u.length,ans=Array(n).fill(0);
   for(let i=0;i<n;i++)if(u[i])for(let j=0;j<n;j++)if(v[j])ans[i^j]+=u[i]*v[j];
   return ans;
 }
 const chars=Array.from({length:256},(_,i)=>i);
 const k=[1,2,4,8,16,32,64,31], inputK=k.reduce((s,x)=>s^x,0);
 const wt=chars.map(x=>k.reduce((s,y)=>s+par(x&y),0));
 const cost=Array.from({length:9},(_,w)=>Array.from({length:4},(_,q)=>{
   let best=Infinity;
   for(let p=-17;p<19;p+=4)for(let c=-6;c<=6;c+=2)if(mod(c-6+2*(q>>1),4)===0)
     for(let f=(q&1)*2;f<=16;f+=4)
     if((2*p+c)**2+f**2===85-12*w+3*p**2)best=Math.min(best,f*f);
   return best;
 }));
 const phase=[];
 for(const u of chars){let total=256, anti=0;
   for(let x=1;x<256;x++){const fBit=par(x&(inputK^u));const m=cost[wt[x]][2*par(x&u)+fBit];total+=m;if(fBit)anti+=m;}
   if(total<=4096&&anti<=2048) phase.push({u,total,anti});
 }
 const coarseRows=[];const cr=[0,0,0];
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)if((a^b)&2){
   const C=delta(4,a,4).map((v,i)=>v+(i===b?2:0)),F=[10,0,2,2];F[2|((a^b)&1)]+=2;
   const Cw=C.map((_,x)=>W(C,x)), Fw=F.map((_,x)=>W(F,x));
   const opt=[[]];for(let x=1;x<4;x++){let q=[];for(let p=-17;p<=15;p+=4)
     if((2*p+Cw[x])**2+Fw[x]**2===85-12*(x===2?0:2)+3*p**2)q.push(p);opt.push(q);}
   cr[0]+=opt[1].length*opt[2].length*opt[3].length;
   for(const P of hist(19)){
     const Pw=P.map((_,x)=>W(P,x));if(!opt[1].includes(Pw[1])||!opt[2].includes(Pw[2])||!opt[3].includes(Pw[3]))continue;
     cr[1]++;
     const h=Array.from({length:4},(_,i)=>(i===0?192:Fw[i]*(2*Pw[i]+Cw[i])));
     const K1=h.map((_,x)=>W(h,x)/12);
     if(!K1.every(v=>Number.isInteger(v)&&v>=0))continue;
     const PP=conv(P,P), PC=conv(P,C), CC=conv(C,C), FF=conv(F,F);
     const K0=PP.map((v,t)=>(v+4*PC[t]+CC[t]+FF[t]-256-(t===0?37:0))/6);
     ck(K0.join()==="6,2,0,0","coarse actual central required");
     cr[2]++;coarseRows.push({a,b,P,C,F,K0,K1});
   }
 }
 const setup=Date.now(), [A,B,D,J]=[5,2,8,4].map(n=>hist(n));
 const U=0x01010101, oct=(u,k)=>(u>>>(8*k))&255, unpack=u=>Array.from({length:4},(_,k)=>oct(u,k));
 const pack=v=>v.reduce((m,n,k)=>m+n*256**k,0);
 const [pA,pB,pD]=[A,B,D].map(a=>a.map(pack));
 const mul=(a,b)=>a.map(v=>b.map(w=>pack(conv(v,w))));
 const ad=mul(A,D), aj=mul(A,J), db=mul(D,B), bj=mul(B,J);
 const perm=(x,z)=>{let r=0;for(let t=0;t<4;t++)r+=oct(x,t^z)*256**t;return r;};
 const jShift=J.map(j=>Array.from({length:4},(_,z)=>pack(j.map((_,t)=>4*j[t^z]))));
 const stats=[A.length*B.length*D.length*B.length*J.length,0,0,0,0];
 const witnesses=[], histogram={}, firstBad={}; let otherCentralPositive=0,minOutside=4,maxOutside=0;
 for(let a=0;a<A.length;a++)for(let d=0;d<D.length;d++){
   const k3=ad[a][d];
   for(let j=0;j<J.length;j++){
    const k2=4*pA[a]+2*aj[a][j];
    for(let b=0;b<B.length;b++){
     const v2=k2+db[d][b], v3=k3+4*pB[b]+2*bj[b][j];
     for(let e=0;e<B.length;e++){
      // All used coefficients in this packed expression are <=108, so byte digits do not carry.
      const k2full=v2+2*db[d][e];
      if(k2full&U)continue;
      if(oct(k2full,0)>32||oct(k2full,1)>32||oct(k2full,2)>32||oct(k2full,3)>32)continue;
      const twiceX=32*U-k2full, Xword=twiceX/2;
      stats[1]++;
      // Required 4*(translate X) is the nonnegative remainder in the other true central box.
      const k3full=v3+bj[e][j]+8*pB[e];
      if(oct(k3full,0)>32||oct(k3full,1)>32||oct(k3full,2)>32||oct(k3full,3)>32)continue;
      const Xneed=32*U-k3full;
      for(let z=0;z<4;z++){
       if(4*perm(Xword,z)!==Xneed)continue;
       stats[2]++;
       const X=unpack(Xword); ck(sum(X)===10,"X mass");
       const M=B[b].map((q,i)=>2*q+B[e][i]);
       const G=unpack(pack(conv(X,M))+4*pD[d]+32*256**z+jShift[j][z]);
       const r=G.map(q=>(q-32)/3);
       if(!r.every(q=>q>=0&&q<=4&&Number.isInteger(q)))continue;
       ck(sum(r)===4,"actual exterior residual mass");stats[3]++;
       minOutside=Math.min(minOutside,Math.max(...r));maxOutside=Math.max(maxOutside,Math.max(...r));
       const p=[...A[a],...B[b],4,0,0,0,...D[d]];
       const c=[0,0,0,0,...B[e],...J[j],0,0,0,0];
       const f=[...X,0,0,0,0,2,0,0,0,...delta(4,z,4)];
       // The full 16 slots come from the physical P^2 + 4PC + C^2 + F^2 directly.
       const zpp=conv(p,p), zpc=conv(p,c), zcc=conv(c,c), zff=conv(f,f);
       const num=zpp.map((v,t)=>v+4*zpc[t]+zcc[t]+zff[t]-64-(t===0?37:0));
       ck(num.slice(8).every(n=>n===0),"central zero boxes, exact direct recomputation");
       const without=num.every((n,t)=>t===1||(n>=0&&n%6===0));
       if(without)otherCentralPositive++;
       const j0=num.findIndex(n=>n<0||n%6!==0);
       if(j0<0)stats[4]++;else firstBad[j0+":"+num[j0]]=(firstBad[j0+":"+num[j0]]||0)+1;
       histogram[num[1]]=(histogram[num[1]]||0)+1;
       witnesses.push({A:A[a],B:B[b],D:D[d],E:B[e],J:J[j],X,z,r,centralNumerators:num});
      }
     }
    }
   }
 }
 return {phase,nonzeroAnnihilator:chars.filter(i=>i&&wt[i]===0),sevenCharacters:chars.filter(i=>wt[i]===7),coarseCounts:cr,coarseRows,stats,coefficientNumeratorDenominator:6,histogram,firstBad,otherCentralPositive,minOutside,maxOutside,coarseMilliseconds:setup-begin,terminalMilliseconds:Date.now()-setup,witnesses};
}
if(typeof process!=="undefined"&&process.versions?.node)console.log(JSON.stringify(main(),null,2));
