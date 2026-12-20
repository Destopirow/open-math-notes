
const F=[1,1,2,6,24,120,720,5040,40320,362880],mass=362880;
function ar(k,w){if(w===1)return k?2:1;
let n=Math.min(k,w),g=(Math.floor(n/2)+1)*(Math.ceil(n/2)+1);
let S=new Set;for(let m=0;m<1<<(w-1);m++){let r=[],z=0;for(let i=0;i<w;i++){if(m>>i&1)z++;else if(z){r.push(z);z=0;}}if(r.every(x=>x<k))S.add(r.sort().join(","));}return Math.max(1,g,k?Math.min(k,w):1,Math.min(S.size,[0,1,2,6,11,15,19,24,28,30][k]));}
const A=Array.from({length:10},(_,k)=>Array.from({length:10},(_,w)=>w?ar(k,w):1));
let memo=new Map;
function D(k,b,p,l){if(b<=l)return 0;let key=[k,b,p,l].join(":");if(memo.has(key))return memo.get(key);let v=b-l;
for(let w=1;w<=9;w++){let c=1+(p>>w&1);if(b>c+l)v=Math.max(v,A[k][w]*D(k,b-c,p|1<<w,l));}memo.set(key,v);return v;}
function solve(k,b,p){let v=[Infinity,null];for(let j=0;j<=b;j++){let a=j*F[k]+D(k,b,p,j);if(a<v[0])v=[a,j];}return v;}

let z=[[7,6,896,20160],[7,7,896,110880],[7,8,384,231840],[8,7,896,40320],[8,8,384,322560],[9,8,384,362880]];let cap=z.map(([k,b,p,m])=>[k,b,p,m,solve(k,b,p)[0], (b===6?b*m:solve(k,b,p)[0]*m/F[k])]);console.log({cap,sum:cap.reduce((s,x)=>s+x[5],0),short:24000*4+106380*3+96660*4});