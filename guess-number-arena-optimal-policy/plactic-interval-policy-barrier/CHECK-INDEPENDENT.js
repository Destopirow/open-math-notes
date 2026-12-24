// Independent combinatorial LR (lattice skew fillings), literal native replay via increasing subsequences.
const n=9,fac=[1];for(let i=1;i<=n;i++)fac[i]=i*fac[i-1];
function partitions(k,min=1){if(!k)return [[]];let a=[];for(let p=min;p<=k;p++)for(let t of partitions(k-p,p))a.push([...t,p]);return a}
const parts=Array.from({length:10},(_,i)=>partitions(i));const sk=p=>p.join(','),sz=p=>p.reduce((a,b)=>a+b,0);
function addP(P,x){let t=x;for(let j=0;;j++){if(j===P.length){P.push([t]);return}let row=P[j],i=0;while(i<row.length&&row[i]<t)i++;if(i===row.length){row.push(t);return}let tmp=row[i];row[i]=t;t=tmp}}
function insert(w){let P=[];for(let x of w)addP(P,x);return P}
const tk=P=>P.map(r=>r.join('')).join('/'),sh=P=>P.map(r=>r.length);
const fMemo=new Map([["",1]]);function dim(p){let key=sk(p);if(fMemo.has(key))return fMemo.get(key);let s=0;for(let j=0;j<p.length;j++)if(j===p.length-1||p[j]>p[j+1]){let q=p.slice();q[j]--;if(!q[j])q.splice(j,1);s+=dim(q)}fMemo.set(key,s);return s}
const tMemo=new Map([["",[[]]]]);function tabs(p){let key=sk(p);if(tMemo.has(key))return tMemo.get(key);let A=[],k=sz(p);for(let j=0;j<p.length;j++)if(j===p.length-1||p[j]>p[j+1]){let q=p.slice();q[j]--;if(!q[j])q.splice(j,1);for(let T of tabs(q)){let U=T.map(r=>r.slice());if(!U[j])U.push([]);U[j].push(k-1);A.push(U)}}tMemo.set(key,A);return A}
const lm=new Map;function LR(l,mu,nu){const id=[sk(l),sk(mu),sk(nu)].join('|');if(lm.has(id))return lm.get(id);let count=0;if(mu.length<=l.length&&mu.every((x,i)=>x<=l[i])&&sz(mu)+sz(nu)===sz(l)){
let cells=[];for(let i=0;i<l.length;i++)for(let j=l[i]-1;j>=(mu[i]||0);j--)cells.push([i,j]);let a=l.map(x=>Array(x).fill(-1)),used=nu.map(()=>0);
function go(t){if(t===cells.length){count++;return}let[i,j]=cells[t];for(let k=0;k<nu.length;k++){if(used[k]===nu[k]||k&&used[k]===used[k-1])continue;let right=a[i][j+1],above=a[i-1]?.[j];if(right!==undefined&&right>=0&&k>right||above!==undefined&&above>=0&&k<=above)continue;a[i][j]=k;used[k]++;go(t+1);used[k]--;a[i][j]=-1}}go(0)}lm.set(id,count);return count}
// Independently enumerate exact fixed-child pairs from standard tableaux and compare each LR.
let lrChecks=0,skewRows=0;for(let k=0;k<=9;k++)for(let l of parts[k])for(let m=0;m<=k;m++){
let counts=new Map;for(let P of tabs(l)){let A=P.map(r=>r.filter(x=>x<m)).filter(r=>r.length),B=insert(P.slice().reverse().flat().filter(x=>x>=m).map(x=>x-m));let key=tk(A)+';'+tk(B);counts.set(key,(counts.get(key)||0)+1);skewRows++}
for(let mu of parts[m])for(let nu of parts[k-m]){let c=LR(l,mu,nu);for(let A of tabs(mu))for(let B of tabs(nu)){if((counts.get(tk(A)+';'+tk(B))||0)!==c)throw Error('LR mismatch');lrChecks++}}
}
// Actual fixture: hierarchy [0..4] & [5..9]; [0..2], [3..4], singleton 5 & [6..9].
const qs=[[0,4,1],[5,9,1],[0,2,-1],[6,9,-1],[0,4,-1]],ym=[0,2,0,1,0,1,0,1,1,0];
function LIS(a,sg){let v=[];for(let x of a){x*=sg;let i=0;while(i<v.length&&v[i]<x)i++;v[i]=x}return v.length}
function labels(w){let a=qs.map(([lo,hi,sg])=>LIS(w.filter(x=>x>=lo&&x<=hi),sg));a.push(w.reduce((s,x)=>s+ym[x],0));return a}
let whole=0,worlds=0,out=[];for(let k=0;k<=9;k++){let raw=fac[9-k],literal=new Map,classes=new Map;let w=[];function go(mask){if(w.length===k){worlds++;let L=labels(w).join(','),P=insert(w),key=tk(P),old=classes.get(key);if(old){if(old.L!==L)throw Error('not neutral');old.n++}else classes.set(key,{n:1,L,f:dim(sh(P))});literal.set(L,(literal.get(L)||0)+1);return}for(let x=0;x<=n;x++)if(x!==k&&!(mask>>x&1)){w.push(x);go(mask|(1<<x));w.pop()}}go(0);
let cap=0;for(let z of classes.values()){if(z.n!==z.f)throw Error('class size');cap+=raw*Math.max(0,11-z.n)}whole+=cap;
// Build exact posterior compiler with coefficients by all 6 fixture labels, not general all labels claim.
function build(lo,hi){if(lo===hi){let m=new Map;let z=[0,0,0,0,0,0];m.set(':'+z.join(','),{p:[],z,v:1});if(lo!==k){let t=z.slice();t[5]=ym[lo];m.set('1:'+t.join(','),{p:[1],z:t,v:1})}return m}
let mid=lo===0&&hi===9?4:lo===0&&hi===4?2:lo===5&&hi===9?5:Math.floor((lo+hi)/2),A=build(lo,mid),B=build(mid+1,hi),M=new Map;
for(let a of A.values())for(let b of B.values()){let k2=sz(a.p)+sz(b.p);if(k2>k)continue;for(let p of parts[k2]){let c=LR(p,a.p,b.p);if(!c)continue;let z=a.z.map((v,i)=>v+b.z[i]);for(let i=0;i<qs.length;i++)if(qs[i][0]===lo&&qs[i][1]===hi)z[i]=qs[i][2]===1?(p[0]||0):p.length;let key=sk(p)+':'+z.join(','),old=M.get(key);if(old)old.v+=c*a.v*b.v;else M.set(key,{p,z,v:c*a.v*b.v})}}
return M}
let compiled=new Map;for(let a of build(0,9).values())if(sz(a.p)===k){let key=a.z.join(',');compiled.set(key,(compiled.get(key)||0)+a.v*dim(a.p))}if(compiled.size!==literal.size||[...literal].some(([key,val])=>compiled.get(key)!==val))throw Error('posterior '+k);
out.push({k,words:[...literal.values()].reduce((a,b)=>a+b,0),classes:classes.size,labels:literal.size,raw:raw*[...literal.values()].reduce((a,b)=>a+b,0),cap})
}
let profiles=[];for(let k=0;k<=9;k++){let M=new Map,T=parts[k].flatMap(p=>tabs(p)),pCap=0;for(let P of T){let w=P.slice().reverse().flat(),key=[];for(let a=0;a<k;a++)for(let b=a;b<k;b++){let v=w.filter(x=>x>=a&&x<=b);key.push(LIS(v,1),LIS(v,-1))}let f=dim(sh(P));pCap+=Math.max(0,11-f);let id=key.join(',');M.set(id,(M.get(id)||0)+f)}let cap=[...M.values()].reduce((s,x)=>s+Math.max(0,11-x),0);profiles.push({k,tableaux:T.length,profiles:M.size,cap,pCap})}
console.log(JSON.stringify({lrChecks,skewRows,worlds,whole,rows:out,profiles,LRcache:lm.size},null,2));