// Exact last two full-rank source witnesses; load same U5 helper first.
// Inputs A are actual source IDs, their physical F, and B.
function anchoredColumns(F,B,d){
let map=Uint8Array.from({length:256},(_,n)=>B.reduce((a,b,i)=>a|(par8[n&b]<<i),0)),p=makePart5(spectral(F),{B,map}),{V,rows}=fullRowValues(p),D=fullValueDomains(p);
let out=[];
for(let anc of D.can[d]){
let allowed=Array.from({length:8},(_,t)=>rows.map((row,b)=>row.reduce((m,q)=>q[0]===anc[b]?m|1<<q[t]:m,0)));
let W=Array.from({length:32},(_,x)=>Array.from({length:32},(_,b)=>par8[x&b]?2:1));
let n=Array.from({length:8},()=>[0,0,0,0,0]),lists=Array.from({length:8},()=>[]),tot=0,u=new Int8Array(32),pts=[];
let order=Array.from({length:32},(_,k)=>k).sort((b,c)=>allowed.reduce((s,x)=>s+(x[b]===7?0:[3,5,6].includes(x[b])?1:3),0)-allowed.reduce((s,x)=>s+(x[c]===7?0:[3,5,6].includes(x[c])?1:3),0)).reverse();
function test(k){tot++;let m=255;for(let b of order){let t=u[b]%3;for(let i=0;i<8;i++)if(!(allowed[i][b]>>t&1))m&=~(1<<i);if(!m)return}for(let i=0;i<8;i++)if(m>>i&1){n[i][k]++;lists[i].push({p:pts.slice(),v:Array.from(u,q=>q%3)})}}
function dfs(k,max,start){test(k);if(k===max)return;for(let x=start;x<32;x++)for(let s of [1,2]){pts.push(s===1?x:-x-1);for(let b=0;b<32;b++)u[b]+=s*W[x][b];dfs(k+1,max,x+1);for(let b=0;b<32;b++)u[b]-=s*W[x][b];pts.pop()}}
dfs(0,4,0);let k=4-d,low=lists.flatMap((a,t)=>a.length?[{t,low:a.filter(v=>v.p.length===k)}]:[]).filter(a=>a.low.length);let rc=rows.map(row=>row.filter(q=>low.every(a=>a.low.some(u=>u.v[rows.indexOf(row)]===q[a.t]))).length);
let triples=[];if(d===3)for(let miss of low.map(q=>q.t).filter(t=>t!==0)){let fixed=low.filter(q=>q.t!==miss),r=rows.map((row,b)=>row.filter(q=>fixed.every(a=>a.low.some(u=>u.v[b]===q[a.t])))),a=r.map(row=>row.reduce((m,q)=>m|1<<q[miss],0));let inv=Array.from({length:32},(_,x)=>a.reduce((s,m,b)=>{if(![1,2,4].includes(m))return NaN;return s+(31-Math.clz32(m))*(par8[x&b]?-1:1)},0)%3);triples.push({miss,a,invWeight:inv.filter(x=>x!==0).length})}
out.push({V,anc,n,tot,low,rc,triples});
}return out
}
