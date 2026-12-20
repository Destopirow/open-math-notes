"use strict";
const W=[362880,40320,5040,720,120,24,6,2,1,1],w=k=>W[k];
const root="2010101",all="0123456789",blocks=["","20","10","01","201"];
function R(q,t){let a=[];for(let j=q.length;j>=2;j--){let n=0;for(let i=0;i+j<=q.length;i++)n+=t.includes(q.slice(i,i+j));a.push(n);}return a.join(",");}
function G(q,c,t){let a=0,b=0;for(let j=0;j<q.length;j++)if(q[j]===t[j])j<c?a++:b++;return a+":"+b;}
function Gs(q,c,r,i){let a=0,b=0;for(let j=0;j<r;j++)if(q[i+j]===String(j))i+j<c?a++:b++;return a+":"+b;}
const legal=[2,3,4,5,6,8],bank=[],sep=[];
const pc=n=>n.toString(2).replaceAll("0","").length;
for(let r of [2,3]){
 let x=9-r+1;bank[r]=new Map;sep[r]=Array.from({length:10},()=>Array(1<<x).fill(null));
 for(let d of legal){
  let M=new Map;
  function f(q){
   if(q.length<d){for(let j=0;j<r;j++)f(q+j);return;}
   for(let c=1;c<d;c++){
    let H=new Map;
    for(let i=0;i<x;i++){let s=Gs(q,c,r,i);H.set(s,(H.get(s)||0)|1<<i);}
    const a=[...H.values()].sort((a,b)=>a-b),key=a.join(",");
    if(!M.has(key))M.set(key,{q,c,H,a,d});
   }
  }f("");
  let a=[...M.values()];bank[r].set(d,a);
  for(const z of a)for(let A=0;A<(1<<x);A++)if(!sep[r][d][A]&&z.a.every(B=>pc(B&A)<=1))sep[r][d][A]=z;
 }
}
let M=blocks.map(b=>Array(9-b.length+1).fill(0)),U=blocks.map(b=>Array(9-b.length+1).fill(0));
let P=blocks.map(()=>null),tot=0;
function allWords(t,m,fn){if(!(m>>t.length&1))fn(t,m);if(t.length<9)for(let d=0;d<10;d++)if(!(m>>d&1))allWords(t+d,m|1<<d,fn);}
function classify(t){const rs=R(root,t);const tag=Number(rs.split(",").at(-1));if(!blocks[tag]&&tag!==0)throw Error('R tag');return [tag,rs];}
allWords("",0,(t,m)=>{
 tot++;let [tag]=classify(t);if(tag){let p=t.indexOf(blocks[tag]);if(p<0)throw Error("block");M[tag][p]+=w(t.length);U[tag][p]|=m;}
});
for(let i=1;i<=4;i++){
 let B=blocks[i],r=B.length,qbest=null;
 for(const [d,menu]of bank[r])for(const q of menu){
  let mass=0,sec=new Map,ok=true;
  for(let [s,m] of q.H){
   if(pc(m)===1){const j=31-Math.clz32(m);mass+=M[i][j];continue;}
   let q2=legal.filter(e=>e!==d).map(e=>sep[r][e][m]).find(y=>y);
   if(!q2){ok=false;break;}sec.set(s,q2);
  }
  if(ok&&(!qbest||mass>qbest.mass||(mass===qbest.mass&&d<qbest.q.d)))qbest={q,sec,mass};
 }
 if(!qbest)throw Error("no decoder");P[i]=qbest;
}
const T={d:0,W:0,w:0,t:null,H:new Map},stats=[0,0,0,0];let exactPos=0;
function add(t,m){
 let [tag,rs]=classify(t),z=T;
 const branch=([q,s],p)=>{if(z.q&&z.q!==q)throw Error("action");z.q=q;
 if(!z.H.has(s))z.H.set(s,{d:z.d+1,W:0,w:0,t:null,H:new Map,p});z=z.H.get(s);};
 const pay=(c)=>{c.W+=w(t.length);if(w(t.length)>c.w){c.w=w(t.length);c.t=t;}};
 pay(z);branch(["R"+root,rs],1<<7);pay(z);
 if(!tag){stats[0]+=w(t.length);return;}
 let B=blocks[tag],actual=t.indexOf(B),p=z.p,decode=q=>[...q.q].map(n=>B[n]).join(""),q=P[tag].q,lit=decode(q);
 let s=G(lit,q.c,t),mask=q.H.get(s);if(!(mask>>actual&1))throw Error("real G start");
 p|=1<<lit.length;branch(["G"+lit+"/"+q.c,s],p);pay(z);
 if(pc(mask)>1){
   let a=P[tag].sec.get(s),q2=decode(a),o=G(q2,a.c,t);
   if(p>>q2.length&1)throw Error("repeat G");
   p|=1<<q2.length;mask&=a.H.get(o);
   branch(["G"+q2+"/"+a.c,o],p);pay(z);stats[2]+=w(t.length);
 }else stats[1]+=w(t.length);
 if(mask!==1<<actual)throw Error("not localized");exactPos++;
 let qy=[...all].filter(d=>!B.includes(d)).join("").padEnd(9,B[0]),sum=[...qy].reduce((s,d)=>s+(m>>Number(d)&1),0);
 if(p>>9&1||sum-(9-(10-B.length))!==t.length-B.length)throw Error("real length");
 p|=1<<9;branch(["Y"+qy,sum],p);pay(z);
 stats[3]+=w(t.length);
}
allWords("",0,add);
function val(x){let b=10-x.d,u=0;for(let y of x.H.values())u+=val(y);
 if(x.H.size&&x.W!==[...x.H.values()].reduce((s,y)=>s+y.W,0))throw Error("mass");
 let stop=Math.max(0,(b+1)*x.w-x.W);x.go=u>stop;x.v=Math.max(u,stop);return x.v;}
let raw=val(T);
function oracle(x){if(!x.H.size)return (10-x.d)*x.W;return Math.max(0,(11-x.d)*x.w-x.W,[...x.H.values()].reduce((s,y)=>s+oracle(y),0));}
let posOracle=[...T.H.entries()].filter(([r])=>Number(r.split(',').at(-1))>0).reduce((s,[r,x])=>s+oracle(x),0);

const replay=[0,0,0];let verified=0;
allWords("",0,(t,m)=>{
 let x=T,b=10,p=0;
 while(x.go){
  const [mode,...Q]=x.q;let q=Q.join(""),r;
  if(mode==="G"){let a=q.split("/");q=a[0];r=G(q,+a[1],t);}
  if(mode==="R")r=R(q,t);
  if(mode==="Y")r=[...q].reduce((z,d)=>z+(m>>Number(d)&1),0);
  b-=1+(p>>q.length&1);p|=1<<q.length;x=x.H.get(r);
  if(!x||b!==10-x.d||p!==x.p)throw Error('real trace');
 }
 if(x.v){let c=x.t===t;replay[c?0:1]++;verified+=(c?b:-1)*w(t.length);}
 else replay[2]++;
});
if(verified!==raw||tot!==986410||stats.join()!=="3109680,377280,141840,519120"||raw!==600960)throw Error("true final");
let allUnion=U.reduce((t,a,i)=>t+a.reduce((s,u,j)=>s+(u===1023?M[i][j]:0),0),0),live=U.map(a=>a.filter(x=>x===1023).length);
let out={tot,exactPos,stats,raw,replay,posOracle,allUnion,live,U,P:P.map((x,i)=>x?{B:blocks[i],d:x.q.d,q:x.q.q,c:x.q.c,H:[...x.q.H],sec:[...x.sec].map(([s,y])=>[s,y.d,y.q,y.c]),mass:x.mass,world:M[i]}:null)};
console.log(JSON.stringify(out));