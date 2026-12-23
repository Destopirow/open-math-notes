
const LP=[[9,2,0,1],[6,5,2,0]],HP=[[6,5,1,1],[9,5,0,0],[3,8,3,0],[9,2,0,1],[6,5,2,0],[9,2,1,0]];
const m3=x=>((x%3)+3)%3, sig=(i,j)=>{let w=i&j,z=0;while(w){w&=w-1;z^=1;}return z?-1:1;};
function poly(A){const n=A.length,F=A.map((_,t)=>m3(A.reduce((s,x,j)=>s+x*sig(j,t),0))),js=F.flatMap((r,j)=>r&&j?[j]:[]),inv=n%3===1?1:2,out=[];
for(let w=0;w<2**js.length;w++){let X=A.map((_,j)=>m3(inv*(1+js.reduce((s,t,i)=>s+sig(t,j)*(w>>i&1?-1:1),0)))), Z=A.map((_,j)=>m3(inv*(1+js.reduce((s,t,i)=>s+sig(t,j)*(F[t]===1?1:-1)*(w>>i&1?-1:1),0))));out.push({w,X,Z});}return out;}
const cache=new Map();
function registry(T,W,Q){const n=T.length,f=64/n;let hist=new Map();for(let i=0;i<n;i++){let k=W[i]*3+T[i];hist.set(k,(hist.get(k)??0)+1);}
let ky=n+"/"+[...hist].sort((a,b)=>a[0]-b[0]).join()+"/"+(Q===LP?0:1);if(cache.has(ky))return cache.get(ky);
let tables=[];for(const [k,c] of hist){let t=k%3,x=(k-t)/3,L=[];for(let p=0;p<=Math.min(f,9);p++)for(let z=0;z<=Math.min(f-p,8);z++)if(m3(p-z)===t)for(let d=0;d<=Math.min(3,z);d++)for(let m=0;m<=Math.min(1,f-p-z);m++)if(2*p+z+3*d+3*m===x)L.push([p,z,d,m]);if(!L.length){cache.set(ky,false);return false;}for(let j=0;j<c;j++)tables.push(L);}
tables.sort((a,b)=>a.length-b.length);let state=new Set();function g(i,a){let id=i+"/"+a.join();if(state.has(id))return false;if(i===n)return a.every(x=>x===0);for(let b of tables[i])if(b.every((x,j)=>x<=a[j])&&g(i+1,a.map((x,j)=>x-b[j])))return true;state.add(id);return false;}
let ok=Q.some(a=>g(0,a));cache.set(ky,ok);return ok;
}
function cv(A,B,i){return A.reduce((s,a,j)=>s+a*B[i^j],0);}
function Dwords(A,B,Z,box=null,allowed=null){let n=A.length,C=256/n, floor=A.map((_,i)=>Math.max(0,Math.ceil((C-cv(A,B,i))/2))), least=floor.map((x,i)=>x+m3(-Z[i]-x)),total=least.reduce((a,b)=>a+b,0), ex=(23-total)/3;
if(!Number.isInteger(ex)||ex<0||least.some((x,i)=>x>C||m3(cv(A,B,i)+2*x-C)))return [];
const caps=least.map(x=>Math.floor((C-x)/3)), S=A.map((_,i)=>cv(A,least,i)+2*B[i]);if(S.some(x=>m3(x-C)))return [];
const groups=box||[Array.from({length:n},(_,i)=>i)], common=allowed||[[23]], hits=new Map();
for(let actual of common){let extras=groups.map((q,i)=>(actual[i]-q.reduce((s,j)=>s+least[j],0))/3);if(extras.some(x=>!Number.isInteger(x)||x<0)||extras.reduce((a,b)=>a+b,0)!==ex)continue;let d=least.slice();
function boxes(g){if(g===groups.length){if(S.every(x=>x>=C)&&registry(Z,d,HP))hits.set(d.join(),d.slice());return;}let q=groups[g];
function fill(k,left){if(k===q.length){if(!left)boxes(g+1);return;}let i=q[k],lo=Math.max(0,left-q.slice(k+1).reduce((a,j)=>a+caps[j],0));for(let j=lo;j<=Math.min(left,caps[i]);j++){d[i]=least[i]+3*j;for(let k=0;k<n;k++)S[k]+=A[k^i]*3*j;fill(k+1,left-j);for(let k=0;k<n;k++)S[k]-=A[k^i]*3*j;}}
fill(0,extras[g]);}boxes(0);}
return [...hits.values()];}
function Bwords(X,groups,profile,fn,cap){let b=X.map(x=>m3(-x)),ex=groups.map((q,i)=>(profile[i]-q.reduce((s,j)=>s+b[j],0))/3);if(ex.some(x=>x<0||!Number.isInteger(x)))return 0;
const base=b.slice(),caps=b.map(x=>Math.floor((cap-x)/3));function box(g){if(g===groups.length){fn(b);return;}let q=groups[g];function fill(k,left){if(k===q.length){if(!left)box(g+1);return;}let i=q[k],lo=Math.max(0,left-q.slice(k+1).reduce((a,j)=>a+caps[j],0));for(let j=lo;j<=Math.min(left,caps[i]);j++){b[i]=base[i]+3*j;fill(k+1,left-j);}}fill(0,ex[g]);}box(0);return 1;}
function anchor(A){const n=A.length,pp=poly(A);let pre=0,low=0,phase=[],hits=new Map;
for(const {w,X,Z} of pp){let a=0,b=0,c=0,B=[];Bwords(X,[Array.from({length:n},(_,i)=>i)],[23],v=>{a++;if(!registry(X,v,LP))return;b++;if(Dwords(A,v,Z).length){c++;B.push(v.slice());hits.set(v.join(),v.slice());}},256/n);
pre+=a;low+=b;phase.push([w,[a,b,c],B]);}return {pre,low,hits:[...hits.values()],phase};}
function nested(A,group,parents,ordered=false){const n=A.length,byR=new Map;
for(let ph of poly(A)){let f=group.map(q=>q.reduce((s,i)=>s+m3(-ph.X[i]),0)),k=f.map(m3).join();if(!byR.has(k))byR.set(k,[]);byR.get(k).push(ph);}
let pre=0,phase=0,low=0,fineLow=0,finePairs=0,out=new Map();let ws=[];
for(let row of parents){let v=ordered?row[0].split(",").map(Number):row,filter=ordered?row[1].map(x=>x.split(",").map(Number)):null,pair=new Set;
for(let {X,Z,w} of byR.get(v.map(m3).join())||[]){phase+=Bwords(X,group,v,b=>{pre++;if(!registry(X,b,LP))return;low++;let D=ordered?Dwords(A,b,Z,group,filter):Dwords(A,b,Z);if(D.length){fineLow++;finePairs+=D.length;for(let d of D)pair.add(group.map(q=>q.reduce((s,i)=>s+d[i],0)).join());}},256/n);}
if(pair.size)out.set(v.join(),[...pair].sort());}return {pre,phase,low,fineLow,finePairs,words:[...out].sort(),p:[...out].reduce((a,[,x])=>a+x.length,0)};}

function real(r){
 const label=[],w=[];for(let j=0;j<8;j++){for(let i=0;i<r.p[j];i++){label.push(j);w.push(1);}for(let i=0;i<r.n[j];i++){label.push(j);w.push(2);}}
 const C=Array.from({length:8},(_,a)=>label.reduce((k,x,i)=>k|((sig(a,x)<0?1:0)<<i),0));
 const red=x=>Math.min(...C.map(c=>x^c));const Q=new Map([[0,0]]);let z=1;
 for(let i=1;i<10;i++){let x=red((1<<i)^1);if(Q.has(x))continue;for(let [t,r] of [...Q])Q.set(red(x^t),r^z);z*=2;}
 if(z!==64||Q.size!==64)throw Error("rank");
 let A=Array(64).fill(0),p=w.map((_,j)=>Q.get(red(1^1<<j)));for(let i=0;i<10;i++){if(A[p[i]])throw Error("collision");A[p[i]]=w[i];}return {A,p,w,C,label};
}
function project(A,K){let pi=Array(64).fill(-1),B=[],si=[];for(let x=0;x<64;x++)if(pi[x]<0){let r=Array(64).fill(0);for(const z of K)pi[x^z]=B.length;B.push(K.reduce((s,z)=>s+A[x^z],0));si.push(x);}if(pi.some((a,j)=>pi.some((b,k)=>pi[j^k]!== (a^b))))throw Error("nonlinear");return {pi,B,si};}
function kspan(a){return a.reduce((U,x)=>[...new Set(U.concat(U.map(y=>x^y)))],[0]);}

function aligned(r){
const H=real(r),n=H.label.length,I=Array.from({length:64},(_,i)=>i),pc=x=>x===0?0:1+pc(x&(x-1));
let p=Array(n).fill(0),d=0,ptr=0;
for(let x=0;x<8;x++){let g=r.p[x]+r.n[x];if(!g)continue;p[ptr]=(2**(g-1)-1)*2**d;for(let i=1;i<g;i++)p[ptr+i]=2**(d+i-1);ptr+=g;d+=g-1;}
if(r.p.every((a,i)=>(a+r.n[i])%2===0))d--;p=p.map(x=>x%(2**d));
let imag=Array(64).fill(null);imag[0]=0;
for(let j=1;j<n;j++){let w=H.p[j],u=p[j]^p[0];for(let x of I.filter(x=>imag[x]!==null)){let y=x^w,z=imag[x]^u;if(imag[y]!==null&&imag[y]!==z)throw Error("nonlinear star");imag[y]=z;}}
let sec=Array.from({length:2**d},(_,i)=>imag.indexOf(i)), K=[0];if(sec.some(x=>x<0))throw Error("surjectivity");
for(let x of I)if(!imag[x]&&!K.includes(x))K=K.concat(K.map(k=>k^x));
if(K.length*sec.length!==64||K.some((x,j)=>K.some((y,k)=>K[j^k]!==(x^y)))||sec.some((x,j)=>sec.some((y,k)=>sec[j^k]!==(x^y))))throw Error("not additive section");
let points=H.p.map((x,i)=>p[i]*K.length+K.indexOf(x^sec[p[0]]^sec[p[i]]));if(new Set(points).size!==n||points.some((x,i)=>x<0))throw Error("registered points");
let C=[];for(let j=0;j<1<<n;j++)if(pc(j)%2===0&&!points.reduce((s,x,i)=>s^((j>>i&1)?x:0),0))C.push(j);
if(C.join()!==H.C.slice().sort((a,b)=>a-b).join())throw Error("signed actual relation mismatch");
let A=Array(64).fill(0);points.forEach((x,j)=>A[x]=H.w[j]);return {A,p:points,labels:H.label,weights:H.w,C,sec,K};
}

function lowGenerated(X){const n=X.length,f=64/n,out=new Map(),D=X.map(x=>[]);
for(let i=0;i<n;i++){let z=X[i];for(let p=0;p<=Math.min(f,9);p++)for(let q=0;q<=Math.min(f-p,5);q++)if(m3(p-q)===z)for(let d=0;d<=Math.min(q,2);d++)for(let m=0;m<=Math.min(f-p-q,1);m++)if(LP.some(A=>A[0]>=p&&A[1]>=q&&A[2]>=d&&A[3]>=m))D[i].push([p,q,d,m,2*p+q+3*d+3*m]);}
let I=D.map((_,j)=>j).sort((a,b)=>D[a].length-D[b].length),done=new Set();function check(k,v){if(k===n)return v.every(x=>!x);let id=k+"/"+v.join();if(done.has(id))return false;let ok=D[I[k]].some(r=>v.every((x,j)=>x>=r[j])&&check(k+1,v.map((x,j)=>x-r[j])));if(!ok)done.add(id);return ok;}
let W=Array(n).fill(0);function go(k,v){if(k===n){out.set(W.join(),W.slice());return;}let i=I[k];for(let r of D[i])if(v.every((x,j)=>x>=r[j])){let u=v.map((x,j)=>x-r[j]);if(check(k+1,u)){W[i]=r[4];go(k+1,u);}}}for(let v of LP)if(check(0,v))go(0,v);return [...out.values()];}
function all16(A){let out=new Map(),phase=[];for(let {w,X,Z} of poly(A)){let good=0,low=lowGenerated(X);for(let b of low){let D=Dwords(A,b,Z);if(!D.length)continue;out.set(b.join(),{b,D,w});good++;}phase.push([w,low.length,good]);}return {out,phase};}

function common(A,pr1,pr2){
 let h1=kspan([pr1.u,pr1.v]),h2=kspan([pr2.u,pr2.v]),Q=project(A,h1),P=project(A,h2),J=project(A,kspan([...h1,...h2]));
 let c=J.B.map((_,i)=>{let x=J.pi.flatMap((t,j)=>t===i?[j]:[]);return [Array.from(new Set(x.map(j=>Q.pi[j]))),Array.from(new Set(x.map(j=>P.pi[j])))];});return {Q,P,J,c};}
function mass(w,groups){return groups.map(q=>q.reduce((s,i)=>s+w[i],0)).join();}
function conditioned(A,groups,bb){const n=A.length,byR=new Map(),hits=new Map;for(let ph of poly(A)){let key=groups.map(q=>m3(q.reduce((s,i)=>s-ph.X[i],0))).join();if(!byR.has(key))byR.set(key,[]);byR.get(key).push(ph);}
let pre=0,phase=0,low=0;for(let v of bb)for(let {X,Z,w} of byR.get(v.map(m3).join())||[])phase+=Bwords(X,groups,v,b=>{pre++;if(!registry(X,b,LP))return;low++;let D=Dwords(A,b,Z);if(D.length)hits.set(b.join(),{b:b.slice(),D,w});},256/n);return {pre,phase,low,hits};}
const roles=[[0,0,0,0],[0,1,0,0],[1,0,0,0],[0,0,0,1],[0,1,1,0]],vals=Array.from({length:9},()=>[]);
for(let i=0;i<=4;i++)for(let j=i;j<=4;j++)vals[i+j].push(roles[i].map((x,a)=>x+roles[j][a]));
const tiles=new Map();function tile([a,b],[c,d],Quota){const id=[a,b,c,d].join()+':'+(Quota===LP?0:1);if(tiles.has(id))return tiles.get(id);
 const out=new Map();if(a+b===c+d)for(let x=0;x<=Math.min(a,c,8);x++){let v=[x,a-x,c-x,b-c+x];if(v.some(z=>z<0||z>8))continue;function t(i,z){if(i===4){out.set(z.join(),z);return;}for(let r of vals[v[i]]){let p=z.map((x,j)=>x+r[j]);if(Quota.some(q=>q.every((v,j)=>p[j]<=v)))t(i+1,p);}}t(0,[0,0,0,0]);}
 let rows=[...out.values()];tiles.set(id,rows);return rows;}
function glue(B,C,groups,Quota=LP){let rows=groups.map(([a,b])=>tile(a.map(i=>B[i]),b.map(i=>C[i]),Quota)).sort((a,b)=>a.length-b.length),memo=new Set;
function g(i,v){if(i===rows.length)return v.every(x=>!x);let id=i+"/"+v.join();if(memo.has(id))return false;for(let r of rows[i])if(v.every((x,j)=>x>=r[j])&&g(i+1,v.map((x,j)=>x-r[j])))return true;memo.add(id);return false;}
return Quota.some(v=>g(0,v));}
function past(A,Q,I){const g=I.proof.g, ig=g.map((_,i)=>g.indexOf(i));if(Q.B.map((_,i)=>Q.B[g[i]]).join()!==I.A.join()||g.some((v,i)=>g.some((z,j)=>(v^z^g[0])!==g[i^j])))throw Error("real catalogue producer trace");
function reflect(w,t){return w.map((_,i)=>w[ig[i]^t]);}
let bank=new Map;for(let {b,D} of I.bank){const BB=reflect(b,0),HH=D.map(d=>reflect(d,ig[0]));for(let d of HH)for(let i=0;i<16;i++)if(cv(Q.B,BB,i)+2*d[i]<16||cv(Q.B,d,i)+2*BB[i]<16||m3(cv(Q.B,BB,i)+2*d[i]-16)||m3(cv(Q.B,d,i)+2*BB[i]-16))throw Error("physical reciprocal map");
bank.set(BB.join(),{b:BB,D:HH});}
return bank;}
function audit(r,l,u){const A=aligned(r).A,{Q,P,J,c}=common(A,l.proof,u.proof),L=past(A,Q,l),f1=c.map(x=>x[0]),f2=c.map(x=>x[1]),ms=new Map;
for(let {b} of L.values()){let z=mass(b,f1);ms.set(z,z.split(",").map(Number));}
const R=u.bank?{hits:past(A,P,u)}:conditioned(P.B,f2,[...ms.values()]);
const mr=new Set([...R.hits.values()].map(x=>mass(x.b,f2))), M=[];
for(let v of L.values())for(let w of R.hits.values())if(mass(v.b,f1)===mass(w.b,f2))M.push([v,w]);
let low=0,high=0,coarseHigh=0,highPhysical=[],witnesses=[],coarseWitness=[],wrongPairs=0,cache=[new Set,new Set],flux=[];
for(let [v,w] of M){const A=new Set(v.D.map(d=>mass(d,f1))),B=new Set(w.D.map(d=>mass(d,f2)));let x=[...A].filter(r=>B.has(r)).length;coarseHigh+=x;for(const d0 of v.D)for(const d1 of w.D)if(mass(d0,f1)===mass(d1,f2))coarseWitness.push([v.b,w.b,d0,d1]);if(!glue(v.b,w.b,c))continue;low++;if(l.proof.g&&u.proof.g){let t=l.proof.g[0],s=u.proof.g[0],Z=new Set(v.D.map(d=>mass(d.map((_,i)=>d[i^t]),f1)));for(let d of w.D)if(Z.has(mass(d.map((_,i)=>d[i^s]),f2)))wrongPairs++;}cache[0].add(v.b.join());cache[1].add(w.b.join());high+=x;for(const d0 of v.D)for(const d1 of w.D)if(mass(d0,f1)===mass(d1,f2)){witnesses.push([v.b,w.b,d0,d1]);if(glue(d0,d1,c,HP))highPhysical.push([v.b,w.b,d0,d1]);}flux.push([v.b.join(),w.b.join(),v.D.length,w.D.length,x]);}
return {A,Q,P,J,c,left:L.size,right:R.hits.size,ml:ms.size,mr:mr.size,pairs:M.length,low,coarseHigh,high,highPhysical,witnesses,coarseWitness,wrongPairs,cache:cache.map(s=>s.size),flux,tail:{pre:R.pre,phase:R.phase,low:R.low,keys:[...R.hits.keys()].sort()}};}
function repair(o){
 let I=project(o.A,kspan([5,26])), gm=o.J.B.map((_,j)=>[...new Set(I.pi.filter((i,x)=>o.J.pi[x]===j))].sort((a,b)=>a-b));
 if(gm.some(g=>g.length!==2))throw Error("third quotient not genuine");
 const q0=o.c.map(x=>x[0]), par=new Map();
 // Intentionally use the entire coarse traffic, BEFORE optional fine B/D gluing.
 for(let [b,v,d,e] of o.coarseWitness){let x=mass(b,q0),y=mass(d,q0);if(!par.has(x))par.set(x,new Set());par.get(x).add(y);}
 let p=[...par].map(([k,v])=>[k,[...v].sort()]).sort();let a=nested(I.B,gm,p,true);
 return {K:[0,5,26,31],A:I.B,pi:I.pi,gm,parents:p,...a};
}
function complete(data){
 let memo=new Map();function supply(x){if(!x.A)return x;let k=x.A.join();if(!memo.has(k))memo.set(k,[...all16(x.A).out.values()]);return {...x,bank:memo.get(k)};}
 const rec={};for(let [i,x] of Object.entries(data)){let o=audit(x.record,supply(x.left),supply(x.right));
  rec[i]=o;if(i==="68")rec[i].repair=repair(o);}
 return rec;
}
if (typeof module !== 'undefined') module.exports={complete};

function runAll(input){
 let cacheA=new Map(),cacheN=new Map(),N={};
 for(let row of input.nested){const A=aligned(row.record),Q=project(A.A,kspan(row.kernel)),key=Q.B.join();
 let r=cacheA.get(key);if(!r){r=anchor(Q.B);cacheA.set(key,r);}let p=r.hits,steps=[];
 for(let [i,[a,b]] of row.steps.entries()){const R=project(A.A,kspan([a,b])),mp=[];for(let j=0;j<64;j++){let x=R.pi[j],y=Q.pi[j];if(mp[x]!==undefined&&mp[x]!==y)throw Error('not a physical child quotient');mp[x]=y;}
 const group=Q.B.map((_,j)=>mp.flatMap((y,x)=>y===j?[x]:[]));if(group.some(g=>g.length!==2))throw Error('not two distinct child cells');
 const ordered=i!==0&&!row.Bonly,k=JSON.stringify([R.B,group,p,ordered]);let o=cacheN.get(k);if(!o){o=nested(R.B,group,p,ordered);cacheN.set(k,o);}
 const {words,...stats}=o;
 steps.push({a,b,A:R.B,truePhi:R.pi,map:mp,...stats,coarseLow:words.length,words});
 p=row.Bonly?words.map(x=>x[0].split(',').map(Number)):words;}
 N[row.id]={A64:A,anchor:{A:Q.B,truePhi:Q.pi,pre:r.pre,low:r.low,positive:r.hits.length,byPhase:r.phase.map(([w,x])=>[w,x])},steps};
 }
 const X=complete(input.nonnested);let compact={};
 for(const [i,v] of Object.entries(X)){let {flux,coarseWitness,highPhysical,witnesses,...keep}=v;
 compact[i]={...keep,physicalWheels:flux.length,coarseWitnesses:coarseWitness.length,highPhysical:highPhysical.length,witness:witnesses[0]??null};}
 return {nested:N,nonnested:compact};
}
if(typeof module !== 'undefined'){ module.exports={runAll,complete}; if(require.main===module){const fs=require('node:fs');if(process.argv.length!==3)throw Error('usage: node GROUP-B-16-RELEASE.js GROUP-B-16-RELEASE-INPUTS.json');console.log(JSON.stringify(runAll(JSON.parse(fs.readFileSync(process.argv[2],'utf8')))));}}
