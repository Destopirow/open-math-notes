const mod=x=>(x%3+3)%3, parity=x=>{let t=0;while(x){t^=1;x&=x-1}return t}; const spanIs=(B,x)=>{const b={};for(let a of B){while(a){let j=31-Math.clz32(a);if(b[j])a^=b[j];else{b[j]=a;break}}}while(x){let j=31-Math.clz32(x);if(!b[j])return false;x^=b[j]}return true};
const vals=(basis,mask)=>basis.reduce((s,v,i)=>s^((mask>>i&1)?v:0),0);
function carrier(rec){
 let label=[],s=[],cp=[],k=0;
 for(let j=0;j<8;j++){let q=rec.p[j]+rec.n[j];for(let l=0;l<q;l++){label.push(j);s.push(1+(l>=rec.p[j]));cp.push(l===0?((1<<Math.max(0,q-1))-1)<<k:1<<(k+l-1));} k+=Math.max(0,q-1);}
 if(rec.p.every((v,j)=>(v+rec.n[j])%2===0))k--;
 cp=cp.map(x=>x&((1<<k)-1));
 let R=[1,2,4].map(u=>label.reduce((s,v,i)=>s|((Number(Boolean(u&v))<<i)),0));
 let F=[],Fq=[];for(let i=1;i<10;i++)if(!spanIs(R.concat(F),1+(1<<i))){F.push(1+(1<<i));Fq.push(cp[i]^cp[0]);}
 if(F.length!==6)throw Error("rank");
 let Q=Array.from({length:64},(_,z)=>vals(Fq,z)), U=[];
 for(let j=1;j<64;j++)if(Q[j]===0&&!spanIs(U,j))U.push(j);
 if(U.length!==6-k)throw Error("kernel dim");
 let fine=Array(64).fill(0);for(let i=0;i<10;i++){let z=Array.from({length:64},(_,j)=>j).find(j=>spanIs(R,vals(F,j)^(1^(1<<i))));z^=Q.indexOf(cp[0]);let e=Array.from({length:1<<U.length},(_,y)=>y).find(y=> vals(U,y)===(z^Q.indexOf(cp[i])));
 let physical=(cp[i]<<U.length)|e;if(e===undefined||fine[physical])throw Error("distinct/sites");fine[physical]=s[i];
 }return fine;
}

function signedPrice(A,p,n){const maxS=p*(p-1)/2+n*(n-1)/2,maxO=p*n;
let R=Array(64).fill(0);for(let i=0;i<64;i++)for(let j=i+1;j<64;j++)R[i^j]+=A[i]*A[j];let dp=Array(maxS+1).fill(0n);dp[0]=1n;const trunc=(1n<<BigInt(maxO+1))-1n;
for(let a of R.slice(1)){let next=Array(maxS+1).fill(0n);for(let s=0;s<=Math.floor((p+n)/2);s++)for(let o=0;o<=Math.min(n,Math.floor((p+n)/2)-s,maxO);o++)if(mod(s-o-a+1)===0)for(let t=s;t<=maxS;t++)next[t]|=(dp[t-s]<<BigInt(o))&trunc;dp=next;}return (dp[maxS]>>BigInt(maxO)&1n)!==0n;}

function fw(a){for(let d=1;d<a.length;d*=2)for(let i=0;i<a.length;i+=(2*d))for(let j=0;j<d;j++){let x=a[i+j],y=a[i+j+d];a[i+j]=x+y;a[i+j+d]=x-y;}return a}
function quotient(K){let p=Array(64).fill(-1),S=[];for(let i=0;i<64;i++)if(p[i]<0){let q=S.length;S.push(i);for(const k of K)p[i^k]=q;}if(p.some((v,i)=>p.some((w,j)=>p[i^j] !==(v^w))))throw Error("quotient map");return {p,S}}
function psum(A,p,n){let v=Array(n).fill(0);A.forEach((a,i)=>v[p[i]]+=a);return v}
function term(A,t,rich=true){const U=quotient([0,t]); if (U.S.some((a,i)=>U.S.some((b,j)=>(a^b)!==U.S[i^j]))) throw Error('nonlinear section');const Au=psum(A,U.p,32), at=fw(Au.slice());let W,rank=99,u;
for(let j=1;j<32;j++){const B=Array(16).fill(0);let bit=31-Math.clz32(j);for(let x=0;x<32;x++){let y=(x>>bit&1)?x^j:x;let idx=(y&((1<<bit)-1))|(y>>(bit+1)<<bit);B[idx]+=Au[x];}const a=fw(B);let h=a.slice(1).filter(x=>x%3).length;if(h<rank){rank=h;u=U.S[j];W=quotient([0,t,u,t^u]);}}
const aw=fw(psum(A,W.p,16)), slots=Array.from({length:16},()=>[]),active=[];aw.forEach((a,i)=>{if(i&&a%3)active.push(i)});
for(let i=0;i<32;i++)slots[W.p[U.S[i]]].push(i);
let pivot=U.p[u],odd=Array.from({length:32},(_,i)=>i).filter(i=>parity(i&pivot));
const oddGoal=fw(U.S.map(i=>A[i]-A[i^t])).map(x=>!!(x%3));
const counts=[0,0,0,0,0,0], uval=Array(32).fill(0), good=[], expectedT=Array(64).fill(0);
for(let i=0;i<64;i++)for(let j=i+1;j<64;j++)expectedT[i^j]+=A[i]*A[j];for(let i=1;i<64;i++)expectedT[i]=mod(expectedT[i]-1);
let keep=[];
function full(){counts[3]++; if(rich)good.push(uval.slice());let h=Array(32).fill(0), k=[];for(let i=1;i<32;i++)if(uval[i]===1)k.push(i);const max=2**k.length,off=U.S;
for(let m=0;m<max;m++){counts[4]++;for(let j=0;j<k.length;j++)h[k[j]]=m>>j&1?1:-1;let f=fw(h.slice());if(f.some((v,i)=>!!(v%3)!==oddGoal[i]))continue;
let x=[0,t],s=[-1,-1];for(let i=1;i<32;i++){if(uval[i]===1){x.push(h[i]===1?off[i]:off[i]^t);s.push(1);}if(uval[i]===2){x.push(off[i],off[i]^t);s.push(1,1)}}let R=Array(64).fill(0);for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++)R[x[i]^x[j]]+=s[i]*s[j];if(!R.slice(1).every((v,i)=>mod(v)===expectedT[i+1]))throw Error("inconsistent terminal");counts[5]++;keep.push({x,s});}
}
function split(j,k){if(j===16){counts[2]++;let a=fw(uval.map((v,i)=>i===0?1:v));if(odd.every(z=>!!(a[z]%3)===!!(at[z]%3)))full();return;}const [a,b]=slots[j];if(j===0){uval[0]=0;uval[b]=k[j];split(j+1,k);return;}for(let x=Math.max(0,k[j]-2);x<=Math.min(2,k[j]);x++){uval[a]=x;uval[b]=k[j]-x;split(j+1,k);}}
const k=Array(16);
function words(R){let list=R.map((v,i)=>Array.from({length:i===0?3:5},(_,j)=>j).filter(j=> mod(j+(i===0?1:0))===v));if(list.some(x=>!x.length))return;
const min=Array(17).fill(0),max=Array(17).fill(0);
for(let i=15;i>=0;i--){min[i]=min[i+1]+list[i][0];max[i]=max[i+1]+list[i][list[i].length-1];}
function dig(j,q){if(q<min[j]||q>max[j])return;if(j===16){counts[1]++;split(0,k);return;}for(const x of list[j]){k[j]=x;dig(j+1,q-x)}}dig(0,9);}
for(let m=0;m<2**active.length;m++){counts[0]++;let h=Array(16).fill(0);h[0]=1;active.forEach((u,j)=>h[u]=m>>j&1?1:-1);words(fw(h).map(mod));}
return {u,counts,good,keep};}


function lines(A){const occupied=A.map((v,i)=>v?i:-1).filter(i=>i>=0);const frame=[occupied.find(i=>A[i]===2)], B=[], C=[0];for(const i of occupied){if(!C.includes(i^frame[0])){frame.push(i);B.push(i^frame[0]);C.push(...C.map(x=>x^B[B.length-1]));}}if(frame.length!==7)throw Error("proper");
const perm=[];function go(F,D){if(F.length===7){const T=Array(64);C.forEach((x,i)=>T[x^frame[0]]=D[i]^F[0]);if(A.every((w,i)=>w===A[T[i]]))perm.push(T.map(x=>x^T[0]));return;}for(const x of occupied){if(A[x]!==A[frame[F.length]])continue;const v=x^F[0];if(D.includes(v))continue;go(F.concat(x),D.concat(D.map(y=>y^v)));}}
for(const p of occupied.filter(i=>A[i]===2))go([p],[0]);if(!perm.length)throw Error("no identity");let seen=new Set, O=[];for(let t=1;t<64;t++)if(!seen.has(t)){const o=[...new Set(perm.map(p=>p[t]))].sort((a,b)=>a-b);if(o.some(k=>seen.has(k)))throw Error("orbits");o.forEach(k=>seen.add(k));O.push(o);}if(seen.size!==63)throw Error("line cover");return {O,aut:perm.length};}

function census(){const rec=(N,k)=>!k?(N===0?[[]]:[]):Array.from({length:N+1},(_,i)=>i).flatMap(i=>rec(N-i,k-1).map(e=>[i,...e]));const wa=(a,b)=>{let t=a&b,p=0;while(t){p^=1;t&=t-1;}return p};const gl=[];
for(let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++)if(![a,b,a^b].includes(c))gl.push([0,a,b,a^b,c,a^c,b^c,a^b^c]);
const have=new Set, reps=[];for(let p of rec(8,8))for(let n of rec(2,8)){if(![1,2,3,4,5,6,7].every(u=>{let w=p.reduce((s,x,i)=>s+(x+n[i])*wa(u,i),0);return w>=4&&w%2===0}))continue;let key=p.join()+"/"+n.join();if(have.has(key))continue;reps.push({p,n});for(const perm of gl)have.add(perm.map(i=>p[i]).join()+"/"+perm.map(i=>n[i]).join());}return {have,reps,gl}}
function affineVerify(source,fine){let mask=[0,0,0],charge=[];for(let t=0;t<8;t++)for(let j=0;j<source.p[t]+source.n[t];j++){mask=mask.map((m,k)=>m|(((t>>k)&1)<<charge.length));charge.push(j<source.p[t]?1:2)}
if(charge.length!==10||mask.some(m=>m.toString(2).replace(/0/g,"").length%2))throw Error('relations');
const cand=charge.map(w=>fine.map((v,i)=>v===w?i:-1).filter(i=>i!==-1));let found=null;function rec(x,U){if(x.length===10){if(mask.every(m=>x.reduce((a,v,j)=>a^(m>>j&1?v:0),0)===0)){let s=new Set([0]);for(const v of x)s=new Set([...s,...[...s].map(u=>u^v^x[0])]);if(s.size===64)found=x;}return;}for(const i of cand[x.length])if(!found&&!(U&(1n<<BigInt(i))))rec(x.concat(i),U|(1n<<BigInt(i)));}rec([],0n);if(!found)throw Error('not aligned');return {mask,registered:found}}
const F=require(process.argv[2]||'./fixture.json');const input=F.source;const E=(x,y)=>{if(JSON.stringify(x)!==JSON.stringify(y))throw Error(JSON.stringify([x,y]));};
const C=census(),covered=new Set;for(const {p,n} of input)for(const M of C.gl) {const k=M.map(i=>p[i]).join()+"/"+M.map(i=>n[i]).join(); if(!C.have.has(k))throw Error('invalid relation');covered.add(k);}
E([input.length,C.reps.length,C.have.size,covered.size],[88,88,8182,8182]);
const A=input.map(s=>carrier(s));A.forEach((a,i)=>affineVerify(input[i],a));let ids;
for(const [p,n] of [[6,2],[0,5],[3,5],[9,2]]){const r=A.map((a,i)=>signedPrice(a,p,n)?i:null).filter(x=>x!==null);E(r,p===9?F.expected:[]);if(p===9)ids=r;}
let sum=[0,0,0,0,0,0,0],linesCount=0;
for(let i of ids){if(process.env.BRANCH&&+process.env.BRANCH!==i)continue;const {O,aut}=lines(A[i]);let r=O.map(o=>{let n=term(A[i],o[0],false).counts; if(n[5])throw Error("true low square");linesCount+=o.length;sum=[sum[0]+1,...sum.slice(1).map((v,k)=>v+n[k])];return [o,n];});console.log(JSON.stringify({i,aut,out:r}));}
if(!process.env.BRANCH){E(sum,[801,533376,29773,4926737,9436,3041720,0]);E(linesCount,2961);}
console.log(JSON.stringify({sum,linesCount}));