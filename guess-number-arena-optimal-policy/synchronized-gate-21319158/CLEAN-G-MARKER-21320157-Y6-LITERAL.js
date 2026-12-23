const v=[[1,0,1,0,0,0,1,1,0,2],[2,0,0,0,1,1,1,0,1,0],[0,0,1,1,1,0,0,1,0,2],[0,0,2,0,1,0,1,1,0,1],[1,0,0,0,1,0,0,0,1,3],[0,0,0,1,2,1,2,0,0,0],[0,0,0,1,0,2,0,1,0,2],[3,0,0,0,1,0,1,0,1,0]];

const F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];
const D='0123456789', rows=v.map(()=>Array.from({length:10},()=>Array(7).fill(0)));let n=0;
function walk(t,k,remaining,support){if(t.length<k){for(let x of remaining)walk(t+x,k,remaining.replace(x,''),support|(1<<+x));return;}
 n++;for(let i=0;i<v.length;i++){let r=0;for(let q=support;q;q&=q-1)r+=v[i][31-Math.clz32(q&-q)];rows[i][k][r]++;}}
for(let k=0;k<=9;k++)walk('',k,D.replace(k,''),0);
const rr=v.map(w=>{let h=Array.from({length:10},()=>Array(7).fill(0));for(let s=0;s<1024;s++){
 let r=0,k=0;for(let q=s;q;q&=q-1){let d=31-Math.clz32(q&-q);r+=w[d];k++;}if(k<=9&&!(s>>k&1))h[k][r]+=F[k];}return h;});
if(n!==986410||JSON.stringify(rows)!==JSON.stringify(rr))throw 'literal vs support';
text({n,v,rows});