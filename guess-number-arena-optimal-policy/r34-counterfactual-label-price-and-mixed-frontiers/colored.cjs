'use strict';const E=require('./native.cjs'),M=require('./market.cjs'),{eng,local}=require('./local.cjs'),fs=require('fs');
function prices(C,old){let {B,W}=eng(C),N=C.length,H=W.filter(w=>w===2).length,rank=B.map(rows=>Math.max(1,...rows.map(r=>r.n))),rt=M.rankTable(N,H,rank),T=rt.tbl(4,62),full=(1n<<BigInt(N))-1n,A=C.map(t=>C.map(u=>t.length-E.obs(138,t,u))),D=Math.max(...A.flat()),black=E.obs(...old,C[0]),lab=C.map(t=>+(E.obs(...old,t)!==black));if(new Set(C.map(t=>E.obs(...old,t))).size!==2)throw Error('binary');
let colored=lab.reduce((m,c,i)=>m|(BigInt(c)<<BigInt(i)),0n),heavy=W.reduce((m,w,i)=>m|(BigInt(w-1)<<BigInt(i)),0n),pc=m=>{let n=0;for(;m;m&=m-1n)n++;return n},stats=m=>[pc(m&~colored),pc(m&~colored&heavy),pc(m&colored),pc(m&colored&heavy)],glob=stats(full);
let KK=new Map();function val(n,h,r){if(n===0)return 0;if(r<1)return -1000000;r=Math.min(n,r);let z=KK.get(r);if(!z)KK.set(r,z=rt.alloc(T,r));return z[rt.ix(n,h)]}
function maxFill(a,r,mono){let [n,h,j,g]=a;if(!mono)return val(n+j,h+g,r);let best=-Infinity;for(let u=0;u<=r;u++)best=Math.max(best,val(n,h,u)+val(j,g,r-u));return best}
let F=A.map(row=>row.reduce((m,v,i)=>m|(BigInt(v===D)<<BigInt(i)),0n)),sets=new Set([full]);for(let m of F){for(let s of [...sets])sets.add(m&s)}
let shapes=new Map;for(let s of sets){if(!s)continue;let l=F.reduce((m,v,i)=>m|(BigInt((v&s)===s)<<BigInt(i)),0n);if(!l)continue;if(l&s)throw Error('identical endpoints');let a=stats(l),b=stats(s);shapes.set([a,b].join('/'),[a,b])}
function sub(bounds,mono){let [n,h,k,g]=bounds,out=[];for(let i=0;i<=n-h;i++)for(let j=0;j<=h;j++)for(let a=0;a<=k-g;a++)for(let b=0;b<=g;b++){if(!i&&!j&&!a&&!b||mono&&(i+j)*(a+b))continue;out.push([i+j,j,a+b,b])}return out}
let ans=[];for(let mono of [false,true]){let relaxed=maxFill(glob,D+1,mono),less=maxFill(glob,D,mono),fullD=-Infinity,top=null;for(let [aa,bb]of shapes.values())for(let a of sub(aa,mono))for(let b of sub(bb,mono)){let res=glob.map((z,i)=>z-a[i]-b[i]);if(res.some(x=>x<0))throw Error('counts');let score=val(a[0]+a[2],a[1]+a[3],1)+val(b[0]+b[2],b[1]+b[3],1)+maxFill(res,D-1,mono);if(score>fullD){fullD=score;top={aa,bb,a,b,res}}}
ans.push({mono,relaxed,less,fullD,certified:Math.max(less,fullD),top})}
return {N,H,rank,diam:D,intersectionCount:sets.size,maximalShapeCount:shapes.size,glob,ans,shapes:[...shapes.values()].sort()}}
module.exports={prices};
