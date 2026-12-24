
const par8=Array.from({length:256},(_,x)=>{let p=0;while(x){x&=x-1;p^=1}return p});
function spectral(F){return Array.from({length:256},(_,k)=>k).filter(k=>k===0||F.reduce((s,x)=>s+1-2*par8[k&x],0)%3===0)}
function sampledMaps(k,n,seed){let out=[],seen=new Set(),s=seed>>>0;function rnd(){s^=s<<13;s^=s>>>17;s^=s<<5;return s>>>0}
while(out.length<n){let B=[],S=[0];while(B.length<k){let x=rnd()&255;if(!S.includes(x)){B.push(x);S=S.concat(S.map(y=>y^x))}}let key=S.slice().sort((a,b)=>a-b).join(',');if(seen.has(key))continue;seen.add(key);let map=new Uint8Array(256);for(let x=0;x<256;x++)for(let i=0;i<k;i++)map[x]|=par8[x&B[i]]<<i;out.push({B,map})}return out}
function slices(Z,trial){let a=Array.from({length:1<<trial.B.length},()=>[]);for(let k of Z)a[trial.map[k]].push(k);return a}
function rankVec(V){let S=[0];for(let x of V)if(!S.includes(x))S=S.concat(S.map(y=>y^x));return Math.log2(S.length)}
function gate34(Z,trial){let k=trial.B.length,a=slices(Z,trial),E=a.some(x=>!x.length),one=a.some(x=>x.length===1);if(k===3&&one)return {k,B:trial.B,type:'singleton'};
if(k===4&&!E)return null;
if(k===4&&one)return {k,B:trial.B,type:'empty-singleton'};
let V=[];for(let x of a){if(x.length===2||x.length===3)for(let i=1;i<x.length;i++)V.push(x[0]^x[i]);if(x.length===4)V.push(x.reduce((s,y)=>s^y,0))}
if(rankVec(V)>=3)return {k,B:trial.B,type:'empty-rank'};return null}
const hyper=[],flat=[];
for(let d=1;d<32;d++)for(let a=0;a<2;a++){let m=0;for(let x=0;x<32;x++)if(par8[x&d]===a)m|=1<<x;hyper.push(m>>>0)}
for(let d=1;d<32;d++)for(let e=d+1;e<32;e++)if((d^e)>e)for(let a=0;a<2;a++)for(let b=0;b<2;b++){let m=0;for(let x=0;x<32;x++)if(par8[x&d]===a&&par8[x&e]===b)m|=1<<x;flat.push(m>>>0)}
function makePart5(Z,trial){
let a=slices(Z,trial),E=0,M=0;for(let i=0;i<32;i++){if(!a[i].length)E|=1<<i;if(a[i].length===1)M|=1<<i}
let test=x=>(E&~x)===0&&!(M&x),domains={};
domains[4]=test(0xffffffff)?[0xffffffff]:[];domains[3]=test(0)?[0]:[];
domains[2]=hyper.filter(test);domains[1]=flat.filter(test);
return {B:trial.B,a,E:E>>>0,M:M>>>0,domains}
}
function options5(part){
let S=[0];for(let b of part.B)S=S.concat(S.map(x=>x^b));let V=[];for(let i=0;i<8;i++){let d=1<<i;if(!S.includes(d)){V.push(d);S=S.concat(S.map(x=>x^d))}}if(V.length!==3)throw Error('complement');
let rows=part.a.map(A=>{let freq=A.map(k=>V.reduce((s,b,i)=>s|par8[k&b]<<i,0));let masks=new Set();if(!freq.length)return [255];for(let t=0;t<1<<(freq.length-1);t++){let m=0;for(let x=0;x<8;x++){let sum=1-2*par8[freq[0]&x];for(let i=1;i<freq.length;i++)sum+=(1-2*par8[freq[i]&x])*(t>>(i-1)&1?-1:1);if(sum%3===0)m|=1<<x}masks.add(m)}return [...masks]});return {V,rows}
}
let deficitPatterns=[];function makePat(a,s,max){if(s>=8){if(s-a[a.length-1]<8)deficitPatterns.push(a);return}for(let d=max;d>=1;d--)makePat(a.concat(d),s+d,d)}
makePat([],0,4);deficitPatterns.sort((a,b)=>a.length-b.length||a.join('').localeCompare(b.join('')));
function checkDeficit(part,cap=20000){
let {V,rows}=options5(part),nodes=0,checks=0,patterns=deficitPatterns.filter(p=>p.every(d=>part.domains[d].length));
if(!patterns.length)return {type:'min-weight',nodes,checks,V};
for(let p of patterns){let pos=[0],yes=false,unknown=false;
function test(){checks++;let can=Array.from({length:p.length+1},()=>Array(32).fill(0));for(let d=1;d<=p.length;d++)for(let b=0;b<32;b++){let m=0;for(let r of rows[b]){let q=0;for(let i=0;i<d;i++)q|=(r>>pos[i]&1)<<i;m|=1<<q}can[d][b]=m>>>0}
let z=new Uint8Array(32);
function dfs(d){nodes++;if(nodes>cap){unknown=true;return true}if(d===p.length){yes=true;return true}for(let f of part.domains[p[d]]){let ok=true;for(let b=0;b<32;b++){let q=z[b]|((f>>>b&1)<<d);if(!(can[d+1][b]>>>q&1)){ok=false;break}}if(!ok)continue;for(let b=0;b<32;b++)z[b]|=(f>>>b&1)<<d;if(dfs(d+1))return true;for(let b=0;b<32;b++)z[b]&=(1<<d)-1}return false}
dfs(0);return yes||unknown}
function choose(i){if(i===p.length)return test();for(let v=1;v<8;v++)if(!pos.includes(v)&&(p[i]!==p[i-1]||v>pos[i-1])){pos.push(v);if(choose(i+1))return true;pos.pop()}return false}
choose(1);if(yes)return {type:'necessary-YES',nodes,checks,V};if(unknown)return {type:'UNKNOWN',nodes,checks,V};
}
return {type:'deficit-NO',nodes,checks,V}
}

function complement(B){let S=[0];for(let b of B)S=S.concat(S.map(x=>x^b));let V=[];for(let i=0;i<8;i++){let d=1<<i;if(!S.includes(d)){V.push(d);S=S.concat(S.map(x=>x^d))}}return V}
function triangleGate4(Z,trial){
let a=slices(Z,trial);if(!a.some(x=>!x.length))return null;
let V=complement(trial.B),ds=[0];for(let x of V)ds=ds.concat(ds.map(y=>y^x));let tested=[];
for(let i=1;i<16;i++)for(let j=i+1;j<16;j++)if((i^j)>j){
let d=ds[i],e=ds[j],bad=-1,bins=null;
for(let b=0;b<16;b++){let n=[0,0,0,0];for(let k of a[b])n[par8[k&d]+2*par8[k&e]]++;if(n.includes(0)&&n.includes(1)){bad=b;bins=n;break}}
if(bad<0)return null;tested.push([d,e,bad,bins])
}
return {k:4,B:trial.B,type:'empty-triangle',V,tested}
}
function scorePart(p){let score=0;for(let pat of deficitPatterns){let q=1;for(let d of pat){q*=p.domains[d].length;if(q>1e15)q=1e15}score+=q}return score}

function fullValueDomains(part){
let can={},all={};
function add(d,a){let key=a.join('');if(!can[d]){can[d]=new Map();all[d]=new Map()}can[d].set(key,a);for(let t=0;t<32;t++)for(let s of [1,2]){let b=a.map((x,i)=>(x*s*(par8[t&i]?2:1))%3);all[d].set(b.join(''),b)}}
let test=m=>(part.E&~m)===0&&!(part.M&m);
if(test(0xffffffff))add(4,Array(32).fill(0));
if(test(0))add(3,Array(32).fill(1));
for(let u=1;u<32;u++)for(let a=0;a<2;a++){let m=0;for(let x=0;x<32;x++)if(par8[x&u]===a)m|=1<<x;if(!test(m))continue;let s=a?1:2;let v=Array.from({length:32},(_,x)=>(1+s*(par8[x&u]?2:1))%3);if(v.some((y,x)=>(y===0)!==!!(m>>>x&1)))throw Error('pair mask');add(2,v)}
for(let u=1;u<32;u++)for(let v=u+1;v<32;v++)if((u^v)>v)for(let a=0;a<2;a++)for(let b=0;b<2;b++){let m=0;for(let x=0;x<32;x++)if(par8[x&u]===a&&par8[x&v]===b)m|=1<<x;if(!test(m))continue;let s=a?2:1,t=b?2:1;let z=Array.from({length:32},(_,x)=>(1+s*(par8[x&u]?2:1)+t*(par8[x&v]?2:1))%3);if(z.some((y,x)=>(y===0)!==!!(m>>>x&1)))throw Error('triple mask');add(1,z)}
return {can:Object.fromEntries([1,2,3,4].map(d=>[d,[...(can[d]||new Map()).values()]])),all:Object.fromEntries([1,2,3,4].map(d=>[d,[...(all[d]||new Map()).values()]]))}
}
function fullRowValues(part){
let V=complement(part.B);if(V.length!==3)throw Error('V');let rows=part.a.map(A=>{let freq=A.map(k=>V.reduce((s,b,i)=>s|par8[k&b]<<i,0));let out=new Map();for(let t=0;t<1<<freq.length;t++){let v=[];for(let x=0;x<8;x++){let sum=0;for(let j=0;j<freq.length;j++)sum+=(par8[x&freq[j]]?-1:1)*(t>>j&1?-1:1);v.push((sum%3+3)%3)}out.set(v.join(''),v)}return [...out.values()]});return {V,rows}
}
function checkFullDeficit(part,cap=100000){
let {can,all}=fullValueDomains(part),{V,rows}=fullRowValues(part),nodes=0,checks=0,patterns=deficitPatterns.filter(p=>p.every(d=>all[d].length));
if(!patterns.length)return {type:'min-weight',nodes,checks,V};
for(let p of patterns){let pos=[0],yes=false,unknown=false;
function test(){checks++;let canPrefix=Array.from({length:p.length+1},(_,d)=>Array.from({length:32},()=>new Uint8Array(3**d)));for(let d=1;d<=p.length;d++)for(let b=0;b<32;b++)for(let r of rows[b]){let q=0;for(let i=0;i<d;i++)q+=r[pos[i]]*3**i;canPrefix[d][b][q]=1}
let z=new Uint16Array(32);
function dfs(d){nodes++;if(nodes>cap){unknown=true;return true}if(d===p.length){yes=true;return true}for(let f of (d===0?can[p[d]]:all[p[d]])){let ok=true,m=3**d;for(let b=0;b<32;b++){let q=z[b]+f[b]*m;if(!canPrefix[d+1][b][q]){ok=false;break}}if(!ok)continue;for(let b=0;b<32;b++)z[b]+=f[b]*m;if(dfs(d+1))return true;for(let b=0;b<32;b++)z[b]-=f[b]*m}return false}
dfs(0);return yes||unknown}
function choose(i){if(i===p.length)return test();for(let v=1;v<8;v++)if(!pos.includes(v)&&(p[i]!==p[i-1]||v>pos[i-1])){pos.push(v);if(choose(i+1))return true;pos.pop()}return false}
choose(1);if(yes)return {type:'necessary-YES',nodes,checks,V};if(unknown)return {type:'UNKNOWN',nodes,checks,V}
}
return {type:'signed-deficit-NO',nodes,checks,V}
}
function checkDeficitSafe(part,cap=200000){
let {V,rows}=options5(part),nodes=0,checks=0,patterns=deficitPatterns.filter(p=>p.every(d=>part.domains[d].length));
if(!patterns.length)return {type:'min-weight',nodes,checks,V};
for(let p of patterns){let pos=[0],yes=false,unknown=false;
function test(){checks++;let can=Array.from({length:p.length+1},(_,d)=>Array.from({length:32},()=>new Uint8Array(1<<d)));for(let d=1;d<=p.length;d++)for(let b=0;b<32;b++)for(let r of rows[b]){let q=0;for(let i=0;i<d;i++)q|=(r>>pos[i]&1)<<i;can[d][b][q]=1}
let z=new Uint8Array(32);
function dfs(d){nodes++;if(nodes>cap){unknown=true;return true}if(d===p.length){yes=true;return true}for(let f of part.domains[p[d]]){let ok=true;for(let b=0;b<32;b++){let q=z[b]|((f>>>b&1)<<d);if(!can[d+1][b][q]){ok=false;break}}if(!ok)continue;for(let b=0;b<32;b++)z[b]|=(f>>>b&1)<<d;if(dfs(d+1))return true;for(let b=0;b<32;b++)z[b]&=(1<<d)-1}return false}
dfs(0);return yes||unknown}
function choose(i){if(i===p.length)return test();for(let v=1;v<8;v++)if(!pos.includes(v)&&(p[i]!==p[i-1]||v>pos[i-1])){pos.push(v);if(choose(i+1))return true;pos.pop()}return false}
choose(1);if(yes)return {type:'necessary-YES',nodes,checks,V};if(unknown)return {type:'UNKNOWN',nodes,checks,V};
}return {type:'deficit-NO',nodes,checks,V}
}
