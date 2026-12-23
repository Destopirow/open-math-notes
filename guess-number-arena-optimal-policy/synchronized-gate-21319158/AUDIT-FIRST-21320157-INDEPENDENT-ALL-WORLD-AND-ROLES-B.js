function bLiteral(y6,y9,li,ledger){
const fac=Array.from({length:10},(_,k)=>k===0?1:0);for(let k=1;k<10;k++)fac[k]=k*fac[k-1];
const K=21320158000000,H=21320718000000,V=y6.band.map(o=>o.v).concat([[3,0,0,0,1,0,1,0,1,0]],[[0,2,0,0,1,5,1,0,0,0]]), qa=[2,4,6,7,9], look=Array.from({length:10},(_,d)=>qa.indexOf(d));
function hists(v,n){let a=Array.from({length:10},()=>Array(n+1).fill(0));for(let q=0;q<1024;q++){
 let z=[],s=0;for(let i=0;i<10;i++)if(q>>i&1){z.push(i);s+=v[i];}
 if(z.length<10&&!(q>>z.length&1))a[z.length][s]+=fac[z.length];}
 return a;}
const HH=V.map((v,i)=>hists(v,i===V.length-1?9:6)),Y=HH.map(a=>a.map(r=>r.map(()=>0))),L=Array.from({length:10},()=>Array(6).fill(0));
const totals=Array(10).fill(0);
for(let k=0;k<10;k++){
 const d=V.map(()=>0),path=[];
 function go(used){
  if(path.length===k){totals[k]++;Y.forEach((a,i)=>a[k][d[i]]++);
   const dp=Array(k).fill(0);let r=0;
   path.forEach((x,j)=>{if(look[x]<0)return;dp[j]=1;for(let i=0;i<j;i++)if(look[path[i]]>=0&&look[path[i]]<look[x])dp[j]=Math.max(dp[j],1+dp[i]);r=Math.max(r,dp[j]);});
   L[k][r]++;return;
  }
  for(let i=0;i<10;i++)if(!(used>>i&1)){path.push(i);V.forEach((v,r)=>d[r]+=v[i]);go(used|1<<i);V.forEach((v,r)=>d[r]-=v[i]);path.pop();}
 }go(1<<k);
}
function all(n,callback){const p=Array(10).fill(0);function gen(i,m){if(i===9){p[i]=m;callback(p.slice());return;}for(let s=0;s<=m;s++){p[i]=s;gen(i+1,m-s);}}gen(0,n);}
const g=new Map,l=new Set(y6.named.map(x=>x[0])),found=new Set(),y6old=new Set(),y6new=new Set();
const pre=new Map(y6.named.map(x=>[x[0],x[2]])),cuts=new Set(y9.base.map(x=>x.pre.join('')));
all(6,v=>{let x=v.join('');found.add(x);if(l.has(x)){if(pre.get(x)>=H)y6old.add(x);else if(pre.get(x)>=K)y6new.add(x);else throw Error('under gate in admitted');}});
let words=0;const phys9=new Set();
all(9,v=>{words++;let k=v.filter(x=>x>0).sort((a,b)=>a-b).join()+':'+v[9],key=v.join('');
 if(!g.has(k))g.set(k,0);g.set(k,g.get(k)+1);if(cuts.has(key))phys9.add(key);});
const ties=["1,1,1,6:1","1,1,1,6:6","2,2,2,3:2","2,2,2,3:3"],inactive=ledger.Y9Ledger.filter(([k,u])=>Number(u)<K),active=ledger.Y9Ledger.filter(([k,u])=>Number(u)>=K&&!ties.includes(k));
return {n:totals.reduce((a,b)=>a+b,0),totals,falseY:HH.flatMap((a,i)=>JSON.stringify(a)===JSON.stringify(Y[i])?[]:[i]),literalL:JSON.stringify(L)===JSON.stringify(li),Y,L,Y6:{physical:found.size,activeValid:[...l].every(x=>found.has(x)),active:l.size,old:[...y6old],new:[...y6new]},Y9:{physical:words,groupCount:g.size,knownLedger:ledger.Y9Ledger.length===g.size&&new Set(ledger.Y9Ledger.map(x=>x[0])).size===g.size&&ledger.Y9Ledger.every(x=>g.has(x[0])),cutValid:cuts.size===phys9.size,band:phys9.size,ties:ties.map(k=>[k,g.get(k)]),inactive:inactive.length,inactiveWorst:Math.max(...inactive.map(x=>Number(x[1]))),active:active.length,physicalActive:active.reduce((n,[k])=>n+g.get(k),0)}};
}
const fs=require('fs');console.log(JSON.stringify(bLiteral(...process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,'utf8'))))));