"use strict";

function independentL8(){
 const st=Date.now(), D=[0,1,2,3,4,5,6,7,8,9], full=1023, names=62;
 const ck=(ok,s)=>{if(!ok)throw Error(s);}, pop=new Uint8Array(1024), ind=new Uint8Array(1024);
 const fact=[1];for(let z=1;z<=9;z++)fact.push(fact.at(-1)*z);
 for(let b=1;b<1024;b++){pop[b]=1+pop[b&(b-1)];ind[b]=31-Math.clz32(b&-b);}
 const mids=[];for(let m=1;m<1024;m++){const k=pop[m];if(k>=2&&k<=5&&!((m>>k)&1))mids.push({m,k,raw:fact[k]*fact[9-k]});}
 // Quotient the actual named (I,B) pairs by permutations of only {0,6,7,8,9}, with orbit counts.
 const roles=new Map(), shapeN={};
 for(let I=0;I<=full;I++)if(pop[I]>=5&&pop[I]<=8){
  const n=pop[I], target=8-n;
  for(let B=I;;B=(B-1)&I){
    if(pop[B]===target){
     const key=[I&names,B&names,pop[I&~names],pop[B&~names]].join("/");
     if(!roles.has(key))roles.set(key,{n,I,B,orbit:0});
     roles.get(key).orbit++;
    }
    if(!B)break;
  }
 }
 for(const v of roles.values())shapeN[v.n]=(shapeN[v.n]||0)+1;
 ck(roles.size===488&&[5,6,7,8].map(n=>shapeN[n]).join()==="181,190,101,16","genuine role census");
 // All fresh physical Y coefficient vectors; only impossible-to-improve short-only label masks are omitted.
 const vec=[], curr=[];
 function grow(i,n){
  if(i===10){if(n<1||n===8)return;let mask=0;for(let d=0;d<10;d++)if(d!==1)mask|=1<<curr[d];
    if(pop[mask]>=3)vec.push([...curr]);return;
  }
  for(let e=0;e+n<=9;e++){curr[i]=e;grow(i+1,n+e);}
 }
 grow(0,0);
 ck(vec.length===64716,"fresh Y count continuum");
 const N=vec.length, size=mids.length, compact=new Uint8Array(N*size), tmp=new Uint8Array(1024);
 for(let i=0;i<N;i++){
   const a=vec[i];for(let m=1;m<1024;m++)tmp[m]=tmp[m&(m-1)]+a[ind[m]];
   for(let j=0;j<size;j++)compact[i*size+j]=tmp[mids[j].m];
 }
 const before=Date.now(), eps=443520, empty=3991680, bestByN={}, records=[], zeroMemo=new Map();
 function l0(I){
  if(zeroMemo.has(I))return zeroMemo.get(I);
  const mid=mids.filter(x=>!(x.m&I)), allowed=D.filter(d=>!(I>>d&1)), q=Array(10).fill(0);
  let mx=4435200, w=null, trial=0;
  // Digits in I are neutral in L0 and permit padding any effective count to a legal physical width.
  function go(i,spent){
   if(i<allowed.length){for(let z=0;z+spent<=9;z++){q[allowed[i]]=z;go(i+1,spent+z);}return;}
   trial++;
   const c=Array(10).fill(0);
   for(const d of allowed)if(d!==1)c[q[d]]=eps;
   c[0]=empty;
   for(const {m,raw} of mid){
    let label=0;for(let x=m;x;x&=x-1)label+=q[ind[x]];c[label]-=4*raw;
   }
   const rank=c.reduce((s,n)=>s+Math.max(n,0),0);
   if(rank>mx){
     const A=q.slice();if(spent===0||spent===8)A[ind[I]]+=1;
     mx=rank;w=A;
   }
  }
  go(0,0);
  const x={max:mx,witness:w,trials:trial};zeroMemo.set(I,x);return x;
 }
 function l1(I,B){
  const ds=D.filter(d=>d!==1&&(I>>d&1));
  const order=mids.map(({m,k,raw},j)=>{
   const hits=pop[m&I];
   if(!hits||(hits>1&&(m&B)))return null;
   return [j,4*raw/fact[hits]];
  }).filter(Boolean).sort((a,b)=>b[1]-a[1]);
  const ids=new Uint16Array(order.map(v=>v[0])), ws=new Int32Array(order.map(v=>v[1]));
  const rem=new Int32Array(10);
  let mx=887040, w=null, evaluated=0, baselinePrune=0;
  for(let i=0;i<N;i++){
    const a=vec[i];let mask=0;for(const d of ds)mask|=1<<a[d];
    let best=eps*pop[mask];
    if(best<=mx){baselinePrune++;continue;}
    rem.fill(0);for(let m=mask;m;m&=m-1)rem[ind[m]]=eps;
    evaluated++;
    // Zero-positive-part saturation: cumulative deductions from each occupied label may not exceed its credit.
    const ptr=i*size;
    for(let j=0;j<ids.length;j++){
     const x=compact[ptr+ids[j]], remx=rem[x];if(remx===0)continue;
     const used=remx>ws[j]?ws[j]:remx;rem[x]-=used;best-=used;
     if(best<=mx)break;
    }
    if(best>mx){mx=best;w=a;}
  }
  return {max:mx,witness:w,evaluated,baselinePrune,midTypes:order.length};
 }
 for(const v of roles.values()){
  const a=l0(v.I), b=l1(v.I,v.B), total=a.max+b.max, o={...v,l0:a,l1:b,total};
  if(!bestByN[v.n]||total>bestByN[v.n].total)bestByN[v.n]=o;
  records.push(o);
 }
 ck([5,6,7,8].map(n=>bestByN[n].total).join()==="6168960,6320640,6257280,5765760","all independently rebuilt physical family caps");
 const actualQ="06578906", A0=[0,1,1,2,4,0,0,0,0,1], A1=[0,1,0,1,1,0,0,0,2,4];
 const middle=[Array(10).fill(0),Array(10).fill(0)], short=[[],[]];let literalTargets=0;
 function literal(t){
  let A=Array(t.length+1).fill(0);
  for(const d of actualQ){const B=[0];for(let i=0;i<t.length;i++)B.push(d===t[i]?A[i]+1:Math.max(A[i+1],B[i]));A=B;}
  return A.at(-1);
 }
 function raw(t,k){
  literalTargets++;const r=literal(t);if(r>1)return;
  const a=r?A1:A0, val=t.split("").reduce((s,c)=>s+a[+c],0);
  if(k<=1)(short[r][val]??=[]).push(t);else middle[r][val]+=fact[9-k];
 }
 function orders(available,t,k){if(t.length===k){raw(t,k);return;}for(const x of available)orders(available.replace(x,""),t+x,k);}
 for(let k=0;k<=5;k++)orders(D.join("").replace(String(k),""),"",k);
 const sum=r=>short[r].reduce((s,ls,i)=>ls?.length?s+Math.max(0,11*Math.max(...ls.map(x=>fact[9-x.length]))-4*middle[r][i]):s,0);
 const rootsGamma=[5,6,7,8].map(n=>bestByN[n].total);const smallInherited=[5765760,6209280,6226560,6410880];
 const gamma=Math.max(...rootsGamma,...smallInherited), inherited=21493591649768n, local=inherited-60000n*(6975360n-BigInt(gamma));
 ck(sum(0)===5322240&&sum(1)===998400&&local===21459722849768n,"actual LCS witness and once-only inheritance");
 return {roles:roles.size,roleCounts:shapeN,freshVectors:N,mids:size,canonicalL0Count:zeroMemo.size,bestByN,allRoles:records,scannedRootGamma:rootsGamma,smallInherited,gamma,old:String(inherited),computed:String(local),
   physicalWitness:{actualQ,A0,A1,literalTargets,middle,short,gamma0:sum(0),gamma1:sum(1)},prepMs:before-st,ms:Date.now()-st};
}

function finiteY8(raw,manifest,older){
 const now=Date.now(), S=1000000n, TAX=550000n, REFUND=200000n, GOAL=21471199999999;
 const V=JSON.parse(raw), m=JSON.parse(manifest), F=[1];for(let i=1;i<=9;i++)F.push(i*F.at(-1));const W=F.slice().reverse();
 const ok=(x,s)=>{if(!x)throw Error(s);}, ri=n=>Array.from({length:n},(_,i)=>i), small=(a,b)=>a<b?a:b;
 const census=new Map(), grow=[];
 const key=(a)=>a.filter(c=>c).sort((a,b)=>a-b).join()+":"+[a[2],a[8],a[9]].join();
 function gen(i,left){if(i===9){grow[9]=left;const k=key(grow);census.set(k,(census.get(k)||0)+1);return;}
   for(let j=0;j<=left;j++){grow[i]=j;gen(i+1,left-j);}}
 gen(0,8);
 const after=census.values(), count=[...after].reduce((s,n)=>s+n,0), md=new Set(m.flatMap(({p,groups})=>groups.map(g=>p.join()+":"+g.A.join())));
 ok(census.size===477&&count===24310&&md.size===census.size&&[...md].every(k=>census.has(k)),"true complete physical Y8 manifest");
 const support=ri(1024).map(n=>ri(10).filter(i=>(n>>i)&1)).filter(d=>d.length<10&&!d.includes(d.length));
 const mass=(v)=>{
   const A=ri(9).map(()=>ri(10).fill(0));
   for(const a of support){const r=a.reduce((s,j)=>s+v[j],0),k=a.length;A[r][k]+=F[k]*W[k];}return A;
 };
 const reports=[];
 for(const a of V.OUT.find(o=>o.m===8).rank){
   const u=a.win;
   ok(census.get(key(u))===a.count&&key(u)===a.p.join()+":"+a.A.join(),"actual ranked vector/group association");
   const A=mass(u);const credit=ri(9).fill(0);u.forEach((v,i)=>{if(i!==1)credit[v]++;});
   const gamma=Math.min(685440,362880+40320*credit.reduce((s,n,i)=>s+Math.min(n,i===0?3:4),0));
   ok(gamma===a.example.gamma,"short count excluding real forbidden length-one name");
   for(const [r,mx,m,stop] of a.example.ex){
    const live=ri(10).filter(k=>A[r][k]), total=A[r].reduce((s,x)=>s+x,0), mid=A[r].slice(2,6).reduce((s,x)=>s+x,0);
    const st=live.reduce((s,k)=>{
      const w=BigInt(W[k]),z=(10n*w-BigInt(total+a.P[r]))*S-(k<=1?TAX*w:0n)+REFUND*BigInt(mid-(k>=2&&k<=5?W[k]:0));return s>z?s:z;
    },0n);
    ok(mx===Math.max(0,...live.map(k=>W[k]))&&m===total&&BigInt(stop)===st,"literal support-weight/stop mismatch");
   }
   reports.push({vector:u,group:key(u),counts:A.map(x=>x.reduce((s,n)=>s+n,0)),scaled:a.max});
 }
 const seen=new Set(), details={facts:0,advanced:0,clippedOld:0};
 for(const a of V.stats.positive){
   ok(a.v.reduce((s,n)=>s+n,0)===8&&!seen.has(a.v.join())&&md.has(key(a.v)),"unique physical activation");
   seen.add(a.v.join());ok(a.before>GOAL&&a.after<a.before&&a.after<=GOAL,"new gate does not stand in for unsupported value");
   const other=new Map();
   for(const d of a.details) {
    if(d[0]==="F"){details.advanced++;continue;}
    const [r,w,mode,orig,n,cap]=d, rest=cap-n;
    ok(r>=1&&r<=8&&w>=1&&w<=9&&mode>=0&&mode<=3&&orig>=n&&rest+orig>GOAL,"changed action need and conservative meet");
    ok(!other.has(r)||other.get(r)===rest,"other real replies constant during one action-row check");
    other.set(r,rest);details.facts++;
   }
 }
 for(const a of V.gateRows){
   const z=a.v.reduce((s,v,i)=>s|((v===0?1:0)<<i),0);
   ok(a.zmask===z&&BigInt(a.coarse)===BigInt(a.raw)+TAX*BigInt(a.gamma)&&BigInt(a.exact)===BigInt(a.raw)+(TAX/11n)*BigInt(a.cap)&&a.cap<=11*a.gamma,"coarse versus exact root rebate once");
   details.clippedOld++;
 }
 ok(seen.size===157,"all finite active physical rows");
 const top=BigInt(reports[0].scaled), newY9=21471199408205n;
 const oldL=21493591649768n, correctedL8=oldL-60000n*(6975360n-6410880n);
 ok(older.includes("21493591649768-60000(6975360-6652800)=21474238049768."),"inherited L8 primary node");
 const floor=x=>Number(x/S);
 const caps={Y1to5:21316587,Y6:21402843,Y8:floor(top),Y9:floor(newY9),Y7:21461674,L8:floor(correctedL8),otherL:21374970,G:21383859,R:21191303,S:362880};
 return {elapsed:Date.now()-now,physical:count,groups:md.size,affected:seen.size,oldZeroReported:V.stats.n,details,reports,caps,
    Y8Scaled:top.toString(),Y9Scaled:String(newY9),L8Scaled:String(correctedL8),candidate:Math.max(...Object.values(caps)),change:21474238-Math.max(...Object.values(caps))};
}
const Y9TARGET=new Set(["1,1,1,1,1,2,2:0"]);
const Y9PRIOR=new Set(["1,1,1,1,1,1,3:0","1,1,1,1,1,1,3:1","1,1,1,1,1,1,3:3","1,1,1,1,1,2,2:2"]);
const SAFE_GATE=21520423000000n;
const IRS=["32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf","8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4","e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd"];
const S100=1000000n,T9=660000n,returnPrice=240000n;
const rr=n=>Array.from({length:n},(_,i)=>i), cl=(a,b)=>a>b?a:b, small=(a,b)=>a<b?a:b;
function ok(v,s){if(!v)throw Error(s);}
function allRoots(w,g){
 const v=[];
 function visit(i,left){if(i===9){v[9]=left;g(v);return;}
 for(let n=0;n<=left;n++){v[i]=n;visit(i+1,left-n);}}
 visit(0,w);
}
function shape(v){return v.filter(x=>x).sort((a,b)=>a-b).join();}
function key9(v){return shape(v)+":"+v[9];}
function key8(v){return shape(v)+":"+[v[2],v[8],v[9]].join();}
const fact=[1];for(let i=1;i<=9;i++)fact.push(i*fact.at(-1));
const rawK=fact.slice().reverse();
const dpR=rr(10).map(k=>rr(10).map(w=>{
 if(!w)return [];
 let D=new Map();
 for(let b=0;b<1<<(w-1);b++){
  const p=[];let x=0;
  for(let i=0;i<w;i++){if((b>>i)&1)x++;else if(x){p.push(x);x=0;}}
  if(p.some(u=>u>=k))continue;
  p.sort((a,b)=>a-b);D.set(p.join(),Math.max(0,...p));
 }
 return [...D.values()];
}));
function gfan(k,w){
 let max=w===1?Math.min(k,1)+1:0;
 for(let c=1;c<w;c++)max=Math.max(max,(1+Math.min(k,c))*(1+Math.max(0,Math.min(w,k)-c)));
 return max;
}
const allFan=rr(10).map(w=>w?Math.max(w+1,gfan(9,w),dpR[9][w].length):0);
const perms=(n,k)=>fact[n]/fact[n-k];
const choose=(n,k)=>perms(n,k)/fact[k];
const sup=rr(1024).map(n=>{const a=rr(10).filter(i=>(n>>i)&1);return {a,k:a.length,n};}).filter(x=>x.k<=9&&!((x.n>>x.k)&1));
function mass(v){
 const a=rr(10).map(()=>rr(10).fill(0));
 for(const {a:d,k} of sup){const r=d.reduce((s,j)=>s+v[j],0);a[r][k]+=fact[k];}
 return a;
}
const capMemo=new Map();
function caps(mask,b){
 const s=mask+"/"+b;if(capMemo.has(s))return capMemo.get(s);
 let q=1;for(let w=1;w<=9;w++){const fee=1+((mask>>w)&1);if(fee<=b)q=Math.max(q,allFan[w]*caps(mask|1<<w,b-fee));}
 capMemo.set(s,q);return q;
}
const ceil=(n,d)=>(n+d-1n)/d;
function refundWidth(price,k,w,mode){
 const g=allFan[w], fans=[w+1,gfan(k,w),1+Math.min(w,k),dpR[k][w].length], n=fans[mode];
 const tail=caps(1<<9,1+Number(w===9));
 let hit=0,win=0;
 if(mode===1){const z=Math.min(w,k);hit=1;for(let a=0;a<=k-z;a++)win+=perms(9-z,a);}
 if(mode===2&&k<=w){hit=1;win=choose(w,k);}
 if(mode===3&&k>=2&&k<=w){hit=dpR[k][w].filter(z=>z===k-1).length;win=w-k+1;}
 const plain=ceil(price*BigInt(Math.min(n,g)),BigInt(g));
 if(!hit)return plain;
 return small(plain,ceil(price*(BigInt((n-hit)*tail)+BigInt(Math.min(hit*tail,win*g))),BigInt(g*tail)));
}
function independentLeaf(v,P,A){
 const M=mass(v), restoration=BigInt(P.reduce((s,x)=>s+x,0))*S100;
 const credit=rr(10).fill(0);v.forEach((c,j)=>{if(j!==1)credit[c]++;});
 const gamma=Math.min(685440,362880+40320*credit.reduce((s,n,i)=>s+Math.min(n,i===0?3:4),0));
 const local=[], localRaw=[], band=[];
 for(let r=0;r<10;r++){
  const paid=BigInt(P[r])*S100, live=rr(10).filter(k=>M[r][k]>0);
  if(!live.length){local.push(0n);localRaw.push(-paid);band.push([0n,0n]);continue;}
  const real=BigInt(live.reduce((s,k)=>s+M[r][k]*rawK[k],0)), middle=BigInt(live.filter(k=>k>=2&&k<=5).reduce((s,k)=>s+M[r][k]*rawK[k],0));
  let qs=-paid, ra=-paid;
  for(const k of live){
   const w=BigInt(rawK[k]), z=10n*w*S100-real*S100-paid;
   ra=cl(ra,z);
   qs=cl(qs,z-(k<=1?T9*w:0n)+returnPrice*(middle-(k>=2&&k<=5?w:0n)));
  }
  band.push([real,middle]);
  const k=live.at(-1);
  for(let w=1;w<=9;w++)for(let mode=0;mode<4;mode++){
   const h=A[45*r+9+4*(w-1)+mode]-paid+refundWidth(paid,k,w,mode);
   qs=cl(qs,h);
   const maxTaken=mode===0?rr(4).map(i=>i+1).filter(j=>j*(j-1)/2<=w).at(-1):(mode===3?1:2);
   const rebate=w===9?0:(r===0?362880+40320*Math.min(credit[r],maxTaken-1):40320*Math.min(credit[r],maxTaken));
   ra=cl(ra,h+T9*BigInt(rebate));
  }
  local.push(qs);localRaw.push(ra);
 }
 const signed=restoration+local.reduce((s,x)=>s+x,0n);
 const rawLocal=restoration+localRaw.reduce((s,x)=>s+x,0n);
 let signedUpper=signed+T9*BigInt(gamma), didTighten=false;
 ok(signedUpper<SAFE_GATE,'selected roots unexpectedly require an additional old Y9 zero rebate (not audited here)');
 return {restoration,signed,rawLocal,final:small(signedUpper,rawLocal),didTighten,local,band};
}
function runY9(y,inputs,hash){
 const start=Date.now();
 ok(hash(y)==="7c728175de6a11ef34d1b68704e67ce1e88ee5e105fe258d8510f885fd224d5f"&&inputs.every((v,i)=>hash(v)===IRS[i]),"fixed Y9 proof and data");
 const prefix=y.slice(y.indexOf("function stopTilt"),y.indexOf("const fun="));
 const inherited=new Function("inputs",prefix+"return {full,SAFE,pins,sky};")(inputs.map(JSON.parse));
 const safe=new Map([...inherited.SAFE].map(([k,v])=>[k,BigInt(v)]));
 const census=new Map(), shape8=new Map(), cond={};let n9=0;
 allRoots(8,v=>{const k=key8(v);shape8.set(k,(shape8.get(k)||0)+1);});
 allRoots(9,v=>{const k=key9(v);n9++;census.set(k,(census.get(k)||0)+1);});
 ok(n9===48620&&census.size===97&&[...census.keys()].every(k=>safe.has(k)),"all width-9 named vectors vs SAFE");
 const key="if(BigInt(SAFE.get(pt.join()+':'+e9))<21520423000000n)continue;";const x=inherited.full;
 ok(x.split(key).length===2,"unique physical activation hook");
 const y9=x.replace(key,"if(!TARGET.has(pt.join()+':'+e9))continue;");
 const hook="if(LR<u)u=LR;";
 ok(y9.split(hook).length===2,"unique numerical observe hook");
 const code=y9.replace(hook,hook+"ONLEAF(pre,P,acc,C,y-SAVE,LR,u);");
 const seen=new Set(), rows={};let t=0;
 function on(v,P,A,R,S,L,U){
  const k=key9(v), vk=v.join();
  ok(Y9TARGET.has(k)&&!seen.has(vk),"one actual labelled physical vector exactly once");seen.add(vk);
  const a=independentLeaf(v,P,A);
  ok(a.restoration===R&&a.signed===S&&a.rawLocal===L&&a.final===U,"independent mass/rounding/price ledger at "+vk);
  if(a.didTighten)t++;
  const b=rows[k]??={rows:0,max:0n,arg:null}; b.rows++;
  if(a.final>b.max){b.max=a.final;b.arg=v;b.signed=String(a.signed);b.rawLocal=String(a.rawLocal);b.restoration=String(a.restoration);}
 }
 const raw=new Function("sky","TAX","FIX","SAFE","SELECT","REPORT","NO_THIN","TARGET","ONLEAF",code)(inherited.sky,T9,inherited.pins,inherited.SAFE,[],[],false,Y9TARGET,on);
 const byOld=[...safe.keys()].filter(k=>safe.get(k)>=SAFE_GATE);
 const rest=[...safe].filter(([k,v])=>!Y9TARGET.has(k)&&!Y9PRIOR.has(k)&&v<SAFE_GATE).sort((a,b)=>a[1]>b[1]?-1:1);
 ok(byOld.length===43&&byOld.reduce((s,k)=>s+census.get(k),0)===39480&&rest.length===49&&rest[0][1]===21468300682043n&&[...Y9TARGET].every(k=>safe.get(k)>=21471199999999n)&&rest.every(([,v])=>v<21471199999999n),"disjoint inherited Y9 ledger");
 ok(rest.reduce((s,[k])=>s+census.get(k),0)+39480+[...Y9PRIOR].reduce((s,k)=>s+census.get(k),0)+seen.size===n9,"Y9 physical full accounting");
 for(const [k,n,e] of [["1,1,1,1,1,2,2:0",756,21230578201809n]]){
  ok(rows[k].rows===n&&census.get(k)===n&&rows[k].max===e,"Y9 independently recombined exact label max");
 }
 const oldIdentities=byOld.reduce((s,k)=>s+census.get(k),0);
 return {elapsed:Date.now()-start,t,coverage:{n9,classes:census.size,old:byOld.length,oldIdentities,prior:[...Y9PRIOR].reduce((s,k)=>s+census.get(k),0),new:seen.size,other:rest.length,otherIdentities:rest.reduce((s,[k])=>s+census.get(k),0),otherMax:[rest[0][0],String(rest[0][1])]},
  rows:Object.fromEntries(Object.entries(rows).map(([k,b])=>[k,{...b,max:String(b.max)}])),sharedNumeric:raw.filter(x=>x.n).map(v=>({p:v.pt,e9:v.e9,n:v.n,scaled:v.t})),globalFan:allFan,patchHash:hash(code)};
}

const Y8PIN=["32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf","8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4","e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd","bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b","2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178","12f9595097efe93fd625c9d41ac3de6e8d02dd54f8a37eaaa6e06ecc0ca7302e"];
function sharedY8(inputs,exact,hash) {
 const t=Date.now();
 if(inputs.length!==6||inputs.some((s,i)=>hash(s)!==Y8PIN[i]))throw Error("fixed predecessor proof data");
 if(typeof exact!=="string"||hash(exact)!=="6b51c3e7b4febd41eb57d2f42a5af355451e68c5521d6f70d1426166cfbf2f5c")throw Error("author output ID");
 const X=inputs.slice(0,5).map(JSON.parse), old=inputs[5];
 const a="const GOAL=21493591999999;", b="const GOAL=21471199999999;";
 if(old.split(a).length!==2)throw Error("unique validated threshold");
 const k=old.replace(a,b);
 const R=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE",k)(
   X.slice(0,3).flat(),{7:X[3],8:X[4]},614741430516n,270409302672n,429175290192n,550000n,false,true);
 const Y=R.OUT.find(a=>a.m===8), F=JSON.stringify(R);
 const obs={elapsed:Date.now()-t,threshold:21471199999999,kernelSHA:hash(k),outputSHA:hash(F),outputLength:F.length,frozenExact:F===exact,
  groups:Y.c,physical:Y.n,oldZero:R.stats.n,positive:R.stats.positive.length,rank:Y.rank.map(v=>({upper:v.max,win:v.win,group:v.A,shape:v.p,physical:v.count}))};
 return obs;
}

function compactL8(l){
 const {allRoles,...s}=l;
 return {...s,rolesTableColumns:["n","I","B","orbitSize","L0 max","L1 max","sum",
  "L0 fresh Y witness if above generic cap","L1 fresh Y witness if above generic cap"],
  rolesTable:allRoles.map(x=>[x.n,x.I,x.B,x.orbit,x.l0.max,x.l1.max,x.total,x.l0.witness,x.l1.witness])};
}
if(typeof process!=="undefined"&&process.versions?.node){
 const fs=require("node:fs"),H=x=>require("node:crypto").createHash("sha256").update(x,"utf8").digest("hex");
 if(process.argv.includes("--l8-only")){console.log(JSON.stringify({kind:"B-L8",result:compactL8(independentL8())}));process.exit(0);}
 const full=process.argv.includes("--full"), args=process.argv.slice(2).filter(s=>s!=="--full");
 if(args.length!==12)throw Error("pass in order: three skyline files, Y7 manifest, Y8 manifest, Y8 proof kernel, Y9 proof wrapper, inherited cross-mode L8 markdown, old L-only audit markdown, frozen Y8 output fragments 1, 2, 3");
 const a=args.map(f=>fs.readFileSync(f,"utf8"));
 ok(H(a[7])==="84e3ea417dbd5be97d8a1e23230d5ee1a0ac4a84fa128872423e3b10169313db"&&H(a[8])==="ded14d33a27a1c11d2790d5ff8ec3922696039050a5f5df7972e296ddc6a5513","inherited L8 markdown");
 ok([40000,40000,15413].every((n,i)=>a[9+i].length===n&&H(a[9+i])===["5aac06174dbd5e3ae79db1f503984fdf9e568619fea79158c13eea8c4bda4993","4f6b39675825c17ec971516169a5e378eb6f6573d9ee993bfbb98a0561cb83c5","2f7fdf12faf21b9eff7791e13266b6093a06b7d8832435a8b838aaacf2c0350a"][i]),"author output part identities");
 const exact=a.slice(9).join("");ok(H(exact)==="6b51c3e7b4febd41eb57d2f42a5af355451e68c5521d6f70d1426166cfbf2f5c","author output join identity");
 console.log(JSON.stringify({kind:"B-L8",result:compactL8(independentL8())}));
 console.log(JSON.stringify({kind:"B-Y8-COVERAGE",result:finiteY8(exact,a[4],a[7])}));
 console.log(JSON.stringify({kind:"B-C-Y9-ONE",result:runY9(a[6],a.slice(0,3),H)}));
 if(full){
  const y=sharedY8(a.slice(0,6),exact,H);
  console.log(JSON.stringify({kind:"C-Y8-FULL-SHARED-BASE",result:y}));
  ok(y.frozenExact&&y.groups===477&&y.physical===24310&&y.oldZero===51&&y.positive===157&&
    y.rank[0].upper===21471190259991&&y.rank[0].win.join()==="3,0,0,0,1,1,1,2,0,0","full Y8");
 }
}
