function part(q,t){let S=new Set([...t.slice(1)].map((x,i)=>t[i]+x)),R=[],l=0;for(let i=0;i<q.length;i++){if(S.has(q.slice(i,i+2)))l++;else if(l){R.push(l);l=0;}}return R.sort().join();}
function cens(q,d){let M=Array.from({length:d+1},()=>new Map);for(let j=1;j<=d;j++)for(let i=0;i+j<=q.length;i++){let u=q.slice(i,i+j);M[j].set(u,(M[j].get(u)||0)+1);}return M;}
function from(M,t){let n=t.length,B=Array(n+2).fill(0),R=[];for(let j=1;j<n;j++)for(let i=0;i+j<n;i++)B[j]+=M[j+1].get(t.slice(i,i+j+1))||0;for(let j=1;j<n;j++)for(let h=0;h<B[j]-2*B[j+1]+B[j+2];h++)R.push(j);return R.sort().join();}
function* T(k,a="",j=0){if(j===k){yield a;return;}for(let d=0;d<10;d++)if(d!==k&&!a.includes(d))yield* T(k,a+d,j+1);}
const same=(M,N)=>M.size===N.size&&[...M].every(([x,v])=>N.get(x)===v);let n=0;
for(const d of [3,4]){let s=d===3?"0":"01",a="7",b="8",t=a+s+b,q=s+a+s+b+s,p=s+b+s+a+s;let Q=cens(q,d),P=cens(p,d);
for(let i=1;i<d;i++)if(!same(Q[i],P[i]))throw Error("lower census");if(part(q,t)===part(p,t))throw Error("no real split");
for(let k=0;k<=d;k++)for(let x of T(k)){const u=part(q,x),v=part(p,x);if(u!==from(Q,x)||v!==from(P,x)||(k<d&&u!==v))throw Error("tensor");n+=2;}
console.log({d,q,p,t,one:part(q,t),two:part(p,t),n});}
