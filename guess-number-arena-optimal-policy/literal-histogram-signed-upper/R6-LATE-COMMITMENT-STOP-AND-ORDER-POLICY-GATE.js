"use strict";
const fs=require('node:fs'),crypto=require('node:crypto');
const files=process.argv.slice(2),hash=['261341f5dab79c5278909a1b086ff1a7f5ba41b2','32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd'];
if(files.length!==4)throw Error('team proof js, three pinned skyline json');
const [raw,...sky]=files.map((f,i)=>{const a=fs.readFileSync(f);let digest=i?crypto.createHash('sha256').update(a).digest('hex'):crypto.createHash('sha1').update('blob '+a.length+'\0').update(a).digest('hex');if(digest!==hash[i])throw Error('pinned hash '+i);return a.toString('utf8');});
let src=raw.slice(raw.indexOf("function makeEngine"),raw.indexOf("function catalogAudit")).replace("return {root,partitions,N,W,F,kraft,value};","return {root,partitions,N,W,F,kraft,value,chain};");
const E=new Function("sky",src+"return makeEngine(sky);")(sky.flatMap(JSON.parse));
const result=(()=>{
function choose(n,k){let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;}
function calc(){
const rows=[];
for(let r of [6,7,8]){
 let out=[];
 for(let a=1;a<=9;a++){
  let C=[r,r+1].map(k=>E.chain(k,9,0,256|1<<(a-1),2+(a===9))),memo=[new Map,new Map];
  function cap(c,n){if(!n)return 0n;if(memo[c].has(n))return memo[c].get(n);let H=C[c];for(let i=1;i<H.length;i++)if(n<=H[i][0]){let [x,a]=H[i-1],[y,b]=H[i],d=BigInt(y-x),p=(b-a)*BigInt(n-x),v=a+(p<=0n?p/d:(p+d-1n)/d);memo[c].set(n,v);return v;}throw Error('n');}
  const k=r+1,short=E.F[r]*choose(8,r),withR=choose(7,r-1),withoutR=choose(7,r),A=withR*E.F[k],B=withoutR*E.F[k];
  const base=cap(0,short);let best=Array(4).fill(-1n),wit=Array(4);
  function put(mode,H,w,cut){let v=base+H.reduce((z,x)=>z+cap(1,x),0n);if(v>best[mode]){best[mode]=v;wit[mode]=[w,cut,H];}}
  for(let M=0;M<1<<a;M++){
   let word=Array.from({length:a},(_,i)=>M>>i&1?String(r):"1").join("");
   let ones=[...word].filter(d=>d==="1").length,h=new Map();
   function inc(v,n){if(n)h.set(v,(h.get(v)??0)+n);}
   inc(ones,B);inc(a,A);put(0,[...h.values()],word,null);
   h.clear();inc(ones?1:0,B);
   let forward=0,reverse=0;for(let i=0;i<a-1;i++){forward+=word[i]==="1"&&Number(word[i+1])===r;reverse+=Number(word[i])===r&&word[i+1]==="1";}
   if(!ones||ones===a)inc(1,A);else {inc(forward?2:1,A/2);inc(reverse?2:1,A/2);}
   put(2,[...h.values()],word,null);
   h.clear();inc(0,B);inc(0,A-2*A/k);inc(forward,A/k);inc(reverse,A/k);put(3,[...h.values()],word,null);
   for(let cut=1;cut<Math.max(a,2);cut++){
    h.clear();for(let x=0;x<k;x++){
     let u=word[x]==="1"?(x<cut?10:1):0;inc(u,withoutR*E.F[k-1]);
     for(let y=0;y<k;y++)if(y!==x){let v=Number(word[y])===r?(y<cut?10:1):0;inc(u+v,withR*E.F[k-2]);}
    }put(1,[...h.values()],word,cut);
   }
  }
  out.push([a,best.map(String),wit]);
 }rows.push([r,out]);
}
return rows;
}
return calc();})();

function direct(r,q,cut,m,k){
 let H=new Map;
 function go(w,used){if(w.length===k){if(k-Number(w.includes("1"))!==r)return;
 let v=0;if(m===1){for(let j=0;j<Math.min(k,q.length);j++)if(w[j]===q[j])v+=j<cut?10:1;}
 else {let a=w.indexOf('1'),b=w.indexOf(String(r));v=a<0?Number(b>=0):b<0?1:a<b?2:1;}
 H.set(v,(H.get(v)??0)+1);return;}
 for(let d=0;d<10;d++)if(!(used>>d&1))go(w+d,used|1<<d);
 }go("",1<<k);return [...H.values()].sort((a,b)=>a-b);
}
let role=[],forced=[];
for(let [r,rows] of result){
 let top=rows.flatMap(([a,vs,ws])=>vs.map((v,m)=>[BigInt(v),a,m,ws[m]])).reduce((x,y)=>x[0]>y[0]?x:y);
 let [v,a,m,[q,c,H]]=top;if(m!==1||JSON.stringify(H.slice().sort((x,y)=>x-y))!==JSON.stringify(direct(r,q,c,m,r+1)))throw Error('direct witness');
 role.push(Number(v/1000000n));
 const L=rows[1][1][2];forced.push(Number(BigInt(L)/1000000n));
 // In this width-two role alphabet max L indeed equals the physical L1r witness.
 let V=E.chain(r,9,0,258,2),W=E.chain(r+1,9,0,258,2);
 function F(H,n){for(let i=1;i<H.length;i++)if(n<=H[i][0]){let [x,a]=H[i-1],[y,b]=H[i],d=BigInt(y-x),p=(b-a)*BigInt(n-x);return a+(p<=0n?p/d:(p+d-1n)/d);}throw Error('interpolate');}
 let z=direct(r,'1'+r,0,2,r).reduce((x,n)=>x+F(V,n),0n)+direct(r,'1'+r,0,2,r+1).reduce((x,n)=>x+F(W,n),0n);
 if(String(z)!==L)throw Error('literal L witness');
}
if(role.join()!=='1068728,907875,866640'||forced.join()!=='982338,856680,798906')throw Error('family');
const base=12426312,goal=15442046, bound=base+role.reduce((a,b)=>a+b,0),fixed=base+forced.reduce((a,b)=>a+b,0);
if(bound!==15269555||fixed!==15064236)throw Error('joint');
console.log(JSON.stringify({role,forced,base,goal,bound,fixed,rows:result}));