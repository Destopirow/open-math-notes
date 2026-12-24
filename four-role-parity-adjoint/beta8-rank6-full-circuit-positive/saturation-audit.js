function audit(){
const pop=x=>{x=x>>>0;x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24};
const mon=mask=>{let lo=0,hi=0;for(let x=0;x<64;x++)if((x&mask)===mask){if(x<32)lo|=1<<x;else hi|=1<<(x-32)}return [lo,hi]};
let q=[],lin=[], cubic=[0,0];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){q.push(mon((1<<i)|(1<<j)));if(i>0){let m=mon(1|(1<<i)|(1<<j));cubic[0]^=m[0];cubic[1]^=m[1]}}
for(let a=0;a<64;a++){let lo=0,hi=0;for(let j=0;j<6;j++)if(a>>j&1){let b=mon(1<<j);lo^=b[0];hi^=b[1]}lin.push([lo,hi])}
let base=[];function enumerate(i,lo,hi){if(i===15){for(const [l,h] of lin){let a=lo^l,b=hi^h,w=pop(a)+pop(b);if(w===12)base.push([a,b]);if(w===52)base.push([~a,~b])}return}enumerate(i+1,lo,hi);enumerate(i+1,lo^q[i][0],hi^q[i][1])}enumerate(0,...cubic);
const bil=(x,y)=>(pop(x)*pop(y)+pop(x&y))&1;
function frame(e){let vec=[],remaining=Array.from({length:63},(_,i)=>i+1);let a=e;
while(vec.length<6){let b=remaining.find(y=>bil(a,y));if(!b)throw Error("degenerate");vec.push(a,b);remaining=remaining.filter(y=>!bil(a,y)&&!bil(b,y));a=remaining[0]}return vec}
let src=frame(1);let coeff=Array(64);for(let s=0;s<64;s++){let z=0;for(let i=0;i<6;i++)if(s>>i&1)z^=src[i];coeff[z]=s}
const B=[0,1,2,4,8,16,32,63],uniq=new Set,hist={};
for(let e=1;e<64;e++){let target=frame(e),T=Array.from({length:6},(_,i)=>{let u=0;for(let j=0;j<6;j++)if(coeff[1<<i]>>j&1)u^=target[j];return u});if(T[0]!==e)throw Error("first");for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(bil(T[i],T[j])!==bil(1<<i,1<<j))throw Error("pair");let P=Array.from({length:64},(_,x)=>T.reduce((a,t,i)=>a|((pop(t&x)&1)<<i),0));
for(let [a,b] of base){let support=[];for(let x=0;x<64;x++){let p=P[x];if((p<32?a>>>p:b>>>(p-32))&1)support.push(x)}let key=support.join(',');uniq.add(key);let z=new Uint8Array(64);for(let x of support)for(let y of B)z[x^y]++;let best=64;for(let t=0;t<64;t++){let count=0;for(let y of B)count+=+(z[t^y]>0);best=Math.min(best,count)}let k=Math.max(...z)+","+best;hist[k]=(hist[k]||0)+1
}}
return {base:base.length,total:uniq.size,hist}
}return audit();