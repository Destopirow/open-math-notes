
'use strict';
const A=[0,2,4,6,9,12,16,20,25,30],Memo=new Map();
function u(d,p){const key=d+':'+p;if(Memo.has(key))return Memo.get(key);let z=1;for(let m=1;m<=9;m++){const c=1+(p>>m&1);if(c<=d) z=Math.max(z,A[m]*u(d-c,p|1<<m));}Memo.set(key,z);return z;}
const U=Array.from({length:9},(_,d)=>u(d,1<<9)),fac=[1];for(let j=1;j<=9;j++)fac[j]=fac[j-1]*j;
const M=Array.from({length:10},()=>new Map);
for(let S=0;S<1024;S++){let k=S.toString(2).replaceAll('0','').length;if(k===10||S>>k&1)continue;let r=k-(S>>1&1),w=fac[9-k];M[r].set(w,(M[r].get(w)??0)+fac[k]);}
const old=[3265920,2993760,2128320,1873560,1521504,882864,330764,66064,69826,0];
function cap(V) {
 const Q=new Map;Q.set('0/1',[0n,1n]);
 for(let w of V.keys())for(let d=0;d<9;d++){
   Q.set('z'+w+'.'+d,[BigInt(w*(9-d))*BigInt(U[d]),1n]);
   for(let e=d+1;e<9;e++)if(U[e]>U[d]){
     const n=BigInt(w*(e-d))*BigInt(U[d])*BigInt(U[e]),D=BigInt(U[e]-U[d]);Q.set(n+'/'+D,[n,D]);}
 }
 let B=null;
 for(let [n,D] of Q.values()){
   let N=n,den=D,p=[];
   for(let [w,M] of V){
      let a=0n,b=1n;
      for(let d=0;d<9;d++){let h=BigInt(U[d]),x=BigInt(w*(9-d))*D*h-n,y=D*h;if(x*b>a*y){a=x;b=y;}}
      p.push([w,a.toString(),b.toString()]);
      N=N*b+BigInt(M)*a*den;den*=b;
   }
   if(!B||N*B.den<B.N*den)B={N,den,p,n,D};
 }
 return B?{ub:Number(B.N/B.den),price:B.p,majorant:[B.n.toString(),B.D.toString()]}:{ub:0};
}
const caps=M.map(cap);
const delta=15442046-old.reduce((a,b)=>a+b,0),active=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){let v=caps[i].ub+caps[j].ub-old[i]-old[j];if(v>=delta)active.push([i,j,v]);}
const r8type=[40320,362880].map(n=>cap(new Map([[1,n]])).ub);
console.log(JSON.stringify({A,U,mass:M.map(x=>[...x]),caps,gaps:caps.map((x,r)=>x.ub-old[r]),r8type,nonR8:old.reduce((a,b)=>a+b,0)-old[8],whole:old.reduce((a,b)=>a+b,0),delta,active,all:M.reduce((a,b)=>a+[...b.values()].reduce((s,t)=>s+t,0),0)}));
