
function invariants(c,r){
let N=1<<r,par=Array.from({length:N},(_,x)=>{let z=0;while(x){x&=x-1;z^=1}return z});
let weights=[];for(let k=1;k<N;k++)weights.push(c.reduce((s,n,i)=>s+n*par[k&i],0));
let sig=c.map((n,v)=>n+":"+c.map((m,x)=>m*16+c[x^v]).map(a=>{let x=a>>4,y=a&15;return Math.min(x,y)*16+Math.max(x,y)}).sort((a,b)=>a-b).join(','));
let h=c.slice().sort((a,b)=>a-b).join(',')+'|'+weights.sort((a,b)=>a-b).join(',')+'|'+sig.slice().sort().join('|');
let n={};for(let a of sig)n[a]=(n[a]||0)+1;
let basis=[],span=[0];for(let x of Array.from({length:N-1},(_,i)=>i+1).filter(x=>c[x]).sort((a,b)=>n[sig[a]]-n[sig[b]]||sig[a].localeCompare(sig[b])||a-b))if(!span.includes(x)){basis.push(x);span=span.concat(span.map(y=>y^x))}
if(basis.length!==r)throw Error('rank');
return {c,r,sig,h,basis,span}
}
function equivalent(A,B){
let N=1<<A.r,choice=[],out=null;
function rec(t,S){if(t===A.r){out=choice.slice();return true}let x=A.basis[t];for(let y=1;y<N;y++)if(!S.includes(y)&&A.sig[x]===B.sig[y]){
let T=S.concat(S.map(z=>z^y)),ok=true;
for(let i=S.length;i<T.length;i++)if(A.c[A.span[i]]!==B.c[T[i]]||A.sig[A.span[i]]!==B.sig[T[i]]){ok=false;break}
if(!ok)continue;choice.push(y);if(rec(t+1,T))return true;choice.pop()}
return false}
return A.c[0]===B.c[0]&&rec(0,[0])?out:null
}
function extend(parents,r){
let N=1<<r,par=Array.from({length:N},(_,x)=>{let z=0;while(x){x&=x-1;z^=1}return z}),groups=[],by=new Map(),raw=0,valid=0,mod=0,rawByParent=[];
for(let c of parents){let x=new Uint8Array(N),w=new Int16Array(N),rc=0,vc=0,mc=0;
for(let k=0;k<N;k++)for(let v=0;v<N;v++)if(par[k&v])w[k]+=c[v];
function dfs(i){if(i===N){raw++;rc++;if([...w].some(z=>![2,6,8,10].includes(z)))return;for(let k=1;k<N;k*=2){let dot=0;for(let v=0;v<N;v++)if(par[k&v])dot+=x[v];if(dot%2)return;}valid++;vc++;
// Adding any old row to the new one preserves the extension. Keep only lex-min split.
for(let k=1;k<N;k++){let cmp=0;for(let j=0;j<N;j++)if(par[k&j]){let d=c[j]-2*x[j];if(d){cmp=d;break}}if(cmp<0)return}
mod++;mc++;let a=Array(2*N);for(let v=0;v<N;v++){a[v]=c[v]-x[v];a[v+N]=x[v]}let z=invariants(a,r+1),b=by.get(z.h)||[];if(!by.has(z.h))by.set(z.h,b);
if(!b.some(j=>equivalent(groups[j],z))){b.push(groups.length);groups.push(z)}
return}
for(let v=0;v<=c[i];v++){x[i]=v;dfs(i+1);if(v<c[i])for(let k=0;k<N;k++)w[k]+=par[k&i]?-1:1}
for(let k=0;k<N;k++)w[k]-=c[i]*(par[k&i]?-1:1);
}
dfs(0);rawByParent.push([rc,vc,mc])
}
return {rank:r+1,raw,valid,mod,groups:groups.map(x=>x.c),bins:by.size,rawByParent}
}

if(typeof require!=="undefined"&&require.main===module){let parents=[[12]],out=[];for(let r=0;r<4;r++){let a=extend(parents,r);out.push(a);parents=a.groups}console.log(JSON.stringify(out,null,2));}
