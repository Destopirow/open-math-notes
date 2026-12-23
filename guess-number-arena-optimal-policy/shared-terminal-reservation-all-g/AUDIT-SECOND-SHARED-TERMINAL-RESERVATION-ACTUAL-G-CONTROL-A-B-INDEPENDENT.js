const bank=Array.from({length:10},()=>[]);
const dom=(a,b)=>a.length>=b.length&&b.every((x,i)=>a[i]<=x);
function put(w,list){list.sort((a,b)=>a-b);const B=bank[w];if(B.some(a=>dom(a,list)))return;bank[w]=B.filter(a=>!dom(list,a));bank[w].push(list);}
for(let w=1;w<=9;w++){
if(w===1)put(w,[0,1]);else for(let t=1;t<w;t++){let z=[];for(let j=0;j<=w-t;j++)for(let i=0;i<=t;i++)z.push(j?t+j:i);put(w,z)}
function partition(n,lo,q){if(n===0){let d=Array(w+1).fill(999);d[0]=0;for(const b of q)for(let x=w-b;x>=0;x--)d[x+b]=Math.min(d[x+b],d[x]+1);put(w,d.filter(x=>x<999));return;}for(let v=lo;v<=n;v++)partition(n-v,v,[...q,v]);}partition(w,1,[]);
function rg(q,m){if(q.length<w){for(let a=0;a<=m+1;a++)rg([...q,a],Math.max(m,a));return;}
let arcs=[],slots=[];for(let i=1;i<w;i++){const a=q[i-1],b=q[i];if(a===b){slots.push(-1);continue;}let k=arcs.findIndex(([x,y])=>x===a&&y===b);if(k<0){k=arcs.length;arcs.push([a,b]);}slots.push(k);}
let replies=new Map();for(let mask=0;mask<2**arcs.length;mask++){
let out=Array(m+1).fill(-1),ind=Array(m+1).fill(-1),valid=true;
for(let i=0;i<arcs.length;i++)if(mask>>i&1){const [a,b]=arcs[i];if(out[a]>=0||ind[b]>=0){valid=false;break;}out[a]=b;ind[b]=a;}
if(!valid)continue;
let touched=0;for(let v=0;v<=m;v++){if(out[v]>=0||ind[v]>=0)touched++;let x=v;for(let k=0;k<=m&&x>=0;k++){x=out[x];if(x===v){valid=false;break;}}if(!valid)break;}if(!valid)continue;
let len=0,r=[];for(const i of [...slots,-1]){if(i>=0&&(mask>>i&1))len++;else if(len){r.push(len);len=0;}}r.sort((a,b)=>a-b);let key=r.join(',');replies.set(key,Math.min(touched,replies.get(key)??999));}
put(w,[...replies.values()]);
}rg([0],0);
}

const weights=[362880,40320,5040,720,120,24,6,2,1,1];const fac=[1,1,2,6,24,120,720,5040,40320,362880];
const names=['00102','00103','00104','00201','00203','00204','00012','00013','00014','00021','00023','00024','00031','00032','00034'];
const pop=Array.from({length:1024},(_,x)=>x.toString(2).replace(/0/g,'').length);
const roots=names.map(()=>Array.from({length:12},()=>new Uint32Array(1024)));
let N=0;
function dfs(t,m){
const k=t.length;if((m>>k&1)===0){N++;for(let qi=0;qi<names.length;qi++){const q=names[qi];let i=0,j=0;for(let x=0;x<Math.min(k,5);x++)if(t[x]===q[x]){if(x<2)i++;else j++;}roots[qi][4*i+j][m]++;}}
if(k<9)for(let a=0;a<10;a++)if(!(m>>a&1))dfs(t+a,m|1<<a);
}
dfs('',0);
const F=[],Q=[], A=bank.map(w=>Array.from({length:10},(_,k)=>w.reduce((mx,p)=>Math.max(mx,p.filter(x=>x<=k).length),0)));
const memo=new Map;
function f(k,d,mask,pure){let key=(((k*10+d)*512+mask)*2+pure);if(memo.has(key))return memo.get(key);let z=1;for(let w=1;w<=9;w++){let b=1<<(w-1),c=1+((b&mask)>0);if(c<=d){let width=A[w][k];if(pure)width=Math.min(fac[k],width);z=Math.max(z,width*f(k,d-c,mask|b,pure));}}if(pure)z=Math.min(z,fac[k]);memo.set(key,z);return z}
function match(cum,N){let priorused=0,v=0;for(let k=0;k<10;k++){let q=Math.min(N[k],cum[k]-priorused);if(q<0)throw Error("bad cumulative");priorused+=q;v+=q*weights[k];}return v;}
const pal=bank.map(K=>K.map(p=>Array.from({length:10},(_,k)=>p.filter(x=>x<=k).length)));
function score(row){
const by=Array.from({length:10},()=>[]),S=[0,0,0,0,0,0,0,0,0,0];let W=0,bestweight=0;
for(let i=0;i<1024;i++)if(row[i]){let k=pop[i];by[k].push(row[i]);S[k]+=row[i];W+=weights[k]*row[i];bestweight=Math.max(bestweight,weights[k]);}
if(!W)return [0,0,0];
let base=Math.max(0,10*bestweight-W), res=base;
const bins=by.map(g=>{let h=new Map;for(const x of g)h.set(x,1+(h.get(x)||0));return [...h]});
const sup=(k,u)=>bins[k].reduce((v,[n,j])=>v+Math.min(n,u)*j,0);
for(let w=1;w<=9;w++){
let b=1<<(w-1),j=16|b,B=9-1-(w===5);const D=Array.from({length:B},(_,d)=>Array.from({length:10},(_,k)=>[f(k,d,j,0),f(k,d,j,1)]));
for(const T of pal[w]){
let c=0;
for(let d=0;d<B;d++){
const C=T.map((u,k)=>u*D[d][k][0]);
c+=match(C,T.map((u,k)=>sup(k,Math.min(fac[k],u)*D[d][k][1])));
}base=Math.max(base,c);
const z=Array(10).fill(0);
function rec(k,Z){if(k<4){for(let a=0;a<=Math.min(S[k],T[k]-Z);a++){z[k]=a;rec(k+1,Z+a)}return;}
let rem=T.map((C,t)=>C);for(let s=0;s<4;s++)for(let a=0;a<z[s];a++){let x=s;while(x>0&&rem[x]===rem[x-1])x--;for(let p=x;p<10;p++)rem[p]--;}
let c=B*(z.reduce((v,u,i)=>v+u*weights[i],0)+match(rem,S.map((u,i)=>i<4?0:u)));
for(let d=1;d<B;d++){
const cap=rem.map((u,i)=>u*D[d][i][0]);
const avail=rem.map((u,i)=>Math.min(S[i]-z[i],sup(i,Math.min(fac[i],u)*D[d][i][1])));
c+=match(cap,avail);
}res=Math.max(res,c);}
rec(0,0);
}}
return [W,base,res];
}
const rows=roots.map(r=>r.map(score));const result={N,rows:names.map((q,i)=>[q,rows[i],rows[i].reduce((a,[w,b,c])=>a+Math.min(b,c),0)])};if(typeof text==="function")text(JSON.stringify(result));else console.log(JSON.stringify(result));

if(N!==986410)throw Error('target census');
for(let i=0;i<names.length;i++){const W=rows[i].reduce((a,r)=>a+r[0],0),m=rows[i].reduce((a,r)=>a+Math.min(r[1],r[2]),0);if(W!==3628800||m!==(i<6?21145716:21141836))throw Error(names[i]);}
if(typeof process!=="undefined"&&process.argv.length>2){
 const fs=require('node:fs'),crypto=require('node:crypto'), gate=21314555635709n;
 const files=process.argv.slice(2);if(files.length!==2)throw Error('provide two fixed old arrays or none');
 const check=files.map((p,i)=>{let f=fs.readFileSync(p);const blob=crypto.createHash('sha1').update('blob '+f.length+'\0').update(f).digest('hex');if(blob!==['6d00e4e0f7832c3aed50440bcf87204d31338450','87f6549b45890fdd43f0f7b09026cde8de52d496'][i])throw Error('not pinned old file');
 const s=['00102','00012'][i],D=new Set;for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)if(a!==b&&a!==c&&b!==c)D.add([...s].map(k=>[a,b,c][k]).join(''));
 let max=0n,sel=[];for(const [q,,,cap] of JSON.parse(f)){if(!D.delete(q))throw Error(q);const n=BigInt(cap);if(n>gate)sel.push(q);else if(n>max)max=n;}
 if(D.size||sel.sort().join()!==(i===0?names.slice(0,6):names.slice(6)).join()||max!==[21308017718563n,21307421718577n][i])throw Error('bad inherited domain');
 return {shape:s,sel,max:max.toString(),blob};
 });console.log(JSON.stringify({check,cover:21314555}));
}
