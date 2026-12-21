'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function bits(n){let a=0;for(;n;n&=n-1)a++;return a;}
function perms(s,emit,p=[]){if(!s.length){emit(p);return;}for(let i=0;i<s.length;i++)perms(s.slice(0,i).concat(s.slice(i+1)),emit,p.concat(s[i]));}
function choices(s,k,emit,acc=[]){if(!k){emit(acc);return;}for(let i=0;i<=s.length-k;i++)choices(s.slice(i+1),k-1,emit,acc.concat(s[i]));}
const D=Array.from({length:10},(_,i)=>i),F=[0,1,2,3,6,7],A=[],short=new Map,long=new Map;
const root='023456789',Y=(t,q)=>Array.from(q).reduce((a,c)=>a+t.includes(c),0);
for(let k=0;k<=9;k++)choices(D.filter(d=>d!==k),k,a=>{
 const s=a.join('');
 if(Y(s,root)!==4)return;
 check(k===4||k===5,'actual root length');
 const f=F.map(d=>a.includes(d)?1:0).join(''),M=k===4?short:long;
 if(!M.has(f))M.set(f,M.size);
 A.push({s,a,k,f,id:M.get(f),mask:a.reduce((x,d)=>x|1<<d,0)});
});
const counts=new Map;
for(const a of A)counts.set(a.f,(counts.get(a.f)||0)+1);
check(A.length===140&&short.size===30&&long.size===30&&Math.max(...counts.values())===3,'exact projected universe');
const nworld=A.reduce((n,a)=>n+(a.k===4?24:120),0),mass=A.reduce((n,a)=>n+(a.k===4?24*120:120*24),0);
check(nworld===10080&&mass===403200,'true raw target incidence');
const at=D.map(d=>A.flatMap((a,i)=>a.a.includes(d)?[i]:[])),yNow=new Uint8Array(A.length);
const Ytab=Array.from({length:10},()=>({n:0,min:100,joint:100,examples:[],exception:[]}));
const SL=new Uint32Array(10),LL=new Uint32Array(10),word=[];
function doY(lo){
 const w=word.length;
 if(w){
  SL.fill(0);LL.fill(0);
  for(let i=0;i<A.length;i++){const a=A[i],h=yNow[i];(a.k===4?SL:LL)[h]|=1<<a.id;}
  const cells=Array.from({length:w+1},(_,h)=>[bits(SL[h])+bits(LL[h]),bits(LL[h])]);
  const m=Math.max(...cells.map(c=>c[0])),joint=Math.max(...cells.map(c=>c[1]>=3?c[0]:0));
  const P=Ytab[w]; P.n++;if(m<P.min){P.min=m;P.examples[0]=word.join('');}P.joint=Math.min(P.joint,joint);
  if(w===6&&joint<=10)P.exception.push({q:word.join(''),cells});
 }
 if(w===9)return;
 for(let d=lo;d<10;d++){
  word.push(d);for(const j of at[d])yNow[j]++;doY(d);for(const j of at[d])yNow[j]--;word.pop();
 }
}
doY(0);
check(Ytab.slice(1).map(x=>x.n).join(',')==='10,55,220,715,2002,5005,11440,24310,48620','all physical Y count multisets');
check(Ytab.slice(1).map(x=>x.min).join(',')==='30,30,15,15,15,12,8,8,8','separate Y histogram');
check(Ytab.slice(1).map(x=>x.joint).join(',')==='30,25,15,15,14,10,8,8,8','joint same-cell histogram');
check(Ytab[6].exception.length===1&&Ytab[6].exception[0].q==='111489'&&Ytab[6].exception[0].cells[1].join(',')==='20,0','width 6 sole exception');
let gmin=60,gByDigit=[],inc=0;
for(let d=0;d<10;d++){
 const v=new Set(A.filter(a=>!(a.mask&1<<d)).map(a=>a.f)).size;
 gmin=Math.min(gmin,v);gByDigit.push(v);
 for(let e=0;e<d;e++)inc=Math.max(inc,A.filter(a=>(a.mask&1<<d)&&(a.mask&1<<e)).length);
}
let lmin=60,lword=0;
for(let M=1;M<1023;M++){
 const H=Array.from({length:6},()=>new Set());
 for(const t of A)H[bits(t.mask&M)].add(t.f);
 const max=Math.max(...H.map(R=>R.size));if(max<lmin){lmin=max;lword=M;}
}
check(gmin===30&&lmin===20&&inc===35,'real first non-Y support shared labels');
const rmin=Math.ceil((A.length-Math.floor(8*inc/4))/Math.max(...counts.values()));
check(rmin===24,'R shared zero incidence bound');
function blockers(k,sizeMax){
 const E=[];for(let i=0;i<k;i++)for(let j=0;j<k;j++)if(i!==j)E.push([i,j]);
 const ids=new Map(E.map((a,i)=>[a.join(','),i])),P=[];
 perms(Array.from({length:k},(_,i)=>i),v=>{
  let p=0;for(let i=1;i<v.length;i++)p|=1<<ids.get(v.slice(i-1,i+1).join(','));
  P.push(p);
 });
 const stats=Array.from({length:sizeMax+1},()=>({tested:0,carriers:{}}));
 for(let M=0;M<1<<E.length;M++){
  const n=bits(M);if(n>sizeMax)continue;
  const R=stats[n];R.tested++;
  if(P.some(p=>!(p&M)))continue;
  let C=0;for(let x=M;x;x&=x-1){const [a,b]=E[31-Math.clz32(x&-x)];C|=1<<a|1<<b;}
  const w=bits(C);R.carriers[w]=(R.carriers[w]||0)+1;
 }
 return stats;
}
const block4=blockers(4,5),block5=blockers(5,8);
check(block4.reduce((n,v)=>n+v.tested,0)===1586&&block4.every(a=>!Object.keys(a.carriers).length),'optional true four-point blockers');
check(block5.slice(0,8).every(a=>!Object.keys(a.carriers).length)&&JSON.stringify(block5[8].carriers)==='{"5":25}','true five-point blockers, size and carrier');
function Rforest(w){
 let n=0,max=0,q='', arg=0;
 // Each physical ordered question's equality pattern, up to renaming its queried digits.
 const tapeSize=1<<(w-1),response=Array.from({length:tapeSize},(_,z)=>{
  let key=0;
  for(let length=w;length>=2;length--){
    let hits=0;const coat=(1<<(length-1))-1;
    for(let i=0;i+length<=w;i++)hits+=Number(((z>>i)&coat)===coat);
    key=16*key+hits;
  }
  return key;
 });
 function go(P,k){
  if(P.length<w){for(let v=0;v<=k;v++)go(P.concat(v),Math.max(k,v+1));return;}
  n++;
  const keys=[],edges=[];
  for(let i=1;i<w;i++){
   const x=P[i-1],y=P[i];if(x===y)continue;
   const code=x*10+y,j=keys.indexOf(code);
   if(j<0){keys.push(code);edges.push([x,y,1<<(i-1)]);}
   else edges[j][2]|=1<<(i-1);
  }
  const C=new Set([0]),parent=new Uint8Array(k);
  function r(x){while(parent[x]!==x)x=parent[x];return x;}
  for(let E=1;E<1<<edges.length;E++){
    let I=0,O=0,T=0,ok=true;
    for(let j=0;j<k;j++)parent[j]=j;
    for(let e=E;e;e&=e-1){
      const [x,y,t]=edges[31-Math.clz32(e&-e)];
      if((O&1<<x)||(I&1<<y)){ok=false;break;}
      O|=1<<x;I|=1<<y;
      const X=r(x),Z=r(y);if(X===Z){ok=false;break;}parent[X]=Z;
      T|=t;
    }
    if(ok&&bits(I|O)<=5)C.add(response[T]);
  }
  if(C.size>max){max=C.size;q=P.join('');arg=edges.length;}
 }
 go([0],1);return {w,n,max,q,arg};
}
const rf=Array.from({length:8},(_,i)=>Rforest(i+2));
check(rf.map(x=>x.n).join(',')==='2,5,15,52,203,877,4140,21147','all equality-pattern counts');
check(rf.map(x=>x.max).join(',')==='2,3,5,7,10,13,15,18','actual repeated-edge consistent R forest label upper');
const old=new Map(),swapped=new Map(),same=new Map(),back=new Map();
for(const a of A){
 const j=Y(a.s,'1111223'),k=j>=4?5:4;
 check(k===a.k,'original padding depends only on actual public first label');
 const t=j+'/'+Y(a.s,'0000667'+k);
 const b=Y(a.s,'00000667')+'/'+j;
 if(!old.has(t))old.set(t,[]);if(!swapped.has(b))swapped.set(b,[]);old.get(t).push(a);swapped.get(b).push(a);
 if(same.has(t))check(same.get(t)===b,'same actual partition old to new');else same.set(t,b);
 if(back.has(b))check(back.get(b)===t,'same actual partition new to old');else back.set(b,t);
}
check(old.size===60&&swapped.size===60,'all 60 observable terminals');
for(const [t,C] of old){
 const B=swapped.get(same.get(t));
 check(C.length===B.length&&C.every((x,j)=>x.s===B[j].s&&x.f===C[0].f),'true exact support/order fibres to same flag');
}
let permutationReplay=0;
for(const a of A)perms(a.a,z=>{
 const s=z.join(''),j=Y(s,'1111223'),k=j>=4?5:4;
 const t=j+'/'+Y(s,'0000667'+k), b=Y(s,'00000667')+'/'+j;
 check(Y(s,root)===4&&same.get(t)===b&&old.get(t).some(x=>x.s===a.s),'entire true ordered two-query flag equivalence');
 permutationReplay++;
});
check(permutationReplay===10080,'all ordered transcripts');
function charge(v){
 let b=10,p=0;for(const m of v){b-=1+Number(Boolean(p&1<<m));p|=1<<m;}return {b,p};
}
const debit=[charge([9,7,8]),charge([9,8,7])];
check(debit.every(d=>d.b===7&&d.p===896),'both true fee histories');
// Small genuine shared-Y0 cohort and prefix-game regression. All credits come
// from real legal widths and correct active submissions, not from arbitrary traces.
const small=['0235','0325','2503','2530'];
const command={a:['L','23'],b:['Y','22'],c:['L','25']};
function nonTerm(t,a){
 const [m,q]=command[a];
 if(m==='Y')return Y(t,q);
 return t.indexOf(q[0])<t.indexOf(q[1])?2:1;
}
const C=[];
for(let i=0;i<small.length;i++){
 const t=small[i];check(Y(t,root)===4&&Y(t,'0')===1,'same real start cohort');
 for(const script of i%2?[['a'],['b','c'],[]]:[['a','c'],['b','a'],[]]){
  const trace=[],widths=[9,1];
  for(const a of script){trace.push([a,nonTerm(t,a)]);widths.push(command[a][1].length);}
  trace.push(['S'+t,null]);
  C.push({i,credit:charge(widths).b,trace});
 }
}
function clash(p,q){for(let i=0;i<Math.min(p.trace.length,q.trace.length);i++){const [x,v]=p.trace[i],[y,w]=q.trace[i];if(x!==y)return true;if(v!==w)return false;}return false;}
let brute=0;
for(let m=0;m<1<<C.length;m++){
 let n=0,ok=true;
 for(let i=0;i<C.length;i++)if(m>>i&1){
  n+=C[i].credit;for(let j=0;j<i;j++)if(m>>j&1)if(clash(C[i],C[j]))ok=false;
 }
 if(ok)brute=Math.max(brute,n);
}
function credit(T,k=0){
 const by=new Map;
 for(const p of T){const [a,b]=p.trace[k];if(!by.has(a))by.set(a,new Map());const R=by.get(a);if(!R.has(b))R.set(b,[]);R.get(b).push(p);}
 let best=0;
 for(const R of by.values()){
  let sum=0;
  for(const [b,V] of R)sum+=b===null?Math.max(...V.map(p=>p.credit)):credit(V,k+1);
  best=Math.max(best,sum);
 }
 return best;
}
const cograph=credit(C);check(brute===cograph&&brute>8,'actual compatibility sum/max regression');
console.log(JSON.stringify({profile:{supports:A.length,short:short.size,long:long.size,nworld,mass},Y:Ytab.slice(1),common:{gmin,gByDigit,lmin,lword,inc,rmin},block4,block5,rf,both:{debit,permutationReplay,transcripts:old.size,oldToNew:[...same]},trace:{count:C.length,brute,cograph,targets:small}}));
