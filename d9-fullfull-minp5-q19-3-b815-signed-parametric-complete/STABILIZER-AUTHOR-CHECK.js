function affineStabilizer(c,expected){
let cols=[];for(let j=0;j<32;j++)for(let t=0;t<c[j];t++)cols.push(j);if(cols.length!==14||new Set(cols).size!==14||cols.includes(0))throw Error('min3 cols');
let basis=[],span=[0];for(let x of cols)if(!span.includes(x)){basis.push(x);span=span.concat(span.map(y=>y^x))}
let set=new Set(cols),pos=new Map(cols.map((x,i)=>[x,i])),req=[];for(let t=0;t<5;t++){let n=1<<t;req[t]=span.slice(n,2*n).map(x=>set.has(x))}
let maps=[],nodes=0;function dfs(t,S){nodes++;if(t===5){maps.push(cols.map(x=>pos.get(S[span.indexOf(x)])));return}for(let y of cols)if(!S.includes(y)){let ok=true;for(let j=0;j<S.length;j++)if(set.has(S[j]^y)!==req[t][j]){ok=false;break}if(ok)dfs(t+1,S.concat(S.map(x=>x^y)))}}dfs(0,[0]);
let R=[0];for(let j=0;j<5;j++){let u=cols.reduce((s,x,i)=>s|((x>>j&1)<<i),0);R=R.concat(R.map(x=>x^u))}let q=x=>Math.min(...R.map(y=>y^x)),ds=cols.map((_,i)=>q((1<<i)^1)),M=new Map([[0,0]]),bs=[];for(let x of ds)if(!M.has(x)){let b=M.size;bs.push(x);for(let [y,i]of [...M])M.set(q(y^x),i^b)}let F=ds.map(x=>M.get(x));if(F.slice().sort((a,b)=>a-b).join()!=expected.join())throw Error('physical map');
let perms=maps.map(pi=>{let target=F[pi[0]],L=bs.map(x=>F[pi[ds.indexOf(x)]]^target),s=Array.from({length:256},(_,x)=>L.reduce((a,b,i)=>a^((x>>i&1)?b:0),target));if(!F.every((x,i)=>s[x]===F[pi[i]]))throw Error('affine action');return s});
return {nodes,F,perms}
}
function directionOrbits(g){let W=[];for(let a=1;a<256;a++)for(let b=a+1;b<256;b++)if((a^b)>b)W.push([a,b]);let keys=new Map(W.map((v,i)=>[v[0]*256+v[1],i])),seen=new Uint8Array(W.length),reps=[];for(let i=0;i<W.length;i++)if(!seen[i]){let [a,c]=W[i],o=new Set();for(let f of g){let x=f[a]^f[0],y=f[c]^f[0],z=[x,y,x^y].sort((a,b)=>a-b),j=keys.get(z[0]*256+z[1]);if(j===undefined)throw Error('dir');o.add(j);seen[j]=1}reps.push({a,c,orb:o.size})}if(reps.reduce((s,x)=>s+x.orb,0)!==10795)throw Error('coverage');return reps}
