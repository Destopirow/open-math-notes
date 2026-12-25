'use strict'
const fs=require('fs'),J=require('./results.json'),I=require('./sym-input.json'),law=require('../r7/independent-screen.json').counts;
const assert=(b,s)=>{if(!b)throw Error(s)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),cnt=n=>{let k=0;while(n){n&=n-1;k++}return k},pop=Array.from({length:1024},(_,i)=>cnt(i)),F=[1];for(let i=1;i<=9;i++)F.push(i*F.at(-1));let sum=[0,0,0,0,0],histN=0,checks=0,nonex=0,nonexC=0,pts=0;
function stab(C,G,literal){
 let g=G.length,id=G.findIndex(t=>t[0]==='0123456789'&&!t[1]),all=(1<<g)-1,unit=1<<id,P=G.map(t=>[...t[0]].map(Number)),E=Array.from({length:100},(_,i)=>C.map(t=>t.includes(String(i).padStart(2,'0'))?'1':'0').join('')),V=Array.from({length:10},(_,d)=>P.reduce((m,p,i)=>m|(p[d]===d?1<<i:0),0)),A=Array.from({length:10},(_,d)=>Array.from({length:10},(_,e)=>P.reduce((m,p,i)=>m|(E[10*d+e]===E[10*p[d]+p[e]]?1<<i:0),0)));
 // Direct intersection states, not subgroup-lattice inversion; identity-only states cannot grow.
 let D=new Map();for(let d=0;d<10;d++){let h=literal?V[d]:all;if(h!==unit)D.set((h<<14)|((1<<d)<<4)|d,1)}
 for(let k=1;k<9;k++){let N=new Map;for(let [x,v] of D){let h=x>>>14,m=(x>>>4)&1023,a=x&15;for(let d=0;d<10;d++){let hh=h&(literal?V[d]:A[a][d]);if(hh===unit)continue;let y=(hh<<14)|((m|1<<d)<<4)|d;N.set(y,(N.get(y)||0)+v)}}D=N;}
 let by=new Map,sp=new Float64Array(1024);for(let [x,v] of D){let h=x>>>14,m=(x>>>4)&1023;by.set(h,(by.get(h)||0)+v);sp[m]+=v;}return [by,sp];
}
for(let i=0;i<I.length;i++){let [k,G,refs]=I[i],C=k.split(','),n=C.length,expected=J.census[i][1],g=G.length,[sem,S]=stab(C,G,false),[lit,L]=stab(C,G,true);
 const hist=new Map(expected.hist.map(([h,o,n,l])=>[h,[o,n,l]]));for(let h of [...new Set([...sem.keys(),...lit.keys(),...hist.keys()])]){let row=hist.get(h);assert(row&&eq(row,[cnt(h),sem.get(h)||0,lit.get(h)||0]),'exact subgroup '+i+' '+h);}histN+=hist.size;let burn=G.reduce((s,[p])=>s+[...p].filter((d,j)=>+d===j).length**9,0)/g;
 let totalS=S.reduce((a,b)=>a+b,0),totalL=L.reduce((a,b)=>a+b,0);assert(eq([burn,totalS,totalL],[expected.burn,expected.sem,expected.literal]),'census '+i);
 let bound=[];for(let m=1;m<1023;m++){if(!S[m])continue;let B=new Map;for(let t of C){let V=[];for(let j=1;j<t.length;j++)if((m>>+t[j-1]&1)&&(m>>+t[j]&1))V.push(t.slice(j-1,j+1));let k=V.sort().join(',');B.set(k,(B.get(k)||0)+1)}let sing=[...B.values()].filter(v=>v===1).length;bound.push([pop[m],B.size,sing,S[m]]);}
 for(let b of new Set(refs.map(r=>r[1]))){let extra=0,inj=0;for(let [sz,k,sing,p]of bound){let excluded=0;for(let j=1;j<=30;j++){let upper=j>=k?sing:Math.max(Math.min(j-1,sing),2*j-n);if(upper<=b)excluded+=law[sz][j]*F[sz];}extra+=Math.max(0,p-excluded);if(sz===9&&!excluded)inj+=p;checks++;}assert(eq([extra,inj],expected.vals[b]),'screen '+i+' '+b);for(let [_,floor,m]of refs)if(floor===b)[burn,totalS,totalL,extra,inj].forEach((x,j)=>sum[j]+=x*m);}
 let P=J.classes[i][1].points;pts+=P.length;let h=0;for(let j=0;j<P.length;j++){let [x,y]=P[j],lo=0,hi=Infinity;for(let [u,v]of P){if(u<x)lo=Math.max(lo,(v-y)/(x-u));if(u>x)hi=Math.min(hi,(y-v)/(u-x));}if(lo>hi)h++;}nonex+=h;nonexC+=h>0?1:0;if(i%25===0)console.error(i);
}
assert(eq(sum,J.stableSum)&&histN===571&&pts===1240&&nonex===145&&nonexC===98,'aggregate '+JSON.stringify([sum,histN,pts,nonex,nonexC]));let out={sum,histN,checks,pts,nonex,nonexC};fs.writeFileSync('independent-stabilizer.json',JSON.stringify(out,null,2));console.log(out);
