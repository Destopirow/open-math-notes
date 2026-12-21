"use strict";
const D=[..."0123456789"],F=[1,1,2,6,24,120,720,5040,40320,362880],I=n=>Array.from({length:n},(_,i)=>i);
const sum=x=>x.reduce((s,v)=>s+v,0), pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const ROOTS=[[0,0,0,0,0,1,1,0,2,4],[0,0,0,0,0,1,1,0,4,2]];
function words(visit){
 for(let k=0;k<=9;k++){
  const ex=1<<k,w=F[9-k];
  function walk(n,m,t){
   if(n){for(let z=1023&~m;z;z&=z-1){const bit=z&-z;walk(n-1,m|bit,t+String(31-Math.clz32(bit)));}return;}
   visit(t,k,w,m^ex);
  }walk(k,ex,"");
 }
}
function census(){
 const t=Date.now(), H=ROOTS.map(()=>I(9).map(()=>Array(10).fill(0))), A=ROOTS.map(()=>I(9).map(()=>Array(10).fill(0)));
 let worlds=0, W=0;
 const Q=ROOTS.map(v=>v.map((q,i)=>(""+i).repeat(q)).join(""));
 words((t,k,w,S)=>{
  worlds++;W+=w;
  for(let i=0;i<2;i++){
   let r=0;for(const x of Q[i])r+=Number(t.includes(x));
   H[i][r][k]++;
  }
 });
 for(let m=0;m<1024;m++){
  const k=pop(m);if(k>9||m>>k&1)continue;
  for(let i=0;i<2;i++){const r=ROOTS[i].reduce((s,w,j)=>s+(m>>j&1?w:0),0);A[i][r][k]+=F[k];}
 }
 if(JSON.stringify(H)!==JSON.stringify(A)||Q.some(q=>q.length!==8)||worlds!==986410||W!==3628800)throw Error("literal physical root coverage");
 const ledger=H.map((root,i)=>({v:ROOTS[i],physical:Q[i],rows:root.map((h,r)=>{
  const b=9,P=256, a=pooled(h,b,P), pair=paired(h,b,P,a.floor),
  exact=pair.chosen?dualExact(h,b,P,pair.chosen.s,pair.chosen.x,pair.chosen.y):null;
  if(exact&&exact.value!==pair.best)throw Error("mismatch");
  return {r,h,raw:sum(h.map((n,k)=>n*F[9-k])),base:a.floor,baseRational:a.bound.map(String),
     lambda:a.lambda,layer:layer(h,b,P),cap:pair.best,paired:pair.chosen,exact};
 })}));
 return {worlds,W,b:9,P:256,ledger,ms:Date.now()-t};
}
const rParts=new Map();
function partR(w,k){
 const key=w+":"+k;if(rParts.has(key))return rParts.get(key);
 let n=0;function go(low,left){n++;for(let j=low;j<=Math.min(w,k,left);j++)go(j,left-j);}
 go(2,w);rParts.set(key,n);return n;
}
function arity(k,w,known){
 if(!k||known&&k===1)return 1;
 let g=w===1?2:Math.max(...I(w-1).map(i=>(1+Math.min(i+1,k))*(1+Math.max(0,Math.min(w,k)-i-1))));
 const l=known?Math.min(k,w):1+Math.min(k,w), r=partR(w,k),y=known?1:w+1;
 return Math.min(known?F[k]:Infinity,Math.max(g,l,r,y));
}
const memoA=new Map();
function front(k,b,P,known=false){
 const key=[k,b,P,+known].join(":");if(memoA.has(key))return memoA.get(key);
 const Q=I(b).map(()=>new Map()), B=[];
 Q[0].set(P,1);
 for(let d=0;d<b;d++){
  let best=d===0?1:B[d-1];
  for(const [s,v]of Q[d]){
   best=Math.max(best,v);
   for(let w=1;w<=9;w++){
    const bit=1<<w, cost=1+Number(!!(s&bit)),p=s|bit;
    if(d+cost>=b)continue;
    const c=v*arity(k,w,known),u=Q[d+cost];
    if((u.get(p)??0)<c)u.set(p,c);
   }
  }B.push(best);
 }
 memoA.set(key,B);return B;
}
function gcd(a,b){while(b){const s=a%b;a=b;b=s;}return a<0n?-a:a;}
function lcm(a,b){return a/gcd(a,b)*b;}
function rational(x,y){if(y<0n){x=-x;y=-y;}const g=gcd(x,y);return [x/g,y/g];}
function lines(A,b,w){return A.map((a,d)=>[BigInt(w*(b-d)),BigInt(a)]);}
function finiteDual(groups){
 const Z=groups.reduce((u,[n,V])=>V.reduce((z,[v,a])=>lcm(z,a),u),1n), cuts=new Map([["0,1",[0n,1n]]]);
 function cut(x,y){if(y===0n)return;if(y<0n){x=-x;y=-y;}if(x<0n)return;const a=rational(x,y);cuts.set(a.join(","),a);}
 for(const [n,V]of groups)for(let i=0;i<V.length;i++){
  const [v,a]=V[i];cut(a*v,1n);
  for(let j=0;j<i;j++){const [w,b]=V[j];cut((v-w)*a*b,b-a);}
 }
 let best=null, xstar=null;
 for(const [x,y] of cuts.values()){
  let v=x*Z;
  for(const [n,A] of groups){
   let u=0n;for(const [w,a] of A){const z=w*y*Z-x*(Z/a);if(z>u)u=z;}
   v+=BigInt(n)*u;
  }
  const den=y*Z;
  if(!best||v*best[1]<best[0]*den){best=[v,den];xstar=[x,y];}
 }
 return {bound:rational(...best),lambda:xstar.map(String),floor:Number(best[0]/best[1])};
}
function rows(H){return H.flatMap((n,k)=>n?[[k,n,F[9-k]]]:[]);}
function maxK(H){for(let i=9;i>=0;i--)if(H[i])return i;throw Error("empty cell");}
function pooled(H,b,P,k=maxK(H)){
 const A=front(k,b,P);
 return finiteDual(rows(H).map(([k,n,w])=>[n,lines(A,b,w)]));
}
const uniM=new Map();
function uniform(k,n,b,P,known){
 const id=[k,n,b,P,+known].join(":");
 if(!uniM.has(id))uniM.set(id,finiteDual([[n,lines(front(k,b,P,known),b,1)]]).bound);
 return uniM.get(id);
}
function layer(H,b,P){
 let n=0,a=0n,d=1n;
 for(let k=0;k<10;k++){
  n+=H[k];const g=F[9-k]-(k<9?F[8-k]:0);if(!n||!g)continue;
  const [x,y]=uniform(k,n,b,P,false);[a,d]=rational(a*y+BigInt(g)*x*d,d*y);
 }
 return Number(a/d);
}
function dualExact(H,b,P,s,x,y){
 const A=front(maxK(H),b,P).map(BigInt), B=front(s,b,P).map(BigInt), dn=A.concat(B).reduce(lcm,1n), u=BigInt(x),v=BigInt(y);
 let z=(u+v)*dn;const a=A.map(w=>u*(dn/w)), c=B.map(w=>v*(dn/w));
 for(const [k,n,w]of rows(H)){
  let M=0n;
  for(let d=0;d<b;d++){
   const z=BigInt(w*(b-d))*dn-a[d]-(k<=s?c[d]:0n);
   if(z>M)M=z;
  }
  z+=BigInt(n)*M;
 }
 return {value:Number(z/dn),rational:rational(z,dn).map(String),A:A.map(Number),B:B.map(Number)};
}
function paired(H,b,P,base){
 let best=base, chosen=null; const HH=rows(H), kmax=maxK(H), A=front(kmax,b,P);
 const costHi=2*Math.max(...HH.map(([k,n,w])=>w*b))*A[b-1];
 for(let s=Math.max(1,HH[0][0]);s<kmax;s++){
  const B=front(s,b,P), ia=A.map(v=>1/v),ib=B.map(v=>1/v),
   Q=HH.map(([k,n,w])=>({n,small:k<=s,v:I(b).map(d=>w*(b-d))}));
  // Candidate selection only. All candidates are evaluated with the separate exact rational certificate.
  function tune(axis,other){
   let lo=0,hi=costHi;
   for(let iter=0;iter<38;iter++){
    const me=(lo+hi)/2,x=axis===0?me:other,y=axis===1?me:other;
    let derivative=1;
    for(const z of Q){
     if(axis===1&&!z.small)continue;
     let M=0,index=-1;
     for(let j=0;j<b;j++){
      const v=z.v[j]-x*ia[j]-(z.small?y*ib[j]:0);
      if(v>M){M=v;index=j;}
     }
     if(index>=0)derivative-=z.n*(axis===0?ia[index]:ib[index]);
    }
    if(derivative<0)lo=me;else hi=me;
   }
   return Math.round((lo+hi)/2);
  }
  let x=tune(0,0), y=0;
  for(let step=0;step<8;step++){
   if(step%2===0)y=tune(1,x);else x=tune(0,y);
   if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y))throw Error("bad candidate price");
   const T=dualExact(H,b,P,s,x,y);
   if(T.value<best){best=T.value;chosen={s,x,y};}
  }
 }
 return {best,chosen};
}


const PIN=[
"32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf","8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4","e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd","bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b","2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178",
"12f9595097efe93fd625c9d41ac3de6e8d02dd54f8a37eaaa6e06ecc0ca7302e"];
function replay(C,contents,hash){
 if(contents.length!==6||contents.some((x,i)=>hash(x)!==PIN[i]))throw Error("bad fixed mathematical input");
 const IN=contents.slice(0,5).map(JSON.parse), K=contents[5], profiles=new Map(C.ledger.map(o=>[o.v.join(","),o.rows.map(r=>r.cap)]));
 const matchGroup=(m,p,A)=>m===8&&p.slice().sort((x,y)=>x-y).join(",")==="1,1,2,4"&&(!A.length||C.ledger.some(o=>A[0]===o.v[2]&&A[1]===o.v[8]&&A[2]===o.v[9]));
 function replace(s,a,b){if(s.split(a).length!==2)throw Error("nonunique mathematical anchor "+a);return s.replace(a,b);}
 let base=replace(K,"const GOAL=21493591999999;","const GOAL=21489098999999;");
 base=replace(base,"  res.push(proof(m,p,A,P,cap));","  if(TARGETGROUP(m,p,A))res.push(proof(m,p,A,P,cap));");
 base=replace(base,"if(k===10){count++;","if(k===10){if(!PROFILE.has(v.join(',')))return;count++;");
 base=replace(base,"let certified=Infinity;","const RECORD={v:v.slice(),paid:256,price:P.slice(),pre:local,restoration:restore,rows:rowsA.map((a,r)=>a.lh+P[r]*S),reopen:[]};let certified=Infinity;");
 base=replace(base,"local=rest+mx;if(local<=GOAL)break;","local=rest+mx;RECORD.reopen.push({r,rest,mx,local});if(local<=GOAL)break;");
 base=replace(base,"raw=Math.min(local,raw+lift,certified);","Object.assign(RECORD,{local,signed:raw+lift,certified:Number.isFinite(certified)?certified:null,final:Math.min(local,raw+lift,certified)});DIAG.push(RECORD);raw=Math.min(local,raw+lift,certified);");
 let patch=replace(base,"if(r===0){zStop=optRaw;","if(r===1||r===8)lh=Math.min(lh,PROFILE.get(v.join(','))[r]*S-price);if(r===0){zStop=optRaw;");
 patch=replace(patch,"local=rest+mx;RECORD.reopen.push","if(r===1||r===8)mx=Math.min(mx,PROFILE.get(v.join(','))[r]*S-P[r]*S);local=rest+mx;RECORD.reopen.push");
 const common=[IN.slice(0,3).flat(),{7:IN[3],8:IN[4]},614741430516n,270409302672n,429175290192n,550000n,false,true];
 const z=[base,patch].map((s,stage)=>{
  const d=[], t=Date.now(), R=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE","PROFILE","DIAG","TARGETGROUP",s)(...common,profiles,d,matchGroup);
  if(d.length!==2||R.OUT[1].n!==2)throw Error("not exactly two evaluated physical leaves");
  d.sort((a,b)=>a.v[8]-b.v[8]);return {stage,elapsed:Date.now()-t,sha:hash(s),groups:R.OUT[1].c,physical:R.OUT[1].n,rows:d};
 });
 for(let i=0;i<2;i++){
  const a=z[0].rows[i],b=z[1].rows[i];
  if(a.final!==21489082941417||b.final!==21485297006511||a.rows[1]!==2676400471501||a.rows[8]!==546205290208||
  b.rows[1]!==2658165000000||b.rows[8]!==533707000000||a.signed!==b.signed||a.signed!==21560382768220||
  b.rows.some((v,r)=>r!==1&&r!==8&&a.rows[r]!==v)||b.reopen.length!==0)throw Error("unexpected controlling values");
 }
 return z;
}
if(typeof module!=="undefined"&&module.exports){
 const fs=require("node:fs"),crypto=require("node:crypto");
 const [kernel,...feeds]=process.argv.slice(2);
 if(!kernel||feeds.length!==5)throw Error("pass pinned mathematical kernel then five feeds");
 const inputs=feeds.concat(kernel).map(p=>fs.readFileSync(p,"utf8"));
 const B=census(), C=replay(B,inputs,s=>crypto.createHash("sha256").update(s,"utf8").digest("hex"));
 process.stdout.write(JSON.stringify({B,C})+"\n");
}
