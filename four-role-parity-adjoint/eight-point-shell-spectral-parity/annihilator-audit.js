// Independent direct two-word syndrome enumeration, unlike author BigInt solver.
const B=[0,1,2,4,8,16,32,63],lo=new Int32Array(64),hi=new Int32Array(64);
for(let i=0;i<64;i++)for(let b of B){let x=i^b;if(x<32)lo[i]^=1<<x;else hi[i]^=1<<(x-32)}
let pL=new Int32Array(64),pH=new Int32Array(64),rank=0;
for(let i=0;i<64;i++){let a=lo[i],b=hi[i];while(a||b){let bit=a?31-Math.clz32(a&-a):32+31-Math.clz32(b&-b);if(pL[bit]||pH[bit]){a^=pL[bit];b^=pH[bit]}else{pL[bit]=a;pH[bit]=b;rank++;break}}}
const key=(a,b)=>(a>>>0).toString(16)+":"+(b>>>0).toString(16);const map=new Map;
for(let i=0;i<64;i++)for(let j=i+1;j<64;j++)for(let k=j+1;k<64;k++){let s=key(lo[i]^lo[j]^lo[k],hi[i]^hi[j]^hi[k]);if(map.has(s))throw Error("triple collision");map.set(s,1)}
const triples=map.size;map.clear();let pairs=0;
for(let i=0;i<64;i++)for(let j=i+1;j<64;j++)for(let k=j+1;k<64;k++)for(let l=k+1;l<64;l++){let s=key(lo[i]^lo[j]^lo[k]^lo[l],hi[i]^hi[j]^hi[k]^hi[l]);let n=map.get(s)||0;pairs+=n;map.set(s,n+1)}
console.log(JSON.stringify({rank,triples,syndromes:map.size,pairs,words:pairs/35}));
