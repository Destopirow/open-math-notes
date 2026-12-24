// Independent direct low-weight Fourier column enumeration & actual slice rows.
function check(Fbank,witnesses){
const par=(x)=>{let v=0;for(;x;x&=x-1)v^=1;return v},sg=(x)=>par(x)?-1:1;
const D=Array.from({length:5},()=>[]),ord=Array.from({length:32},(_,i)=>i);
for(let w=0;w<=3;w++){let a=[];function go(st){if(a.length!==w){for(let x=st;x<32;x++){a.push(x);go(x+1);a.pop()}return}for(let s=0;s<1<<w;s++){let m=0,f=[];for(let b=0;b<32;b++){let q=0;for(let i=0;i<w;i++)q+=sg(b&a[i])*sg(s&(1<<i));let z=(q%3+3)%3;f.push(z);if(!z)m=(m|1<<b)>>>0}D[4-w].push({m,f,canon:w===0||a[0]===0&&!(s&1)})}}go(0)}
const patt=[];function pd(a,sum,max){if(sum>=8){if(a.every(x=>sum-x<8))patt.push(a);return}for(let x=max;x>=1;x--)pd([...a,x],sum+x,x)}pd([],0,4);
let result=[];
for(let w of witnesses){if(!w.res)continue;let F=Fbank[0].F,neg=w.neg,B=w.res.B,span=[0];for(let v of B){if(span.includes(v))throw Error("basis");span.push(...span.map(x=>x^v))}let C=[];for(let i=7;i>=0;i--){let d=1<<i;if(!span.includes(d)){C.push(d);span.push(...span.map(x=>x^d))}}if(C.length!==3||span.length!==256)throw Error("bad complement");
let slices=Array.from({length:32},()=>[]);for(let t=0;t<256;t++)if(t===0||(F.reduce((s,x)=>s+sg(x&t),0)-neg.reduce((s,x)=>s+sg(x&t),0))%3===0){let b=B.reduce((s,v,i)=>s+par(v&t)*(1<<i),0),c=C.reduce((s,v,i)=>s+par(v&t)*(1<<i),0);slices[b].push(c)}
let E=0,M=0;for(let i=0;i<32;i++){if(!slices[i].length)E=(E|(1<<i))>>>0;if(slices[i].length===1)M=(M|(1<<i))>>>0}
let signed=w.res.mode==="signed",dom=[],can=[];for(let d=1;d<=4;d++){let filtered=D[d].filter(a=>((E&~a.m)===0)&&!(M&a.m));let uniq=new Map(),cr=new Map();for(let a of filtered){let v=signed?a.f:a.f.map(x=>+(!x)),key=v.join("");uniq.set(key,v);if(a.canon||!signed)cr.set(key,v)}dom[d]=[...uniq.values()];can[d]=[...cr.values()]}
let rows=slices.map(A=>{let m=new Map;for(let s=0;s<1<<A.length;s++){let r=Array.from({length:8},(_,c)=>{let v=A.reduce((q,f,i)=>q+sg(f&c)*sg(s&(1<<i)),0),z=(v%3+3)%3;return signed?z:+(!z)});m.set(r.join(""),r)}return [...m.values()]});
let nodes=0,posTests=0,failed=true,totalChecks=0;
for(let pat of patt){if(pat.some(d=>!dom[d].length))continue;
let pos=[0];function select(){if(pos.length===pat.length){posTests++;let allowed=rows.map(R=>R.map(r=>pos.map(c=>r[c])));function dfs(i,R){nodes++;if(i===pat.length)return true;for(let f of (i===0?can[pat[i]]:dom[pat[i]])){totalChecks++;let next=[];let ok=true;for(let b=0;b<32;b++){let r=R[b].filter(x=>x[i]===f[b]);if(!r.length){ok=false;break}next.push(r)}if(ok&&dfs(i+1,next))return true}return false}return dfs(0,allowed)}for(let x=1;x<8;x++)if(!pos.includes(x)&&(pat[pos.length]!==pat[pos.length-1]||x>pos.at(-1))){pos.push(x);if(select())return true;pos.pop()}return false}
if(select()){failed=false;break}}
if(!failed)throw Error("counterexample to witness "+w.i);
result.push({i:w.i,x:w.x,signed,complement:C,domains:dom.slice(1).map(x=>x.length),canonical:can.slice(1).map(x=>x.length),nodes,posTests,totalChecks});
}
return result
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8")),meta=read("D9-FULLFULL-MINP5-Q19-3-B815-TRANSPOSE-PASS-META.json"),S1=meta.shards.flatMap(x=>read("D9-FULLFULL-MINP5-Q19-3-B815-TRANSPOSE-PASS-"+x.start+".json")),data=read("D9-FULLFULL-MINP5-Q19-3-B815-DEFICIT-FOURTH.json").flatMap(t=>{let w=S1.find(x=>x.i===t.i).w;return t.a.map(a=>({i:t.i,x:a.x,res:a.g,neg:[w.a^a.x,w.c^a.x,w.a^w.c^a.x]}))});console.log(JSON.stringify(check([read("B815.json")],data),null,2))}
