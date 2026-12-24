function optimize(){
 const pop=x=>{let q=0;while(x){x&=x-1;q++}return q};
 let rows=[];
 for(let n=5;n<=8;n++){
 let names=Array.from({length:n},(_,i)=>i+1===n?n+1:i+1),target=[];for(let d=0;d<n;d++)for(let slot=0;slot<n;slot++){let w=names.filter((_,i)=>i!==d);w.splice(slot,0,0);target.push({d,slot,w,id:d*n+slot})}
 let rg=new Map;for(let t of target){let p=names.map(a=>t.w.indexOf(a)),run=[],x=0;for(let i=0;i<n-1;i++){if(p[i]>=0&&p[i+1]===p[i]+1)x++;else if(x){run.push(x);x=0}}if(x)run.push(x);let k=run.sort((a,b)=>a-b).join(',');rg.set(k,(rg.get(k)??0n)|(1n<<BigInt(t.id)))}
 let inj=new Map,groupData=[];
 function injection(W){let m=W.length,opts=Array.from({length:n},(_,j)=>{let counts=new Map;for(let i=0;i<m;i++)counts.set(W[i].w[j],(counts.get(W[i].w[j])??0)|(1<<i));return [0,...counts.values()]});
 function lane(a,b){let M=new Map,v=new Uint8Array(m);function go(i){if(i===b){let k=Array.from(v).join(',');if(!M.has(k))M.set(k,Array.from(v));return}for(let mask of opts[i]){for(let t=0;t<m;t++)if(mask>>t&1)v[t]++;go(i+1);for(let t=0;t<m;t++)if(mask>>t&1)v[t]--;}}go(a);return [...M.values()]}
 for(let cut=1;cut<n;cut++){let A=lane(0,cut),B=lane(cut,n);for(let a of A)for(let b of B){let mask=0n,ok=true;for(let i=0;i<m;i++){let bit=1n<<BigInt(a[i]*(n+1)+b[i]);if(mask&bit){ok=false;break}mask|=bit}if(ok)return true}}return false}
 const indices=mask=>target.filter(t=>mask>>BigInt(t.id)&1n);
 for(let [k,id] of rg){let W=indices(id),v=injection(W);inj.set(id,v);groupData.push([k,W.length,v])}
 // Canonical integer subset partitions with minimal coefficient-width.
 let pc=new Map;function partitions(s){if(pc.has(s))return pc.get(s);let result=[];function go(rem,B){if(!rem){if(B.length>1){let blocks=B.slice().sort((a,b)=>pop(b)-pop(a)||a-b),width=blocks.reduce((w,a,i)=>w+i*pop(a),0);if(width<=9)result.push({blocks,width})}return}
 let low=rem&-rem;for(let sub=rem;sub;sub=(sub-1)&rem)if(sub&low)go(rem^sub,B.concat(sub))}
 go(s,[]);pc.set(s,result);return result}
 let cache=new Map;
 function opt(M,b,paid){let key=M+';'+b+';'+paid;if(cache.has(key))return cache.get(key);let W=indices(M),m=W.length,ds=W.reduce((v,t)=>v|1<<t.d,0),best=Math.max(0,b+1-m);if(b>1&&m>1){if(pop(ds)===1||inj.get(M)){for(let w=n;w<=9;w++)best=Math.max(best,m*Math.max(0,b-((paid>>w&1)?2:1)))}
 for(let {blocks,width} of partitions(ds)){let sub=blocks.map(s=>W.reduce((v,t)=>s>>t.d&1?v|(1n<<BigInt(t.id)):v,0n));for(let w=Math.max(1,width);w<=9;w++){let B=b-(paid>>w&1?2:1);if(B<=0)continue;let r=0;for(let v of sub)r+=opt(v,B,paid|1<<w);best=Math.max(best,r)}}}cache.set(key,best);return best}
 let w0=2*(9-n)+1,w2=n+1===w0?n+2:n+1,paid=(1<<w0)|(1<<n)|(1<<w2),full=(1n<<BigInt(n*n))-1n,base=opt(full,7,paid),rfirst=-Infinity;
 for(let w=n;w<=9;w++){let b=7-(paid>>w&1?2:1),total=0;for(let M of rg.values())total+=opt(M,b,paid|1<<w);rfirst=Math.max(rfirst,total)}
 let badBaselineGroup=[];for(let M of rg.values()){let W=indices(M),s=new Set(W.map(t=>t.d));if(W.length===n*s.size)badBaselineGroup.push(M.toString())}
 rows.push({n,base,rfirst,groupData,cache:cache.size,fullSupportGroups:badBaselineGroup})
 }
 return rows
}
console.log(JSON.stringify(optimize()));
