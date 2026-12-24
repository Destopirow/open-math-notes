function verifyLast(Fbank,source){
const par=x=>{let v=0;for(;x;x&=x-1)v^=1;return v},sg=x=>par(x)?-1:1;
let output=[];
for(let entry of source.sources){
let {i,B,V,d,F}=entry;if(JSON.stringify(Fbank.find(x=>x.i===i).F)!==JSON.stringify(F))throw Error("physical F mismatch");
let span=[0];for(let b of [...B,...V]){if(span.includes(b))throw Error("basis");span.push(...span.map(z=>z^b))}if(span.length!==256)throw Error("rank");
let Z=[];for(let x=0;x<256;x++){let v=F.reduce((s,y)=>s+sg(x&y),0);if(!x||v%3===0)Z.push(x)}
let slices=Array.from({length:32},()=>[]);for(let z of Z){let a=B.reduce((s,v,j)=>s+par(v&z)*(1<<j),0),b=V.reduce((s,v,j)=>s+par(v&z)*(1<<j),0);slices[a].push(b)}
let rows=slices.map(A=>{let m=new Map();for(let e=0;e<1<<A.length;e++){let r=Array.from({length:8},(_,c)=>{let s=0;for(let j=0;j<A.length;j++)s+=sg(c&A[j])*sg(e&(1<<j));return (s%3+3)%3});m.set(r.join(''),r)}return [...m.values()]});
const W=Array.from({length:32},(_,x)=>Array.from({length:32},(_,b)=>sg(x&b)));
let E=slices.map(x=>x.length),can=[],lowType=new Set,counts=Array.from({length:8},()=>Array(5).fill(0)),low=Array.from({length:8},()=>[]),total=0;
function walk(max,cb){let a=[];function go(start){if(a.length<max)for(let x=start;x<32;x++){a.push(x);go(x+1);a.pop()}if(a.length!==max)return;for(let s=0;s<1<<max;s++){let z=Array(32).fill(0);for(let b=0;b<32;b++){let v=0;for(let j=0;j<a.length;j++)v+=W[a[j]][b]*sg(s&(1<<j));z[b]=(v%3+3)%3}cb(a,s,z)}}go(0)}
for(let k=0;k<=3;k++)walk(k,(a,s,z)=>{if(z.every((v,b)=>(E[b]!==0||!v)&&(E[b]!==1||v))){lowType.add(k);if(!k||a[0]===0&&!(s&1))can.push({a:a.slice(),s,z})}});
if(lowType.size!==1||!lowType.has(4-d)||can.length!==1)throw Error("anchor");
let anc=can[0].z,conditional=rows.map((r,b)=>r.filter(q=>q[0]===anc[b])),allow=Array.from({length:8},(_,c)=>conditional.map(r=>r.reduce((m,q)=>m|1<<q[c],0)));
let bOrder=Array.from({length:32},(_,b)=>b).sort((a,b)=>allow.reduce((s,v)=>s+v[a].toString(2).replace(/0/g,'').length-v[b].toString(2).replace(/0/g,'').length,0));
for(let k=0;k<=4;k++)walk(k,(a,s,z)=>{total++;let allowed=255;for(let b of bOrder){for(let c=0;c<8;c++)if((allowed>>c&1)&&!(allow[c][b]>>z[b]&1))allowed&=~(1<<c);if(!allowed)break}for(let c=0;c<8;c++)if(allowed>>c&1){counts[c][k]++;if(k===4-d)low[c].push({a:a.slice(),s,z})}});
if(total!==617089)throw Error("incomplete");
if(JSON.stringify(source.counts.find(x=>x.i===i).n)!==JSON.stringify(counts))throw Error("count mismatch");
let good=low.map((q,j)=>q.length?j:-1).filter(x=>x>=0);if(good.length!==4||good.some(c=>low[c].length!==1||low[c][0].z.join('')!==anc.join('')))throw Error("unique low");
let allFixed=rows.map((r,b)=>r.filter(q=>good.every(c=>q[c]===anc[b])).length),zero=allFixed.map((x,b)=>x?-1:b).filter(x=>x>=0);
let triples=[];
if(i===9)for(let miss of good.filter(x=>x!==0)){let fixed=good.filter(x=>x!==miss),r=rows.map((R,b)=>R.filter(q=>fixed.every(c=>q[c]===anc[b]))),values=r.map(R=>[...new Set(R.map(q=>q[miss]))]);if(values.some(x=>x.length!==1))throw Error("not forced");let trit=values.map(x=>x[0]),inv=Array.from({length:32},(_,x)=>trit.reduce((s,z,b)=>s+z*W[x][b],0)%3),weight=inv.filter(x=>x!==0).length;if(weight!==32)throw Error("not full");triples.push({missing:miss,zeros:trit.map((x,b)=>x===0?b:-1).filter(x=>x>=0),weight})}
output.push({i,B,V,lowType:[...lowType],anchor:can[0],total,counts,good,zero,triples})
}
return output
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));console.log(JSON.stringify(verifyLast(read("D9-Q-MINUS4-F13-FULL-RANK-FIRST-SPECTRAL-WITNESSES.json"),read("RESULTS.json")),null,2))}
