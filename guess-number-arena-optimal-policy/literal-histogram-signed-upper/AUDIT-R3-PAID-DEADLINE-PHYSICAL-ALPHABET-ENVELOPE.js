// Standalone independent mathematical verification. Run with node; no inputs or imports.
"use strict";
const eq=(a,b,n)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(n+" "+JSON.stringify(a));};
const letters=Array.from({length:10},(_,i)=>i);
const masks=[];for(let n=0;n<256;n++){let key=0;for(let l=1;l<=3;l++){let count=0;for(let i=0;i+l<=8;i++)if(((n>>i)&((1<<l)-1))===((1<<l)-1))count++;key+=count*9**(l-1);}masks[n]=key;}
const paths=[[],[]];
for(let a of letters)for(let b of letters)for(let c of letters)if(new Set([a,b,c]).size===3){
paths[0].push([10*a+b,10*b+c]);for(let d of letters)if(d!==a&&d!==b&&d!==c)paths[1].push([10*a+b,10*b+c,10*c+d]);}
function pn(rows){return rows.filter(([p,q])=>!rows.some(([i,j])=>i>=p&&j>=q&&(i>p||j>q))).sort((a,b)=>b[0]-a[0]);}
let patterns=[[]],R=[],Y=[],counts=[],rawR=[];
for(let w=1;w<=9;w++){
patterns=patterns.flatMap(z=>Array.from({length:Math.max(-1,...z)+2},(_,i)=>[...z,i]));
counts.push(patterns.length);
let freq=new Map(), slots=new Uint8Array(100);
for(let z of patterns){
 slots.fill(0);for(let i=0;i<w-1;i++)if(z[i]!==z[i+1])slots[10*z[i]+z[i+1]]|=1<<i;
 const S=new Set(),T=new Set();for(let x of paths[0])S.add(masks[slots[x[0]]|slots[x[1]]]);for(const x of S)T.add(x);
 for(let x of paths[1])T.add(masks[slots[x[0]]|slots[x[1]]|slots[x[2]]]);
 let key=S.size+","+T.size;if(!freq.has(key))freq.set(key,z.join(""));
}
let possible=[...freq.keys()].map(x=>x.split(",").map(Number));R.push(pn(possible));rawR.push({reachable:possible.length,max:Math.max(...possible.map(x=>x[1])),witness:[...freq].filter(([key])=>pn(possible).some(x=>x.join(",")===key))});
let ps=new Map(),v=new Int8Array(10);
function comps(i,n){if(i===9){v[9]=n;let key=[...v].sort((a,b)=>b-a).join("");if(!ps.has(key)){let aa=new Set(),bb=new Set();for(let m=0;m<1024;m++){let z=0,k=0;for(let j=0;j<10;j++)if(m>>j&1){z+=v[j];k++}if(k===3)aa.add(z);if(k===3||k===4)bb.add(z);}ps.set(key,[aa.size,bb.size]);}return;}for(let k=0;k<=n;k++){v[i]=k;comps(i+1,n-k);}}
comps(0,w);Y.push(pn([...new Map([...ps.values()].map(v=>[v.join(","),v])).values()]));
}
eq(R,[[[1,1]],[[2,2]],[[3,3]],[[4,4],[3,5]],[[5,5],[4,6]],[[6,6],[5,8]],[[6,9]],[[7,11]],[[8,12]]],"R");
eq(Y,[[[2,2]],[[3,3]],[[4,4]],[[5,5]],[[6,6]],[[7,7]],[[8,8]],[[8,9]],[[9,10]]],"Y");
eq(counts,[1,2,5,15,52,203,877,4140,21147],"R counts");
let cohorts=Array.from({length:5},()=>[0,0]);const hint="189023", rq="023456789";
function visit(w,k){if(w.length<k){for(const i of letters)if(i!==k&&!w.includes(i))visit(w+i,k);return;}if([...rq].filter(c=>w.includes(c)).length!==3)return;
let a=new Int8Array(k+1);for(const d of hint){let b=new Int8Array(k+1);for(let i=1;i<=k;i++)b[i]=w[i-1]===d?a[i-1]+1:Math.max(a[i],b[i-1]);a=b;}
cohorts[a[k]][k-3]++;}
visit("",3);visit("",4);eq(cohorts,[[24,0],[220,334],[88,790],[4,210],[0,10]],"true cohorts");
function loose(w,k){let vals=0;for(let a=0;a<5;a++)for(let b=0;b<4;b++)for(let c=0;c<=(k===3?0:2);c++)if(2*a+3*b+4*c<=w)vals++;return vals;}
function ledger(flat,old){let contracts=[];for(let w=1;w<=9;w++){
let s=1+Math.min(w,3),t=1+Math.min(w,4);
let pairs=old?[[w+1,w+1],[loose(w,3),loose(w,4)],[s,t]]:[...Y[w-1],...R[w-1],[s,t]];
if(w===1)pairs.push([2,2]);for(let i=1;i<w;i++){let f=k=>(Math.min(i,k)+1)*(Math.min(k,w)-Math.min(i,k)+1);pairs.push([f(3),f(4)]);}
for(let [x,y] of pairs)contracts.push([1<<w,x,y]);}
const population=1024,dp=[Array.from({length:population},()=>[1,1])];
for(let d=1;d<=7;d++){let row=[];
for(let m=0;m<population;m++){let best=[1,1];for(const [bit,s,t] of contracts){let fee=1+Number(!flat&&(m&bit)!==0);if(fee>d)continue;
let [x,y]=dp[d-fee][m|bit];best[0]=Math.max(best[0],x*s);best[1]=Math.max(best[1],y*t);}row.push(best);}dp.push(row);}
let initial=(1<<6)|(1<<9),shared=[],looseTotal=0;
for(let [n,m] of cohorts){let stop=n?720:120;let baseline=new Array(8).fill(stop);let best=stop*8;
for(let [bit,s,t] of contracts){let c=1+Number(!flat&&(initial&bit)!==0),across=0;
for(let d=c;d<=7;d++){let x=dp[d-c][initial|bit][0]*s,y=dp[d-c][initial|bit][1]*t;
let a=Math.min(n,x,y),b=Math.min(m,y-a);let value=720*a+120*b;across+=value;baseline[d]=Math.max(baseline[d],value);}
best=Math.max(best,across);}
shared.push(best);looseTotal+=baseline.reduce((a,b)=>a+b,0);}
return {shared,total:shared.reduce((a,b)=>a+b,0),layer:looseTotal};}
const actual=ledger(false,false),flat=ledger(true,false),old=ledger(false,true);
eq(actual,{shared:[109440,1047120,841800,158400,8400],total:2165160,layer:2172120},"actual");
eq(flat.total,2204880,"flat");eq(old.total,2220480,"old");
console.log(JSON.stringify({counts,rawR,R,Y,cohorts,actual,flat,old}));
// Direct physical-window check of the maximum-width witness, separate from the masks.
const witness="012012301", byK=[new Set(),new Set()];
for(const k of [3,4]) {
 const walk=t=>{
  if(t.length<k){for(const x of letters)if(!t.includes(x))walk(t+x);return;}
  const ans=[];for(let l=witness.length;l>=2;l--){
    let count=0;for(let j=0;j+l<=witness.length;j++)count+=Number(t.includes(witness.slice(j,j+l)));ans.push(count);
  }byK[k-3].add(ans.join(","));
 };walk("");
}
eq([byK[0].size,new Set([...byK[0],...byK[1]]).size],[8,12],"direct width9 witness");
