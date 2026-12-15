'use strict';
// Exact independent incidence and fat-point linear algebra for two seven-line examples.
const ok=(p,m)=>{if(!p)throw Error(m);};
const gcd=(a,b)=>{for(a=a<0n?-a:a,b=b<0n?-b:b;b;)[a,b]=[b,a%b];return a;};
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const dp=(x,y)=>x.reduce((z,t,i)=>z+t*y[i],0n);
const ints=a=>a.map(z=>z.map(BigInt));
const L=ints([[1,0,0],[0,1,0],[0,0,1],[1,-1,0],[1,0,-1],[0,1,-1],[1,1,-1]]);
const Q=ints([[1,0,0],[0,1,0],[1,1,0],...[2,3,4,5].map(j=>[1,j,j*j])]);
function pts(L){
  const out=new Map();
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
    let v=cross(L[i],L[j]);let g=v.reduce(gcd,0n);
    ok(g!==0n,'duplicate line');
    if(v.find(t=>t!==0n)<0n)g=-g;
    v=v.map(t=>t/g);
    out.set(v.join(','),{v,T:L.map((a,k)=>dp(a,v)===0n?k:-1).filter(k=>k>=0)});
  }
  return [...out.values()];
}
const nf=pts(L),ex=pts(Q);
ok(nf.length===9&&nf.filter(x=>x.T.length===2).length===3,'non-Fano incidence size');
ok(ex.filter(x=>x.T.length>=3).map(x=>x.T.join('')).join(',')==='012','auxiliary example triples');
function choose(n,r,k=0,acc=[]){
  if(!r)return [acc];
  let out=[];for(let j=k;j<=n-r;j++)out.push(...choose(n,r-1,j+1,[...acc,j]));return out;
}
function rank(A,cols){
  A=A.map(x=>x.slice());
  let r=0;
  for(let i=0;i<cols;i++){
    let j=r;while(j<A.length&&A[j][i]===0n)j++;
    if(j===A.length)continue;
    [A[r],A[j]]=[A[j],A[r]];
    for(j=r+1;j<A.length;j++)if(A[j][i]!==0n){
      const row=A[j].map((t,k)=>A[r][i]*t-A[j][i]*A[r][k]);
      const g=row.reduce(gcd,0n);
      if(g)A[j]=row.map(t=>t/g);else A[j]=row;
    }
    r++;
  }
  return r;
}
const expo=k=>Array.from({length:k+1},(_,i)=>Array.from({length:k-i+1},(_,j)=>[i,j,k-i-j])).flat();
const fs=(n,r)=>r>n?0n:Array.from({length:r},(_,i)=>BigInt(n-i)).reduce((a,b)=>a*b,1n);
const evalder=(P,x,r)=>x.reduce((a,t,i)=>r[i]>t?0n:a*fs(t,r[i])*P[i]**BigInt(t-r[i]),1n);
function jetdim(V,k){
  const x=expo(k),A=[];
  for(const P of V)for(let i=0;i<k;i++)for(const r of expo(i))
    A.push(x.map(e=>evalder(P,e,r)));
  return x.length-rank(A,x.length);
}
const hist=[0,0,0,0],kap={},perline=[];
let jets=0;
function test(arr,f){
  const P=f.filter(({T})=>T.length===3&&T.reduce((a,i)=>a^arr[i],0)===0);
  const span=rank(P.map(o=>o.v),3);
  const need=d=>span===3?0:span===2?1:span===1?d+1:(d+2)*(d+1)/2;
  for(const k of [1,2,3,4]){ok(jetdim(P.map(o=>o.v),k)===need(k),'independent jet dimension');jets++;}
  return {z:P.length,span,T:P.map(o=>o.T.map(j=>j+1).join(''))};
}
for(let i=0;i<7;i++){
  const h=[0,0,0,0],others=L.map((_,j)=>j).filter(j=>j!==i);
  for(const J of choose(6,3)){
    const a=Array(7).fill(2);a[i]=3;for(const j of J)a[others[j]]=1;
    const {z,span}=test(a,nf);
    hist[z]++;h[z]++;kap[2-span]=(kap[2-span]||0)+1;
  }
  perline.push(h);
}
ok(hist.join(',')==='12,72,24,32','zero-count histogram');
ok(kap[2]===12&&kap[1]===72&&kap[0]===56&&!kap[-1],'Kodaira histogram');
const named=[[2,1,1,2,1,2,3],[1,2,1,1,2,2,3],[1,1,1,2,2,2,3]].map(a=>test(a,nf));
const extra=test([1,2,4,3,5,6,7],nf);
ok(extra.z===6&&extra.span===3,'test full span case');
const pair=[[1,2,3,1,1,2,2],[1,1,1,2,2,2,3]].map(a=>test(a,ex));
ok(pair[0].span===1&&pair[1].span===0,'auxiliary label examples');
console.log({incidences:nf.filter(o=>o.T.length===3).map(o=>o.T.map(j=>j+1).join('')).sort(),
 hist,kap,perline,named,extra,pair,jets});
