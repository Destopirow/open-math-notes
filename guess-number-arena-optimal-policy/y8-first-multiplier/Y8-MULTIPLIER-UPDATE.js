'use strict';
function cut(K,D,gate){
 const Q=1000000n, F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];
 function lm(seg,labs,lim,n){lim=lim.slice();let x=0,v=0;
  for(let [w,s]of seg){let c=0;for(let l of labs){let d=w;for(let j=0;j<=l;j++)d=Math.min(d,lim[j]);c+=d;for(let j=0;j<=l;j++)lim[j]-=d;}
   c=Math.min(c,n-x);x+=c;v+=c*s;if(x===n)break;
  }return v;
 }
 const find=K.out.flatMap(o=>o.types.filter(t=>o.p.join()===gate.p.join()&&t.e===gate.e));
 if(find.length!==1)throw Error('cohort not unique');
 const b=find[0];
 const rows=b.groups.filter(x=>x[0]===gate.label&&x[1]===gate.supports&&x[2]===D.p);
 if(D.k!==8||D.m!==gate.p.reduce((a,b)=>a+b,0)||D.M!==(1<<D.m)||rows.length!==1)throw Error('curve case mismatch');
 const old=BigInt(rows[0][3]),baseline=BigInt(b.priorPlusRest)+BigInt(b.class8)-old;
 const allowance=(BigInt(gate.target-K.rootFee)+1n)*Q-1n-baseline;
 const W=F[D.k]*gate.supports,flat=[],wake=[];
 const direct=Math.max(0,F[9-D.k]*9*Number(Q)-D.p);
 flat.push([direct,0,'stop']);
 for(let {a,d,seg,sh}of D.out)for(let j=0;j<3;j++){
  if(d!==1+(a===D.m))throw Error('fee mismatch');
  const [labs,t]=sh[j],old1=lm(seg,labs,t,W);
  if(BigInt(old1)>allowance)wake.push([old1,a,j]);
  const C=gate.repair[a+','+j],v=C===undefined?old1:Math.min(old1,C);
  flat.push([v,a,j]);
 }
 flat.sort((x,y)=>y[0]-x[0]);
 const v=BigInt(flat[0][0]),out=[];
 for(let o of K.out)for(let q of o.types){
  let z=BigInt(q.priorPlusRest)+BigInt(q.class8);
  if(q===b)z=baseline+v;
  out.push({p:o.p,e:q.e,old:q.total,now:K.rootFee+Number(z/Q)});
 }
 out.sort((a,b)=>b.now-a.now);
 return {allowance:String(allowance),active:wake.sort((x,y)=>y[0]-x[0]),bound:flat[0],remaining:flat.slice(0,8),rows:out};
}
function y8(K,D,L,G){
 let repair={'4,0':Math.max(G[0].G[0],G[0].Y[0])};
 for(let a=3;a<=7;a++)repair[a+',1']=L.top[a][0];
 return cut(K,D,{target:22008612,p:[1,1,1,2,3],e:0,label:8,supports:4,repair});
}
if(typeof require==='function'&&require.main===module){
 const fs=require('node:fs'),A=require('node:assert/strict'),read=n=>JSON.parse(fs.readFileSync('Y8-MULTIPLIER-'+n+'.json','utf8'));
 const r=y8(read('CATALOGUE'),read('ALLCURVES'),read('L37'),read('GY4'));
 A.equal(r.rows.length,67);A.equal(r.allowance,'625351618652');A.deepEqual(r.bound,[625229259132,7,0]);A.equal(r.rows[0].now,22008490);
 console.log(JSON.stringify(r));
}
