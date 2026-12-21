"use strict";
// node audit.js -- independent common physical fibre enumeration and jet linear algebra.
function audit() {
 const start=Date.now(), pc=x=>{let s=0;while(x){x&=x-1;s++;}return s;};
 const par=x=>pc(x)&1, mod=(n,d)=>(n%d+d)%d;
 const types={ "0026":[1,1,62,2,4,8,16,32], "0035":[3,1,2,60,4,8,16,32], "0044":[7,1,2,4,56,8,16,32] };
 const layouts=[19,6,16], roots=Array.from({length:64},(_,i)=>i), lifts=[0,1,2,3], cof=[];
 for(let i=0;i<8;i++)cof.push(1<<i);
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)cof.push((1<<i)|(1<<j));
 const ck=(r,m)=>{if(!r)throw Error(m);};
 for(const U of Object.values(types))ck(U.reduce((s,u)=>s^u,0)===0,"defect XOR");
 function compositions(n,k){
   if(k===1)return [[n]];
   const s=[];for(let i=0;i<=n;i++)for(const r of compositions(n-i,k-1))s.push([i,...r]);return s;
 }
 function wal(v){return lifts.map(a=>v.reduce((s,u,b)=>s+(par(a&b)?-u:u),0));}
 function xorMass(v){return v.reduce((s,x,j)=>s^((x&1)?j:0),0);}
 function cv(u,v,t){return u.reduce((s,x,k)=>s+x*v[t^k],0);}
 function sq(x){return x*x;}
 const fit=n=>Number.isInteger(n)&&n>=0;
 const actual=[];
 // Independently enumerate physical coarse P and C mass vectors and determine F from squares.
 for(const P of compositions(19,4)){
  const pw=wal(P);if(pw.slice(1).some(p=>Math.abs(p)>17||mod(p,4)!==3))continue;
  for(const C of compositions(6,4)){
   const cw=wal(C);
   const v=lifts.slice(1).map(i=>85+3*sq(pw[i])-sq(2*pw[i]+cw[i]));
   if(v.some(n=>n<0||!fit(Math.sqrt(n))||Math.sqrt(n)>16||mod(Math.sqrt(n),2)))continue;
   const opts=v.map(n=>n?[Math.sqrt(n),-Math.sqrt(n)]:[0]);
   for(const a of opts[0])for(const b of opts[1])for(const c of opts[2]){
    const fw=[16,a,b,c], F=wal(fw).map(n=>n/4);
    if(!F.every(fit))continue;
    const G=P.map((p,i)=>2*p+C[i]), K1=lifts.map(t=>(cv(G,F,t)-128)/3);
    if(!K1.every(fit))continue;
    const K0=lifts.map(t=>(cv(P,P,t)+4*cv(P,C,t)+cv(C,C,t)+cv(F,F,t)-256-(t===0?37:0))/6);
    ck(K0.join()==="8,0,0,0","actual coarse central");
    actual.push({id:actual.length, mass:[P,C,F],vals:[pw,cw,fw],K1,phase:xorMass(F),cphase:xorMass(C)});
   }
  }
 }
 const coarseMs=Date.now()-start;
 const sig=v=>v.reduce((a,s,i)=>a+s*(512**i),0); // f_i^2 <= 256, safe exact at most 2^36.
 const jet=[0,1,2].map(j=>Array.from({length:256},(_,x)=>{
   let out=0n;for(let i=0;i<36;i++)if((cof[i]&x)===cof[i])out|=1n<<BigInt(36*j+i);
   return out;
 }));
 function bits(role, Y){return Y.reduce((s,f,i)=>s|((((layouts[role]-f)>>2)&1)<<i),0);}
 const tbl=new Map();
 function fibres(row,role,q,a) {
   const m=row.mass[role], key=m.join(",")+"/"+role+"/"+q+"/"+a;
   if(tbl.has(key))return tbl.get(key);
   const all=[], v=[];
   const off=lifts.map(l=>role===0?3:mod(layouts[role]-2*(a^par(q&l)),4));
   const lim=role===0?17:layouts[role];
   function go(j) {
    if(j===4){
     const Y=wal(v);
     if(Y.every((z,i)=>Math.abs(z)<=lim&&mod(z,4)===off[i]))all.push({Y,bit:bits(role,Y)});
     return;
    }
    for(let n=-m[j];n<=m[j];n+=2){v[j]=n;go(j+1);}
   }
   go(0);
   tbl.set(key,all);return all;
 }
 const cosMemo=new Map();
 function possible(row,q,w,a){
   const key=row.id+"/"+q+"/"+w+"/"+a;if(cosMemo.has(key))return cosMemo.get(key);
   const pi=fibres(row,0,q,a), ci=fibres(row,1,q,a), fi=fibres(row,2,q,a), fs=new Map(), joint=new Set();
   for(const {Y,bit} of fi){const z=sig(Y.map(sq));let l=fs.get(z);if(!l){l=new Set();fs.set(z,l);}l.add(bit);}
   let minimum=Infinity;
   for(const p of pi)for(const c of ci){
    const W=lifts.map(i=>85-12*w+3*sq(p.Y[i])-sq(2*p.Y[i]+c.Y[i]));
    if(W.some(s=>s<0||s>256))continue;
    const f=fs.get(sig(W));if(!f)continue;
    minimum=Math.min(minimum,W.reduce((s,v)=>s+v,0));
    for(const fbit of f)joint.add(p.bit|(c.bit<<4)|(fbit<<8));
   }
   const o={minimum,joint};cosMemo.set(key,o);return o;
 }
 // Compute affine equations by RREF of differences, then solve for pivot coordinates from each free coordinate.
 function equations(vals){
   const v=Array.from(vals);ck(v.length>0,"empty joint state should be filtered by Parseval");
   const base=v[0], matrix=v.slice(1).map(d=>d^base), piv=[];
   let r=0;
   for(let j=11;j>=0;j--){
    const k=matrix.findIndex((a,i)=>i>=r&&((a>>>j)&1));if(k<0)continue;
    [matrix[k],matrix[r]]=[matrix[r],matrix[k]];
    for(let i=0;i<matrix.length;i++)if(i!==r&&((matrix[i]>>>j)&1))matrix[i]^=matrix[r];
    piv.push(j);r++;
   }
   const out=[];
   for(let j=0;j<12;j++)if(!piv.includes(j)){
    let a=1<<j;
    for(let k=0;k<r;k++)if((matrix[k]>>>j)&1)a|=1<<piv[k];
    const b=par(base&a);ck(v.every(u=>par(a&u)===b),"affine checking");
    out.push([a,b]);
   }
   return out;
 }
 const patternEq=new WeakMap();
 function forms(V){if(!patternEq.has(V))patternEq.set(V,equations(V.joint));return patternEq.get(V);}
 // Independently pack RHS as the lowest bit, highest-bit pivots for the 108 variables.
 function feed(B,v,b){
   let z=(v<<1n)|BigInt(b);
   while(z>1n){
    const l=z.toString(2).length-1;
    if(B[l]===undefined){B[l]=z;return true;}z^=B[l];
   }
   return z===0n;
 }
 const dual=Array.from({length:64},(_,x)=>[0,1,2].flatMap(r=>lifts.map(l=>jet[r][x|(l<<6)])));
 const mapEq=new WeakMap();
 function bundle(V,x){
   let m=mapEq.get(V);if(!m){m=new Map();mapEq.set(V,m);}
   if(!m.has(x))m.set(x,forms(V).map(([v,b])=>{
     let a=0n;for(let j=0;j<12;j++)if((v>>>j)&1)a^=dual[x][j];return [a,b];
   }));
   return m.get(x);
 }
 function test(row,q,w,a) {
   const B=[];
   for(let r=0;r<3;r++)for(let l=1;l<4;l++){
    const bit=((layouts[r]-row.vals[r][l])>>2)&1;
    if(!feed(B,jet[r][l<<6],bit))return {at:0,depth:B.filter(x=>x!==undefined).length};
   }
   // Add cosets in reverse order, independently of author checker's schedule.
   for(let x=63;x>=1;x--)for(const [v,b] of bundle(possible(row,q,w[x],a[x]),x)){
    if(!feed(B,v,b))return {at:x,depth:B.filter(z=>z!==undefined).length};
   }
   return null;
 }
 const result={};
 const lmap=(M,k)=>M[k]=(M[k]||0)+1;
 for(const [name,K] of Object.entries(types)){
   const t0=Date.now(), w=roots.map(x=>K.reduce((s,y)=>s+par(x&y),0));
   let inside={},exceptional={};
   for(const u of roots){
    const N=roots.filter(x=>x&&(w[x]===2||w[x]===4)&&!par(x&u)).length;lmap(inside,N);
    if(N>=22)continue;
    let anti=0;
    for(const x of roots)if(par(x&u)){
     let min=Infinity;
     for(let p=-17;p<=15;p+=4)for(let c=-4;c<=4;c+=4)for(let f=2;f<=16;f+=4)
     if(sq(2*p+c)+sq(f)===85-12*w[x]+3*sq(p))min=Math.min(min,sq(f));
     anti+=4*min;
    }
    const evenBase=304+(31-N)*16+N*144;
    exceptional[u]={N,anti,evenBase,total:anti+evenBase};
   }
   const phases={}, masks=[];
   for(let q=1;q<=3;q++)for(let t=0;t<64;t++) {
    const a=roots.map(x=>par(x&t)), keep=[];
    const h={};for(const x of roots.slice(1))lmap(h,w[x]+"/"+a[x]);
    let coarsePhase=0;
    for(const row of actual)if(row.phase===q){
     coarsePhase++; ck(row.cphase===q,"same coarse P/C/F phase");
     let energy=row.vals[2].reduce((s,z)=>s+sq(z),0);
     for(const [k,n] of Object.entries(h)){
      const [u,v]=k.split("/").map(Number); energy+=n*possible(row,q,u,v).minimum;
      if(energy>4096)break;
     }
     if(energy<=4096)keep.push([row,energy]);
    }
    const en={},atDepth={},survivors=[],details=[];
    for(const [row,energy] of keep){
     lmap(en,energy);
     if(name!=="0035")continue;
     const fail=test(row,q,w,a);
     if(!fail){survivors.push(row.id);continue;}
     lmap(atDepth,fail.at+"/"+fail.depth);details.push([row.id,energy,fail.at,fail.depth]);
    }
    lmap(phases,coarsePhase);
    masks.push({t:(q<<6)|t,before:keep.length,after:survivors.length,energy:en,atDepth,details});
   }
   result[name]={inside,exceptional,coarsePhaseCounts:phases,maskCount:masks.length,
    retainedPerMask:[...new Set(masks.map(z=>z.before))],retainedAfterPerMask:[...new Set(masks.map(z=>z.after))],
    possibleEnergyCounts:[...new Set(masks.map(z=>JSON.stringify(z.energy)))].map(JSON.parse),milliseconds:Date.now()-t0,masks};
 }
 return {coarseCount:actual.length,coarseMs,coarseRows:actual,types:result,computedFibreTypes:tbl.size,computedJointTypes:cosMemo.size,milliseconds:Date.now()-start};
}

function compress(raw){
 for(const type of Object.values(raw.types)){
  const sig=new Map();
  for(const {t,...v} of type.masks){
   const k=JSON.stringify(v);
   if(!sig.has(k))sig.set(k,{maskList:[],...v});
   sig.get(k).maskList.push(t);
  }
  type.maskGroups=[...sig.values()];delete type.masks;
 }
 return raw;
}
if(typeof process!=="undefined"&&process.versions?.node){
 const raw=audit();console.log(JSON.stringify(process.argv.includes("--raw")?raw:compress(raw)));
}
