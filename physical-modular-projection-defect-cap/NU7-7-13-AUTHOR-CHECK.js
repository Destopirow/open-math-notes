function checkNu7P7Relative(r){
let K=[...Array.from({length:r-1},(_,i)=>1<<i),(1<<(r-1))-1,...Array.from({length:8-r},(_,i)=>1<<(r-1+i)),127^((1<<(r-1))-1)];
const pc=Array.from({length:128},(_,x)=>{let p=0;while(x){x&=x-1;p++}return p}),par=pc.map(x=>x&1),w=Array.from({length:128},(_,k)=>K.reduce((s,x)=>s+par[x&k],0)),allow={};
for(let z=0;z<=9;z++){let v=new Set();for(let p=-7;p<=7;p+=2)for(let q=-13;q<=13;q+=2)if(p*p+4*p*q+q*q===70-12*z&&(7-p)%4===0)v.add((7-p)/2);if(v.size)allow[z]=v}
let order=[];for(let i=0;i<Math.max(r-1,8-r);i++){if(i<r-1)order.push(i);if(i<8-r)order.push(r-1+i)}
let depth=Array(8).fill(0),nodes=0,solutions=[],rows=[],col=new Uint8Array(7);
function dfs(t,D,L){nodes++;depth[t]++;if(t===7){if(new Set(col).size===7){let P=Array.from({length:7},(_,j)=>rows.reduce((s,v,i)=>s|((v>>j&1)<<order[i]),0));solutions.push(P)}return}
let groups=new Map();for(let j=0;j<7;j++){let a=groups.get(col[j])||[];a.push(j);groups.set(col[j],a)}let G=[...groups.values()],k=1<<order[t];
function split(i,y){if(i===G.length){if(pc[y]%2)return;for(let j=0;j<D.length;j++)if(!allow[w[D[j]^k]]?.has(pc[L[j]^y]))return;
let old=col.slice();for(let j=0;j<7;j++)col[j]|=(y>>j&1)<<t;let m=new Map();for(let v of col)m.set(v,(m.get(v)||0)+1);if([...m.values()].some(n=>n>1<<(6-t))){col.set(old);return}rows.push(y);dfs(t+1,D.concat(D.map(x=>x^k)),L.concat(L.map(x=>x^y)));rows.pop();col.set(old);return}
let v=G[i],z=y;for(let j=0;j<=v.length;j++){split(i+1,z);if(j<v.length)z|=1<<v[j]}}
split(0,0)}
dfs(0,[0],[0]);return {r,K,order,nodes,depth,solutions,allow:Object.fromEntries(Object.entries(allow).map(([k,v])=>[k,[...v].sort((a,b)=>a-b)]))}
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify([3,4].map(checkNu7P7Relative),null,2));
