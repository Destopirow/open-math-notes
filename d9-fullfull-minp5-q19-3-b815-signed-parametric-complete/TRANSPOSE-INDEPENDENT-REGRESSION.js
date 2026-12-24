function auditTransposition(Bbank, authored){
const par=x=>{let s=0;for(;x;x&=x-1)s^=1;return s},sg=x=>1-2*par(x);
let n=0,pairN=0,rowCount=0,checks=0,allowed=0,results=[];
for(let b of Bbank.B){
for(let [a,c] of [[1,2],[1,4],[1,6],[1,10],[3,17],[7,128]]){
let D=[a,c,a^c],F=b.F,T=authored.splitData(F,D);let valid=0;
let fh=Array.from({length:256},(_,k)=>F.reduce((s,x)=>s+sg(k&x),0)),dh=Array.from({length:256},(_,k)=>D.reduce((s,x)=>s+sg(k&x),0));let direct=Array.from({length:256},(_,x)=>Array.from({length:256},(_,k)=>k===0||(fh[k]-sg(k&x)*dh[k])%3===0));
for(let x=0;x<256;x++){let forbidden=D.some(d=>F.includes(x^d));if(!!T.forbidden[x]!==forbidden)throw Error("disjoint");valid+=!forbidden;let actual=new Set(T.staticZ);for(let e of T.variable)if(par(e.k&x)===e.v)actual.add(e.k);if(direct[x].some((v,k)=>v!==actual.has(k)))throw Error("static bit");checks+=256}
let layouts=[];for(let k of [3,4])for(let rot=0;rot<8;rot++)layouts.push(Array.from({length:k},(_,j)=>1<<((rot+j)%8)));
for(let basis of layouts){let dim=basis.length,map=Uint8Array.from({length:256},(_,k)=>basis.reduce((s,b,i)=>s+(par(k&b)<<i),0));let res=authored.slice01(T,map,dim),staticCt=Array(1<<dim).fill(0),varCt=Array(1<<dim).fill(0),coeff=Array.from({length:1<<dim},()=>new Int16Array(256));for(let k of T.staticZ)staticCt[map[k]]++;for(let e of T.variable){varCt[map[e.k]]++;coeff[map[e.k]][e.k]=e.v===0?1:-1}
for(let f of coeff)for(let step=1;step<256;step*=2)for(let i=0;i<256;i+=step*2)for(let j=i;j<i+step;j++){let a=f[j],b=f[j+step];f[j]=a+b;f[j+step]=a-b}
for(let x=0;x<256;x++){let c=Array(1<<dim).fill(0);for(let k=0;k<256;k++)if(direct[x][k])c[map[k]]++;for(let j=0;j<c.length;j++){if(c[j]!==staticCt[j]+(varCt[j]+coeff[j][x])/2)throw Error("Walsh counts");rowCount++}
if(c.includes(0)!==Boolean(res.empty[x>>5]>>(x&31)&1)||c.includes(1)!==Boolean(res.single[x>>5]>>(x&31)&1))throw Error("bitset");pairN++}}
n++;allowed+=valid;results.push({i:b.i,D,valid})}}
return {sourceDirections:n,allowed,frequencyBits:checks,translationLayouts:pairN,rowCount,results}
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8")),auth=new Function(fs.readFileSync(path.join(__dirname,"TRANSPOSE-CHECK.js"),"utf8")+";return {splitData,slice01}")();console.log(JSON.stringify(auditTransposition(read("B14-INPUTS.json"),auth),null,2))}
