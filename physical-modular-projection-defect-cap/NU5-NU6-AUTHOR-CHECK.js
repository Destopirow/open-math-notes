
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
function dfs(i){if(i===N){raw++;rc++;if([...w].some(z=>z<3))return;valid++;vc++;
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

const pc=Array.from({length:128},(_,x)=>{let p=0;while(x){x&=x-1;p++}return p}),par=pc.map(x=>x&1);
function nu5Qmaps(bank){
let allow={0:new Set([0]),1:new Set([2]),2:new Set([6]),3:new Set([4]),4:new Set([4]),5:new Set([2,6]),6:new Set([2])},out=[];
for(let level of bank.filter(x=>x.rank>=2)){let d=level.rank,n=7-d;for(let i=0;i<level.groups.length;i++){let c=level.groups[i],cols=[];for(let v=0;v<c.length;v++)for(let z=0;z<c[v];z++)cols.push(v);let rows=Array.from({length:d},(_,j)=>cols.reduce((s,v,k)=>s|((v>>j&1)<<k),0)),R=[0];for(let r of rows)R=R.concat(R.map(x=>x^r));if(!R.some(x=>pc[x]%2))continue;
let q=x=>Math.min(...R.map(y=>x^y)),ds=cols.map((_,k)=>q(1<<k)),M=new Map([[0,0]]);for(let x of ds)if(!M.has(x)){let b=M.size;for(let [y,i]of [...M])M.set(q(y^x),i^b)}let K=ds.map(x=>M.get(x)),w=Array.from({length:1<<n},(_,k)=>K.reduce((s,x)=>s+par[x&k],0)),depth=Array(n+1).fill(0),solutions=[],rows0=[],col=new Uint8Array(7);
function dfs(t,D,L){depth[t]++;if(t===n){if(new Set(col).size===7)solutions.push(Array.from({length:7},(_,j)=>rows0.reduce((s,y,k)=>s|((y>>j&1)<<k),0)));return}
let groups=new Map();for(let j=0;j<7;j++){let G=groups.get(col[j])||[];G.push(j);groups.set(col[j],G)}let G=[...groups.values()],k=1<<t;
function split(i,y){if(i===G.length){if(pc[y]%2)return;for(let j=0;j<D.length;j++)if(!allow[w[D[j]^k]]?.has(pc[L[j]^y]))return;let old=col.slice();for(let j=0;j<7;j++)col[j]|=(y>>j&1)<<t;let m=new Map();for(let x of col)m.set(x,(m.get(x)||0)+1);if([...m.values()].some(z=>z>1<<(n-t-1))){col.set(old);return}rows0.push(y);dfs(t+1,D.concat(D.map(x=>x^k)),L.concat(L.map(x=>x^y)));rows0.pop();col.set(old);return}let v=G[i],z=y;for(let j=0;j<=v.length;j++){split(i+1,z);if(j<v.length)z|=1<<v[j]}}
split(0,0)}
dfs(0,[0],[0]);out.push({d,i,K,depth,solutions})}}
return out}
function nu5Pcomplete(out){
let results=[];for(let a of out)for(let Q of a.solutions){let K=a.K,opts=[],p0=new Int16Array(32);p0[0]=4;for(let k=1;k<32;k++){let w=K.reduce((s,x)=>s+par[x&k],0),q=Q.reduce((s,x)=>s+1-2*par[x&k],0),P=[];for(let p=-4;p<=4;p+=2)if(p*p+4*p*q+q*q===49-12*w)P.push(p);if(!P.length)throw Error();P.sort((a,b)=>a*a-b*b);p0[k]=P[0];if(P.length===2)opts.push([k,P[1]])}let min=p0.reduce((s,x)=>s+x*x,0),need=(128-min)/16,good=[];function rec(i,left){if(left===0){let P=[],ok=true;for(let x=0;x<32;x++){let v=p0.reduce((s,y,k)=>s+y*(1-2*par[x&k]),0);if(v===32)P.push(x);else if(v!==0){ok=false;break}}if(ok&&P.every(x=>!Q.includes(x)))good.push(P);return}for(let j=i;j<=opts.length-left;j++){let [k,v]=opts[j];let old=p0[k];p0[k]=v;rec(j+1,left-1);p0[k]=old}}
if(need>=0&&Math.floor(need)===need&&need<=opts.length)rec(0,need);results.push({K,Q,min,need,opts:opts.length,good})}
return results}
function nu6Extensions(){
let T1=[[0,1],... [1,2,4,8,15].flatMap(x=>[[x,-1],[x+16,-1]])],T2=[...[0,8,16,24].map(x=>[x,1]),...Array.from({length:7},(_,i)=>[i+1,-1])],out=[];
for(let [type,T] of [[1,T1],[2,T2]]){let tst=Array.from({length:32},(_,k)=>T.reduce((s,[x,a])=>s+a*(1-2*par[x&k]),0));if(tst.some((v,k)=>(v%3===0)!==(!k)))throw Error("T invalid");
let F=T.map(x=>x[0]),O=Array.from({length:32},(_,x)=>x).filter(x=>!F.includes(x)),TA=new Int8Array(32);for(let [x,a]of T)TA[x]=a;let cases=[];
for(let [b,i] of [[7,7],[10,9],[13,11]]){let tot=0,good=0,units=0,shapes={},examples={};function anti(C,D){let B=C.concat(D),d=new Uint8Array(32);tot++;for(let j=0;j<B.length;j++)for(let k=0;k<j;k++)d[B[j]^B[k]]++;if(d.some(x=>x===1))return;good++;for(let m=0;m<1<<(b-1);m++){let signs=B.map((_,i)=>i===0?1:(m>>(i-1)&1?-1:1));let ok=true;for(let k=0;k<32;k++){let v=B.reduce((s,x,i)=>s+signs[i]*(1-2*par[x&k]),0);if(v%3===0){ok=false;break}}if(!ok)continue;units++;let V=new Int8Array(32);for(let j=0;j<B.length;j++)V[B[j]]=signs[j];let P=[],Q=[];for(let x=0;x<32;x++)for(let l=0;l<2;l++){let z=2*(TA[x]+(l?-1:1)*V[x])%3;z=(z+3)%3;if(z===1)P.push(x+32*l);else if(z===2)Q.push(x+32*l)}if(P.length+Q.length!==15)throw Error('support');let m0=Math.min(P.length,Q.length);shapes[m0]=(shapes[m0]||0)+1;if(!examples[m0])examples[m0]={P,Q,B,signs}}}
function choose(a,start,n,bank,cb){if(a.length===n){cb(a);return}for(let j=start;j<=bank.length-(n-a.length);j++)choose(a.concat(bank[j]),j+1,n,bank,cb)}
choose([],0,i,F,C=>choose([],0,b-i,O,D=>anti(C,D)));cases.push({b,i,tot,good,units,shapes,examples})}
out.push({type,T,cases})}return out}
function run(){let a=[[7]],bank=[];for(let d=1;d<=4;d++){let r=extend(a,d-1);a=r.groups;bank.push(r)}let Qmaps=nu5Qmaps(bank),Pcomplete=nu5Pcomplete(Qmaps),nu6=nu6Extensions();return {nu5K7relation:bank,Qmaps,Pcomplete,nu6}}

if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
