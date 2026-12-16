'use strict';
// Exact finite audit of angles: every number is in Q(sqrt(3)) / 8.
const A=[0,1,3,7], B=[0,1,4,6], C=[0,1,2,3];
const mod=(x,n)=>(x%n+n)%n;
const assert=(x,m)=>{if(!x)throw Error(m);};
const hist=(v)=>{const h=new Map();for(const x of v)h.set(String(x),(h.get(String(x))||0)+1);return [...h].sort();};
const same=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
const cyc=(s,n)=>s.map((j,i)=>mod(s[(i+1)%s.length]-j,n)||n);
const diff=(x,y,n)=>Math.min(mod(x-y,n),mod(y-x,n));
const packet=s=>s.flatMap(j=>[[j,1],[j,-1]]);
const ct=[[2,0],[0,1],[1,0],[0,0],[-1,0],[0,-1],[-2,0]];
function dot([j,s],[k,t]){
 const [a,b]=ct[diff(j,k,12)]; // cos((j-k)pi/6)=(a+b√3)/2
 return [s*t*(4+2*a-3*b),s*t*(2+2*b-a)];
}
const key=p=>p.join('/');
const G=(x,y,z)=>[dot(x,y),dot(x,z),dot(y,z)].map(key).join('|');
const S=packet(A), T=packet(B);
const hS=hist(S.flatMap(x=>S.map(y=>key(dot(x,y)))));
const hT=hist(T.flatMap(x=>T.map(y=>key(dot(x,y)))));
assert(same(hS,hT),'ordered dot products');
assert(same(hS.map(x=>x[1]).sort((x,y)=>x-y),[4,4,4,4,4,4,4,4,4,4,4,4,8,8]),'multiplicities');
let congruences=0;
for(let a=0;a<12;a++)for(const s of [1,-1]){
 if(same(A.map(j=>mod(a+s*j,12)).sort((x,y)=>x-y),B))congruences++;
}
assert(congruences===0,'dihedral congruences');
const target=G([0,1],[1,1],[3,1]);
const hits=D=>D.flatMap(x=>D.flatMap(y=>D.map(z=>G(x,y,z)))).filter(g=>g===target).length;
assert(hits(S)===2 && hits(T)===0,'ordered Gram matches, repeats included');
assert(!C.some(x=>C.some(y=>diff(x,y,12)===6)),'strict strength beyond one direction');
assert(12321n>3n*4096n,'111/64 > sqrt3 by squaring');
const lift=E=>[...E,...E.map(j=>j+12)];
const signed=E=>Array.from({length:24},(_,t)=>E.flatMap(x=>E.map(y=>mod(y-x,24))).filter(z=>z===t).length);
assert(same(signed(lift(A)),signed(lift(B))),'optional planar signed difference');
console.log(JSON.stringify({R3pairHistogram:hS,cyclicGaps:[cyc(A,12),cyc(B,12)],templateOrderedGram:target,R3tripleFulfillments:[hits(S),hits(T)],R2SignedDifferenceCounts:signed(lift(A))}));
