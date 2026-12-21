// Standalone alternate finite census; no author source imported.
function build(){
const U=Array.from({length:16},(_,i)=>i), basal=[0,1,2,4,8], extras=U.filter(x=>!basal.includes(x)), masks={},pats=[];
let pop=x=>x.toString(2).replaceAll('0','').length;
function ht(H){let images=[],canon=65536,own=H.reduce((s,x)=>s|(1<<x),0);
for(let origin of H){
let dirs=H.map(x=>x^origin).filter(Boolean);
function trans(d,g){if(d===4){let I=Array(16);g.forEach((v,k)=>I[v^origin]=k);let a=H.reduce((s,x)=>s|1<<I[x],0);if(a<canon)canon=a;if(a===own)images.push(I);return;}for(let v of dirs)if(!g.includes(v))trans(d+1,g.concat(g.map(x=>x^v)));}
trans(0,[0]);
}return [canon,images];}
function one(H){let [key,auto]=ht(H);if(masks[key])return;masks[key]=true;
let W=H.slice().sort((x,y)=>x-y),perm=auto.map(T=>W.map(x=>W.indexOf(T[x])));
let a=[],p=[];
function fill(i,h,d,e){if(h>11||e>15||h+2*d>11)return;
if(i===W.length){if(h+2*d!==11||h<3||h>11)return;for(let u of perm){for(let j=0;j<W.length;j++){let v=5*a[u[j]]+p[u[j]]-5*a[j]-p[j];if(v<0)return;if(v>0)break;}} let A=U.map(()=>0),H=A.slice();W.forEach((x,j)=>{A[x]=a[j];H[x]=p[j]});pats.push({A,H,e,h});return;}
for(let k=0;k<=4;k++)for(let j=0;j+k<=4;j++)if(k+j>0){p[i]=k;a[i]=k+2*j;fill(i+1,h+k,d+j,e+(k%2?4-k:k));}}
fill(0,0,0,0);}
function go(i,H){one(H);if(H.length<8)for(let j=i;j<extras.length;j++)go(j+1,[...H,extras[j]]);}go(0,basal);return pats;}
function terminal(P){
const I=Array.from({length:16},(_,i)=>i), mod=x=>(x%3+3)%3, W=I.map(u=>I.map(x=>(u&x).toString(2).replaceAll('0','').length%2?-1:1)),cv=(a,b)=>I.map(x=>a.reduce((s,v,y)=>s+v*b[x^y],0));
let stats={};for(let {A,H,e,h} of P){
let Z=stats[h]??=[0,0,0,0,0,0];Z[0]++;for(let d of I){let B=I.map(x=>(x?0:3)+(x===d?2:0)),bb=cv(B,B), ab=cv(A,B);
let supp=I.slice(1).filter(u=>mod(A.reduce((s,v,x)=>s+v*W[u][x],0))),budget=(15-e)/2, aa=cv(A,A), cap=I.map(x=>8+(3*(H[x]%2?4-H[x]:H[x])-ab[x])/2);
if(cap.some(x=>x%1))throw Error("cap");
function emit(V){let L=V.map((x,j)=>mod(B[j]-x)),n=9-L.reduce((a,b)=>a+b,0);if(n<0||n%3||L.some((v,x)=>v+B[x]>8)) return;
function add(i,n){if(!n){let R0=cv(A,L).map((v,x)=>cap[x]-v), J=R0.map(v=>Math.max(0,Math.ceil(-v/3))), rem=budget-J.reduce((a,b)=>a+b,0);if(rem<0)return;Z[1]++;
let r=R0.map((v,x)=>v+3*J[x]);function lift(i,n){if(!n){if(cv(A,r).some((v,x)=>{let b=v+4*L[x]+2*B[x]-16;return b<0||mod(b);}))return;Z[2]++;if(r.reduce((a,b)=>a+b,0)!==24)throw Error('mass');
let lr=cv(L,r),br=cv(B,r),ll=cv(L,L),rr=cv(r,r),lb=cv(L,B),c0=I.map(x=>2*lr[x]+br[x]+2*A[x]-16),s0=I.map(x=>ll[x]+4*lb[x]+bb[x]+aa[x]+rr[x]-(x?0:33)-32);
if([...c0,...s0].some(v=>v<0||mod(v)))return;Z[3]++;
let U=I.map(()=>0),tot=I.map(x=>Math.floor(r[x]/2)), suffix=I.map(x=>tot.slice(x).reduce((a,b)=>a+b,0));function finish(j,n){if(!n){let a=cv(L,U),b=cv(U,U);if(a.some((v,x)=>3*v>c0[x])||b.some((v,x)=>3*v>s0[x]))return;Z[4]++;if(b.some((v,x)=>(s0[x]-3*v)%6))return;Z[5]++;throw Error(JSON.stringify({A,L,r,U}));}if(j===16||suffix[j]<n)return;for(let v=0;v<=Math.min(tot[j],n);v++){U[j]=v;finish(j+1,n-v);}U[j]=0;}
finish(0,10);return;}for(let j=i;j<16;j++){r[j]+=3;lift(j,n-1);r[j]-=3;}}
lift(0,rem);return;}for(let j=i;j<16;j++)if(L[j]+3+B[j]<=8){L[j]+=3;add(j,n-1);L[j]-=3;}}
add(0,n/3);}
function sg(i,V){if(i===supp.length){emit(V);return;}let w=W[supp[i]];sg(i+1,V.map((v,x)=>v+w[x]));sg(i+1,V.map((v,x)=>v-w[x]));}
sg(0,I.map(()=>2));}
}return stats;}
console.log(JSON.stringify(terminal(build())));