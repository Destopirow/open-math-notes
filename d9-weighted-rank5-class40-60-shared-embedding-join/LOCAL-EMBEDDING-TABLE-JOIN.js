
function makeAutos(C){
let rel=[];for(let m=0;m<256;m++){let s=0,b=0;for(let i=0;i<8;i++)if(m>>i&1){s^=C[i];b^=1}if(!s&&!b)rel.push(m)}
let rs=new Set(rel),out=[];
function rec(p,u){if(p.length===8){for(let r of rel){let t=0;for(let i=0;i<8;i++)if(r>>i&1)t|=1<<p[i];if(!rs.has(t))return}
let S=[0],T=[0];for(let i=1;i<8;i++){let d=C[i]^C[0],e=C[p[i]]^C[p[0]],a=S.indexOf(d);if(a>=0){if(T[a]!==e)throw Error('map');continue}S=S.concat(S.map(x=>x^d));T=T.concat(T.map(x=>x^e))}
if(S.length!==32||new Set(T).size!==32)throw Error('rank');let M=Array(32);for(let i=0;i<32;i++)M[S[i]]=T[i];out.push(M);return}
for(let j=0;j<8;j++)if(!(u>>j&1))rec(p.concat(j),u|1<<j)}
rec([],0);return out
}
function localBasis(B){let S=[0],basis=[];for(let d of B)if(!S.includes(d)){basis.push(d);S=S.concat(S.map(x=>x^d))}let lookup=new Map(S.map((x,i)=>[x,i]));return {basis,span:S,shape:B.map(d=>lookup.get(d)).sort((a,b)=>a-b)}}
function makeBank(C){
let autos=makeAutos(C),cache=new Map(),pop=x=>{let n=0;while(x){x&=x-1;n++}return n},km=x=>{let k=x&1;while(2+3*k<x)k+=2;return k};
let CM=0;for(let c of C)CM|=1<<c;let shifts=Array.from({length:32},(_,d)=>{let m=0;for(let c of C)m|=1<<(c^d);return m});
function localCost(B){let m=0;for(let b of B)m|=1<<b;let sum=0;for(let x=0;x<32;x++)sum+=km(pop(m&shifts[x]));return sum}
function bank(shape,K){
let key=shape.join(',')+':'+K,rec=cache.get(key);if(rec)return rec;
let r=Math.ceil(Math.log2(Math.max(...shape)+1)),all=[],S=[0],t=[];
function dfs(){if(t.length===r){if(localCost(shape.map(i=>S[i]))<=K)all.push(t.slice());return}for(let y=1;y<32;y++)if(!S.includes(y)){let old=S;S=S.concat(S.map(x=>x^y));t.push(y);dfs();t.pop();S=old}}
dfs();let enc=t=>t.reduce((s,x)=>32*s+x,0),remaining=new Set(all.map(enc)),orbs=[];
for(let t of all){if(!remaining.has(enc(t)))continue;orbs.push(t);for(let A of autos)remaining.delete(enc(t.map(x=>A[x])))}
rec={all,orbs,r};cache.set(key,rec);return rec
}
function full(t){let a=[0];for(let x of t)a=a.concat(a.map(y=>y^x));return a}
function solve(chart,all=false,accept=null){
let cs=chart.map(c=>{let p=localBasis(c.B);return {...p,K:c.K,bank:bank(p.shape,c.K)}});
if(cs.some(c=>!c.bank.all.length))return {yes:false,nodes:0,leaves:0,accepted:0};
if(!cs.length)throw Error('empty chart');
cs.sort((a,b)=>a.bank.orbs.length-b.bank.orbs.length||a.bank.r-b.bank.r);
let ordered=[cs.shift()],D=ordered[0].span.slice();
while(cs.length){let best=0,score=Infinity;for(let i=0;i<cs.length;i++){let c=cs[i],m=c.span.filter(x=>D.includes(x)).length;let v=c.bank.all.length/Math.pow(24,Math.log2(m));if(v<score){score=v;best=i}}let c=cs.splice(best,1)[0];ordered.push(c);for(let d of c.basis)if(!D.includes(d))D=D.concat(D.map(x=>x^d))}
D=[0];for(let i=0;i<ordered.length;i++){let c=ordered[i];c.inter=c.span.map((x,j)=>D.includes(x)?j:-1).filter(j=>j>=0);c.index=new Map();let list=i===0?c.bank.orbs:c.bank.all;for(let t of list){let v=full(t),k=c.inter.map(j=>v[j]).join(','),a=c.index.get(k)||[];a.push(t);c.index.set(k,a)}for(let d of c.basis)if(!D.includes(d))D=D.concat(D.map(x=>x^d))}
let nodes=0,leaves=0,accepted=0,example=null;
function dfs(i,dom,img){nodes++;if(i===ordered.length){leaves++;let M=Array(32).fill(-1);for(let j=0;j<dom.length;j++)M[dom[j]]=img[j];if(!accept||accept(M)){accepted++;if(!example)example=M;return !all}return false}
let c=ordered[i],k=c.inter.map(j=>img[dom.indexOf(c.span[j])]).join(','),list=c.index.get(k)||[];
for(let t of list){let d=dom.slice(),v=img.slice(),ok=true;for(let j=0;j<c.basis.length;j++){let x=c.basis[j],y=t[j],i0=d.indexOf(x);if(i0>=0){if(v[i0]!==y){ok=false;break}}else{if(v.includes(y)){ok=false;break}d=d.concat(d.map(z=>z^x));v=v.concat(v.map(z=>z^y))}}if(ok&&dfs(i+1,d,v))return true}return false}
dfs(0,[0],[0]);return {yes:!!accepted,nodes,leaves,accepted,example}
}
return {solve,autos:autos.length,cache}
}
