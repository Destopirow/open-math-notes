"use strict";

function finiteY8(raw,manifest,older){
 const now=Date.now(), S=1000000n, TAX=550000n, REFUND=200000n, GOAL=21474237999999;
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
 ok(seen.size===119,"all finite active physical rows");
 const top=BigInt(reports[0].scaled), newY9=21471361304939n;
 const oldL=21493591649768n, correctedL8=oldL-60000n*(6975360n-6652800n);
 ok(older.includes("21493591649768-60000(6975360-6652800)=21474238049768."),"inherited L8 primary node");
 const floor=x=>Number(x/S);
 const caps={Y1to5:21316587,Y6:21402843,Y8:floor(top),Y9:floor(newY9),Y7:21461674,L8:floor(correctedL8),otherL:21374970,G:21383859,R:21191303,S:362880};
 return {elapsed:Date.now()-now,physical:count,groups:md.size,affected:seen.size,oldZeroReported:V.stats.n,details,reports,caps,
    Y8Scaled:top.toString(),Y9Scaled:String(newY9),L8Scaled:String(correctedL8),candidate:Math.max(...Object.values(caps)),change:21489002-Math.max(...Object.values(caps))};
}
const PINS=["32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf","8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4","e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd","bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b","2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178","12f9595097efe93fd625c9d41ac3de6e8d02dd54f8a37eaaa6e06ecc0ca7302e"];
function fullY8(inputs,exact,hash){
 const t=Date.now();
 if(inputs.length!==6||inputs.some((s,i)=>hash(s)!==PINS[i]))throw Error("fixed predecessor proof data");
 if(typeof exact!=="string"||hash(exact)!=="5c94b039fcdbade5448ab11cd67ea0b6fe362db3707294b48f31e6b610e20c3f")throw Error("author output ID");
 const X=inputs.slice(0,5).map(JSON.parse), old=inputs[5];
 const a="const GOAL=21493591999999;", b="const GOAL=21474237999999;";
 if(old.split(a).length!==2)throw Error("sole older retained threshold");
 const k=old.replace(a,b);
 const R=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE",k)(
  X.slice(0,3).flat(),{7:X[3],8:X[4]},614741430516n,270409302672n,429175290192n,550000n,false,true);
 const Y=R.OUT.find(a=>a.m===8), F=JSON.stringify(R);
 if(Y.c!==477||Y.n!==24310||R.stats.n!==51||R.stats.positive.length!==119||Y.rank[0].max!==21474219691226||
 Y.rank[0].win.join()!=="1,0,0,0,0,2,0,1,4,0"||hash(F)!==hash(exact)||F!==exact)throw Error("Y8 full exact reproduction");
 return {elapsed:Date.now()-t,threshold:21474237999999,kernelSHA:hash(k),outputSHA:hash(F),outputLength:F.length,frozenExact:true,
  groups:Y.c,physical:Y.n,oldZero:R.stats.n,positive:R.stats.positive.length,rank:Y.rank.slice(0,5)};
}
const Y9TARGET=new Set(["1,1,1,1,1,1,3:1","1,1,1,1,1,1,3:3","1,1,1,1,1,2,2:2"]);
const Y9PRIOR="1,1,1,1,1,1,3:0";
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
 const rest=[...safe].filter(([k,v])=>!Y9TARGET.has(k)&&k!==Y9PRIOR&&v<SAFE_GATE).sort((a,b)=>a[1]>b[1]?-1:1);
 ok(byOld.length===43&&byOld.reduce((s,k)=>s+census.get(k),0)===39480&&rest.length===50&&rest[0][1]===21471361304939n,"disjoint inherited Y9 ledger");
 ok(rest.reduce((s,[k])=>s+census.get(k),0)+39480+census.get(Y9PRIOR)+seen.size===n9,"Y9 physical full accounting");
 for(const [k,n,e] of [["1,1,1,1,1,1,3:1",504,21216382698945n],["1,1,1,1,1,1,3:3",84,21218789208291n],["1,1,1,1,1,2,2:2",504,21224354078526n]]){
  ok(rows[k].rows===n&&census.get(k)===n&&rows[k].max===e,"Y9 independently recombined exact label max");
 }
 const oldIdentities=byOld.reduce((s,k)=>s+census.get(k),0);
 return {elapsed:Date.now()-start,t,coverage:{n9,classes:census.size,old:byOld.length,oldIdentities,prior:census.get(Y9PRIOR),new:seen.size,other:rest.length,otherIdentities:rest.reduce((s,[k])=>s+census.get(k),0),otherMax:[rest[0][0],String(rest[0][1])]},
  rows:Object.fromEntries(Object.entries(rows).map(([k,b])=>[k,{...b,max:String(b.max)}])),sharedNumeric:raw.filter(x=>x.n).map(v=>({p:v.pt,e9:v.e9,n:v.n,scaled:v.t})),globalFan:allFan,patchHash:hash(code)};
}


function targetY8(inputs,hash){
 const start=Date.now(), X=inputs.slice(0,5).map(JSON.parse), v=[1,0,0,0,0,2,0,1,4,0], p="1,1,2,4", A="0,4,0";
 if(inputs.length!==6||inputs.some((s,i)=>hash(s)!==PINS[i]))throw Error("fixed predecessor proof data");
 let src=inputs[5];
 function one(a,b){if(src.split(a).length!==2)throw Error(a);src=src.replace(a,b);}
 one("const GOAL=21493591999999;","const GOAL=21474237999999;");
 one("  res.push(proof(m,p,A,P,cap));","  if(p.join()===PT&&A.join()===AT)res.push(proof(m,p,A,P,cap));");
 one("if(k===10){count++;","if(k===10){if(v.join()!==VT)return;count++;");
 const R=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE","PT","AT","VT",src)(
  X.slice(0,3).flat(),{7:X[3],8:X[4]},614741430516n,270409302672n,429175290192n,550000n,false,true,p,A,v.join());
 const A8=R.OUT.find(o=>o.m===8);
 if(A8.c!==1||A8.n!==1||A8.rank[0].win.join()!==v.join()||A8.rank[0].max!==21474219691226)throw Error("targeted peak");
 return {elapsed:Date.now()-start,scope:"one physical root in one actual manifest group",patchHash:hash(src),root:v,upper:A8.rank[0].max,active:R.stats.positive.length};
}
if(typeof process!=="undefined"&&process.versions?.node){
 const fs=require("node:fs"),H=x=>require("node:crypto").createHash("sha256").update(x,"utf8").digest("hex");
 const full=process.argv.includes("--full"),file=process.argv.slice(2).filter(s=>s!=="--full");
 if(file.length!==10)throw Error("pass in order: three skyline files, Y7 manifest, Y8 manifest, Y8 proof kernel, Y9 proof wrapper, inherited L8 markdown, and two frozen Y8 output fragments");
 const a=file.map(f=>fs.readFileSync(f,"utf8"));
 ok(a[8].length===49000&&H(a[8])==="f52c2d7b83199595d418296775e55705e356d04d03fd978048c65280998751ba"&&
    a[9].length===23069&&H(a[9])==="55d378ad9cd679b640d6c4536322600a1d51dc12bb5eba95874a0f2d22a4c259","frozen output fragments");
 const b=finiteY8(a[8]+a[9],a[4],a[7]);
 console.log(JSON.stringify({kind:"B-Y8-COVERAGE",b}));
 const y9=runY9(a[6],a.slice(0,3),H);console.log(JSON.stringify({kind:"B-C-Y9-THREE",y9}));
 const c=full?fullY8(a.slice(0,6),a[8]+a[9],H):targetY8(a.slice(0,6),H);console.log(JSON.stringify({kind:full?"C-Y8-FULL-SHARED-BASE":"C-Y8-PEAK-IDENTITY",c}));
}
