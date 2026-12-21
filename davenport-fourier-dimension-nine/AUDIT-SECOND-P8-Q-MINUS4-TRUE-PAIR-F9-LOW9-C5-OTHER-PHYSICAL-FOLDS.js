
const I=n=>Array.from({length:n},(_,i)=>i),pop=w=>{let n=0;for(;w;w&=w-1)n++;return n},sum=a=>a.reduce((s,v)=>s+v,0),cv=(a,b,x)=>a.reduce((s,v,i)=>s+v*b[x^i],0);
function* comp(n,k){if(n<2){yield[k];return;}for(let z=0;z<=k;z++)for(let v of comp(n-1,k-z))yield[z,...v]}
function rk(S){let q=new Set([0]);for(let x of S)for(let y of [...q])q.add(x^y);return q.size}
function price(st,m,e){
 let Q=I(12).map(()=>I(5).fill(99)),mask=(1<<m)-1;
 let shifts=I(m).map(x=>st.reduce((s,v)=>s|1<<(x^v),0));
 // Recover actual input cardinality directly from each candidate output mask via C^2=1.
 let wt=new Uint8Array(1<<m),pm=new Uint8Array(1<<m);
 let inv=new Uint16Array(1<<m);
 for(let j=1;j<=mask;j++){let low=j&-j,k=j^low;inv[j]=inv[k]^shifts[Math.log2(low)];pm[j]=pm[k]+1;}
 for(let j=0;j<=mask;j++)wt[j]=pm[inv[j]];
 if(e<m){
 for(let T=0;T<=mask;T++){if(pm[T]>8)continue;let ok=true;for(let i=0;i<m;i++)if(((T>>i)^(T>>(i^e)))&1){ok=false;break;}if(!ok)continue;
 let t=pm[T]/2;for(let j=0;j<=mask;j++){let a=wt[j],v=pm[T^j];if(a>11)continue;for(let c=t;c<=4;c+=2)if(c<=m-t&&v<Q[a][c])Q[a][c]=v;}
 }
 }else{
 for(let T=0;T<=mask;T++)if(pm[T]<=4&&(T===0||(T&1))){
 let L=I(12).fill(99);for(let z=0;z<=mask;z++){let a=wt[z];if(a<=11&&pm[z^T]<L[a])L[a]=pm[z^T];}
 let t=pm[T];for(let a=0;a<12;a++)for(let x=0;x<=a;x++)for(let c=t;c<=4;c+=2)Q[a][c]=Math.min(Q[a][c],L[x]+L[a-x]);
 }
 }return Q;
}
let out=[];
for(let [n,e,sf] of [[16,4,0],[8,8,0],[8,1,1],[8,7,1],[4,16,1]]){
let m=128/n,ix=I(n),st=sf?[0,1,2,4,8]:[0,1,2,3,4],price0=price(st,sf?16:8,e);let F=[];
if(n===16){let axs=[0,1,2,4,8],ext=ix.filter(x=>!axs.includes(x)),tail=[[],...ext.map(x=>[x]),...ext.flatMap((x,j)=>ext.slice(j+1).map(y=>[x,y]))];
 for(let t of tail){let S=axs.concat(t);for(let p of comp(S.length,11-S.length)){let a=I(n).fill(0);S.forEach((v,i)=>a[v]=1+p[i]);if(a[0]%2&&sum(a.map(v=>Math.min(...price0[v])))<=9)F.push(a)}}
}else for(let a of comp(n,11))if(a[0]%2&&sum(a.map(v=>Math.min(...price0[v])))<=9&&rk(ix.filter(x=>a[x]))===n)F.push(a);
let cnt=[F.length,0,0,0,0,0,0,0,0];
for(let A of F){
 let H=ix.filter(x=>A[x]&1),J=A.map(v=>v>>1),P=ix.filter(x=>A[x]),B=ix.map(()=>0),C=B.slice(),cap=B.slice();
 let order=[...P,...ix.filter(x=>!A[x])].sort((a,b)=>A[b]-A[a]);
 function go(i,b,c){
  if(i===n){if(b||c)return;cnt[1]++;
   let L=ix.map(x=>H.reduce((s,j)=>s+cap[x^j],0)%2),R=(8-sum(L))/2;
   let u=ix.map(x=>cap[x]-cv(A,L,x));if(R<0||R%1||u.some(v=>v<0))return;cnt[2]++;
   function more(a,r){
    if(!r){cnt[3]++;const U=u.map(x=>x/2);
    if(ix.some(x=>{let v=cv(L,U,x)+2*cv(L,C,x)+10*U[x]+5*C[x]+2*A[x]-2*m;return v<0||v%3}))return;cnt[4]++;
    if(n!==4)throw Error('unexpected cross survivor');
    if(ix.some(x=>{let v=cv(L,L,x)+cv(U,U,x)+20*L[x]+4*cv(U,C,x)+cv(C,C,x)+cv(A,A,x)-8*(x===0)-4*m;return v<0||v%6}))return;cnt[5]++;
    if(ix.some(x=>{let v=2*cv(A,U,x)+cv(A,C,x)+4*L[x]+10*(x===0)-2*m;return v<0||v%3}))return;cnt[6]++;
    const j0=A.indexOf(1),jz=A.indexOf(0);
    if(j0<0||jz<0||A.filter(v=>v===5).length!==2)throw Error('profile');
    if(A.some((v,i)=>v===5&&C[i]%2)){if(A.some((v,i)=>v===5&&C[i]!==1))throw Error('odd role');return;}
    if(C[j0]||C[jz]||B[jz]>1||A.some((v,i)=>v===5&&B[i]))throw Error('macro fine');
    cnt[7]++;
    let t=B[jz]?jz:j0,GS=A.map(v=>v===1?5:v===5?1:0);
    for(let z of[-2,0,2]){
    let G=GS.map((v,x)=>v+(x===t?z:0));
    let W=(v,x)=>ix.reduce((s,i)=>s+(pop(i&x)&1?-1:1)*v[i],0);
    let S=ix.map(x=>3*W(G,x)/W(A,x));
    let Ls=ix.map(x=>(W(S,x)/n-5*(x===0))/2);
    if(Ls.every((v,x)=>Number.isInteger(v)&&Math.abs(v)<=L[x]&&(v-L[x])%2===0))cnt[8]++;
    }return;}
    for(let x=a;x<n;x++){if(P.some(t=>u[x^t]<2*A[t]))continue;for(let t of P)u[x^t]-=2*A[t];L[x]+=2;more(x,r-1);L[x]-=2;for(let t of P)u[x^t]+=2*A[t];}
   }more(0,R);return;}
  let x=order[i];for(let a=0;a<=c;a++){let v=m-(A[x]&1)-5*J[x]-a;for(let j=Math.max((price0[A[x]][a]-(A[x]&1))/2,Math.ceil(-v/3),0);j<=b;j++){B[x]=j;C[x]=a;cap[x]=v+3*j;go(i+1,b-j,c-a);}}
 }
 go(0,(9-H.length)/2,4);
}
out.push([e,cnt]);
}
if(out.some(([e,x])=>x[8]))throw Error('survivor'); console.log(JSON.stringify(out));
