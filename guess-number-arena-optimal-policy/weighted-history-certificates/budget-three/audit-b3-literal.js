"use strict";
// Independent literal replay for two fixed Guess Number Arena posterior states.
// Run: node audit-b3-literal.js . No contributor code or dependencies.
const fail=(s)=>{throw new Error(s);};
const eq=(a,b,s)=>{if(JSON.stringify(a)!==JSON.stringify(b))fail(s+": "+JSON.stringify(a));};
const modes=["G","Y","R","L"];
const words=[
["4653801","4653802","4653809","465380127","465380217","465380712","465380721"],
["5608431","5608432","5608439","560841723","560841732","560842731","560843127","560847213"]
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
function history(){
  const C=words[0],K=posterior(C),fresh=[1,3];
  const cat=Object.fromEntries(fresh.map(l=>[l,Object.fromEntries(modes.map(m=>[m,catalog(C,m,l)]))]));
  const checks=fresh.reduce((v,l)=>v+modes.reduce((s,t)=>s+cat[l][t].checks,0),0);
  eq(checks,5040,"literal check count");
  const classes=fresh.map(l=>modes.map(m=>cat[l][m].list.length));
  eq(classes,[[1,5,1,5],[1,14,21,29]],"literal distinct full-posterior partitions");
  const all=(ls)=>ls.flatMap(l=>modes.flatMap(m=>cat[l][m].list.map(([p])=>p)));
  const child=(B,ls)=>Math.max(K.single(2,B),...all(ls).map(p=>K.sum(K.leaves(B,p),J=>K.single(1,J))));
  const calc=(p,l,forget)=>K.sum(p,B=>child(B,forget?fresh:fresh.filter(x=>x!==l)));
  const table=(forget)=>modes.map(m=>fresh.map(l=>Math.max(...cat[l][m].list.map(([p])=>calc(p,l,forget)))));
  const real=table(false),reset=table(true);
  eq(real,[[6,2],[8,12],[6,7],[8,10]],"real mode/width maxima");
  eq(reset,[[6,6],[8,14],[6,11],[8,13]],"reset mode/width maxima");
  const Y=partition(C,"Y","122"),L=partition(C,"L","127");
  eq(Y,[1,2,4,120],"Y122 buckets");
  eq(calc(Y,3,false),12,"Y122 actual");
  eq(calc(L,3,false),10,"L127 actual");
  eq(K.W[K.full],10,"old root cap");
  eq(K.single(3,K.full),0,"immediate nonnegative cap");
  return {real,reset,classes,checks,Y,L};
}
function active(){
  const C=words[1],K=posterior(C),r1to4=[1,2,3,4];
  const first=partition(C,"Y","122");
  eq(first,[1,2,4,248],"Y122 buckets");
  const residual=248;
  const second=K.leaves(residual,partition(C,"R","7217"));
  eq(ordered(second),[8,16,96,128],"R7217 residual buckets");
  const I=K.sum(first.filter(B=>B!==residual),B=>K.single(2,B))+K.sum(second,B=>K.single(1,B));
  eq(I,15,"legal incumbent");
  const singleton=B=>(B&(B-1))===0;
  const coarse=B=>singleton(B)?2*K.W[B]:Math.max(K.single(2,B),K.W[B]);
  const catalogs=r1to4.map(l=>catalog(C,"R",l));
  const classes=catalogs.map(c=>c.list.length);
  eq(classes,[1,13,41,127],"literal R partitions");
  const tallies=catalogs.map(c=>{
    const h={};
    for(const [p] of c.list){const u=K.sum(p,coarse);h[u]=(h[u]||0)+1;}
    return h;
  });
  eq(tallies,[{11:1},{11:8,12:4,13:1},{11:26,12:10,13:5},{11:56,12:49,13:15,14:6,15:1}],"R coarse-cap histogram");
  const live=catalogs.flatMap((c,k)=>c.list.filter(([p])=>K.sum(p,coarse)>=I).map(([p])=>[k+1,p,K.sum(p,coarse)]));
  eq(live,[[4,[1,32,64,158],15]],"only active partition including length");
  eq(partition(C,"R","3127"),live[0][1],"actual R3127 partition");
  const critical=158;
  eq([K.W[critical],K.M[critical],K.single(2,critical)],[7,2,0],"critical weights");
  const next=modes.map(m=>[1,2,3].map(l=>{
    const L=catalog(C,m,l).list;
    const profiles=L.map(([p])=>K.leaves(critical,p));
    return [Math.max(...profiles.map(p=>p.length)),Math.max(...profiles.map(p=>K.sum(p,B=>K.single(1,B))))];
  }));
  if(next.some(t=>t.some(([count,value])=>count>=5||value>5)))fail("cannot split critical bucket");
  let revised=Math.max(K.W[K.full],...catalogs.flatMap(c=>c.list.map(([p])=>K.sum(p,B=>B===critical?5:coarse(B)))));
  eq(revised,14,"revised R cap");
  eq(K.W[K.full],11,"old R cap");
  return {first,second:ordered(second),I,classes,tallies,live,next,revised,literalRChecks:catalogs.reduce((s,c)=>s+c.checks,0)};
}
console.log(JSON.stringify({history:history(),active:active()},null,2));

function compression(){
 const C=words[0], little=[1,3], common="465380", yRep=common[0];
 const cnt=[0,0,0,0];
 const rawSand=(C,m,l)=>catalog(C,m,l).list.map(([p])=>p.join()).sort();
 for(const l of little){
   const Cmp=modes.map(()=>new Set());
   const take=(i,q)=>{cnt[i]++;Cmp[i].add(partition(C,modes[i],q,1).join());};
   take(0, "0".repeat(l));
   for(const q of literal(l)){
     // Y: multiset representative, only one prefix character.
     if(q===[...q].sort().join("")&&[...q].every(d=>d===yRep||!common.includes(d)))take(1,q);
     // R: discard entirely dead width3 words; constant still has 465.
     if(l===1||[...q].slice(1).some((_,i)=>C.some(s=>s.includes(q.slice(i,i+2)))))take(2,q);
     // L: initial segment of the fixed prefix alphabet.
     const used=[...common].filter(d=>q.includes(d)).join("");
     if(common.startsWith(used))take(3,q);
   }
   modes.forEach((m,i)=>eq([...Cmp[i]].sort(),rawSand(C,m,l),"symbolic catalog "+m+l));
 }
 eq(cnt,[2,40,284,166],"representative evaluations");
 eq(cnt.reduce((a,b)=>a+b,0),492,"all representative evaluations");
 const arcs=new Set(words[1].flatMap(s=>[...s].slice(1).map((_,i)=>s.slice(i,i+2))));
 const formats=[1,2,3,4].map(l=>new Set(literal(l).map(q=>[...q].slice(1)
   .map((_,i)=>{const a=q.slice(i,i+2);return arcs.has(a)?a:"*";}).join("/"))).size);
 eq(arcs.size,19,"positive concrete arcs");
 eq(formats,[1,20,85,511],"physical projected arc patterns");
 eq(formats.reduce((a,b)=>a+b,0),617,"total physical projected arc patterns");
 return {cnt,formats,arcCount:arcs.size};
}
console.log(JSON.stringify(compression()));