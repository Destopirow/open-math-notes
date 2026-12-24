// Canonical left-to-right minima representation of 123-avoiding permutations.
function lis(w){let A=[];for(let x of w){let i=A.findIndex(y=>y>=x);if(i<0)A.push(x);else A[i]=x}return A.length}
function fac(n){let a=1;for(let i=2;i<=n;i++)a*=i;return a}
function C(n,k){return k<0||k>n?0:Math.round(fac(n)/fac(k)/fac(n-k))}
function test(n){let count=Array(n+1).fill(0),all=0;function go(w,m){if(w.length===n){all++;let A=[],B=[],min='z';for(let x of w){if(x<min){A.push(x);min=x}else B.push(x)}
let dec=B.every((x,i)=>i===0||x<B[i-1]),avoids=lis(w)<=2;if(dec!==avoids)throw Error('chain');
if(avoids){count[A.length]++;let V=[...w].sort().reverse().map(x=>A.includes(x)?'A':'B').join(''),P=[...w].map(x=>A.includes(x)?'A':'B').join(''),v=0,p=0,vs=[],ps=[];for(let x of V)x==='A'?v++:vs.push(v);for(let x of P)x==='A'?p++:ps.push(p);if(vs.some((x,i)=>x>=ps[i]))throw Error('paths');
let aa=A.slice(),bb=B.slice(),t=[...P].map(x=>x==='A'?aa.shift():bb.shift()).join('');if(t!==w)throw Error('restore')}
return}for(let i=0;i<n;i++)if(!(m>>i&1))go(w+i,m|1<<i)}go('',0);
for(let a=1;a<=n;a++)if(count[a]!==C(n,a)*C(n,a-1)/n)throw Error('Narayana');return {n,all,count,total:count.reduce((a,b)=>a+b,0)}}
let out=Array.from({length:8},(_,i)=>test(i+1));console.log(JSON.stringify(out,null,2))