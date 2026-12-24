
function solve4(A,enumerate=false){
const sign=x=>{let p=0;while(x){x&=x-1;p^=1}return p?-1:1};
const fh=Array.from({length:16},(_,k)=>A.reduce((s,x,i)=>s+x*sign(k&i),0));
let ans=[],survivors=[];
for(let omega=0;omega<16;omega++){
let opts=[];for(let f of fh.slice(1)){let k=opts.length+1,rows=[];for(let p=-19;p<=19;p+=2){if((p*sign(k&omega)+1)%4)continue;let a=f*(p+4)/3,b=(p*p+32*p+64+f*f-37)/6;if(Number.isInteger(a)&&Number.isInteger(b)&&Math.abs(a)<=22&&Math.abs(b)<=28&&a%2===0&&b%2===0)rows.push([p,a,b])}opts.push({k,rows})}
if(opts.some(o=>!o.rows.length)){ans.push({omega,nodes:0,good:0});continue}
opts.sort((a,b)=>a.rows.length-b.rows.length||a.k-b.k);
let v=[new Int16Array(16).fill(19),new Int16Array(16).fill(22),new Int16Array(16).fill(28)];let lo=Array.from({length:16},()=>Array.from({length:3},()=>new Int16Array(16))),hi=Array.from({length:16},()=>Array.from({length:3},()=>new Int16Array(16)));
for(let t=14;t>=0;t--)for(let j=0;j<3;j++)for(let x=0;x<16;x++){let a=opts[t].rows.map(r=>r[j]*sign(opts[t].k&x));lo[t][j][x]=lo[t+1][j][x]+Math.min(...a);hi[t][j][x]=hi[t+1][j][x]+Math.max(...a)}
let nodes=0,good=0;
function dfs(t){nodes++;for(let j=0;j<3;j++)for(let x=0;x<16;x++){let l=Math.max(0,v[j][x]+lo[t][j][x]),h=Math.min(j===0?(x===0?128:256):j===1?352:448,v[j][x]+hi[t][j][x]);if(Math.ceil(l/16)>Math.floor(h/16))return false}if(t===15){good++;survivors.push({omega,arrays:v.map(a=>Array.from(a,x=>x/16))});return !enumerate}let {k,rows}=opts[t];for(let r of rows){for(let j=0;j<3;j++)for(let x=0;x<16;x++)v[j][x]+=r[j]*sign(k&x);let stop=dfs(t+1);for(let j=0;j<3;j++)for(let x=0;x<16;x++)v[j][x]-=r[j]*sign(k&x);if(stop)return true}return false}
let stop=dfs(0);ans.push({omega,nodes,good});if(stop)break;
}return {fh,ans,survivors}
}
