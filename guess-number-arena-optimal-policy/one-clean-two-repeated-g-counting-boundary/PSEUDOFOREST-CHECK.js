// Pure mathematical fixture; no contestant or evaluator source.
const qs=['012345678','000111222','999899988'],cuts=[4,5,4],y='13579';
const dims=8,base=10,pows=Array.from({length:dims},(_,i)=>base**i); // coordinates h,s,G1L/R,G2L/R,G3L/R; Y independent high coordinate
const Y=1e8;
const one=new Map([[0,1n]]);
function add(A,B,sgn=1n){let C=new Map(A);for(let [k,v] of B){let a=(C.get(k)||0n)+sgn*v;if(a)C.set(k,a);else C.delete(k)}return C}
function mul(A,B){let C=new Map;for(let [a,v] of A)for(let [b,w]of B){let k=a+b;C.set(k,(C.get(k)||0n)+v*w)}for(let [k,v]of C)if(!v)C.delete(k);return C}
function coeff(i,k){return Math.floor(k/pows[i])%10}
function fac(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
function build(k){let edges=[],W=Array.from({length:k+10},(_,i)=>i<k?one:(i-k===k?one:new Map([[0,1n],[10+(y.includes(String(i-k))?Y:0),1n]])));
for(let r=0;r<k;r++){let M=new Map;for(let j=0;j<qs.length;j++){let d=Number(qs[j][r]);if(d===k)continue;M.set(d,(M.get(d)||0)+pows[2+2*j+(r>=cuts[j]?1:0)])}
for(let[d,m]of M){edges.push({a:r,b:k+d,p:new Map([[1+(y.includes(String(d))?Y:0)+m,1n],[1+(y.includes(String(d))?Y:0),-1n]])})}}
return {edges,W}}
// Delete specified digit columns and enumerate their selected matchings; residual pseudoforest.
// Use a purely tree/unicycle recurrence for every leftover component.
function solve(W,E,ban){let adj=W.map(()=>[]);for(let e of E)if(!ban.has(e.a)&&!ban.has(e.b)){adj[e.a].push([e.b,e]);adj[e.b].push([e.a,e])}
let seen=new Set, result=one;
function tree(v,parent,omit){let A=one,F=one;let kids=[];for(let[u,e]of adj[v])if(u!==parent&&e!==omit&&!ban.has(u)){let z=tree(u,v,omit);kids.push([z,e]);A=mul(A,z.F)}
F=mul(W[v],A);
for(let j=0;j<kids.length;j++){let T=mul(kids[j][0].A,kids[j][1].p);for(let i=0;i<kids.length;i++)if(i!==j)T=mul(T,kids[i][0].F);F=add(F,T)}return{A,F}}
for(let v=0;v<W.length;v++)if(!ban.has(v)&&!seen.has(v)){let comp=[],extra=null;function dfs(u,p){seen.add(u);comp.push(u);for(let[z,e]of adj[u])if(z!==p){if(!seen.has(z))dfs(z,u);else extra=e}}dfs(v,-1);
let C;
if(!extra){C=tree(v,-1,null).F}else{C=tree(v,-1,extra).F;
// cycle case chosen edge: remove endpoints and compute residual forest products, including any branches.
let B=new Set([...ban,...extra? [extra.a,extra.b]:[]]);let subE=E.filter(e=>comp.includes(e.a)&&comp.includes(e.b));let outside=new Set([...B,...W.map((_,i)=>i).filter(i=>!comp.includes(i))]);C=add(C,mul(extra.p,solve(W,subE,outside)))}
result=mul(result,C)}
return result}
function rook(k){let{W,edges}=build(k);let ex=[k+8,k+9],C=new Map;
function rec(i,ban,P){if(i===ex.length){C=add(C,mul(P,solve(W,edges,ban)));return}let d=ex[i],B=new Set([...ban,d]);rec(i+1,B,mul(P,W[d]));for(let e of edges)if(e.b===d&&!ban.has(e.a))rec(i+1,new Set([...B,e.a]),mul(P,e.p))}
rec(0,new Set,one);let hist=new Map;for(let[j,v]of C){let h=coeff(0,j),s=coeff(1,j);if(h+s!==k)continue;let label=Math.floor(j/100);hist.set(label,(hist.get(label)||0n)+v*fac(k-h)*fac(9-k))}for(let[j,v]of hist)if(!v)hist.delete(j);return hist}
const out=[];for(let k=0;k<10;k++){let A=rook(k),B=new Map;let ct=0;function vis(r,m,key){if(r===k){let ym=0;for(let d of y)ym+=m>>Number(d)&1;key+=ym*1e6;B.set(key,(B.get(key)||0n)+fac(9-k));ct++;return}for(let d=0;d<10;d++)if(d!==k&&!(m>>d&1)){let a=0;for(let j=0;j<qs.length;j++)if(Number(qs[j][r])===d)a+=10**(2*j+(r>=cuts[j]?1:0));vis(r+1,m|1<<d,key+a)}}vis(0,0,0);if(A.size!==B.size||[...A].some(([j,v])=>B.get(j)!==v))throw Error('bad '+k+' '+A.size+' '+B.size);out.push({k,ct,labels:A.size,raw:String([...A.values()].reduce((a,b)=>a+b,0n))})};console.log(JSON.stringify(out,null,2))