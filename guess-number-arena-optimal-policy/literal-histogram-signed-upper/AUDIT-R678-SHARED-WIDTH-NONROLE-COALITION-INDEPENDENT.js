"use strict";
// Standalone independent finite replay. Pass the four published TEAM mathematical files, in order.
// No contestant software or data. Exact integral subpoints; Number safe for sums <2^53.
const fs=require("node:fs"),crypto=require("node:crypto");
const pins=["261341f5dab79c5278909a1b086ff1a7f5ba41b2","c6bf7e0e8f91147ffce171fc2c0469ccb51be52b","a00c8640100d05012432b5c8f6e4a1cbef2e5997","f67c77a0caaf96214ad557699fcac46a65ccb16a"];
if(process.argv.length!==6)throw Error("pass four pinned proof blobs");
const [raw,...sky]=process.argv.slice(2).map((f,i)=>{const a=fs.readFileSync(f);if(crypto.createHash("sha1").update("blob "+a.length+"\0").update(a).digest("hex")!==pins[i])throw Error("wrong proof blob "+i);return a.toString("utf8");});
let src=raw.slice(raw.indexOf("function makeEngine"),raw.indexOf("function catalogAudit")).replace("function chain(k,m,price,mask,d) {","function chain(k,m,price,mask,d,only=0) {").replace("[k,price?m:0,price,mask,d].join('/')","[k,price?m:0,price,mask,d,only].join('/')").replace("if(d<8)for(let a=1;a<=9;a++){","if(d<8)for(let a=1;a<=9;a++){if(only&&only!==a)continue;").replace("return {root,partitions,N,W,F,kraft,value};","return {root,partitions,N,W,F,kraft,value,chain};");
const E=new Function("sky",src+"return makeEngine(sky);")(sky.flatMap(s=>JSON.parse(s)));

function confirmG(E){
const ranges=[6,7,8],rs=[];const outside=Array.from({length:10},(_,i)=>i);
function support(r,k,names){let a=Array(16).fill(0);for(let h=0;h<1024;h++)if(outside.filter(i=>(h>>i)&1).length===k&&!(h>>k&1)&&Boolean(h&2)===(k===r+1)){
 let z=names.reduce((z,d,i)=>z+((h>>d)&1)*(1<<i),0);a[z]++;}return a;}
const K=new Map();
function hist(k,M,S){
 let sig=[];for(let i=0;i<4;i++)if(M>>i&1)sig.push(S[i]*10+S[i+4]);sig.sort((a,b)=>a-b);
 let key=k+":"+sig.join(",");if(K.has(key))return K.get(key);
 let H=new Int32Array(25);
 function expand(i,h,l,r,c){
 if(i===sig.length){H[l*5+r]+=c*E.F[k-h];return;}
 // For a digit, no constraint, or marked success whose binomial weight is (s-1) or (t-1).
 let L=Math.floor(sig[i]/10),R=sig[i]%10;
 expand(i+1,h,l,r,c);
 if(L){expand(i+1,h+1,l+1,r,c*L);expand(i+1,h+1,l,r,-c*L);}
 if(R){expand(i+1,h+1,l,r+1,c*R);expand(i+1,h+1,l,r,-c*R);}
 }
 expand(0,0,0,0,1);if(H.some(x=>x<0)||H.reduce((a,b)=>a+b)!==E.F[k])throw Error("physical law");
 K.set(key,H);return H;
}
function ceilcap(H,m){if(!m)return 0n;let i=1;while(m>H[i][0])i++;let [x,a]=H[i-1],[y,b]=H[i],d=BigInt(y-x),p=(b-a)*BigInt(m-x);return a+(p>0n?(p+d-1n)/d:p/d);}
for(let r of ranges){
 let near=0,un=0n,co=0n,signs=0,per=[],winning=null;const floor={6:1132030,7:974121,8:899807}[r];
 let dict=[[1,r,0,2],[1,r,r+1,0]];
 let sizes=dict.map(n=>[r,r+1].map(k=>support(r,k,n)));
 for(let a=1;a<=9;a++){
  let h0=[r,r+1].map(k=>Array.from({length:10},(_,i)=>E.chain(k,9,0,256|(1<<(a-1)),2+Number(a===9),i)));
  let bag=Array.from({length:2},()=>Array.from({length:10},()=>new Map()));
  function cap(p,w,n){let m=bag[p][w];if(!m.has(n))m.set(n,ceilcap(h0[p][w],n));return m.get(n);}
  let seen=new Set(),word=[],common=Math.min(a,r),stop=Math.min(a,r+1),near0=[0,0];
  function evalword(){
   for(let c=1;c<Math.max(2,a);c++){
    let h=new Int8Array(8);
    for(let i=0;i<common;i++)h[word[i]+(i<c?0:4)]++;
    let t=h.slice();if(stop>common)t[word[common]+(common<c?0:4)]++;
    let key=Array.from(h).join("")+Array.from(t).join("");if(seen.has(key))continue;seen.add(key);
    let phy=[h,t];
    for(let q=0;q<2;q++){
     let H=[0,1].map(i=>{let v=new Int32Array(25);
      for(let m=0;m<16;m++)if(sizes[q][i][m]){let u=hist(r+i,m,phy[i]);for(let z=0;z<25;z++)v[z]+=sizes[q][i][m]*u[z];}return v;});
     let val=0n;for(let i=0;i<2;i++)for(let n of H[i])val+=cap(i,0,n);
     if(val>un)un=val;
     if(val<BigInt(floor)*1000000n)continue;near++;near0[q]++;
     let u=0n;for(let z=0;z<25;z++){let best=0n;if(H[0][z]||H[1][z])for(let w=1;w<=9;w++){let x=cap(0,w,H[0][z])+cap(1,w,H[1][z]);if(x>best)best=x;}u+=best;}
     if(u>co){co=u;winning={word:word.map(i=>dict[q][i]).join("").padEnd(a,String(dict[q][0])),c,val:String(val),bins:H.map(a=>[...a])};}
    }
   }
  }
  function gen(){if(word.length===stop){evalword();return;}for(let z=0;z<4;z++){word.push(z);gen();word.pop();}}
  gen(); signs+=2*seen.size;per.push(near0);
 }
 rs.push({r,near,un:String(un),co:String(co),winning,signs,per});
}
return rs;
}

function confirmOthers(E){
const subs=[]; function ps(P,m){subs.push({P,m});for(let i=0;i<4;i++)if(!(m>>i&1))ps(P.concat(i),m|1<<i);}ps([],0);
const wids=new Map;for(let {P} of subs)if(P.length>=2)wids.set(P.join(""),wids.size);
const xgroups=[];for(let r of [6,7,8])for(let nm of [[1,r,0,2],[1,r,r+1,0]])for(let k of [r,r+1]){
 let S=Array(16).fill(0);
 for(let set=0;set<1024;set++)if(pop(set)===k&&!(set>>k&1)&&Boolean(set&2)===(k!==r)){
  let M=0;for(let j=0;j<4;j++)if(set>>nm[j]&1)M|=1<<j;S[M]++;}
 xgroups.push({r,k,nm,S});
}
function pop(x){let z=0;for(;x;x&=x-1)z++;return z;}
const np=subs.length,nx=xgroups.length;
const lw=subs.map(({P,m})=>xgroups.map(({k,S})=>S[m]*(E.F[k]/E.F[P.length])));
const mul=subs.map(({P})=>{
 let K=Array.from({length:4},()=>0);
 for(let j=0;j<P.length;j++)K[P[j]]|=1<<j;
 return K.map(m=>Array.from({length:16},(_,z)=>{let x=m|z;return x&~(x-((z<<1)|1));}));});
const rec=new Map();
for(let {P,m} of subs){
 for(let k=6;k<=9;k++){
  const t=P.length,layout=Array(k).fill("x");
  function placeR(p,j){
   if(j===t){
    let A=[[],[],[]];
    for(let i=0;i<k;i++)for(let d=2;d<=4&&i+d<=k;d++){let z=wids.get(layout.slice(i,i+d).join(""));if(z!==undefined)A[d-2].push(z);}
    const key=A.map(a=>a.sort((x,y)=>x-y).join(",")).join("/");let entry=rec.get(key);
    if(!entry){entry={A,V:Array(nx).fill(0)};rec.set(key,entry);}
    for(let g=0;g<nx;g++)if(xgroups[g].k===k)entry.V[g]+=xgroups[g].S[m]*E.F[k-t];return;
   }
   for(let i=p;i<=k-t+j;i++){layout[i]=P[j];placeR(i+1,j+1);layout[i]="x";}
  }placeR(0,0);
 }
}
const states=[...rec.values()].map(({A,V})=>({A,V:V.map((n,g)=>[n,g]).filter(x=>x[0])}));
for(let g=0;g<nx;g++){
 let z=0;for(let t of states)for(let [n,i] of t.V)if(i===g)z+=n;
 if(z!==E.F[xgroups[g].k]*xgroups[g].S.reduce((a,b)=>a+b))throw Error("actual R mass");
}
const C=Array.from({length:10},(_,i)=>i?xgroups.map(({k})=>{let H=E.chain(k,9,0,256|(1<<(i-1)),2+Number(i===9)),mem=new Map([[0,0]]);
 return n=>{if(mem.has(n))return mem.get(n);let j=1;while(n>H[j][0])j++;let [x,a]=H[j-1],[y,b]=H[j],d=BigInt(y-x),p=(b-a)*BigInt(n-x);let z=Number(a+(p>0n?(p+d-1n)/d:p/d));mem.set(n,z);return z;};}):[]);
const sig=Array.from({length:10},()=>Array.from({length:3},()=>new Set()));
const best=Array.from({length:3},()=>Array.from({length:3},()=>[0,null]));
const stack=Array.from({length:10},()=>new Uint8Array(np)),w=[],wcount=new Uint8Array(60),ym=new Uint8Array(4);
const lwsp=xgroups.map(({S,k})=>S.map(n=>n*E.F[k]));
let HS=Array.from({length:nx},()=>new Int32Array(1000)),used=Array.from({length:nx},()=>[]);
function add(g,z,n){if(!n)return;if(!HS[g][z])used[g].push(z);HS[g][z]+=n;}
function finish(mode,a){for(let j=0;j<nx;j+=2){
 let v=0;for(let g=j;g<=j+1;g++){for(let z of used[g]){v+=C[a][g](HS[g][z]);HS[g][z]=0;}used[g].length=0;}
 let target=xgroups[j],r=target.r;if(v>best[mode][r-6][0])best[mode][r-6]=[v,w.map(i=>target.nm[i]).join("")];}}
function process(a){
 let sy=ym.join("");
 if(!sig[a][0].has(sy)){
  sig[a][0].add(sy);
  for(let m=0;m<16;m++){let n=0;for(let i=0;i<4;i++)if(m>>i&1)n+=ym[i];for(let g=0;g<nx;g++)add(g,n,lwsp[g][m]);}
  finish(0,a);
 }
 const la=stack[a].map(x=>pop(x)),ls=la.join("");
 if(!sig[a][1].has(ls)){
   sig[a][1].add(ls);
   for(let j=0;j<np;j++)for(let g=0;g<nx;g++)add(g,la[j],lw[j][g]);
   finish(1,a);
 }
 // No reversal pruning: cover every literal count signature directly.
 const rk=wcount.join("");
 if(!sig[a][2].has(rk)){
  sig[a][2].add(rk);
  for(let {A,V} of states){let z=0,j=1;for(let aa of A){for(let d of aa)z+=j*wcount[d];j*=10;}for(let [n,g] of V)add(g,z,n);}
  finish(2,a);
 }
}
function go(a){if(a)process(a);if(a===9)return;
 for(let d=0;d<4;d++){
  w.push(d);ym[d]++;let news=[];
  for(let l=2;l<=4&&l<=a+1;l++){let i=wids.get(w.slice(-l).join(""));if(i!==undefined){wcount[i]++;news.push(i);}}
  const src=stack[a],dst=stack[a+1];for(let j=0;j<np;j++)dst[j]=mul[j][d][src[j]];
  go(a+1);
  for(let i of news)wcount[i]--;ym[d]--;w.pop();
 }
}go(0);
return {best,states:states.length,sigs:sig.map(a=>a.map(z=>z.size))};
}
function eq(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify([a,b]));}
function direct(r,q,c){
 let Z=Array.from({length:2},()=>Array(25).fill(0));
 for(let k=r;k<=r+1;k++){
  const left=[..."0123456789"].filter(d=>Number(d)!==k);
  function go(w,L){if(w.length<k){for(let j=0;j<L.length;j++)go(w+L[j],L.slice(0,j).concat(L.slice(j+1)));return;}
   if(k-Number(w.includes("1"))!==r)return;
   let x=0,y=0;for(let i=0;i<Math.min(k,q.length);i++)if(w[i]===q[i])i<c?x++:y++;
   Z[k-r][x*5+y]++;}go("",left);
 }return Z;
}
function exactEscape(){
 let H=direct(8,"0230233",3);
 const hulls=[8,9].map(k=>Array.from({length:10},(_,i)=>E.chain(k,9,0,320,2,i)));
 function ev(cap,n){if(!n)return 0n;let i=1;while(cap[i][0]<n)i++;let [x,a]=cap[i-1],[y,b]=cap[i],d=BigInt(y-x),p=(b-a)*BigInt(n-x);return a+(p>0n?(p+d-1n)/d:p/d);}
 let raw=0n,shared=0n;
 for(let z=0;z<25;z++){raw+=ev(hulls[0][0],H[0][z])+ev(hulls[1][0],H[1][z]);let best=0n;for(let i=1;i<=9;i++){let p=ev(hulls[0][i],H[0][z])+ev(hulls[1][i],H[1][z]);if(p>best)best=p;}shared+=best;}
 return [String(raw),String(shared)];
}
const G=confirmG(E),other=confirmOthers(E);
for(let {r,winning} of G)eq(direct(r,winning.word,winning.c),winning.bins);
eq(G.map(x=>x.near),[27,16,104]);
eq(G.map(x=>x.un),["1136918202196","979009294459","904695646463"]);
eq(G.map(x=>x.co),["1136242801917","974071948680","900848314603"]);
eq(other.best.map(z=>z.map(o=>o[0])),[[1139940339134,881171542809,546728493477],[1079893150271,920200620858,821605283668],[970816963082,817664483322,777658556266]]);
const floors=[1132030,974121,899807],mode=G.map((m,i)=>Math.max(floors[i]-1,Math.floor(Number(m.co)/1e6),...other.best.map(z=>Math.floor(z[i][0]/1e6))));
eq(mode,[1139940,974120,900848]);const bound=12426312+mode.reduce((a,b)=>a+b);eq(bound,15441220);eq(15442046-bound,826);
const escape=exactEscape();eq(escape,["908602093056","905064416178"]);
console.log(JSON.stringify({g:G,other,mode,bound,escape}));
