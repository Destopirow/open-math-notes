function update(K,D,L){
 const n=201600,q0=[1,1,2,3],delta=1000000n;
 const flat=[];
 function greedy(seg,labs,lim,n){lim=lim.slice();let x=0,v=0;
  for(let [w,s]of seg){let c=0;for(let r of labs){let d=w;for(let j=0;j<=r;j++)d=Math.min(d,lim[j]);c+=d;for(let j=0;j<=r;j++)lim[j]-=d;}
  c=Math.min(c,n-x);x+=c;v+=c*s;if(x===n)break;
  }return v;
 }
 for(let {a,seg,sh}of D.out)for(let j=0;j<3;j++){
  let [l,t]=sh[j],z=j===1&&(a===4||a===5)?L.top[a][0]:greedy(seg,l,t,n);flat.push([z,a,j]);}
 const bound=flat.sort((a,b)=>b[0]-a[0])[0],rows=[];let hit=0;
 for(let o of K.out)for(let t of o.types){
  let val=BigInt(t.class8);
  if(o.p.join()===q0.join()&&t.e===0){
   let g=t.groups.filter(g=>g[0]===7&&g[1]===5&&g[2]===100000);
   if(g.length!==1)throw Error('cohort');
   val-=BigInt(g[0][3]);val+=BigInt(bound[0]);hit++;
  }
  let now=K.rootFee+Number((BigInt(t.priorPlusRest)+val)/delta);
  rows.push({p:o.p,e:t.e,old:t.total,now});
 }
 if(hit!==1)throw Error('missing cohort');
 rows.sort((a,b)=>b.now-a.now);let y7=rows[0].now, other=22018102;
 return {bound,flat:flat.slice(0,7),rootY7:y7,other,best:Math.max(y7,other),rows};
}
if(typeof require==='function'&&require.main===module){
 const fs=require('node:fs'),A=require('node:assert/strict'),read=x=>JSON.parse(fs.readFileSync(x,'utf8'));
 const o=update(read('Y7-FIRST-MULTIPLIER-CATALOGUE.json'),read('YR-JOINT-PRICE-GATE-ALLCURVES.json'),read('Y7-MULTIPLIER-L45.json'));
 A.equal(o.rows.length,45);A.deepEqual(o.bound,[788718943356,6,1]);A.equal(o.rootY7,22016403);A.equal(o.best,22018102);
 console.log(JSON.stringify(o));
}
