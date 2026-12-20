'use strict';
// Exact independent 13/28 (P true rank 6, omega=0, Q_0 triple) certificate.
// Run: node AUDIT-D9-41-13-28-RANK6-ZERO-XOR-THREE-CENTRAL-INDEPENDENT.js
function sign(a,b){let w=a&b,s=1;while(w){w&=w-1;s=-s;}return s;}
function walsh(v){return v.map((_,i)=>v.reduce((a,t,x)=>a+sign(i,x)*t,0));}
function admissible(x,m){return Number.isInteger(x)&&Math.abs(x)<=m&&(x-m)%2===0;}
function assert(ok,msg){if(!ok)throw Error(msg);}
const U=Array.from({length:8},(_,i)=>i), M=28, P=13;
const mass=(P*M-202)/3;
const srows=[];
for(let q=-M;q<=M;q+=4){
 const k=(P*P+4*P*q+q*q-37)/6;
 if(admissible(k,mass))srows.push([q,k]);
}
assert(JSON.stringify(srows)==='[[-4,-10],[0,22]]','true omega+ character list');
let named=0,center={1:0,2:0,3:0};const centerThree=[];
for(let mask=0;mask<128;mask++){
 const qh=[M],kh=[mass];for(let z=1;z<8;z++){const [q,k]=srows[(mask>>(z-1))&1];qh.push(q);kh.push(k);}
 const q=walsh(qh).map(w=>w/8),k=walsh(kh).map(w=>w/8);
 if(![...q,...k].every(x=>Number.isInteger(x)&&x>=0))continue;
 const omega=q.reduce((d,w,x)=>w%2?d^x:d,0);
 if(omega!==0)continue;
 named++;center[q[0]]=(center[q[0]]||0)+1;
 if(q[0]===3)centerThree.push({q,k,qh,kh,distinguished:qh.lastIndexOf(-4)});
}
assert(named===56&&center[1]===21&&center[2]===28&&center[3]===7,'positive common projected pairs');
assert(new Set(centerThree.map(r=>r.distinguished)).size===7,'one orbit: all nonzero distinguished functionals');
const {q,k}=centerThree.find(r=>r.distinguished===1);
const c=new Array(8), eq=new Array(8);
const pvalues=Array.from({length:14},(_,i)=>2*i-13);
let tested=0,ambientOK=0,inverseIntegerOK=0,boxOK=0,max=0;
const hist={},peaks=[];
const grouped=(p,c,h)=>{
 const a=c[0], e=p*p+4*p*a+a*a+c.slice(1).reduce((s,x)=>s+x*x,0);
 if(e!==37+6*h[0])return false;
 for(let v=1;v<8;v++){
   let f=(2*p+a)*c[v];
   for(let i=1;i<8;i++){const j=i^v;if(i<j)f+=c[i]*c[j];}
   if(f!==3*h[v])return false;
 }
 return true;
};
function rowsFrom(i){
 if(i<8){
   for(let x=-q[i];x<=q[i];x+=2){if(i===0&&x===-3)continue;c[i]=x;rowsFrom(i+1);}
   return;
 }
 const cq=walsh(c);
 for(const p of pvalues){
   tested++;let pass=true;
   for(let z=0;z<8;z++){
     const x=cq[z],y=(p*p+4*p*x+x*x-37)/6;eq[z]=y;
     if(!admissible(y,mass)){pass=false;break;}
   }
   if(!pass)continue;
   ambientOK++;
   const h=walsh(eq).map(t=>t/8);
   if(!h.every(Number.isInteger))continue;
   inverseIntegerOK++;
   if(!h.every((x,j)=>admissible(x,k[j])))continue;
   assert(grouped(p,c,h),'grouped same-character equation');
   boxOK++;max=Math.max(max,Math.abs(p)); const id=c[0]+':'+p;hist[id]=(hist[id]||0)+1;
   if(Math.abs(p)===5)peaks.push({p,c:[...c],h});
 }
}
rowsFrom(0);
const fibre=[1,3,5,7];
assert(tested===1680000,'all Cartesian signed values, excluding a=-3 from Q_0 containing 0');
assert(max===5&&peaks.length===16&&hist['-1:5']===8&&hist['1:-5']===8,'global peak types');
assert(peaks.every(({c})=>fibre.every(i=>Math.abs(c[i])===2)),'one fixed true size-four fibre suffices');
const requiredMagnitudes=64*13-13**2, dZeroMax=63*9,
 foldMin=32*13-13**2, foldMax=31*9, fourLow=(foldMax-foldMin)/8;
assert(requiredMagnitudes===663&&dZeroMax===567&&foldMin===247&&foldMax===279&&fourLow===4,'Parseval arithmetic');
let testedFour=0,evenProfiles=0;
for(let a=1;a<32;a++)for(let b=a+1;b<32;b++)for(let c=b+1;c<32;c++)for(let d=c+1;d<32;d++){
 testedFour++;let ok=true;
 for(let t=1;t<32;t++){
   const unsigned=20-sign(a,t)-sign(b,t)-sign(c,t)-sign(d,t);
   // Pbar*Pbar(t) = unsigned/4 must be an even integer.
   if(unsigned%8!==0){ok=false;break;}
 }
 if(ok)evenProfiles++;
}
assert(testedFour===31465&&evenProfiles===0,'real folded inverse parity');
console.log(JSON.stringify({profile:{P,M,mass,srows,named,center,centerThree},signed:{q,k,tested,ambientOK,inverseIntegerOK,boxOK,max,hist,peaks,fibre},fold:{requiredMagnitudes,dZeroMax,foldMin,foldMax,fourLow,testedFour,evenProfiles}}));
