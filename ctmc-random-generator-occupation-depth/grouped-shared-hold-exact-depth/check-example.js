// Run with Node.js. Representative z and chart set; no floating-point rank.
function gcd(a,b){return b ? gcd(b,a%b) : (a<0n?-a:a)}
function norm(v){const d=v.reduce(gcd,0n);return d?v.map(x=>x/d):v}
function rank(vs){let a=vs.map(v=>v.slice()),k=0;for(let j=0;j<(a[0]?.length||0);j++){let l=a.findIndex((v,i)=>i>=k&&v[j]!==0n);if(l<0)continue;[a[k],a[l]]=[a[l],a[k]];for(let i=k+1;i<a.length;i++)if(a[i][j]){let a0=a[i][j],b0=a[k][j];a[i]=norm(a[i].map((x,t)=>b0*x-a0*a[k][t]))}k++}return k}
function verify(m,q,a,b){const n=2*q+3,s=2*q,T=s+1,R=s+2,one=Array(m).fill(1n),grid=one.map((_,j)=>BigInt(j+1));const edge=Array.from({length:n},()=>[]);function E(i,j,vec,label=-1){edge[i].push([j,vec,label])}
for(let h=0;h<q;h++){let den=h?2:b,num=h?1:a;E(2*h,2*h+1,one.map(()=>BigInt(num)),h);E(2*h,T,one.map(()=>BigInt(den-num)));E(2*h+1,2*h,one)}
E(s,T,grid);E(s,R,grid.map(x=>BigInt(m+1)-x));
const Q=[],vis=new Set(),rows=Array.from({length:1<<q},()=>new Map());function visit(i,c,v){let key=i+'|'+c+'|'+v;if(!vis.has(key)){vis.add(key);Q.push([i,c,v])}}
for(let i=0;i<n;i++)visit(i,Array(q).fill(0),one);for(let j=0;j<Q.length;j++){let [i,c,v]=Q[j],mask=c.reduce((a,t,h)=>a|(t===n?1<<h:0),0);rows[mask].set(String(v),v);for(let [to,p,h] of edge[i]){let cc=c.slice();if(h>=0)cc[h]=Math.min(n,cc[h]+1);visit(to,cc,norm(v.map((x,k)=>x*p[k])))}}
let cur=Array.from({length:1<<q},()=>new Map());cur[0].set(String(one),one);let ranks=[];for(let d=1;d<=q+m;d++){let next=Array.from({length:1<<q},()=>new Map());for(let i=0;i<cur.length;i++)for(let j=0;j<rows.length;j++)for(let x of cur[i].values())for(let y of rows[j].values()){let v=norm(x.map((t,k)=>t*y[k]));next[i|j].set(String(v),v)}cur=next;let r=rank(Array.from(cur.at(-1).values()));ranks.push(r);if(r!==Math.max(0,Math.min(m,d-q+1)))throw Error('rank mismatch')}return {m,q,z:a+'/'+b,physicalStates:n,reachableWordCells:Q.length,groupRanks:ranks}}
for(let [m,q] of [[1,2],[2,1],[4,2],[5,3]])for(let [a,b] of [[1,4],[1,2],[3,4]])console.log(JSON.stringify(verify(m,q,a,b)));
