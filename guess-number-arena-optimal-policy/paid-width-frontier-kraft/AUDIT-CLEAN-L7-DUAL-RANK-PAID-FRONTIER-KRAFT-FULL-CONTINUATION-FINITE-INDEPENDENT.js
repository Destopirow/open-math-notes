"use strict";
const digits=[..."0123456789"], outs=["0","8","9"], fact=[1,1,2,6,24,120,720,5040,40320,362880];
const I=n=>Array.from({length:n},(_,i)=>i);
const sm=x=>x.reduce((s,v)=>s+v,0);
function pop(n){let m=0;for(;n;n&=n-1)m++;return m;}
function literalL(q,t){
 const d=Array(t.length+1).fill(0);
 for(const ch of q){
  let previous=0;
  for(let i=1;i<=t.length;i++){
   const old=d[i];d[i]=Math.max(d[i],d[i-1],previous+Number(ch===t[i-1]));previous=old;
  }
 }
 return d[t.length];
}
function literalY(q,t){let r=0;for(const c of q)r+=Number(t.includes(c));return r;}
function literalR(q,t){
 const v=[];
 for(let n=2;n<=q.length;n++){
  let h=0;
  for(let u=0;u+n<=q.length;u++)h+=Number(t.includes(q.slice(u,u+n)));
  v.push(h);
 }
 return v;
}
function binaryRuns(bits,n){
 let runs=[],c=0;
 for(let k=0;k<n;k++){if((bits>>k)&1)c++;else if(c){runs.push(c);c=0;}}
 if(c)runs.push(c);return runs;
}
function runCounts(R,w){
 return I(w-1).map(l=>sm(R.map(r=>Math.max(0,r-l))));
}
function arities(){
 const part=Array(10).fill(0);part[0]=1;
 for(let i=1;i<=9;i++)for(let n=i;n<=9;n++)part[n]+=part[n-i];
 const rows=[];
 for(let w=1;w<=9;w++){
  const profiles=new Set(),counts=new Set(),compressed=new Map();
  for(let bits=0;bits<1<<(w-1);bits++){
   const R=binaryRuns(bits,w-1), f=R.map(r=>r+1);
   const p=f.concat(Array(w-sm(f)).fill(1)).sort((a,b)=>a-b).join(",");
   const tag=R.slice().sort((a,b)=>a-b).join(","), C=runCounts(R,w).join(",");
   if(compressed.has(p)&&compressed.get(p)!==tag)throw Error("illegal binary-run partition injection");
   compressed.set(p,tag);profiles.add(tag);counts.add(C);
  }
  if(compressed.size!==part[w]||counts.size!==part[w]||profiles.size!==part[w])throw Error("partition census");
  const yL=w+1, G=w<=1?2:Math.max(...I(w-1).map(i=>(i+2)*(w-i)));
  rows.push({w,YL:yL,G,R:part[w],arity:Math.max(yL,G,part[w])});
 }
 // Finite differential: true repeated questions and all legal targets drawn from five symbols.
 const alf=["0","1","2","3","4"], targets=[];
 function world(k,left,s){if(!k){targets.push(s);return;}for(const x of left)world(k-1,left.filter(y=>y!==x),s+x);}
 for(let k=0;k<=5;k++)world(k,alf.filter(x=>+x!==k),"");
 let qN=0, compare=0;const actualMax=Array(6).fill(0);
 function queries(len,left,s){
  if(len===0){
   const tags=new Set();
   qN++;
   for(const t of targets){
    let bits=0;for(let i=0;i+1<s.length;i++)bits|=Number(t.includes(s.slice(i,i+2)))<<i;
    const direct=literalR(s,t).join(","), byRun=runCounts(binaryRuns(bits,s.length-1),s.length).join(",");
    if(direct!==byRun)throw Error("literal R disagreement");
    compare++;tags.add(direct);
   }
   actualMax[s.length]=Math.max(actualMax[s.length],tags.size);return;
  }
  for(const z of left)queries(len-1,left,s+z);
 }
 for(let w=1;w<=5;w++)queries(w,alf,"");
 return {rows,part,actualR:{qN,targets:targets.length,compare,actualMax:actualMax.slice(1),repeatProbe:literalR("010101010","01")}};
}
function actionFee(width,P){
 const bit=1<<width;
 return {cost:P&bit?2:1,mask:P|bit};
}
function rootWorlds(){
 const cells=new Map(), rankRows={}, fixed={r0:{n:0,W:0,maxW:0},r1:{n:0,W:0},r2Early:{n:0,W:0}};
 let all=0,allWeight=0, literalHeads=0, scoped=0, scopedW=0;
 for(let k=0;k<=9;k++){
  const W=fact[9-k], excluded=1<<k;
  function go(n,used,t){
   if(n){for(let z=1023&~used;z;z&=z-1){const bit=z&-z;go(n-1,used|bit,t+String(31-Math.clz32(bit)));}return;}
   all++;allWeight+=W;
   const support=used^excluded;
   const r=literalL("1234567",t), h=literalL("76543211",t), y=literalY("088999999",t);
   if(h!==literalL("7654321",t))throw Error("reverse duplication not neutral");
   const expected=(support&1?1:0)+(support&256?2:0)+(support&512?6:0);
   if(y!==expected)throw Error("outside response wrong");
   const id=r+","+h;
   const row=rankRows[id]??={n:0,W:0};row.n++;row.W+=W;
   let P=0,b=10;
   for(const width of [7,8,9]){
    const f=actionFee(width,P);P=f.mask;b=Math.max(0,b-f.cost);
   }
   if(P!==896||b!==7)throw Error("wrong paid prefix");
   literalHeads++;
   if(r===0){fixed.r0.n++;fixed.r0.W+=W;fixed.r0.maxW=Math.max(fixed.r0.maxW,W);return;}
   if(r===1){fixed.r1.n++;fixed.r1.W+=W;return;}
   if(r===2&&h<3){fixed.r2Early.n++;fixed.r2Early.W+=W;return;}
   scoped++;scopedW+=W;
   const K=[id,support].join(":");
   if(!cells.has(K))cells.set(K,{id,support,k,W,n:0,y,a:pop(support&769)});
   const c=cells.get(K);
   if(c.y!==y||c.k!==k||c.W!==W)throw Error("unequal or mixed actual support cell");
   c.n++;
  }
  go(k,excluded,"");
 }
 const listed=[...cells.values()];
 return {all,allWeight, literalHeads,rankRows,fixed,scoped,scopedW,cells:listed};
}
function priceFrontier(arities,P0,max){
 const start=Array.from({length:max+1},()=>new Map());
 start[0].set(P0,{v:1n,seq:[]});
 for(let spent=0;spent<=max;spent++)for(const [P,{v,seq}] of start[spent])for(let w=1;w<=9;w++){
  const {cost,mask}=actionFee(w,P),d=spent+cost;if(d>max)continue;
  const z=v*BigInt(arities[w-1]);
  if(!start[d].has(mask)||start[d].get(mask).v<z)start[d].set(mask,{v:z,seq:[...seq,w]});
 }
 const frontier=start.map(D=>[...D.values()].reduce((a,b)=>a.v>=b.v?a:b,{v:0n,seq:[]}));
 return {A:frontier.map(q=>q.v),detail:frontier.map(({v,seq},d)=>({d,v:String(v),seq,statesAtDebit:start[d].size}))};
}
function dual(b,B){
 // Represent a line as (an+bn*x)/den, x=1/A.
 const Q=B.slice(0,b).map((a,d)=>({xDen:a,y:BigInt(b-d)}));const fit=[];
 const add=(an,bn,den)=>{
  if(den<0n){an=-an;bn=-bn;den=-den;}
  if(den<=0n||an<0n||bn<0n)return;
  if(Q.some(o=>(an-o.y*den)*o.xDen+bn<0n))return;
  if(!fit.some(o=>o.an*den===an*o.den&&o.bn*den===bn*o.den))fit.push({an,bn,den});
 };
 add(BigInt(b),0n,1n);
 for(let i=0;i<b;i++){
  const p=Q[i];add(0n,p.y*p.xDen,1n);
  for(let j=0;j<i;j++){
   const q=Q[j];
   // Subtract the two exact integer-scaled line equations.
   const det=p.xDen-q.xDen;
   const an=p.y*p.xDen-q.y*q.xDen;
   const bn=(q.y*det-an)*q.xDen;
   add(an,bn,det);
  }
 }
 return fit;
}
function caps(cells,b,B){
 const fit=dual(b,B), results={}, uses={}, cByN={};
 let raw=0, W=0, totalN=0;
 for(const {id,n,W:w,a} of cells){
  let opt=null, bestN=0n,bestD=1n;
  for(let i=0;i<fit.length;i++){
   const {an,bn,den}=fit[i],num=an*BigInt(n)+bn;
   if(opt===null||num*bestD<bestN*den){opt=i;bestN=num;bestD=den;}
  }
  if(opt===null)throw Error("no feasible line");
  const v=Number(bestN/bestD), line=fit[opt];
  const R=results[id]??={n:0,W:0,v:0,cells:0,byA:{}};
  R.n+=n;R.W+=n*w;R.v+=w*v;R.cells++;
  const S=R.byA[a]??=[0,0,0];S[0]+=n;S[1]+=n*w;S[2]+=w*v;
  uses[opt]=(uses[opt]??0)+1; cByN[n]={cap:v,line:opt};
  raw+=w*v;W+=n*w;totalN+=n;
 }
 return {b,raw,W,totalN,count:cells.length,results,uses,lines:fit.map(o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,String(v)]))),cByN};
}
function full(){
 const t=Date.now(), A=arities(), W=rootWorlds(), core=priceFrontier(A.rows.map(r=>r.arity),896,8);
 const capsAll=[7,8,9].map(b=>caps(W.cells,b,core.A));
 const {scoped,scopedW,fixed}=W;
 const cut={publishedLower:15442046,oldAllowance:4108320+3595130+1411672,
  actualR0General:Math.max(9*fixed.r0.maxW,8*fixed.r0.W), 
  afterR0Immediate:9*fixed.r0.maxW,afterR0PhysicalQuestion:8*fixed.r0.W};
 cut.rawFamily=cut.oldAllowance+capsAll[0].raw;cut.gap=cut.publishedLower-cut.rawFamily;
 cut.rawFamilyAnyR0=cut.actualR0General+3595130+1411672+capsAll[0].raw;cut.gapAnyR0=cut.publishedLower-cut.rawFamilyAnyR0;
 if(W.all!==986410||W.allWeight!==3628800||scopedW!==1530768||Object.keys(capsAll[0].results).length!==19||
  core.A.slice(0,7).map(Number).join(",")!=="1,16,192,1728,10368,51840,311040"||
  capsAll[0].raw!==5678245||capsAll[1].raw!==7209013||cut.gapAnyR0!==609799||scoped===0)throw Error("certificate");
 return {arity:A, worlds:{...W,cells:W.cells.length}, frontier:core.detail,caps:capsAll,cut,elapsedMs:Date.now()-t};
}
const result=full();
if(typeof module!=="undefined"&&module.exports)process.stdout.write(JSON.stringify(result)+"\n");
return result;