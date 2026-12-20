
'use strict';
const A=[0,2,4,6,9,12,16,20,25,30],Rc=[0,1,2,3,5,7,11,15,22,30],Q=[0,2,3,4,5,6,7,8,9,10],F=[1];for(let j=1;j<=9;j++)F.push(F[j-1]*j);
const OM=Object.create(null),UM=Object.create(null);
function width(k,m){
 let n=Math.min(k,m),g=Math.floor((n+2)*(n+2)/4);
 return Math.max(g,Math.min(k,m)+1,Rc[m]); // support-known Y constant, L generous including zero, R all profile count
}
function U(k,d,p){
 let key=[k,d,p].join('/');if(UM[key]!==undefined)return UM[key];let z=1;
 for(let m=1;m<=9;m++){let f=1+(p>>m&1);if(f<=d) z=Math.max(z,width(k,m)*U(k,d-f,p|1<<m));}
 return UM[key]=z;
}
function dual(V){let B=null,breaks=new Map([['zero',[0n,1n]]]);
 for(let {n,z:A} of V)for(let [x,u,p] of A) {
  breaks.set('z'+x+':'+u,[BigInt(x)*BigInt(u),1n]);
  for(let [y,v] of A){if(u===v)continue;let num=BigInt(x-y)*BigInt(u)*BigInt(v),den=BigInt(v-u);
   if(den<0n){den=-den;num=-num;}if(num>=0n)breaks.set(num+'/'+den,[num,den]);}
 }
 for(let [n,d] of breaks.values()){
  let N=n,D=d,prices=[];
  for(let {n:K,z:A} of V){let aa=0n,bb=1n;
   for(let [x,u] of A){let a=BigInt(x)*d*BigInt(u)-n,b=BigInt(u)*d;if(a*bb>aa*b){aa=a;bb=b;}}
   prices.push([aa.toString(),bb.toString()]);N=N*bb+BigInt(K)*aa*D;D*=bb;
  }
  if(!B||N*B.D<B.N*D)B={N,D,prices,z:[n.toString(),d.toString()]};
 }
 return {bound:Number(B.N/B.D),prices:B.prices,z:B.z};
}
function ord(k,b,p){
 const key=[k,b,p].join('/');if(OM[key]!==undefined)return OM[key];
 if(!b)return 0;
 let n=F[k],A=Array.from({length:b},(_,i)=>[(b-i)*F[9-k],U(k,i,p)]);
 return OM[key]=dual([{n,z:A}]).bound;
}

const D=[...Array(10).keys()],S=[];
for(let M=0;M<1024;M++){
 let k=D.filter(d=>M>>d&1).length,a=M>>1&1,r=k-a;
 if((r<5||r>7)||(M>>k&1)||k>9)continue;
 S.push({M,k,a,r});
}
const Perm=[['']];for(let b=1;b<=5;b++){let P=[];function go(q,u){if(q.length===b){P.push(q);return;}for(let i=0;i<b;i++)if(!(u>>i&1))go(q+i,u|1<<i);}go('',0);Perm.push(P);}
const LC=new Map;
function norm(q){let a=[];return [...q].map(x=>{if(!a.includes(x))a.push(x);return a.indexOf(x);}).join('');}
function hist(q,t){
 q=norm(q);if(LC.has(q))return LC.get(q);
 let H=Array(6).fill(0);
 for(let w of Perm[t]){let D=Array(t+1).fill(0);for(let x of q){let p=0;for(let j=1;j<=t;j++){let v=D[j];D[j]=x===w[j-1]?p+1:Math.max(D[j-1],D[j]);p=v;}}H[D[t]]++;}
 LC.set(q,H);return H;
}
function allq(t){
 let V=[],N=0,pass=Array(10).fill(0);
 function emit(q,b){
  if(q.length>=t&&b===t){
   N++;let K=Array.from({length:2},()=>Array(6).fill(-1)),H=[],valid=true;
   for(let M=0;M<1<<t;M++){let p=M.toString(2).replaceAll('0','').length,x=hist([...q].filter(x=>M>>x&1).join(''),p);H[M]=x;
    for(let i=0;i<x.length;i++)if(x[i]){if(K[p%2][i]>=0&&K[p%2][i]!==p){valid=false;break;}K[p%2][i]=p;}if(!valid)break;
   }
   if(valid){V.push({q,H});pass[q.length]++;}
  }
  if(q.length===9)return;
  for(let i=0;i<=b&&i<t;i++)emit(q+i,Math.max(b,i+1));
 }
 emit('',0);return {V,N,pass};
}
let C0=new Map;
function value(k,n,b,p){let K=[k,n,b,p].join('/');if(C0.has(K))return C0.get(K);
 let z=dual([{n,z:Array.from({length:b},(_,x)=>[(b-x)*F[9-k],U(k,x,p)])}]).bound;
 C0.set(K,z);return z;
}
const results=[];
for(let t of [2,3,4,5]){
 let {V,N,pass}=allq(t);if(!V.length){results.push({t,N,pass});continue;}
 for(let r of [5,6,7]){
  let B=D.filter(x=>x!==1&&x!==r&&x!==r+1).slice(0,t),phase={},prob={};
  for(let {M,k,a} of S.filter(x=>x.r===r)){
   let BL=B.reduce((u,d,j)=>u|(M>>d&1)<<j,0),b=BL.toString(2).replaceAll('0','').length,h=a+(M>>r&1),u=b+2*h;
   let q=phase[u]??=[];q.push({BL,b,h,k});
  }
  let m1=t+4,p0=512|1<<m1,b0=9-(m1===9?2:1),rows=[];
  for(let [us,v] of Object.entries(phase)){let u=Number(us),best={v:-1};
   let unique=v.every(w=>w.b===v[0].b&&w.h===v[0].h);
   if(unique)best={v:value(v[0].k,v.length*F[v[0].k],b0,p0),q:'skip'};
   for(let {q,H} of V){let m=q.length,p=p0|1<<m,bal=b0-1-(p0>>m&1),counts={};
    for(let {BL,b,k} of v)for(let [z,x] of H[BL].entries())if(x){let z0=k+'/'+z;counts[z0]=(counts[z0]??0)+x*F[k]/F[b];}
    let score=Object.entries(counts).reduce((a,[z,n])=>a+value(Number(z[0]),n,bal,p),0);
    if(score>best.v)best={v:score,q};
   }
   rows.push({u,unique,...best});
  }
  results.push({r,t,N,pass,rows,cap:rows.reduce((a,b)=>a+b.v,0)});
 }
}
console.log(JSON.stringify(results));
