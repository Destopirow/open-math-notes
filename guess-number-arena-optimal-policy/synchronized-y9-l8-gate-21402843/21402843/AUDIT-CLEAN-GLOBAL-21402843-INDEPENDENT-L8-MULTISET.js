// Independent literal ordered-subset LCS-bitset physical histogram partition, static math.
const result=(()=>{
const F=[1];for(let i=1;i<=10;i++)F[i]=F[i-1]*i;
let reps=new Map(),groups=new Map(),cols=new Set,words=0;
function pattern(q,r){words+=F[10]/F[10-r];let masks=Array(r).fill(0);q.forEach((j,i)=>masks[j]|=1<<i);
let N=1<<r, tables=Array.from({length:N},()=>Array(9).fill(0)),pc=Array(N).fill(0);for(let i=1;i<N;i++)pc[i]=pc[i>>1]+(i&1);
function walk(s,D){let d=D,c=0;while(d){d&=d-1;c++}tables[s][c]++;for(let j=0;j<r;j++)if(!(s>>j&1)){let x=masks[j]|D;walk(s|1<<j,x&~(x-((D<<1)|1)));}}
walk(0,0);
let hs=Array.from({length:r+1},()=>Array.from({length:10},()=>Array(9).fill(0)));
for(let j=0;j<=r;j++){let g=9-r+(j<r?1:0);for(let s=0;s<N;s++)if(j===r||!(s>>j&1)){let m=pc[s];for(let k=m;k<=9&&k-m<=g;k++){let f=F[g]/F[g+m-k]*F[k]/F[m]/F[k-m];for(let l=0;l<=m;l++)hs[j][k][l]+=f*tables[s][l];}}}
let C=hs.map(x=>x.flat().join(','));C.forEach(x=>cols.add(x));let bag=[...C.slice(0,r),...Array(10-r).fill(C[r])].sort(), b=bag.join('|'), key=q.join('');reps.set(key,b);if(groups.has(b))groups.get(b).n++;else {let a=F[10];for(let j=0,i=0;i<10;j=i){while(i<10&&bag[j]===bag[i])i++;a/=F[i-j];}groups.set(b,{key,r,n:1,a});}}
function rec(q,r){if(q.length===8){pattern(q,r);return;}for(let i=0;i<=r;i++)rec([...q,i],Math.max(r,i+1));}rec([0],1);
let rr=Array.from({length:8},()=>[0,0,0]);for(let g of groups.values()){let a=rr[g.r-1];a[0]+=g.n;a[1]++;a[2]+=g.a;}return {rr,words,cols:cols.size,groups:[...groups.values()],reps:[...reps].map(([k,b])=>[k,groups.get(b).key])};
})();
if(typeof module!=='undefined')module.exports=result;
else if(typeof console!=='undefined')console.log(JSON.stringify(result));
