function common(K,O,G,L){
 const scale=1000000n,T=22008612n,F=BigInt(K.rootFee),S=(T-F+1n)*scale-1n,newbound=[],X=[];
 const caps={G:Math.max(...G.map(q=>q.G[0])),Y:Math.max(...G.map(q=>q.Y[0])),L:Math.max(...L.top),R:Math.max(...O.old.filter(x=>x[1]===2).map(x=>x[2])),stop:8900000};
 const bound=BigInt(Math.max(...Object.values(caps)));
 const div=(x,y)=>x>=0n?x/y:-((-x+y-1n)/y);
 for(let o of K.out)for(let r of o.types){
  let R=BigInt(r.priorPlusRest)+BigInt(r.class8);
  if(o.p.join()==='1,1,2,3'&&r.e===0)R+=788718943356n-799235834410n;
  const before=K.rootFee+Number(R/scale);
  const every=r.groups.filter(g=>g[1]===1&&g[2]===100000);
  let base=R-every.reduce((z,g)=>z+BigInt(g[3]),0n),d=BigInt(every.length);
  if(before>Number(T)){if(!d)throw Error('no eligible rows');X.push({p:o.p,e:r.e,before,c:every.length,allowance:String(div(S-base,d))});}
  const after=K.rootFee+Number((base+d*bound)/scale);
  newbound.push({p:o.p,e:r.e,before,after});
 }
 newbound.sort((a,b)=>b.after-a.after);
 return {caps,bound:String(bound),needs:X,best:newbound[0].after,rows:newbound};
}
function supportR(D,S){
 let old=D.out.map(({a,seg,sh})=>{
  let [labs,lim]=sh[2],n=40320,L=lim.map((x,i)=>Math.min(x,S[a-1].top[i])),x=0,v=0;
  for(let [w,s]of seg){let c=0;for(let j of labs){let d=w;for(let i=0;i<=j;i++)d=Math.min(d,L[i]);c+=d;for(let i=0;i<=j;i++)L[i]-=d;}c=Math.min(c,n-x);x+=c;v+=c*s;if(x===n)break;}
  return [a,2,v];
 });
 return {old};
}
if(typeof require==='function'&&require.main===module){
 const fs=require('node:fs'),A=require('node:assert/strict'),r=n=>JSON.parse(fs.readFileSync(n,'utf8'));
 const v=common(r('Y7-FIRST-MULTIPLIER-CATALOGUE.json'),supportR(r('YR-JOINT-PRICE-GATE-ALLCURVES.json'),r('YR-JOINT-PRICE-GATE-SUPPORT.json')),r('Y7-COMMON-SUPPORT-GY.json'),r('Y7-COMMON-SUPPORT-L.json'));
 A.equal(v.rows.length,45);A.equal(v.bound,'168083261360');A.equal(v.needs.length,3);A.equal(v.best,22005763);console.log(JSON.stringify(v));
}
