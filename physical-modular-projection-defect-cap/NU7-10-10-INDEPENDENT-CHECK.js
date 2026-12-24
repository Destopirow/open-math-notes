function censusK12(){
const parity=Uint8Array.from({length:16},(_,x)=>{let n=0;for(;x;x&=x-1)n^=1;return n});
const allowedEven=new Set([2,6,8,10]),allowedOdd=new Set([3,7,11]);
let layers=[[[12]]],stats=[],odd=[];
function append(c,d,on){
let b=Array(c.length).fill(0);function rec(i){if(i===c.length){on(b);return}for(let j=0;j<=c[i];j++){b[i]=j;rec(i+1)}}rec(0)}
function w(c,b,u){let n=0;for(let i=0;i<c.length;i++)n+=parity[i&u]?c[i]-b[i]:b[i];return n}
function columns(c,b){return c.map((n,i)=>n-b[i]).concat(b.slice())}
for(let d=0;d<4;d++){let next=[],raw=0,valid=0;
for(let c of layers[d])append(c,d,b=>{raw++;if(!Array.from({length:1<<d},(_,i)=>i).every(u=>allowedEven.has(w(c,b,u))))return;for(let j=0;j<d;j++){let t=0;for(let i=0;i<c.length;i++)if(i>>j&1)t+=b[i];if(t%2)return}valid++;next.push(columns(c,b))});
layers.push(next);stats.push({rank:d+1,raw,valid})}
let types={};for(let c of layers[3]){let k=c.slice().sort((a,b)=>a-b).join(",");types[k]=(types[k]||0)+1;
append(c,3,b=>{let q=columns(c,b);if(q[0]||q.some(x=>x>1))return;let wt=w(c,b,0);odd.push({c,wt,valid:Array.from({length:8},(_,i)=>i).every(u=>allowedOdd.has(w(c,b,u)))})})}
let validOdd=odd.filter(x=>x.valid).length;
return {stats,rank3:layers[3].length,types,physicalOdd:odd.length,physicalOddWeights:[...new Set(odd.map(x=>x.wt))],validOdd}}

if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(censusK12(),null,2));
