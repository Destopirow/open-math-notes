// Standalone alternate finite census; no author source or filesystem dependencies.
function h3(){
let I=Array.from({length:16},(_,i)=>i),A=I.map(x=>!x?3:[1,2,4,8].includes(x)?2:0), cv=(a,b)=>I.map(x=>I.reduce((s,j)=>s+a[j]*b[x^j],0)),mod=x=>(x%3+3)%3,par=x=>x.toString(2).replaceAll('0','').length&1,chi=I.map(x=>I.map(y=>par(x&y)?-1:1)),S=I.slice(1).filter(u=>mod(A.reduce((s,v,x)=>s+v*chi[u][x],0))),out={};
function comp(n,ks,cap){let r=[];function go(i,n,a){let x=ks[i];if(i===ks.length){if(!n)r.push(a.slice());return;}for(let v=0;v<=Math.min(n,cap?.[x]??n);v++){a[x]=v;go(i+1,n-v,a);}a[x]=0;}go(0,n,I.map(()=>0));return r;}
for(let c of [1,3,5,7,9]){let p=(23-c)/2,L0=p%2?3:4,stats=[0,0],qty=(c-1)/2;
for(let t of [0,...I.slice(1)]){let lm=(p-L0-(t?4:0))/2;if(lm<0)continue;let ks=I.slice(1).filter(x=>x!==t);
let W=comp(lm,ks).map(w=>{let L=w.map((v,x)=>2*v+(!x?L0:t===x?4:0));return [L,I.map(u=>mod(L.reduce((s,v,x)=>s+v*chi[u][x],0)))];});for(let z of comp(qty,ks)){let B=z.map((v,x)=>2*v+(x?0:1)),Bsp=I.map(u=>mod(B.reduce((a,v,x)=>a+v*chi[u][x],0)));
for(let [L,Lsp] of W){if(I.some(x=>L[x]+B[x]>8)||I.slice(1).some(u=>!!mod(Bsp[u]-Lsp[u])!==S.includes(u)))continue;stats[0]++;
let D=cv(A,L),AB=cv(A,B),F=I.map(x=>8+((x?0:9)-AB[x])/2),J=I.map(x=>Math.max(!x?1:x===t?4:0,Math.ceil((D[x]-F[x])/3)));
if(J.reduce((a,b)=>a+b,0)<=6)stats[1]++;
}}
}
out[c]=stats;}
return out;}
function h5(){
const Cmp=(m,n,p=[])=>n===1?[[...p,m]]:Array.from({length:m+1},(_,x)=>Cmp(m-x,n-1,[...p,x])).flat();
const mod=x=>(x%3+3)%3,par=x=>x.toString(2).replaceAll('0','').length&1;
let out={};for(let r of [3,4]){
let N=1<<(6-r),I=Array.from({length:N},(_,i)=>i),F=1<<r,cv=(a,b)=>I.map(x=>I.reduce((s,j)=>s+a[j]*b[x^j],0)),C=I.map(u=>I.map(x=>par(u&x)?-1:1)),mul=(a,b)=>a.map((v,x)=>v+b[x]);
let As=r===3?[I.map(x=>x===0?5:[1,2,4].includes(x)?2:0)]:Cmp(3,N).filter(a=>a.slice(1).filter(Boolean).length>=2).map(a=>a.map((v,x)=>2*v+(x?0:5)));
let rows=[], cnt={};
for(let c of [1,3,5,7,9]){let p=(23-c)/2,Utot=19-p, stat=cnt[c]=[0,0,0,0,0];for(let A of As){
let Z=I.slice(1).filter(u=>mod(A.reduce((s,v,x)=>s+v*C[u][x],0))),AA=cv(A,A),spect=[];
function go(k,arr){if(k===Z.length){spect.push(arr.map(x=>mod(x*mod(N))));return;}for(let e of [-1,1])go(k+1,arr.map((v,x)=>v+e*C[Z[k]][x]));}
go(0,I.map(()=>c-p));
for(let d of Cmp((c-1)/2,N)){let B=d.map((v,x)=>2*v+(x?0:1)),BB=cv(B,B),cap=cv(A,B).map((v,x)=>2*F+((x?0:15)-v)/2);
for(let S of spect){let L=S.map((v,x)=>mod(B[x]-v)),m=L.reduce((a,b)=>a+b,0);if(m>p||(p-m)%3||L.some((v,x)=>v+B[x]>2*F))continue;
function fill(i,left){if(!left){
let base=cv(A,L).map((v,x)=>cap[x]-v),J=base.map(v=>Math.max(0,Math.ceil(-v/3))), jleft=5-J.reduce((a,b)=>a+b,0);if(jleft<0)return;stat[0]++;
for(let ext of Cmp(jleft,N)){let js=mul(J,ext),R=base.map((v,x)=>v+3*js[x]);stat[1]++;if(R.reduce((a,b)=>a+b,0)!==24)throw Error('R');if(R.filter(v=>v%2).length>9-c)continue;
if(cv(A,R).some((v,x)=>{let q=v+4*L[x]+2*B[x]-4*F;return q<0||mod(q);}))continue;stat[2]++;
let LR=cv(L,R),BR=cv(B,R),LL=cv(L,L),LB=cv(L,B),RR=cv(R,R),K=LR.map((v,x)=>2*v+BR[x]+2*A[x]-4*F),S0=LL.map((v,x)=>v+4*LB[x]+BB[x]+AA[x]+RR[x]-(x?0:33)-8*F);
if([...K,...S0].some(v=>v<0||mod(v)))continue;stat[3]++;
let U=I.map(()=>0);function uc(i,left){if(i===N){if(left)return;let LU=cv(L,U),UU=cv(U,U);if(K.some((v,x)=>v<3*LU[x])||S0.some((v,x)=>v<3*UU[x]||(v-3*UU[x])%6))return;stat[4]++;rows.push({c,A,B,L:L.slice(),U:U.slice(),J:js});return;}
for(let k=0;k<=Math.min(left,R[i]>>1);k++){U[i]=k;uc(i+1,left-k);}}uc(0,Utot);
}
return;}
for(let x=i;x<N;x++)if(L[x]+3+B[x]<=2*F){L[x]+=3;fill(x,left-1);L[x]-=3;}}
fill(0,(p-m)/3);
}}}}
out[r]={cnt,rows};}
return out;}
function hsigned(D){
let out={};for(let r of [3,4]){let n=1<<r,I=Array.from({length:n},(_,i)=>i),H=r===3?[0,1,2,3,4]:[0,1,2,4,8],bd=x=>x.toString(2).replaceAll('0','').length&1,chi=I.map(u=>I.map(x=>bd(x&u)?-1:1)),mod=x=>(x%3+3)%3,sg=x=>(mod(x)===2?-1:mod(x));
let v=[];for(let g of r===3?[1,-1]:[1]){let f=I.map(x=>H.includes(x)?(x===3?g:1):0),mask=I.filter(u=>!mod(f.reduce((s,v,x)=>s+v*chi[u][x],0))),pairs=[[],[]],prod=(p,x)=>f.reduce((s,v,j)=>s+v*p[x^j],0);function L(i,q){if(i===mask.length){let k=q.map(sg),p=k.map(x=>sg(-x)), l=p.filter(Boolean).length,j=I.reduce((s,x)=>s+Math.abs(prod(p,x)),0)/3;pairs[1].push({p:p.slice(),l,j});p[0]=sg(1-k[0]);if(p[0]===1)return;
let u=p.map((v,x)=>2*v+(x?0:1)),gg=I.map(x=>prod(u,x)/3);if(gg.some(x=>x%1))throw Error('wrong');
pairs[0].push({p,l:p.filter(Boolean).length,j:(gg.reduce((a,b)=>a+Math.abs(b),0)-5)/2});return;}
for(let k of [-1,0,1])L(i+1,q.map((x,j)=>x+k*chi[mask[i]][j]));}L(0,I.map(()=>0));v.push({g,pairs});}
let good=[];for(let R of D[r].rows)for(let {g,pairs} of v){let feas=R.L.map((l,x)=>pairs[+(x!==0)].filter(a=>a.l<=l&&!((l-a.l)%2)&&(l+a.l)/2<=n&&a.j<=R.J[x]));if(feas.some(a=>!a.length))continue;
good.push({R,g,profiles:feas[0].length,exactSupport:feas[0].every(a=>a.l===R.L[0]),meets:feas[0].every(a=>I.every(t=>H.some(x=>a.p[x^t]!==0)))});}
out[r]=good;}return out;}
const a=h3(),b=h5(),d=hsigned(b); console.log(JSON.stringify({h3:a,h5:Object.fromEntries(Object.entries(b).map(([k,v])=>[k,v.cnt])),h5PhysicalCandidates:d}));