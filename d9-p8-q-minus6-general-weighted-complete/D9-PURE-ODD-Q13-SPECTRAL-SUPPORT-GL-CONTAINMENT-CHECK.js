
function realizeQ(c,s){
let cols=[];for(let v=0;v<c.length;v++)for(let i=0;i<c[v];i++)cols.push(v);if(cols.length!==13)throw Error('length');
let rows=Array.from({length:s},(_,j)=>cols.reduce((a,v,i)=>a|((v>>j&1)<<i),0)),R=[0];for(let r of rows)R=R.concat(R.map(x=>x^r));if(new Set(R).size!==1<<s)throw Error('rank');
let q=x=>Math.min(...R.map(r=>x^r)),ds=cols.map((_,i)=>q((1<<i)^1)),M=new Map([[0,0]]),B=[];for(let x of ds)if(!M.has(x)){let b=M.size;B.push(x);for(let [y,i]of [...M])M.set(q(y^x),i^b)}let Q=ds.map(x=>M.get(x));if(new Set(Q).size!==13||B.length!==12-s)throw Error('affine rank');return Q.slice().sort((a,b)=>a-b)
}
function active(S){let par=x=>{let p=0;while(x){x&=x-1;p^=1}return p};return Array.from({length:127},(_,i)=>i+1).filter(k=>S.reduce((s,x)=>s+1-2*par(k&x),0)%3!==0)}
function containment(A,B,cap=Infinity){
let SA=new Set(A),sb=new Set(B),span=[0],basis=[],required=[];
while(true){let best=-1,n=-1;for(let a of A)if(!span.includes(a)){let m=span.reduce((s,x)=>s+SA.has(x^a),0);if(m>n){n=m;best=a}}if(best<0)break;basis.push(best);required.push(span.map((x,i)=>SA.has(x^best)?i:-1).filter(i=>i>=0));span=span.concat(span.map(x=>x^best))}
let sh=Array.from({length:128},(_,d)=>{let m=new Uint32Array(4);for(let y of B){let x=y^d;m[x>>5]|=1<<(x&31)}return m});
let nodes=0,example=null,unknown=false;
function dfs(t,T){nodes++;if(nodes>cap){unknown=true;return true}if(t===basis.length){example=T.slice();return true}
let m=new Uint32Array([0xffffffff,0xffffffff,0xffffffff,0xffffffff]);for(let j of required[t])for(let q=0;q<4;q++)m[q]&=sh[T[j]][q];for(let y of T)m[y>>5]&=~(1<<(y&31));
for(let q=0;q<4;q++){let z=m[q];while(z){let bit=z&-z,j=31-Math.clz32(bit),y=32*q+j;z=(z^bit)>>>0;let U=T.concat(T.map(x=>x^y));if(dfs(t+1,U))return true}}
return false}
dfs(0,[0]);if(example&&!A.every(a=>sb.has(example[span.indexOf(a)])))throw Error('map validation');
return {yes:!!example,unknown,nodes,basis,example}
}
