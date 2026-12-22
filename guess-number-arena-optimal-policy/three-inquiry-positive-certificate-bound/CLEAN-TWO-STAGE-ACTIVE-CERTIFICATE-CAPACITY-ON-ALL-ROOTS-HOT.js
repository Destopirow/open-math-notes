function run(){
const F=[1,1,2,6,24,120,720,5040,40320,362880];
function pp(n,b=n){if(!n)return [[]];let z=[];for(let j=1;j<=Math.min(b,n);j++)for(const a of pp(n-j,j))z.push([j,...a]);return z;}
const Y=[],G=[],L=[],R=[],M=[];
for(let m=1;m<=9;m++){Y[m]=Array(10).fill(0);G[m]=[];L[m]=[];R[m]=[];M[m]=[];
for(let h=0;h<=m;h++)for(let p of pp(h)){if(p.length>9)continue;p=[...p,...Array(9-p.length).fill(0)];const g=Array.from({length:10},()=>new Set);for(let u=0;u<512;u++){let c=0,s=0;for(let i=0;i<9;i++)if(u>>i&1){c++;s+=p[i]}g[c].add(s);}for(let k=0;k<=9;k++)Y[m][k]=Math.max(Y[m][k],g[k].size);}
for(let k=0;k<=9;k++){
let q=Math.min(k,m),Z=new Set;
G[m][k]=m===1?1+Number(k>0):q===0?1:Math.max(...Array.from({length:m-1},(_,i)=>(Math.min(k,i+1)+1)*(Math.max(0,q-(i+1))+1)));
L[m][k]=q+1;
for(let u=0;u<1<<(m-1);u++){let h=Array(m-1).fill(0);for(let i=0;i<m-1;i++)for(let j=i;j<m-1&&(u>>j&1);j++)h[j-i]++;if(!h.slice(Math.max(0,k-1)).some(Boolean))Z.add(h.join());}
R[m][k]=Z.size;
if(k===2){let j=0;while((j+1)*(j+2)/2<=m-1)j++;R[m][k]=Math.min(R[m][k],j+1);}
M[m][k]=Math.max(Y[m][k],G[m][k],L[m][k],R[m][k]);
}}
const memo=new Map;
function cap(k,P,d,h){if(d<=0||!h)return 1;const z=[k,P,d,h].join();if(memo.has(z))return memo.get(z);let c=1;for(let m=1;m<=9;m++){const f=1+(P>>m&1);if(f<=d)c=Math.max(c,M[m][k]*cap(k,P|1<<m,d-f,h-1));}memo.set(z,c);return c;}
const rows=[];
for(const [mode,A] of [["Y",Y],["G",G],["L",L],["R",R]])for(let m=1;m<=9;m++){
const q=[];
for(let k=0;k<=9;k++){let s=0,n=362880/F[9-k];for(let d=1;d<=9;d++){
const c=cap(k,1<<m,d-1,2), a=A[m][k];
const hot=mode==="G"?Math.floor(n*Math.min(k,m)/9):mode==="R"?Math.floor(n*(m-1)*Math.max(0,k-1)/72):n;
s+=Math.min(n,c+Math.min(hot,(a-1)*c));
}q.push(s*F[9-k]);}
rows.push({mode,m,q,cap:q.reduce((s,t)=>s+t,0)});
}
rows.sort((a,b)=>b.cap-a.cap);
return {rows,Y,G,L,R,memo:memo.size};
}