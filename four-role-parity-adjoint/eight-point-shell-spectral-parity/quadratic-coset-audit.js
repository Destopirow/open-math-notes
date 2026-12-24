// Independent direct truth-table enumeration, no Walsh transform.
function pop(x){x>>>=0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0xf0f0f0f)*0x1010101)>>>24}
const mask=pred=>{let a=0,b=0;for(let x=0;x<64;x++)if(pred(x)){if(x<32)a|=1<<x;else b|=1<<(x-32)}return [a,b]};
const mon=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)mon.push(mask(x=>(x>>i&1)&&(x>>j&1)));
const linear=Array.from({length:64},(_,l)=>mask(x=>pop(x&l)%2));
const hi=[mask(()=>false),mask(x=>Boolean((x&7)===7)!==Boolean((x&25)===25)),mask(x=>{let c=pop(x);return c===4||c===5||c===6})];
const Q0=new Int32Array(32768),Q1=new Int32Array(32768);for(let c=1;c<32768;c++){let i=31-Math.clz32(c&-c),p=c&(c-1);Q0[c]=Q0[p]^mon[i][0];Q1[c]=Q1[p]^mon[i][1]}
const out=hi.map(([a,b])=>{let hist={};for(let q=0;q<32768;q++){let c=a^Q0[q],d=b^Q1[q];for(let [l0,l1]of linear){let w=pop(c^l0)+pop(d^l1);hist[w]=(hist[w]||0)+1;hist[64-w]=(hist[64-w]||0)+1}}return hist});
console.log(JSON.stringify(out));
