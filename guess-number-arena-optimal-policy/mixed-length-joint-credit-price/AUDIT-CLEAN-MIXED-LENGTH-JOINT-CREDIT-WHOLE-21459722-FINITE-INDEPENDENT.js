"use strict";
const MIX_PINS=["32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf","8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4","e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd","bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b","2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178","12f9595097efe93fd625c9d41ac3de6e8d02dd54f8a37eaaa6e06ecc0ca7302e","7c728175de6a11ef34d1b68704e67ce1e88ee5e105fe258d8510f885fd224d5f","a3d335403925f3b3864c8968ddd8e0111e38da84a2986a7c82500249bdf13fd4","ee57f99ad9c67776f57dbfee7523fd369338ef36868a635381d645dd1e410cfc","9c26c7573c8a5edb61d623614bdcebdca9a479430ad2a999596b700e31bd7eba"];

function finiteCore(){
 const now=Date.now(), rr=n=>Array.from({length:n},(_,i)=>i);
 const ck=(ok,s)=>{if(!ok)throw Error(s);}, pop=n=>{let v=0;for(;n;n&=n-1)v++;return v;};
 const f=[1];for(let i=1;i<=9;i++)f.push(f[i-1]*i);const W=f.slice().reverse();
 const R=rr(10).map(()=>rr(10).fill(1)), Y=rr(10).map(()=>rr(10).fill(1));
 const patterns=rr(10).fill(0);
 function sweepR(w){
  const q=[], src=new Int8Array(10), dst=new Int8Array(10), parent=new Int8Array(10);
  function visit(m){
   if(q.length<w){for(let j=0;j<=m;j++){q.push(j);visit(Math.max(m,j+1));q.pop();}return;}
   patterns[w]++;
   const edges=[], pos=[];
   for(let j=1;j<w;j++){
    const a=q[j-1],b=q[j];
    if(a===b){pos.push(0);continue;}
    const e=10*a+b;i: {let h=edges.indexOf(e);if(h<0){h=edges.length;edges.push(e);}pos.push(1<<h);}
   }
   const best=new Map();
   for(let bits=0;bits<1<<edges.length;bits++){
    src.fill(0);dst.fill(0);for(let i=0;i<m;i++)parent[i]=i;
    let used=0,legal=true;
    for(let i=0;i<edges.length;i++)if((bits>>i)&1){
     let a=Math.floor(edges[i]/10),b=edges[i]%10;
     if(src[a]||dst[b]){legal=false;break;}src[a]=1;dst[b]=1;used|=(1<<a)|(1<<b);
     let x=a,y=b;while(parent[x]!==x)x=parent[x];while(parent[y]!==y)y=parent[y];
     if(x===y){legal=false;break;}parent[x]=y;
    }
    if(!legal)continue;
    let n=0,key=0;
    for(let i=0;i<=pos.length;i++){
     if(i<pos.length&&(bits&pos[i])){n++;continue;}
     for(let j=0;j<n;j++)key+=(n-j)*10**j;
     n=0;
    }
    const occ=pop(used),old=best.get(key);
    if(old===undefined||occ<old)best.set(key,occ);
   }
   const c=rr(10).fill(0);for(const n of best.values())for(let j=n;j<=9;j++)c[j]++;
   for(let k=0;k<=9;k++)R[w][k]=Math.max(R[w][k],c[k]);
  }
  visit(0);
 }
 function sweepY(w){
  const a=[];
  function rec(rem,l){
   if(rem){for(let j=l;j<=rem;j++){a.push(j);rec(rem-j,j);a.pop();}return;}
   let D=[1];for(const e of a){D.push(0);for(let j=D.length-1;j>0;j--)D[j]|=D[j-1]<<e;}
   let z=0;for(let k=0;k<=9;k++){z|=D[k]||0;Y[w][k]=Math.max(Y[w][k],pop(z));}
  }
  rec(w,1);
 }
 for(let w=1;w<=9;w++){sweepR(w);sweepY(w);}
 ck(patterns[8]===4140&&patterns[9]===21147&&R[1].every(x=>x===1),"literal equality and empty unary R");
 function mode(a,k,w){
  if(a===0)return Y[w][k];
  if(a===2)return Math.min(k,w)+1;
  if(a===3)return R[w][k];
  if(w===1)return k?2:1;
  let m=1;for(let c=1;c<w;c++)m=Math.max(m,(1+Math.min(k,c))*(1+Math.max(0,Math.min(w,k)-c)));return m;
 }
 const any=rr(10).map(k=>rr(10).map(w=>w?Math.max(...rr(4).map(a=>mode(a,k,w))):1));
 const arityMs=Date.now()-now;
 const memo=new Map;
 function curve(k,b,P,S){
  const id=[k,b,P,S].join("/");if(memo.has(id))return memo.get(id);
  const a=rr(10).map(x=>S===0?+(b>=x):Math.max(0,b+S-1-x));
  if(b>0)for(let w=1;w<=9;w++){
   const fee=1+((P>>w)&1), B=Math.max(0,b-fee), v=curve(k,B,P|1<<w,S);
   for(let x=0;x<10;x++)a[x]=Math.max(a[x],any[k][w]*v[x]);
  }
  memo.set(id,a);return a;
 }
 // S=0 occupancy, S=1 unshifted price, S=2 +1 shifted price.
 function fn(h,w,u,a){
  const n=h.reduce((s,x)=>s+x,0);if(!n)return {raw:0};
  const b=9-1-Number(w===u), mask=(1<<w)|(1<<u), raw=h.reduce((s,x,j)=>s+W[j]*x,0);
  let stop=Math.max(0,10*W[h.findIndex(v=>v>0)]-raw);
  let cum=0,Q=[0,0], occ=[0,0];const Z=rr(b+1).fill(0),T=Z.slice();
  for(let k=0;k<=9;k++){
   cum+=h[k];const scope=mode(a,k,u);
   const p=curve(k,b,mask,2),z=curve(k,b,mask,1),c=curve(k,b,mask,0);
   const d=W[k]-(W[k+1]||0);
   if(d){
    const keep=(C,H)=>Math.min(...rr(b+2).map(x=>x*H+scope*C[x]));
    Q[0]+=d*keep(p,cum);Q[1]+=d*keep(z,cum-+(cum===n));
   }
   for(let t=0;t<=b;t++){
    const n0=Math.min(h[k],Math.max(0,Math.min(n,scope*c[t])-Z[t]));
    Z[t]+=n0;occ[0]+=n0*W[k];
    if(t){const nn=Math.min(h[k],Math.max(0,Math.min(n-1,scope*c[t])-T[t]));
     T[t]+=nn;occ[1]+=nn*W[k];}
   }
  }
  return {raw:Math.max(stop,Math.min(Q[0],occ[0])-raw,Math.min(Q[1],occ[1])),b,mask,stop,price:Q,occupancy:occ,rawMass:raw};
 }
 return {fn,arityMs,patterns,any,Y,R};
}

function finiteLedger(I,OLD,historical,frozen,core,selectCut){
 const t0=Date.now(), ck=(ok,s)=>{if(!ok)throw Error(s);};
 const S=1000000n, TAX=550000n, REFUND=200000n, LIM=21459722849768n, n10=Array.from({length:10},(_,i)=>i);
 const fn=[1];for(let i=1;i<=9;i++)fn.push(fn.at(-1)*i);const W=fn.slice().reverse();
 const H=JSON.parse(historical), Z=JSON.parse(frozen), Safe=new Map(JSON.parse(OLD.match(/const SAFE=new Map\((\[\[.*?\]\])\);/s)[1]));
 const shape=v=>v.filter(x=>x).sort((a,b)=>a-b).join();
 const key9=v=>shape(v)+":"+v[9], key78=v=>shape(v)+":"+[v[2],v[8],v[9]].join();
 const rowkey=a=>a.pt.join()+":"+a.e9;
 function root(w,key){
  const M=new Map(), v=[];
  function go(i,s){if(i===9){v[9]=s;const k=key(v);M.set(k,(M.get(k)||0)+1);return;}
   for(let j=0;j<=s;j++){v[i]=j;go(i+1,s-j);}
  }go(0,w);return M;
 }
 const M9=root(9,key9), all9=[...M9.values()].reduce((s,x)=>s+x,0);
 ck(M9.size===97&&all9===48620&&[...M9.keys()].every(k=>Safe.has(k)),"physical Y9 group ledger");
 const oldControls=[...Safe].filter(([k,s])=>BigInt(s)>=21520423000000n).map(([k])=>k);
 ck(H.length===43&&new Set(H.map(rowkey)).size===43&&H.every(x=>oldControls.includes(rowkey(x))&&M9.get(rowkey(x))===x.n&&key9(x.wT[0])===rowkey(x)),"all old physical active identities");
 const prior=[["1,1,1,1,1,1,3:0","21234916816788"],["1,1,1,1,1,1,3:1","21216382698945"],["1,1,1,1,1,1,3:3","21218789208291"],["1,1,1,1,1,2,2:2","21224354078526"],["1,1,1,1,1,2,2:0","21230578201809"]];
 const M=new Map(Safe);for(const x of H)M.set(rowkey(x),x.t);for(const e of prior)M.set(...e);
 const need=new Set([...M].filter(([,n])=>BigInt(n)>LIM).map(([k])=>k));
 const physicalNew=Z.Y9Targeted.reduce((n,x)=>{const k=rowkey(x);ck(need.delete(k)&&M9.get(k)===x.n&&key9(x.wT[0])===k,"targeted physical control group");M.set(k,x.t);return n+x.n;},0);
 ck(need.size===0&&physicalNew===9828&&Z.Y9Ledger.length===M.size&&Z.Y9Ledger.every(([k,v])=>M.get(k)===v),"exact complete Y9 ledger values");
 const high=[...M].sort((a,b)=>BigInt(a[1])>BigInt(b[1])?-1:1);
 ck(high[0][1]==="21457752132748"&&high[1][1]===high[0][1],"unmodified inherited Y9 controllers");
 const support=[];for(let mask=0;mask<1024;mask++){
  const live=n10.filter(n=>(mask>>n)&1),k=live.length;
  if(k<=9&&!(mask>>k&1))support.push({k,live});
 }
 ck(support.length===512,"real support count");
 const counts=(v)=>{const A=n10.map(()=>n10.map(()=>0));for(const {k,live} of support){const r=live.reduce((s,j)=>s+v[j],0);A[r][k]+=fn[k];}return A;};
 const checked=[];
 for(const m of [7,8,9]){
  const old=selectCut(m), rows=m===9?Z.Y9Targeted.map(x=>({win:x.wT[0]})):Z["Y"+m].rank;
  if(m<9){const R=root(m,key78), a=JSON.parse(I[m===7?3:4]).flatMap(q=>q.groups.map(x=>q.p.join()+":"+x.A.join()));
   ck(a.length===R.size&&new Set(a).size===a.length&&a.every(k=>R.has(k))&&[...R.values()].reduce((s,x)=>s+x,0)===Z["Y"+m].n,"Y7/Y8 true fixed manifest cover");
  }
  ck(core.Y.every((x,k)=>x.every((z,j)=>z===old.Y[k][j]))&&core.R.every((x,k)=>x.every((z,j)=>z===old.R[k][j])),"independently obtained physical relaxed arities");
  const rec=[];
  for(const a of rows){
   ck(a.win.reduce((s,x)=>s+x,0)===m,"physical root width");
   const A=counts(a.win), rawMass=A.map(h=>h.reduce((s,n,j)=>s+n*W[j],0)), worlds=A.reduce((s,r)=>s+r.reduce((x,v)=>x+v,0),0);
   ck(rawMass.reduce((s,x)=>s+x,0)===3628800&&worlds===986410,"full real root normalization");
   if(a.example)for(const [r,mx,M0,oldStop] of a.example.ex){
    const l=n10.filter(k=>A[r][k]);const wm=Math.max(0,...l.map(k=>W[k]));
    const middle=A[r].slice(2,6).reduce((s,n,j)=>s+n*W[j+2],0);
    const stop=l.reduce((s,k)=>{const v=(10n*BigInt(W[k])-BigInt(rawMass[r]+a.P[r]))*S-(k<=1?TAX*BigInt(W[k]):0n)+REFUND*BigInt(middle-(k>=2&&k<=5?W[k]:0));return s>v?s:v;},0n);
    ck(wm===mx&&M0===rawMass[r]&&stop===BigInt(oldStop),"literal mass/tilted stop/price anchors");
   }
   let raw=0,L=[0,0],match=0,reuse=0,compulsory=0,occupied=0,price=0;
   for(let r=0;r<=m;r++){
    const h=A[r];let q=0;
    for(let w=1;w<=9;w++)for(let mode=0;mode<4;mode++){
     const v=core.fn(h,m,w,mode);ck(v.raw===old.CUT(h,w,mode),"independent price/occupancy disagreement " + [m,r,w,mode,h]);
     if(v.price){if(v.b===7){ck(w===m&&v.mask===(1<<m),"literally reused width");reuse++;}else ck(w!==m&&v.b===8&&(v.mask&(1<<m))&&(v.mask&(1<<w)),"fresh physical width");
      if(v.raw===v.price[0]-v.rawMass)compulsory++;
      if(v.raw===v.occupancy[1])occupied++;if(v.raw===v.price[1])price++;
     }
     match++;q=Math.max(q,v.raw);
    }raw+=q;
   }
   rec.push({win:a.win,rawMass,purePriceAndOccupancyWhole:raw,comparisons:match,reuse,compulsory,occupied,price});
  }
  checked.push({m,elapsed:Date.now()-t0,roots:rec});
 }
 const caps=[21316587,21402843,Math.floor(Z.Y7.rank[0].max/1e6),Math.floor(Z.Y8.rank[0].max/1e6),Number(BigInt(high[0][1])/S),Number(LIM/S),21374970,21383859,21191303,362880];
 ck(Math.max(...caps)===21459722,"integer global max floor");
 return {elapsed:Date.now()-t0,coverage:{n9:all9,groups:M9.size,old:H.reduce((s,x)=>s+x.n,0),selected:physicalNew,prior:prior.reduce((s,[k])=>s+M9.get(k),0)},Y9top:high.slice(0,4),
   Y9Ledger:[...M],checked,caps};
}

function swapOnce(s,a,b){if(s.split(a).length!==2)throw Error(a);return s.replace(a,b);}
function cutMake(k,m,exp=false){
 k=swapOnce(k,"b=8- +(u===9),M=(1<<9)|(1<<u)","b=8- +(u==="+m+"),M=(1<<"+m+")|(1<<u)");
 return new Function("module",k+(exp?"\nreturn {CUT,Y,R};":"\nreturn CUT;"))({});
}
function width78(I,k,m){
 const start=Date.now();
 let z=I[5],cut=cutMake(k,m);
 z=swapOnce(z,"let lh=optRaw,rowA=[];","let lh=optRaw,rowA=[],HIS=Array.from({length:10},(_,k)=>rows[k][r]?rows[k][r].mass/E.W[k]:0);");
 z=swapOnce(z,"if(r===0)zActs.push(zval);","zval=Math.min(zval,1000000*CUT(HIS,a,mode)-price);if(r===0)zActs.push(zval);");
 z=swapOnce(z,"const GOAL=21493591999999;","const GOAL="+(m===7?"99999999999999":"21468300999999")+";");
 if(m===7)z=swapOnce(z,"for(let m of [8])","for(let m of [7])");
 const A=I.slice(0,5).map(JSON.parse);
 const o=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE","CUT",z)(A.slice(0,3).flat(),{7:A[3],8:A[4]},614741430516n,270409302672n,429175290192n,550000n,false,true,cut);
 return {width:m,elapsed:Date.now()-start,data:o.OUT.find(a=>a.m===m),reopened:o.stats.positive?.length??0,oldZero:o.stats.n??0};
}
function width9(I,k,y,records){
 const start=Date.now(),cut=cutMake(k,9,true), A=I.slice(0,3).map(JSON.parse);
 const keys=new Set(records.map(x=>x.pt.join()+":"+x.e9));
 const p=y.indexOf("function stopTilt"),q=y.indexOf("const fun=");if(p<0||q<p)throw Error("old proof header");
 const D=new Function("inputs",y.slice(p,q)+"\nreturn {full,SAFE,pins,sky};")(A);
 let z=swapOnce(D.full,"if(BigInt(SAFE.get(pt.join()+':'+e9))<21520423000000n)continue;","if(!TARGET.has(pt.join()+':'+e9))continue;");
 z=swapOnce(z,"q=-price,lr=-price,n1=pre.reduce","q=-price,lr=-price,HIS=counts.map((M,k)=>M.get(pre[k])[r]),n1=pre.reduce");
 z=swapOnce(z,"let v=t+TAX*B(short);if(v>lr)lr=v;","let v=t+TAX*B(short),jc=B(CUT(HIS,a,u))*D0-price;if(jc<v)v=jc;if(v>lr)lr=v;");
 const g=new Function("sky","TAX","FIX","SAFE","SELECT","REPORT","NO_THIN","TARGET","CUT",z)(D.sky,660000n,D.pins,D.SAFE,[],[],false,keys,cut.CUT);
 return {width:9,elapsed:Date.now()-start,rows:g.filter(x=>x.n).map(({pt,e9,n,t,wT})=>({pt,e9,n,t,wT})),SAFE:[...D.SAFE]};
}

if(typeof process!=="undefined"&&process.versions?.node){
 const fs=require("node:fs"),H=x=>require("node:crypto").createHash("sha256").update(x,"utf8").digest("hex");
 const full=process.argv.includes("--full"), args=process.argv.slice(2).filter(s=>s!=="--full");
 if(args.length!==10)throw Error("pass: three skyline files, Y7 manifest, Y8 manifest, Y8 pinned proof, historical Y9 pinned proof, pointwise kernel, historical Y9-43 ledger, frozen whole result");
 const a=args.map(p=>fs.readFileSync(p,"utf8"));
 for(let i=0;i<a.length;i++)if(H(a[i])!==MIX_PINS[i])throw Error("input pin "+i);
 const k=a[7], B=finiteCore(), emit=(x,v)=>console.log(JSON.stringify({kind:x,result:v}));
 const aB=finiteLedger(a.slice(0,6),a[6],a[8],a[9],B,m=>cutMake(k,m,true));
 emit("INDEPENDENT-B",{arity:{patterns:B.patterns,R:B.R,Y:B.Y,elapsed:B.arityMs},...aB});
 if(full){
  const D=JSON.parse(a[9]);
  for(const m of [7,8]){
   const o=width78(a.slice(0,6),k,m);emit("SHARED-C-Y"+m,o);
   if(JSON.stringify(o.data)!==JSON.stringify(D["Y"+m])||o.reopened!==0)throw Error("Y7/Y8 mismatch");
  }
  const o=width9(a.slice(0,6),k,a[6],D.Y9Targeted);
  emit("SHARED-C-Y9",o);
  const K=z=>JSON.stringify(z.map(x=>[x.pt.join()+":"+x.e9,x.n,x.t,x.wT]).sort());
  if(K(o.rows)!==K(D.Y9Targeted))throw Error("Y9 mismatch");
 }
}
