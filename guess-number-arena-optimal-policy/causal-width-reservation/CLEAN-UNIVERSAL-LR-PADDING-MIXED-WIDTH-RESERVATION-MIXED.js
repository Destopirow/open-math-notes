"use strict";
const W=[362880,40320,5040,720,120,24,6,2,1,1],p=(n)=>n.toString(2).replaceAll("0","").length;
const cfg=[{q:"0123456",R:"6543210",Y:["00000001","011222345"]},{q:"0123456",R:"6013245",Y:["00000001","011222345"]}];
function l(q,t){let dp=new Uint8Array(q.length+1);for(let c of t){let w=0;for(let i=1;i<=q.length;i++){let x=dp[i];dp[i]=q[i-1]===c?w+1:Math.max(dp[i],dp[i-1]);w=x;}}return dp[q.length];}
function r(q,t){let a=[];for(let k=q.length;k>=2;k--){let n=0;for(let i=0;i+k<=q.length;i++)n+=t.includes(q.slice(i,i+k));a.push(n);}return a.join(",");}
const newN=(d,B)=>({d,B,w:0,max:0,t:null,M:0,H:new Map,cache:new Map});
const Z=cfg.map(()=>newN(0,0));let cnt=0;
function add(t,M){
 let k=t.length;if(M>>k&1)return;cnt++;
 for(let i=0;i<cfg.length;i++){
  const {q,Y}=cfg[i],r0=l(q,t),r1=r(cfg[i].R,t),s=Number(r1.split(",").some(x=>Number(x)>0)),y=Y[s],r2=[...y].reduce((v,z)=>v+(M>>+z&1),0);
  let u=Z[i],hist=[r0,r1,r2];for(let j=0;j<=3;j++){
   u.w+=W[k];u.M|=M;if(W[k]>u.max){u.max=W[k];u.t=t;}
   if(j===3)break;let a=hist[j];if(!u.H.has(a))u.H.set(a,newN(j+1,s));
   u=u.H.get(a);
  }
 }
}
function go(t,M){add(t,M);if(t.length<9)for(let q=0;q<10;q++)if(!(M>>q&1))go(t+q,M|1<<q);}
go("",0);
const bstop=(x,b)=>Math.max(0,(b+1)*x.max-x.w);
function solve(x,M,ty,c){
 if(x.cache.has(ty+"|"+M))return x.cache.get(ty+"|"+M);
 let b=ty==="oracle"?10-x.d:10-2*x.d+p(M),base=bstop(x,b),out={v:base,w:0,b}; 
 if(x.d<3){
  let ranges=x.d<2?Array.from({length:10-c.q.length},(_,i)=>c.q.length+i):[c.Y[x.B].length];
  if(ty==="literal")ranges=ranges.slice(0,1);
  if(ty==="greedy")ranges=[ranges.find(w=>!(M>>w&1))||ranges[0]];
  if(ty==="oracle")ranges=ranges.slice(0,1);
  if(x.w!==[...x.H.values()].reduce((s,z)=>s+z.w,0))throw Error("mass");
  for(let w of ranges){let v=[...x.H.values()].reduce((s,z)=>s+solve(z,M|1<<w,ty,c).v,0);if(v>out.v)out={v,w,b};}
 }
 x.cache.set(ty+"|"+M,out);return out;
}
let res=Z.map((x,i)=>{
 const ty=["literal","greedy","exact","oracle"],v=ty.map(t=>solve(x,0,t,cfg[i]));
 let r=[];for(let [f,y] of x.H){let a=v.map((z,j)=>z.w?solve(y,1<<z.w,ty[j],cfg[i]):null);
 r.push([f,y.w,y.M,v.map((z)=>z.w),a]);}
 return {cfg:cfg[i],v,r};
});

const audits=cfg.map(()=>[[0,0,0],[0,0,0]]);
function replay(t,M){
 if(M>>t.length&1)return;
 for(let i=0;i<cfg.length;i++)for(let j=0;j<2;j++){
  const c=cfg[i],ty=j?"exact":"greedy";let x=Z[i],hist=0,b=10;
  while(true){
   let s=solve(x,hist,ty,c),d=x.d;
   if(s.b!==b)throw Error("real balance");
   if(!s.w){
    let h=audits[i][j];h[0]+=s.v?(x.t===t?b:-1)*W[t.length]:0;
    h[1]+=Boolean(s.v&&x.t===t);h[2]+=Boolean(s.v&&x.t!==t);
    break;
   }
   const w=s.w,m=c.q.length,before=b;b-=1+(hist>>w&1);hist|=1<<w;if(b<0||b>=before)throw Error("fee");
   let reply;
   if(d===0)reply=l(c.q.padEnd(w,c.q.at(-1)),t);
   if(d===1){
     let a=r(c.R.padEnd(w,c.R.at(-1)),t).split(",");
     if(a.slice(0,w-m).some(x=>x!=="0"))throw Error("R leading zero");
     reply=a.slice(w-m).join(",");
   }
   if(d===2)reply=[...c.Y[x.B]].reduce((z,q)=>z+(M>>+q&1),0);
   x=x.H.get(reply);if(!x)throw Error("physical extension failed");
  }
 }
}
function replayGo(t,M){replay(t,M);if(t.length<9)for(let q=0;q<10;q++)if(!(M>>q&1))replayGo(t+q,M|1<<q);}
replayGo("",0);
for(let i=0;i<cfg.length;i++)for(let j=0;j<2;j++)if(audits[i][j][0]!==res[i].v[j+1].v)throw Error("real score");
if(res[0].v.map(x=>x.v).join()!=="3279378,3297197,3320517,3337517"||res[1].v.map(x=>x.v).join()!=="3278777,3296799,3332079,3337119")throw Error("audit");
console.log(JSON.stringify({cnt,res,audits}));