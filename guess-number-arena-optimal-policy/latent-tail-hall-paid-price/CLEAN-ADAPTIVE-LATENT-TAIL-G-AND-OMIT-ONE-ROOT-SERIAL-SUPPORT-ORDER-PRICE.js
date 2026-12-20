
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
const J=Array.from({length:10},()=>new Map);
for(let s=0;s<1024;s++){let k=s.toString(2).replaceAll('0','').length;if(k===10||s>>k&1)continue;let r=k-(s>>1&1);J[r].set(k,(J[r].get(k)??0)+1);}
let P=Array.from({length:10},()=>new Map);P[9].set(512,1);
for(let b=9;b>1;b--)for(let [p,v] of P[b])for(let m=1;m<=9;m++){let c=1+(p>>m&1),bb=b-c;if(bb<=0)continue;let pp=p|1<<m;P[bb].set(pp,Math.max(P[bb].get(pp)??0,Q[m]*v));}
function pareto(k){
 const M=new Map;
 for(let b=1;b<=9;b++)for(let [p,u] of P[b]){let x=ord(k,b,p);M.set(u,Math.max(M.get(u)??0,x));}
 return [...M].sort((a,b)=>a[0]-b[0]).reverse().reduce((L,[u,x])=>{if(!L.length||x>L.at(-1)[0])L.push([x,u]);return L;},[]);
}
const caps=[],Ps=Object.fromEntries([5,6,7,8,9].map(k=>[k,pareto(k)]));
for(let r=5;r<=8;r++)caps.push([r,dual([...J[r]].map(([k,n])=>({n,z:Ps[k]}))),[...J[r]]]);
console.log(JSON.stringify({caps,points:Object.fromEntries(Object.entries(Ps).map(([k,v])=>[k,v.length])),states:P.map(p=>p.size),ordstates:Object.keys(OM).length}));

let Z=[];for(let m=1;m<=9;m++){let b=8-Number(m===9),p=512|1<<m;Z.push([m,ord(8,b,p),ord(9,b,p)]);}console.log(JSON.stringify(Z));
