
function project4(F, visit){
const par=Array.from({length:256},(_,x)=>{let p=0;while(x){x&=x-1;p^=1}return p});
const FH=Array.from({length:256},(_,k)=>F.reduce((s,x)=>s+1-2*par[x&k],0));
let cnt=0;
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)for(let l=k+1;l<8;l++){
let P=[i,j,k,l], free=[];for(let r=0;r<4;r++)for(let b=P[r]+1;b<8;b++)if(!P.includes(b))free.push([r,b]);
for(let m=0;m<(1<<free.length);m++){let B=P.map(x=>1<<x);for(let a=0;a<free.length;a++)if(m>>a&1)B[free[a][0]]|=1<<free[a][1];let chars=[0];for(let b of B)chars=chars.concat(chars.map(x=>x^b));visit(B,chars.map(x=>FH[x]));cnt++}}
if(cnt!==200787)throw Error('RREF census '+cnt);return cnt}
function normalizeF(f){
let G=[0],phase=[0],B=[];for(let x=1;x<16;x++)if(f[x]&&!G.includes(x)){B.push(x);G=G.concat(G.map(y=>y^x));phase=phase.concat(phase.map(z=>z^(f[x]<0?1:0)))}
let out=f.slice();let p=new Map(G.map((x,i)=>[x,phase[i]]));for(let i=1;i<16;i++)if(f[i])out[i]=p.get(i)?-f[i]:f[i];return out}
function key(f){return f.map(x=>String.fromCharCode(65+(x+14)/2)).join('')}
function qOK(f){let r=new Int16Array(10);for(let k=1;k<16;k++)if(f[k]%3){let v=1024,n=0;for(let i=0;i<4;i++)v|=((k>>i)&1)<<n++;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)v|=(((k>>i)&1)&((k>>j)&1))<<n++;for(let b=9;b>=0;b--)if(v>>>b&1){if(r[b])v^=r[b];else{r[b]=v;v=0;break}}if(v===1024)return false}return true}

function invF(f){let a=f.slice();for(let h=1;h<16;h*=2)for(let i=0;i<16;i+=2*h)for(let j=i;j<i+h;j++){let t=a[j],u=a[j+h];a[j]=t+u;a[j+h]=t-u}if(a.some(x=>x%16||x<0))throw Error("bad inverse");return a.map(x=>x/16)}
function features(A){
let ac=Array.from({length:16},(_,d)=>A.reduce((s,x,i)=>s+x*A[i^d],0));
let sig=A.map((x,i)=>x+":"+A.map((y,j)=>y*256+ac[i^j]).sort((a,b)=>a-b).join(','));
let hist=A.slice().sort((a,b)=>a-b).join(',')+'|'+ac.slice().sort((a,b)=>a-b).join(',')+'|'+sig.slice().sort().join('|');
let n={};for(let s of sig)n[s]=(n[s]||0)+1;
let points=A.map((x,i)=>x?i:-1).filter(i=>i>=0).sort((i,j)=>n[sig[i]]-n[sig[j]]||sig[i].localeCompare(sig[j])||i-j);
let base=points[0],frame=[base],span=[0];for(let x of points)if(!span.includes(x^base)){frame.push(x);span=span.concat(span.map(y=>y^x^base))}
if(frame.length!==5)throw Error('rank');
return {A,ac,sig,hist,frame,span}
}
function equiv4(a,b){
let dst=[],out=null;
function dfs(t,g){if(t===5){out=dst.slice();return true}
let x=a.frame[t];for(let y=0;y<16;y++)if(!dst.includes(y)&&b.sig[y]===a.sig[x]){
if(t&&g.includes(y^dst[0]))continue;
let ng=t?g.concat(g.map(z=>z^y^dst[0])):g;
let base=t?dst[0]:y,good=true;for(let i=0;i<ng.length;i++)if(a.A[a.span[i]^a.frame[0]]!==b.A[ng[i]^base]||a.sig[a.span[i]^a.frame[0]]!==b.sig[ng[i]^base]){good=false;break}
if(!good)continue;dst.push(y);if(dfs(t+1,ng))return true;dst.pop()}
return false}
return dfs(0,[0])?out:null
}

function classifyRank4(flags,reps){
let groups=[],by=new Map(),stats=[],cache=new Map();
for(let fi of reps){let F=flags[fi].A.concat(flags[fi].T.map(x=>x+128));let all=0,yes=0,keys=new Map();project4(F,(B,f)=>{all++;if(!qOK(f))return;yes++;let norm=normalizeF(f),k=key(norm);let r=keys.get(k);if(r)r.count++;else keys.set(k,{f:norm,B,count:1})});
let bin=new Set(),newGroups=0;
for(let [k,r] of keys){let j=cache.get(k);if(j===undefined){let z=features(invF(r.f)),g=by.get(z.hist)||[];if(!by.has(z.hist))by.set(z.hist,g);j=g.find(j=>equiv4(groups[j].feat,z));if(j===undefined){j=groups.length;g.push(j);groups.push({feat:z,counts:{},raw:0,witness:{fi,B:r.B,f:r.f}});newGroups++}cache.set(k,j)}
let g=groups[j];g.counts[fi]=(g.counts[fi]||0)+r.count;g.raw++;bin.add(j)}
stats.push({fi,all,yes,keys:keys.size,groups:bin.size,newGroups})
}
return {stats,groups:groups.map(g=>({A:g.feat.A,counts:g.counts,raw:g.raw,witness:g.witness})),cache:cache.size}
}
