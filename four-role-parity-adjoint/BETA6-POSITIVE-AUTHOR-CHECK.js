function fw(a){return a.map((_,i)=>a.reduce((s,x,j)=>s+x*sg(i&j),0))}
function sg(x){x^=x>>2;x^=x>>1;return x&1?-1:1}
function add(a,b){return a.map((v,i)=>v+b[i])}
function conv(a,b){return a.map((_,i)=>a.reduce((s,x,j)=>s+x*b[i^j],0))}
function signedInv(a){let r=fw(a);return r.some(x=>x%8)?null:r.map(x=>x/8)}
function bank(base,m){let t=m-base.reduce((s,x)=>s+Math.abs(x),0);if(t<0||t%2)return [];let out=[];function rec(i,n,a){if(i===7){out.push([...a,Math.abs(base[i])+2*n]);return}for(let j=0;j<=n;j++)rec(i+1,n-j,[...a,Math.abs(base[i])+2*j]);}rec(0,t/2,[]);return out}
function rankFull(A,C){let b=[],p0=A.findIndex(x=>x>0);for(let i=0;i<16;i++){if(i<8?!A[i]:!C[i-8])continue;let x=i^p0;for(let j of b)x=Math.min(x,x^j);if(x){b.push(x);b.sort((a,b)=>b-a)}}return b.length===4}
const records=[],stats={profiles:[0,0],bank:[0,0],hits:[0,0],rank:[0,0]};for(let h=0;h<3;h++){const A=h===0?[1,1,1,1,0,0,0,0]:h===1?[2,2,0,0,0,0,0,0]:[4,0,0,0,0,0,0,0];let alphas=[];if(h===0){for(let k=0;k<16;k++)if(sg(k)===-1){let a=A.map((x,i)=>i<4?((k>>i)&1?-1:1):0);if(fw(a).every(x=>Math.abs(x)===2))alphas.push(a)}}else{for(let j=0;j<(h===1?2:1);j++)for(let s of [-2,2])alphas.push(A.map((_,i)=>i===j?s:0))}
for(let alpha of alphas)for(let b=0;b<8;b++)for(let s of [-1,1]){
let t=fw(alpha).map((x,i)=>x/2*s*sg(i&b));let profiles=[{p:[-1,0,0,0,0,0,0,0],q:[2,0,0,0,0,0,0,0],m:0}];function rec(i,ph,qh){if(i===8){let p=signedInv(ph),q=signedInv(qh);if(p&&q)profiles.push({p,q,m:1});return}for(let x of t[i]===1?[9]:[-3,1])rec(i+1,[...ph,x],[...qh,t[i]===1?-12:-3-5*x]);}rec(0,[],[]);
for(let {p,q,m} of profiles){stats.profiles[m]++;let cb=bank(p,15).filter(C=>rankFull(A,C)), db=bank(q,14);if(m===1)db=db.filter(D=>D[0]>=1);if(!cb.length||!db.length)continue;for(let d=0;d<8;d++){let B=Array(8).fill(0);B[b]+=6;B[d]+=2;const ac=A.map((x,i)=>x+2*B[i]),ad=A.map((x,i)=>2*x+B[i]),rhs=A.map(x=>64+3*x);let map=new Map;for(let D of db){if(!rankFull(B,D))continue;let key=conv(ad,D).join(',');if(!map.has(key))map.set(key,[]);map.get(key).push(D);}for(let C of cb){stats.bank[m]++;let key=rhs.map((x,i)=>x-conv(ac,C)[i]).join(',');for(let D of map.get(key)||[]){stats.hits[m]++;records.push({h,alpha,b,s,d,p,q,m,C,D});}}}
}}}
return {stats,records};