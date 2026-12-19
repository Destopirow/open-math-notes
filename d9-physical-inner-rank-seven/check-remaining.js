/* Self-contained finite verification for the specified rank-seven inner-carrier branch. */
{
const R=[0,1,2,4,8,16,32];
const m=Array.from({length:64},(_,i)=>R.reduce((a,j)=>a|(1n<<BigInt(i^j)),0n));
function pop(x){let z=0;while(x){z++;x&=x-1n}return z;}
let counts=[0,0,0,0,0,0],mins=[64,64,64,64,64,64];
function walk(k,i,s){counts[k]++;mins[k]=Math.min(mins[k],pop(s));if(k===5)return;for(let j=i;j<64;j++)walk(k+1,j+1,s^m[j]);}
walk(1,1,m[0]);
if(counts.join()!=="0,1,63,1953,39711,595665"||mins.join()!=="64,7,10,13,12,11")throw Error("inverse loads");console.log(JSON.stringify({counts,mins}));
}
{
const pc=x=>{let k=0;while(x){x&=x-1;k++}return k},range=n=>[...Array(n).keys()],chars=(n)=>range(n).map(i=>range(n).map(j=>1-2*(pc(i&j)%2)));
function* combos(m,k,i=0){if(!k){yield[];return}for(let j=i;j<=m-k;j++)for(let tail of combos(m,k-1,j+1))yield[j,...tail]}
function* weights(n,k){if(k===1){if(n>=0)yield[n];return}for(let j=0;j<=n;j++)for(let t of weights(n-j,k-1))yield[j,...t]}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}
const W16=chars(16),W8=chars(8);const tr=(a,C)=>C.map(w=>dot(a,w));
let cube={x:0,w:0,j:0,pair:0,ok:0};
let X16=[];for(let r=2;r<=4;r++){let S=[0,...range(r).map(i=>1<<i)],remaining=range(16).filter(x=>!S.includes(x)&&x<1<<r),need=5-S.length;for(let k=0;k<=need;k++)for(let t of combos(remaining.length,k)){let supp=S.concat(t.map(i=>remaining[i]));for(let w of weights(5-supp.length,supp.length)){X16.push(W16.map(c=>supp.reduce((s,x,i)=>s+(w[i]+1)*c[x],0)));}}}
let w16=[...combos(16,6)].map(s=>W16.map(c=>-s.reduce((x,k)=>x+c[k],0))); // nonzero chars only; trivial is unused
let j16=[...combos(19,4)].map(t=>W16.map(c=>t.reduce((s,x,j)=>s+c[x-j],0)));
cube.x=X16.length;cube.w=w16.length;cube.j=j16.length;
for(let x of X16)for(let w of w16){if(x.some((v,i)=>i&&Boolean(v%3)!==Boolean(w[i]%3)))continue;cube.pair++;for(let j of j16){let good=true;for(let i=1;i<16;i++){let q=3*j[i]-8*w[i];if(q%x[i]){good=false;break}let y=q/x[i];if(Math.abs(y)>12||y%2||(2*x[i]+w[i]*y)%3){good=false;break}}if(good)cube.ok++;}}
let four={comb:0,fit:0,ok:0}, C=tr([2,2,4,0,4,0,0,0],W8), J=tr([6,6,0,0,0,0,0,0],W8);
let B8=[...weights(4,8)].map(w=>tr(w,W8));
for(let u of weights(5,8)){let X=tr(u,W8);for(let B of B8){four.comb++;let y=X.map((x,i)=>(J[i]-4*C[i]-8*B[i]+(i?0:128))/x);if(y.some(x=>x%2||Math.abs(x)>12))continue;four.fit++;if(y.every((v,i)=>(8*X[i]+v*(B[i]+2*C[i])-(i?0:128))%3===0))four.ok++;}}
let periodic=[];
for(let [n,A] of [[4,[0,1,2]],[8,[0,1,2,3,4]],[8,[0,1,2,11,4]],[16,[0,1,2,4,8]]]){
 let F=chars(n),sign=(i)=>i<n?1:-1,fft=(i,j)=>F[i][j%n]*sign(j),a=range(n).map(i=>A.reduce((s,j)=>s+fft(i,j),0));
 for(let k of [2,4]){let bound=0,ok=0,N=0,bad=0;
 for(let mask of combos(2*n+k-1,k)){N++;let J=mask.map((j,i)=>j-i),r=range(n).map(i=>3*J.reduce((s,j)=>s+fft(i,j),0));if(r.every(x=>x===0)||r.some((x,i)=>x%a[i]))continue;let vals=range(n).map(i=>range(n).reduce((s,j)=>s+F[i][j]*r[j]/a[j],0));if(vals.some(x=>x%n||Math.abs(x)>n))continue;bound++;let Y=vals.flatMap((x,i)=>x?[i+(x<0?n:0)]:[]);
 if(range(2*n).every(x=>A.filter(j=>Y.includes(j^x)).length<=1+3*J.filter(z=>z===x).length)){ok++;if(Y.length!==4||new Set(J.map(j=>j%n)).size!==4)bad++;}}
 periodic.push([N,bound,ok,bad]);}
}
let hist={};for(let i=0;i<243;i++){let r=i,a=[1,2,4,8,15].map(()=>{let u=r%3;r=(r-u)/3;return u});let w=range(16).filter(j=>(2+[1,2,4,8,15].reduce((s,k,l)=>s+a[l]*W16[k][j],0))%3).length;hist[w]=(hist[w]??0)+1;}
if(JSON.stringify(cube)!==JSON.stringify({x:19,w:8008,j:3876,pair:1856,ok:0})||JSON.stringify(four)!==JSON.stringify({comb:261360,fit:48,ok:0})||JSON.stringify(periodic)!==JSON.stringify([[36,0,0,0],[330,2,2,0],[136,0,0,0],[3876,0,0,0],[136,32,0,0],[3876,280,24,0],[528,80,0,0],[52360,1360,0,0]])||JSON.stringify(hist)!==JSON.stringify({6:16,8:10,10:80,11:80,12:40,15:16,16:1}))throw Error("584 small carriers");console.log(JSON.stringify({cube,four,periodic,hist}));
}
{
const rr=[...Array(64).keys()];
function pc(x){let c=0;while(x){c++;x&=x-1n}return c}
function idx(x){let i=0;while(x>1n){i++;x>>=1n}return i;}
function span(B){let s=new Set([0]);for(let x of B)if(!s.has(x))for(let v of [...s])s.add(v^x);return s}
let out=[];
for(let z of [3,15,63]){let A=[0,1,2,4,8,16,32,z], M=rr.map(t=>A.reduce((s,j)=>s|1n<<BigInt(t^j),0n));let closed=[],seen=new Set;
function covering(U,s,d,B){if(seen.has(U))return;seen.add(U);
if(!s){closed.push({B:B.slice(),H:span(B)});return}
if(B.length===10)return;
let p=idx(s&-s);for(let a of A){let v=a^p,e=1n<<BigInt(v);if(U&e||M[v]&d)continue;B.push(v);covering(U|e,s^M[v],d|(s&M[v]),B);B.pop()}}
covering(1n,M[0],0n,[0]);let active=0,partner=0,stats={};for(let row of closed){let k=row.B.length+':'+row.H.size;stats[k]=(stats[k]??0)+1;}
for(let a=1;a<64;a++)for(let b=a+1;b<64;b++)for(let c=b+1;c<64;c++){if(pc(M[0]^M[a]^M[b]^M[c])!==8)continue;active++;let G=span([a,b,c]);for(let {H} of closed)if(H.size*G.size===64&&![...G].some(x=>x&&H.has(x)))partner++;}
out.push({z,states:seen.size,stats,active,partner});}
if(JSON.stringify(out.map(r=>[r.stats,r.active,r.partner]))!==JSON.stringify([[{"8:8":9},18,0],[{"8:8":15},15,0],[{"8:8":105},0,0]]))throw Error("584 carrier six");console.log(JSON.stringify(out));
}
