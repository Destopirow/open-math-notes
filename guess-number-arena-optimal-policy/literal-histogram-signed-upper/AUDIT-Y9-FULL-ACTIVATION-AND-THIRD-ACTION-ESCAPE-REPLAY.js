'use strict';
// A nonauthor physical/root aggregation, with explicitly acknowledged shared proof kernels.
// Only seven pinned TEAM mathematical proof blobs are permitted. No PLAN,
// judge implementation, entrant software, or contestant datasets.
const fs=require('node:fs'),crypto=require('node:crypto');
const h=['261341f5dab79c5278909a1b086ff1a7f5ba41b2','c6bf7e0e8f91147ffce171fc2c0469ccb51be52b','a00c8640100d05012432b5c8f6e4a1cbef2e5997','f67c77a0caaf96214ad557699fcac46a65ccb16a','a116ad3681604c4b0077ad7cbc5e6accfdb08a10','2f6d1769446b8fd1ce410a3be97ae808e9a68bc9','0aa89ae22ef7fdb3b976658a81cf447e39208aab'];
if(process.argv.length!==h.length+2)throw Error('pass six proof inputs in author-documented order, then public protected master');
const b=process.argv.slice(2).map((p,i)=>{
 const bytes=fs.readFileSync(p);
 if(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!==h[i])throw Error('wrong public blob '+i);
 return bytes.toString('utf8');
});
function prepareInputs(blobs,old){
 const [literal,s1,s2,s3,recursive,rTail]=blobs;
 const s=literal.slice(literal.indexOf("function makeEngine"),literal.indexOf("function catalogAudit"));
 const mix=s.replace("function chain(k,m,price,mask,d) {","function chain(k,m,price,mask,d,only=0) {").replace("[k,price?m:0,price,mask,d].join('/')","[k,price?m:0,price,mask,d,only].join('/')").replace("if(d<8)for(let a=1;a<=9;a++){","if(d<8)for(let a=1;a<=9;a++){if(only&&only!==a)continue;").replace("function value(k,m,price,n){","function value(k,m,price,n,only=0){").replace("chain(k,m,price,1<<(m-1),0)","chain(k,m,price,1<<(m-1),0,only)").replace("return {root,partitions,N,W,F,kraft,value}","return {root,partitions,N,W,F,kraft,value,chain}");
 const a=old.indexOf('"const modeShapeMemo'),b=old.indexOf('+";const E=makeEngine(sky);',a);
 if(a<0||b<0||!mix.includes("0,only"))throw Error("trusted child boundary");
 const mode=JSON.parse(old.slice(a,b)).replace("let acc=stop>0n?stop:0n;","let acc=0n;");
 if(!mode.includes("let acc=0n;"))throw Error("forced kernel");
 const base=recursive.split("const bounds=[]")[0].replace('const tails=[[Array.from','R=R.map((x,j)=>Math.min(x,('+rTail+')[k][a-1][j]));\nconst tails=[[Array.from');
 return new Function("sky",base+mix+mode+";return {E:makeEngine(sky),contracts};")(JSON.parse(s1).concat(JSON.parse(s2),JSON.parse(s3)));
}

function independent(blobs,old){
 const {E,contracts}=prepareInputs(blobs,old);
 const unit=1000000n,B=BigInt, max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
 for(let a=1;a<=9;a++)for(let k=0;k<=9;k++){
  let b=9-(a===9?2:1),d=9-b,mask=256|(1<<(a-1)),h=E.chain(k,9,0,mask,d);
  if(h[0][0]!==0||(h[1][1]-h[0][1])/B(h[1][0])+h[0][1]!== B(b*E.W[k])*unit)throw Error('real history singleton');
 }
 function* weakParts(n,lo=1){if(!n){yield [];return}for(let j=lo;j<=n;j++)for(const r of weakParts(n-j,j))yield [j,...r];}
 function setup(part){
  const count=Array(10).fill(0);count[0]=10-part.length;for(let p of part)count[p]++;
  const tables=count.map((size,e)=>{
   if(!size)return null;
   let letters=[];for(let j=0;j<10;j++)for(let i=0;i<count[j]-(j===e?1:0);i++)letters.push(j);
   if(letters.length!==9)throw Error("absent identity");
   const tbl=Array.from({length:10},()=>Array(10).fill(0));
   for(let b=0;b<512;b++){
    let k=0,r=0;for(let j=0;j<9;j++)if(b>>j&1){k++;r+=letters[j];}
    tbl[k][r]+=E.F[k];
   }
   for(let k=0;k<10;k++)if(tbl[k].reduce((a,b)=>a+b,0)!==E.N[k])throw Error("physical subsets");
   return tbl;
  });
  return {count,tables,pt:part.join()};
 }
 const memo=new Map;
 function primitive(k,r,price,ways){
  const key=[k,+(r>0),price,ways].join();
  if(memo.has(key))return memo.get(key);
  let u=(k===9&&r>0&&price===100000)?1102081485360n:E.value(k,9,price,ways);
  if(k===2&&r>0){
   const w=5040000000n,p=B(price)*unit,w1=8n*w-p/25n,w2=7n*w-p/500n;
   if(w2>=6n*w&&7n*w-p/25n<=2n*w2)u=min(u,max(B(ways)*w2+B(ways<=4?ways:3)*max(0n,w1-w2),B(10-ways)*w-p));
  }
  memo.set(key,u);return u;
 }
 function cap(pt,k,e,r,p,n){
  let x=primitive(k,r,p,n);
  if(pt==="1,1,2,2,3"&&k===8&&e===0&&r===9&&p===100000&&n===161280)x=min(x,593781554154n);
  return x;
 }
 function offset(v){return B(v.reduce((a,b)=>a+b,0))*unit}
 function score(g,e9,price,protected8){
  const memo=new Map, count=g.count.slice();count[e9]--;
  const w=g.tables.map((tt,e)=>tt&&tt.map((h,k)=>h.reduce((v,n,r)=>v+(n?(protected8?cap(g.pt,k,e,r,price[r],n):primitive(k,r,price[r],n)):0n),0n)));
  function match(k){
   if(k===9)return 0n;
   const key=count.join(",");if(memo.has(key))return memo.get(key);
   let best=-1n;
   for(let e=0;e<10;e++)if(count[e]){
    count[e]--;best=max(best,w[e][k]+match(k+1));count[e]++;
   }
   memo.set(key,best);return best;
  }
  return offset(price)+w[e9][9]+match(0);
 }
 function evaluate(g,e9,price,capBefore){
  const ac=[...Array(36)].map((_,x)=>[1+(x>>2),x&3]);
  const count=g.count.slice();count[e9]--;
  const map=new Map;
  for(let k=0;k<=9;k++)for(let e=0;e<10;e++)if(g.tables[e]&&(k===9?e===e9:count[e]>0)){
   const rws=g.tables[e][k].map((n,r)=>{
    if(!n)return null;
    const p=price[r],u=cap(g.pt,k,e,r,p,n),stop=max(0n,B((10-n)*E.W[k]-p)*unit);
    const per=Array.from({length:9},(_,i)=>min(u,E.value(k,9,p,n,i+1)));
    let forced=[],permissive=[];
    for(const [a,m] of ac){
     let raw=contracts(E,k,9,p,n,a,m);
     forced.push(min(raw,per[a-1]));
     permissive.push(min(max(raw,stop),per[a-1]));
    }
    return {period:per,forced,permissive,n,w:E.W[k],u};
   });
   map.set(10*k+e,rws);
  }
  let n=0, best=[-1n,-1n,-1n], row=[],gen=[];
  function rec(k){
   if(k===9){
    gen[9]=map.get(90+e9);row[9]=e9;n++;
    let totals=Array(3).fill(offset(price));
    for(let r=0;r<10;r++){
     let per=Array(9).fill(0n), f=Array(36).fill(0n), old=Array(36).fill(0n);
     let W=0,hi=0;
     for(let k=0;k<10;k++){
      const c=gen[k][r];if(!c)continue;W+=c.n*c.w;hi=Math.max(hi,c.w);
      for(let j=0;j<9;j++)per[j]+=c.period[j];
      for(let j=0;j<36;j++){f[j]+=c.forced[j];old[j]+=c.permissive[j];}
     }
     let m0=per.reduce(max),m1=old.reduce(max),m2=f.reduce(max);
     let stop=max(0n,B(10*hi-W-price[r])*unit);
     totals[0]+=m0;totals[1]+=m1;totals[2]+=max(stop,m2);
    }
    if(totals[0]>capBefore||totals[1]>totals[0]||totals[2]>totals[0])throw Error("bound hierarchy");
    for(let l=0;l<3;l++)best[l]=max(best[l],totals[l]);return;
   }
   for(let e=0;e<10;e++)if(count[e]){
    count[e]--;row[k]=e;gen[k]=map.get(10*k+e);rec(k+1);count[e]++;
   }
  }
  rec(0);
  let expected=E.F[9];for(let q of count)expected/=E.F[q];
  if(n!==expected)throw Error("identity factorial");
  return {n,best};
 }
 let attempts=0, rows=[];
 for(const part of weakParts(9)){
  const g=setup(part);
  for(let e9=0;e9<10;e9++)if(g.count[e9]){
   const prices=[375000,...Array(9).fill(100000)];
   let current=score(g,e9,prices,false);
   if(current/unit>21724386n)for(let sweep=0;sweep<2;sweep++)for(let r=1;r<10;r++)if(r!==9-e9){
    let winning=prices[r];
    for(const p of [10000,30000,60000,100000,150000,225000,300000]){
     prices[r]=p;let got=score(g,e9,prices,false);attempts++;
     if(got<current){winning=p;current=got;}
    }
    prices[r]=winning;
   }
   if(current!==score(g,e9,prices,false)) throw Error('repricing');
   const b=score(g,e9,prices,true);
   const v=evaluate(g,e9,prices,b);
   rows.push({pt:part,e9,prices,b,n:v.n,w:v.best[0],o:v.best[1],f:v.best[2]});
  }
 }
 const select=(a,key)=>a.reduce((x,y)=>x[key]>y[key]?x:y);
 const active=rows.filter(x=>x.n),rest=rows.filter(x=>!x.n);
 return {attempts,groups:rows.length,active:active.length,identities:active.reduce((a,b)=>a+b.n,0),activeOld:select(active,'o'),activeNew:select(active,'f'),oldController:rows.find(x=>x.e9===0&&x.pt.join()==='1,1,1,3,3'), peaks:rows.filter(x=>x.f===select(rows,'f').f),globalY9:select(rows,'f'),rootMaxOld:select(rows,'o'),activeRows:active};
}
function prepareDiagnosticInputs(blobs,old){
 const [literal,s1,s2,s3,recursive,rTail]=blobs;
 const s=literal.slice(literal.indexOf("function makeEngine"),literal.indexOf("function catalogAudit"));
 const mix=s.replace("  fix(1,stop(1));fix(n,stop(n));","  if(!only){fix(1,stop(1));fix(n,stop(n));}").replace("function chain(k,m,price,mask,d) {","function chain(k,m,price,mask,d,only=0) {").replace("[k,price?m:0,price,mask,d].join('/')","[k,price?m:0,price,mask,d,only].join('/')").replace("if(d<8)for(let a=1;a<=9;a++){","if(d<8)for(let a=1;a<=9;a++){if(only&&only!==a)continue;").replace("function value(k,m,price,n){","function value(k,m,price,n,only=0){").replace("chain(k,m,price,1<<(m-1),0)","chain(k,m,price,1<<(m-1),0,only)").replace("return {root,partitions,N,W,F,kraft,value}","return {root,partitions,N,W,F,kraft,value,chain}");
 const a=old.indexOf('"const modeShapeMemo'),b=old.indexOf('+";const E=makeEngine(sky);',a);
 if(a<0||b<0||!mix.includes("0,only"))throw Error("trusted child boundary");
 const mode=JSON.parse(old.slice(a,b)).replace("let acc=stop>0n?stop:0n;","let acc=0n;");
 if(!mode.includes("let acc=0n;"))throw Error("forced kernel");
 const base=recursive.split("const bounds=[]")[0].replace('const tails=[[Array.from','R=R.map((x,j)=>Math.min(x,('+rTail+')[k][a-1][j]));\nconst tails=[[Array.from');
 return new Function("sky",base+mix+mode+";return {E:makeEngine(sky),contracts};")(JSON.parse(s1).concat(JSON.parse(s2),JSON.parse(s3)));
}

function escape(E) {
 const Z=[1,2,3,8],D=1000000n,P=375000,targets=[];
 for(let mask=0;mask<16;mask++){const t=Z.filter((_,i)=>mask>>i&1);if(!t.includes(t.length))targets.push(t);}
 const result=[];
 for(let width=3;width<=8;width++){
  const M=256|(1<<(width-1)), d=1, penalty=BigInt(P)*D/BigInt(E.kraft(256,d));
  const tab=Array.from({length:5},(_,k)=>Array.from({length:10},(_,a)=>{
   const C=E.chain(k,9,P,M,d,a);
   return Array.from({length:E.N[k]+1},(_,n)=>{
    if(!n)return 0n;
    let j=1;while(C[j][0]<n)j++;
    const [x,y]=C[j-1], [xx,yy]=C[j],u=(yy-y)*BigInt(n-x),v=BigInt(xx-x);
    return y+u/v+(u>0n&&u%v?1n:0n);
   })
  }));
  let count=0,base=-1n,refined=-1n,witness;
  for(let i=0;i<=width;i++)for(let j=0;j<=width-i;j++)for(let k=0;k<=width-i-j;k++)for(let l=0;l<=width-i-j-k;l++){
   const m=[i,j,k,l], h=Array.from({length:width+1},()=>Array(5).fill(0));
   for(const t of targets){const r=t.reduce((acc,x)=>acc+m[Z.indexOf(x)],0);h[r][t.length]+=E.F[t.length]}
   count++;let b=0n,e=0n;
   for(const n of h){
    if(n.every(v=>v===0))continue;
    const base=n.reduce((s,v,k)=>s+tab[k][0][v],0n);
    const W=n.reduce((s,v,k)=>s+v*E.W[k],0),w=E.W[n.findIndex(x=>x)];
    let best=BigInt(9*w-W)*D-penalty;if(best<0n)best=0n;
    for(let a=1;a<=9;a++){let x=n.reduce((s,v,k)=>s+tab[k][a][v],0n);if(x>best)best=x}
    b+=base;e+=best<base?best:base;
   }
   if(b>base)base=b;if(e>refined)refined=e;
   if(width===8&&m.join()==='1,1,2,4')witness={e,h,m,M,d};
  }
  result.push({width,count,base,refined,witness});
 }
 return result;
}
const out=independent(b.slice(0,6),b[6]), diagnostic=escape(prepareDiagnosticInputs(b.slice(0,6),b[6]).E);
if(out.attempts!==448||out.groups!==97||out.identities!==48620||
  out.globalY9.f!==21680788871176n||out.peaks.length!==2||
  out.oldController.b!==21682182233638n||out.oldController.f!==21666742042268n||
  diagnostic.map(x=>String(x.refined)).join()!=='3981585000000,3981585000000,4007655000000,4007655000000,4033725000000,4059795000000')
  throw Error('replay mismatch');
console.log(JSON.stringify({out,diagnostic},(_,x)=>typeof x==='bigint'?String(x):x,2));