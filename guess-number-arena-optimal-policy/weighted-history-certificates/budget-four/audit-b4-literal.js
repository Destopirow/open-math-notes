"use strict";
// Independent literal replay for two budget-four Guess Number Arena certificates.
// Run: node audit-b4-literal.js . No contestant implementation or dependencies.
const fail=(s)=>{throw new Error(s);};
const eq=(a,b,s)=>{if(JSON.stringify(a)!==JSON.stringify(b))fail(s+": "+JSON.stringify(a));};
const modes=["G","Y","R","L"];
const words=[
["0453816","0453826","0453861","0453862","045386712","045387126","045387162","045387612"],
["6813450","6823450","6893450","681345027","681345207","681345702","681345720"]
];
function reply(mode,q,s,cut){
  switch(mode){
    case "G":{
      let x=0,y=0;
      for(let i=0;i<q.length;i++)if(q[i]===s[i]){if(i<cut)x++;else y++;}
      return q.length===1?String(x+y):String(x)+","+String(y);
    }
    case "Y":return String([...q].filter(d=>s.includes(d)).length);
    case "R":{
      let ans=[];
      for(let m=q.length;m>=2;m--){
        let r=0;
        for(let i=0;i+m<=q.length;i++)if(s.includes(q.slice(i,i+m)))r++;
        ans.push(r);
      }
      return ans.join(",");
    }
    case "L":{
      let a=Array(s.length+1).fill(0);
      for(const d of q){
        let next=[0];
        for(let j=0;j<s.length;j++)
          next.push(d===s[j]?a[j]+1:Math.max(a[j+1],next[j]));
        a=next;
      }
      return String(a[s.length]);
    }
  }
  fail("bad mode");
}
const tab=(C,m,q,c=0)=>{
  const r=new Map();
  C.forEach((s,i)=>{const h=reply(m,q,s,c);r.set(h,(r.get(h)||0)+(1<<i));});
  return r;
};
const ordered=(x)=>[...x].sort((a,b)=>a-b);
const partition=(C,m,q,c=0)=>ordered(tab(C,m,q,c).values());
const literal=(l)=>Array.from({length:10**l},(_,i)=>String(i).padStart(l,"0"));
function catalog(C,m,l){
  const set=new Map();
  let checks=0;
  for(const q of literal(l)) {
    const cuts=m==="G"?Array.from({length:Math.max(1,l-1)},(_,i)=>i+1):[0];
    for(const cut of cuts){
      const p=partition(C,m,q,cut);
      if(!set.has(p.join()))set.set(p.join(),[p,q,cut]);
      checks++;
    }
  }
  return {list:[...set.values()],checks};
}
function posterior(C){
  const weights=C.map(s=>s.length===7?2:s.length===9?1:fail("weight"));
  const full=(1<<C.length)-1;
  const W=[],M=[];
  for(let mask=0;mask<=full;mask++){
    const a=weights.filter((_,i)=>mask&(1<<i)); W[mask]=a.reduce((s,w)=>s+w,0);M[mask]=Math.max(0,...a);
  }
  const single=(b,B)=>Math.max(0,(b+1)*M[B]-W[B]);
  const leaves=(B,p)=>p.map(J=>J&B).filter(Boolean);
  const sum=(p,f)=>p.reduce((v,B)=>v+f(B),0);
  return {full,weights,W,M,single,leaves,sum};
}

function bounds(C,widths) {
 const K=posterior(C), tabByWidth={};
 for(const l of widths) {
  const cache=Object.fromEntries(modes.map(m=>[m,catalog(C,m,l)]));
  tabByWidth[l]=cache;
 }
 const partitions=(l,m)=>tabByWidth[l][m].list.map(row=>row[0]);
 const at=(ls)=>ls.flatMap(l=>modes.flatMap(m=>partitions(l,m).map(p=>[l,p])));
 const isSingle=B=>(B&(B-1))===0;
 const coarse2=B=>isSingle(B)?2*K.W[B]:Math.max(K.W[B],K.single(2,B));
 const coarse3=B=>isSingle(B)?3*K.W[B]:Math.max(2*K.W[B],K.single(3,B));
 const fresh=(used)=>widths.filter(l=>!(used&(1<<l)));
 function memoU(knownMask,deep) {
  const cache=new Map();
  function u(b,H,B){
   if(b<=1)return K.single(b,B);
   if(b===2&&!deep)return coarse2(B);
   const key=b+","+H+","+B;
   if(cache.has(key))return cache.get(key);
   let z=Math.max(K.single(b,B),(b-2)*K.W[B]);
   for(const [l,p] of at(fresh(H)))z=Math.max(z,K.sum(K.leaves(B,p),D=>u(b-1,H|(1<<l),D)));
   z=Math.min(z,b===2?coarse2(B):coarse3(B));
   cache.set(key,z);
   return z;
  }
  return D=>u(3,knownMask,D);
 }
 function obligations(T){
  const all=widths.flatMap(l=>modes.flatMap(m=>partitions(l,m).map(p=>({l,m,p,u:K.sum(p,coarse3),T:T[m]}))));
  return {all,active:all.filter(x=>x.u>x.T),modeCaps:(fn)=>modes.map(m=>Math.max(2*K.W[K.full],...all.filter(x=>x.m===m).map(fn)))};
 }
 function apply(row,child,rootmask){
  const {D,H,U}=row;
  if((D&child)!==D||(H&rootmask)!==H)return coarse3(child);
  return Math.min(coarse3(child),U+3*(K.W[child]-K.W[D]));
 }
 function cover(row,active,base){
  return active.reduce((mask,x,i)=>{
   const works=x.p.some(B=>x.u-coarse3(B)+apply(row,B,base|(1<<x.l))<=x.T);
   return works?mask|(1<<i):mask;
  },0);
 }
 function rows(H,active,base,deep){
  const u=memoU(H,deep), hits=[];
  for(let D=1;D<=K.full;D++){
   const row={D,H,U:u(D)};
   const mask=cover(row,active,base);
   if(mask)hits.push({...row,mask});
  }
  return hits;
 }
 function capSelected(x,base,selected) {
  const r=base|(1<<x.l);
  return K.sum(x.p,B=>Math.min(coarse3(B),...selected.map(row=>apply(row,B,r))));
 }
 return {K,tabByWidth,partitions,coarse2,coarse3,obligations,apply,cover,rows,capSelected,memoU};
}
// Coverage BFS over masks, independent of sparse dynamic-programming scan order.
// Repeating one row cannot add coverage and does not improve this count.
function mincover(rows,n){
 const goal=(1<<n)-1,covers=[...new Set(rows.map(r=>r.mask))];
 let level=new Set([0]),seen=new Set(level),sizes=[1],depth=0;
 while(level.size&&!level.has(goal)){
  const next=new Set();
  for(const a of level)for(const b of covers){const v=a|b;if(!seen.has(v)){next.add(v);seen.add(v);}}
  level=next;sizes.push(level.size);depth++;
 }
 return {minimum:level.has(goal)?depth:null,sizes,unique:covers.length,union:covers.reduce((a,b)=>a|b,0)};
}
function main(){
 const C=words[0],widths=[1,2,4],base=1000,A=bounds(C,widths),K=A.K;
 const T={G:25,Y:25,L:25,R:26};
 const {active,modeCaps}=A.obligations(T);
 const catalogs=modes.map(m=>widths.map(l=>A.partitions(l,m).length));
 eq(catalogs,[[1,1,1],[4,5,5],[1,13,111],[4,11,67]],"main exact distinct partitions GYRL");
 const root=partition(C,"R","2612");
 eq(root,[22,32,73,128],"R2612");
 const opts=[];
 let value=0;
 for(const B of root){
  if((B&(B-1))===0){value+=K.single(3,B);continue;}
  const p=K.leaves(B,partition(C,"Y","72"));
  eq(p.length,3,"Y72 separates its legal branch");value+=K.sum(p,D=>K.single(2,D));opts.push([B,p]);
 }
 eq(value,26,"main literal witness");
 eq(K.W[K.full],12,"main raw W");
 eq(K.single(4,K.full),0,"main immediate with fallback");
 eq(modeCaps(x=>x.u),[24,24,27,27],"main coarse caps GYRL");
 eq(active.length,14,"main active obligations");
 if(active.some(x=>x.l!==4))fail("main all width4");
 eq(new Set(active.flatMap(x=>x.p.filter(B=>B&(B-1)))).size,19,"main distinct active nonsingletons");
 const H=base|16,lib=A.rows(H,active,base,false);
 eq(lib.length,91,"main nonzero rows incl duplicates");
 const min=mincover(lib,active.length);
 eq(min.minimum,6,"main all-subsets one-row minimum");
 const selected=[27,45,46,99,163,213].map(D=>lib.find(r=>r.D===D));
 eq(selected.map(({D,U})=>[K.W[D],U]),[[7,10],[7,10],[7,10],[6,10],[6,10],[7,9]],"main certificate weights and U");
 eq(selected.reduce((a,r)=>a|r.mask,0),(1<<active.length)-1,"main six-row union");
 const packing=[3,4,5,6,8,11].reduce((a,i)=>a|(1<<i),0);
 if(lib.some(({mask})=>((mask&packing)&((mask&packing)-1))!==0))fail("main independent six-obligation packing");
 const final=modeCaps(x=>A.capSelected(x,base,selected));
 eq(final,[24,24,26,25],"main final caps GYRL");
 return {root,opts,value,catalogs,active,min,selected,final};
}
function ablation(){
 const C=words[1],widths=[1,2,3],base=1008,A=bounds(C,widths),K=A.K;
 const T={G:21,Y:22,L:22,R:21};
 const {all,active,modeCaps}=A.obligations(T);
 const root=partition(C,"L","172");
 eq(root,[3,4,24,96],"ablation L172");
 const witness=root.map(B=>{
  if(B===4)return K.single(3,B);
  const p=K.leaves(B,partition(C,B===3?"Y":"L",B===3?"1":"02"));
  eq(p.length,2,"ablation separating second asks");
  return K.sum(p,D=>K.single(2,D));
 });
 eq(witness,[8,6,4,4],"ablation actual witness");
 eq(K.W[K.full],10,"ablation raw W");
 eq(K.single(4,K.full),0,"ablation immediate with fallback");
 eq(modeCaps(x=>x.u),[22,26,22,22],"ablation coarse caps GYRL");
 eq(active.length,12,"ablation active obligations");
 if(active.some(x=>x.l!==2&&x.l!==3))fail("ablation active widths");
 const H2=base|4,H3=base|8;
 const common=A.rows(base,active,base,true),separate=[...A.rows(H2,active,base,true),...A.rows(H3,active,base,true)];
 const shallow=[base,H2,H3].flatMap(H=>A.rows(H,active,base,false));
 const allCompare=[separate,common,[...common,...separate],shallow].map(rows=>mincover(rows,active.length));
 eq(allCompare.map(m=>m.minimum),[4,null,3,null],"ablation minimum points");
 const find=(D,H)=>[...common,...separate].find(r=>r.D===D&&r.H===H);
 const separateWitness=[[121,H2],[7,H3],[120,H3],[121,H3]].map(([D,H])=>find(D,H));
 eq(separateWitness.reduce((a,r)=>a|r.mask,0),(1<<active.length)-1,"ablation explicit four-row actual-only cover");
 eq([common,separate,shallow].map(lib=>lib.length),[16,66,54],"ablation nonempty library rows");
 eq([allCompare[1].union,allCompare[3].union],[4079,4079],"common and shallow miss exactly Y221 obligation");
 const selected=[find(7,H3),find(120,H3),find(121,base)];
 eq(selected.map(({D,U})=>[K.W[D],U]),[[6,8],[4,4],[6,8]],"ablation witness rows");
 eq(selected.reduce((a,r)=>a|r.mask,0),(1<<active.length)-1,"ablation three-row union");
 const exact=modeCaps(x=>A.capSelected(x,base,selected));
 eq(exact,[20,22,21,22],"ablation final caps GYRL");
 const fake=partition(C,"Y","221");
 eq(fake,[1,2,4,120],"fake first Y221");
 const stage2=K.leaves(120,partition(C,"L","027"));
 eq(ordered(stage2),[8,48,64],"fake reset stage2");
 const p3=K.leaves(48,partition(C,"L","02"));
 eq(ordered(p3),[16,32],"fake reset stage3");
 const relax=3*(K.W[1]+K.W[2]+K.W[4])+2*(K.W[8]+K.W[64])+K.W[48];
 eq(relax,24,"illegal reset achieves 24");
 return {root,witness,active,activeWidths:[2,3].map(l=>active.filter(x=>x.l===l).length),poly:allCompare,rows:[separate.length,common.length,shallow.length],separateWitness,selected,exact,fake,relax};
}
console.log(JSON.stringify({main:main(),ablation:ablation()},null,2));