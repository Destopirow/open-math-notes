// Standalone F2 affine-type and marked direction census. Not a physical PDE or convolution terminal.
function census(){
const pop=x=>x.toString(2).replaceAll('0','').length;
function permutations(a){return a.length?a.flatMap((x,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]];}
let perms=permutations([0,1,2,3,4,5,6]).map(p=>Array.from({length:128},(_,x)=>p.reduce((t,j,i)=>t|(((x>>i)&1)<<j),0)));
let E=Array.from({length:128},(_,i)=>i).filter(i=>pop(i)%2===0), allowed=E.filter(i=>i&&pop(i)>=4), S=[new Map([[1n,[0]]])];
const mask=q=>q.reduce((z,x)=>z|(1n<<BigInt(x)),0n);
for(let d=1;d<=3;d++){let T=new Map();for(let K of S[d-1].values())for(let v of allowed)if(!K.includes(v)){let l=K.concat(K.map(k=>k^v));if(l.every(t=>!t||pop(t)>=4))T.set(mask(l),l);}S.push(T);}
let O=[];
for(let d=0;d<=3;d++){let T=S[d], seen=new Set(),shapes=[];for(let [id,K] of T){if(seen.has(id))continue;let stabil=[];for(let p of perms){let k=mask(K.map(x=>p[x]));seen.add(k);if(k===id)stabil.push(p);}
let rep=x=>Math.min(...K.map(k=>k^x)), es=new Set([0]), edges=new Set(E.filter(x=>pop(x)===2).map(rep)), types=[];
for(let v of E){let x=rep(v);if(es.has(x))continue;let orb=new Set(stabil.map(p=>rep(p[x])));for(let y of orb)es.add(y);types.push([x,orb.size,edges.has(x)]);}
shapes.push({K,stabil:stabil.length,edgeDirCount:edges.size,types,transverse:1});}
O.push({r:6-d,raw:T.size,shapes});}return O;}
console.log(JSON.stringify(census(),null,2));