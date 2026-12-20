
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

function perms(n){let out=[];function go(q,u){if(q.length===n){out.push(q);return;}for(let i=0;i<n;i++)if(!(u>>i&1))go(q+i,u|1<<i);}go('',0);return out;}
const Ps=[[''],...Array.from({length:4},(_,i)=>perms(i+1))];
const ls=(t,q)=>{let H=Array(t.length+1).fill(0);for(let x of q){let p=0;for(let i=1;i<=t.length;i++){let z=H[i];H[i]=t[i-1]===x?p+1:Math.max(H[i-1],H[i]);p=z;}}return H[t.length];};
function profile(p){
 let A=Array.from({length:10},()=>new Map());
 A[0].set(String(F[p]),[F[p]]);
 function go(q,n){
  if(q.length){let H=Array(n+1).fill(0);for(let t of Ps[n])H[ls(t,q)]+=F[p]/F[n];
   let Q=H.filter(Boolean).sort((a,b)=>a-b);for(let m=q.length;m<=9;m++)A[m].set(Q.join('.'),Q);}
  if(q.length===9)return;
  for(let j=0;j<=n&&j<p;j++)go(q+j,Math.max(n,j+1));
 }
 go('',0);for(let m=1;m<=9;m++)A[m].set(String(F[p]),[F[p]]);
 return A.map(x=>[...x.values()]);
}
let P=[null];for(let p=1;p<=4;p++)P[p]=profile(p);
const Mem=new Map;
function value(k,n,b,p){let K=[k,n,b,p].join('/');if(Mem.has(K))return Mem.get(K);let z=dual([{n,z:Array.from({length:b},(_,d)=>[(b-d)*F[9-k],U(k,d,p)])}]).bound;Mem.set(K,z);return z;}
function maxT(k,b0,p0){
 let out={z:0};
 for(let a=1;a<=4;a++){
  let b=k-a;if(b<1||b>4)continue;let f=F[k]/F[a]/F[b],MM=new Map;
  for(let m1=1;m1<=9;m1++)if(!(p0>>m1&1)){
   let p1=p0|1<<m1,bb=b0-1;
   for(let U of P[a][m1]){
    let z=0,R=[];
    for(let n of U){let best=-1,w=null;
      for(let m2=1;m2<=9;m2++)if(!(p1>>m2&1)){
       let pp=p1|1<<m2,b1=bb-1;
       for(let V of P[b][m2]){let s=V.reduce((q,x)=>q+value(k,n*x*f,b1,pp),0);if(s>best){best=s;w=[m2,V];}}
      }
      z+=best;R.push(w);
    }
    if(z>out.z)out={z,a,b,m1,U,R};
   }
  }
 }
 return out;
}
const E=[];
for(let k=5;k<=8;k++){
 let A=[];
 for(let m0=1;m0<=9;m0++){let b=9-(m0===9?2:1),p=512|1<<m0;A.push([m0,maxT(k,b,p)]);}
 E.push({k,A,max:Math.max(...A.map(v=>v[1].z))});
}
console.log(JSON.stringify({profileCounts:P.slice(1).map(x=>x.map(y=>y.length)),E}));
