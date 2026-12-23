function audit(p,m){
const n=p+m, seen=new Set(), G=[];const comps=(s)=>{let z=[];for(let a=0;a<=s;a++)for(let b=0;b<=s-a;b++)for(let c=0;c<=s-a-b;c++)z.push([a,b,c,s-a-b-c]);return z};const perms=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]];
for(const x of comps(p))for(const y of comps(m)){let zz=x.map((a,i)=>a+y[i]);if([zz[1]+zz[3],zz[2]+zz[3],zz[1]+zz[2]].some(w=>w<4||w%2))continue;let key=perms.map(q=>[x[0],...q.map(i=>x[i]),y[0],...q.map(i=>y[i])].join(',')).sort()[0];if(seen.has(key))continue;seen.add(key);let C=[];x.forEach((v,i)=>{for(let j=0;j<v;j++)C.push(i)});y.forEach((v,i)=>{for(let j=0;j<v;j++)C.push(i)});let a=0,b=0;C.forEach((v,i)=>{if(v&1)a|=1<<i;if(v&2)b|=1<<i});let quotient=t=>Math.min(t,t^a,t^b,t^a^b);let B=[],H=new Map([[0,0]]);for(let i=1;i<n;i++){let u=quotient((1<<i)^1);if(H.has(u))continue;let sz=H.size;for(const [j,k] of [...H])H.set(quotient(j^u),k+sz)}if(H.size!==64)throw Error('rank');let Z=C.map((v,i)=>H.get(quotient((1<<i)^1))),r=Array(64).fill(1);for(let i=0;i<n;i++)for(let j=0;j<i;j++)r[Z[i]^Z[j]]+=(i<p)===(j<p)?1:-1;r=r.map(x=>(x%3+3)%3);G.push(r)}
let nodes=0,max=0,hits=0, explored=0, totalQuota=0;
for(const r of G){let local=0, vv=Array.from({length:63},(_,i)=>i+1).sort((a,b)=>r[b]-r[a]||a-b);
let state=new Int8Array(64).fill(-1),pair=new Int8Array(64),P=[];
const R=v=>v<0?v+3:v;
function dfs(i,k,h){local++;if(i-k>53||k>10||h<0||h>10-k)return;let sums=[0,0],eligible=[0,0],floor=0;for(let j=1;j<64;j++){let z=pair[j],a=(r[j]-z%3+3)%3;if(state[j]<0){let group=+(r[j]===2);eligible[group]++;if(a===2)sums[group]++;}floor+=z+(state[j]===1?(a+1)%3:a)}if(h>eligible[1]||10-k-h>eligible[0])return;floor+=10-k-3*(Math.min(h,sums[1])+Math.min(10-k-h,sums[0]));if(floor>45)return;if(i===63){hits++;return;}const u=vv[i];state[u]=0;dfs(i+1,k,h);if(k<10){for(let x of P)pair[u^x]++;P.push(u);state[u]=1;dfs(i+1,k+1,h-(r[u]===2));P.pop();for(let x of P)pair[u^x]--;}state[u]=-1}
for(let h=0;h<=10;h++){totalQuota++;dfs(0,0,h)}nodes+=local;max=Math.max(max,local);explored++}
return {p,m,orbits:G.length,explored,totalQuota,nodes,max,hits};
}

function signs(v){const u=(23-v)/2, out=[];for(let e=0;e<=v;e++)for(let d=0;d<=u;d++){let m=v-e,p=u-v+e-2*d,n=e+d;if(p>=0&&(p+n)%3===0)out.push([e,d,m,p,n]);}return out}
console.log(JSON.stringify({registry:[signs(1),signs(3)],central:[audit(8,1),audit(5,4),audit(2,7)]},null,2));
