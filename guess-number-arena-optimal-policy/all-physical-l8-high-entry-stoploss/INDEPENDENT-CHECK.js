function independentH3(){
const fact=[1];for(let i=1;i<=9;i++)fact.push(fact[i-1]*i);
const choose=(n,k)=>k>=0&&k<=n?fact[n]/(fact[k]*fact[n-k]):0;
const pop=Uint8Array.from({length:256},(_,x)=>{let a=0;for(;x;x&=x-1)a++;return a});
function partitions(n){let a=[[]];for(let i=0;i<n;i++){let b=[];for(let p of a){let k=p.length?1+Math.max(...p):0;for(let j=0;j<=k;j++)b.push(p.concat(j))}a=b}return a}
const RF=Array.from({length:10},()=>Array(10).fill(0)),closure=[];
function arcPartition(p){let m=new Map();return p.slice(1).map((v,i)=>{let s=p[i]*10+v;if(!m.has(s))m.set(s,m.size);return m.get(s)})}
function runKey(p,mask){let counts=Array(9).fill(0),len=0;for(let a of p.concat(-1)){if(a>=0&&(mask>>a&1))len++;else if(len){counts[len]++;len=0}}return counts.join("")}
function physical(p,w){let eq=Array.from({length:w},(_,i)=>1<<i);function merge(i,j){let z=eq[i]|eq[j];for(let k=0;k<w;k++)if(z>>k&1)eq[k]=z}for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)if(p[i]===p[j]){merge(i,j);merge(i+1,j+1)}for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)if(p[i]!==p[j]&&eq[i]===eq[j]&&eq[i+1]===eq[j+1])return false;return true}
for(let w=1;w<=9;w++){
let real=new Set(partitions(w).map(p=>arcPartition(p).join(","))),all=partitions(w-1),rmax=Array(10).fill(0),cnt=0;
for(let p of all){let ok=physical(p,w);if(ok!==real.has(p.join(",")))throw Error("closure mismatch");if(ok)cnt++;let m=p.length?1+Math.max(...p):0,rows=Array.from({length:10},()=>new Set());for(let s=0;s<1<<m;s++)rows[pop[s]+1].add(runKey(p,s));let track=new Set;for(let k=1;k<=9;k++){for(let v of rows[k])track.add(v);RF[k][w]=Math.max(RF[k][w],track.size);if(ok)rmax[k]=Math.max(rmax[k],track.size)}}
closure.push({w,all:all.length,physical:cnt,max:Array.from({length:9},(_,k)=>RF[k+1][w]),real:rmax.slice(1)});
}
let fan=Array.from({length:10},(_,k)=>Array.from({length:10},(_,w)=>{if(!w)return 0;let g=0;for(let c=0;c<=w;c++){let n=0;for(let u=0;u<=c;u++)for(let v=0;v<=w-c;v++)if(u+v<=k)n++;g=Math.max(g,n)}return Math.max(g,w+1,1+Math.min(k,w),RF[k][w])}));
let memo=new Map;
function bonus(r,m,n){let a=fact[9-r],b=fact[8-r],id=[r,m,n].join(":");if(memo.has(id))return memo.get(id);let best=m?3*a:n?3*b:0;
for(let w of [8,9]){let u=Math.min(m,fan[r][w]),v=Math.min(n,fan[r+1][w]-u);best=Math.max(best,a*u+b*v)}
for(let w=1;w<=7;w++){let G=fan[r+1][w],g=fan[r][w],H=0,h=0;for(let v=1;v<=7;v++)if(v!==w){H=Math.max(H,fan[r+1][v]);h=Math.max(h,fan[r][v])}
for(let a1=0;a1<=Math.min(m,g);a1++)for(let b1=0;b1<=Math.min(n,G-a1);b1++){let after=Math.min((G-a1-b1)*H,m+n-a1-b1),a2=Math.min(after,m-a1,(g-a1)*h),b2=Math.min(n-b1,after-a2);best=Math.max(best,2*a*a1+2*b*b1+a*a2+b*b2)}}
memo.set(id,best);return best}
let best=Array(9).fill(0),inj=Array(9).fill(0),fixed=Array(9).fill(0),projectionOrders=0,checks=0,roleTables=0,roleTriples=0,byM=Array(9).fill(0);
function evaluate(p){let m=1+Math.max(...p);byM[m]++;let q=Array(m).fill(0);p.forEach((v,i)=>q[v]|=1<<i);let H=Array.from({length:1<<m},()=>new Uint32Array(9));
// Independently use integer bitset LCS (not author's incremental DP rows).
function visit(s,st){H[s][pop[st]]++;projectionOrders++;for(let x=0;x<m;x++)if(!(s>>x&1)){let xx=q[x]|st,yy=(st<<1)|1,next=xx&~(xx-yy);visit(s|1<<x,next)}}visit(0,0);
let T=[new Map(),new Map()];
for(let j=0;j<=1;j++)for(let z=-1;z<m;z++)for(let f=-1;f<m;f++){
if(z>=0&&z===f)continue;let eligible=m-Number(z>=0)-Number(f>=0),outside=8-eligible;if(outside<0)continue;let agg=Array.from({length:9},()=>new Float64Array(9));
for(let s=0;s<1<<m;s++){if(f>=0&&(s>>f&1))continue;if(z>=0&&((s>>z&1)!==j))continue;let t=pop[s];for(let l=0;l<=8;l++)agg[t][l]+=H[s][l]}
let table=[];for(let r=2;r<=8;r++){let k=r+j,counts=new Float64Array(9);for(let t=0;t<=k&&t<=m;t++){let others=r-t+Number(z>=0&&j===1),copies=choose(outside,others)*fact[k]/fact[t];if(copies)for(let l=0;l<=8;l++)counts[l]+=copies*agg[t][l]}
if(counts.reduce((a,b)=>a+b,0)!==choose(8,r)*fact[k])throw Error("mass");checks++;table[r]=counts}T[j].set(z+":"+f,table);roleTables++;
}
for(let z=-1;z<m;z++)for(let a=-1;a<m;a++)for(let b=-1;b<m;b++){
let roles=[z,a,b].filter(x=>x>=0);if(new Set(roles).size!==roles.length||m-roles.length>7)continue;let S=T[0].get(z+":"+a),L=T[1].get(z+":"+b);if(!S||!L)continue;roleTriples++;
for(let r=2;r<=8;r++){let cap=0;for(let l=r-2;l<=8;l++){let x=S[r][l],y=L[r][l];if(x+y)cap+=5*(x*fact[9-r]+y*fact[8-r])+bonus(r,x,y)}if(cap>best[r])best[r]=cap;if(m===8&&cap>inj[r])inj[r]=cap;
 // Actual fixed q12345678: z absent, short forbidden r in q, long r+1 either in q or absent.
if(m===8&&z===-1&&a===r-1&&b===(r<8?r:-1))fixed[r]=cap;
}}
}
for(let p of partitions(8))evaluate(p);
return {closure,fan,byM,projectionOrders,checks,roleTables,roleTriples,premiumCache:memo.size,best,inj,fixed,total:6451200+best.reduce((a,b)=>a+b,0),injective:6451200+inj.reduce((a,b)=>a+b,0),fixedTotal:6451200+fixed.reduce((a,b)=>a+b,0)}
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(independentH3(),null,2));
