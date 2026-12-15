/* Independent audit replay: finite two tests, kernel counts, one typed compiler.
   No promises of a general polynomial-bit implementation in this regression. */
"use strict";
const ok=(b,m)=>{if(!b)throw Error(m)};
const range=n=>Array.from({length:n},(_,i)=>i);
const mod=(a,m)=>(a%m+m)%m, gcd=(a,b)=>b?gcd(b,a%b):a;
const hamm=(x,y)=>x.reduce((s,v,i)=>s+(v!==y[i]),0);
function tuples(d,fun){const x=[];function go(i){if(i==d.length){fun(x);return}for(let a=0;a<d[i];a++){x[i]=a;go(i+1)}}go(0)}
const obs=(x,E)=>E.map(([u,v,m])=>mod(x[v]-x[u],m));
const bin=x=>(x&1)^((x>>1)&1);
function prism(){
  const E=[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]];
  const literal=x=>E.map(([u,v])=>{
     const A=u+7*mod(x[u]-u,2),B=v+7*mod(x[v]-v,2);
     const deck=range(14).map(t=>Number((A+t)%14==B));ok(deck.filter(Boolean).length==1,"singleton deck");
     const j=deck.findIndex(Boolean);ok(j%7==mod(v-u,7),"selector displacement");return j%2;
  });
  const C=[],dial=Array(6).fill(2);
  tuples(dial,x=>{if(!x[0])C.push(literal(x));});
  let d=99;for(let i=0;i<32;i++)for(let j=i+1;j<32;j++)d=Math.min(d,hamm(C[i],C[j]));
  let probes=0;
  tuples(dial,x=>{const w=literal(x);
    for(let i=-1;i<9;i++){
      const y=w.map((a,j)=>a^Number(j==i)),R=C.filter(z=>hamm(z,y)<=1);
      ok(R.length==1&&hamm(R[0],w)==0,"C14 list not singleton");probes++;
    }
  });
  const old=literal([0,0,0,0,0,0]),next=literal([1,0,0,0,0,0]),y=old.slice();
  const diff=next.map((_,i)=>i).filter(i=>old[i]!=next[i]);
  for(let i of diff.slice(0,2))y[i]=next[i];
  ok(d==3&&hamm(y,old)==2&&hamm(y,next)==1,"C14 two errors");
  return {d,probes};
}
function calibration(){
  const d=[12,12,12,12,18,18],E=[];
  for(let u=0;u<6;u++)for(let v=u+1;v<6;v++)E.push([u,v,gcd(d[u],d[v])]);
  E.push([4,5,18],[4,5,18]);
  const z=[1,4,8,11,7,16];
  const truth=z.map((a,i)=>mod(a-z[4],d[i]));
  if(truth[0]>=6)for(let i=0;i<6;i++)truth[i]=mod(truth[i]+18,d[i]);
  const y=obs(truth,E),min=[99,99,99],two=[],shell=Array.from({length:3},()=>Array(4).fill(0));
  let classes=0;
  // x_4=0 uses 18 of 36 common shifts. Residual shift 18 forces x_0<6.
  tuples([6,12,12,12,1,18],x=>{
    classes++;
    const w=obs(x,E),v=hamm(w.slice(0,15),y.slice(0,15));
    const D=[v,v+Number(w[15]!=y[15]),v+Number(w[15]!=y[15])+Number(w[16]!=y[16])];
    D.forEach((v,i)=>{if(hamm(x,truth))min[i]=Math.min(min[i],v);if(v<=3)shell[i][v]++});
    if(D[2]<=2)two.push(w);
  });
  ok(String(min)=="1,2,3"&&two.length==1,"calibration separations");
  let singleCorruptions=0;
  const alt=truth.slice();alt[5]=mod(alt[5]+6,18);
  ok(hamm(obs(alt,E).slice(0,15),y.slice(0,15))==1,"calibration ambiguity support");
  for(let i=0;i<17;i++)for(let a=0;a<E[i][2];a++)if(a!=y[i]){
    const z=y.slice();z[i]=a;
    const good=two.filter(w=>hamm(w,z)<=1);
    ok(good.length==1&&hamm(good[0],y)==0,"calibration radius-one failure");
    singleCorruptions++;
  }
  return {classes,min,shell,singleCorruptions};
}
function kernel(){
  const tests=[
    {d:[6,36,36],B:[6],E:[[0,1,6],[1,2,36],[0,2,6]]},
    {d:[10,30,15],B:[2,3,5],E:[[0,1,10],[1,2,15],[0,2,5]]},
    {d:[2,2,2],B:[2],E:[[0,1,2]]},
    {d:[2,3,5],B:[2,3,5],E:[]}
  ];
  const out=[];
  for(const {d,B,E} of tests)for(let mask=0;mask<1<<E.length;mask++){
    const F=E.filter((_,i)=>mask>>i&1),C=d.reduce((x,y)=>x*y/gcd(x,y),1);
    let direct=0,estimate=1;
    tuples(d,x=>{if(obs(x,F).every(z=>z==0))direct++});
    for(const b of B)for(let q=b;d.some(m=>m%q==0);q*=b){
      const U=new Set(range(d.length).filter(i=>d[i]%q==0));
      let cc=0;
      while(U.size){let t=U.values().next().value;U.delete(t);
        const Q=[t];cc++;
        for(let i=0;i<Q.length;i++)for(const [u,v,m] of F)if(m%q==0){
          const j=u==Q[i]?v:v==Q[i]?u:-1;
          if(U.has(j)){U.delete(j);Q.push(j)}
        }
      }
      estimate*=b**(cc-1);
    }
    ok(direct==estimate*C,"digit kernel count");
    out.push(estimate);
  }
  return out;
}
function typed(){
  // Strong equality scaffold for two input wires P and Q, their XOR, and
  // separately emitted repeated/zero rows. Types 1,2,3 evaluate a,b,c.
  const a=1,b=2,c=3,L=6,R=9,W=L+1;
  const strong=[[0,1,b],[0,2,b],[0,3,a],[2,3,c],[1,4,a],[3,4,b],
    [0,5,b],[4,5,c]];
  const sources=[1,2,5,1,2,-1],weak=[];
  for(let i=0;i<L;i++){const j=6+i;strong.push([0,j,b]);if(sources[i]<0)strong.push([0,j,a]);else strong.push([sources[i],j,c]);weak.push([0,j,a])}
  const E=[],n=12*2*R;
  for(let j=0;j<12;j++)for(let x=0;x<2*R;x++)for(let y=x+1;y<2*R;y++)
    E.push([j*2*R+x,j*2*R+y,(x<R)!=(y<R)&&x%R!=y%R?a:b,false]);
  const slots=new Map();
  function add(E0,k,w){
    for(let [i,j,t] of E0){if(i>j)[i,j]=[j,i];let g=i+','+j,z=slots.get(g)||0;
      for(let h=0;h<k;h++,z++)E.push([i*2*R+Math.floor(z/(2*R)),j*2*R+z%(2*R),t,w]);
      slots.set(g,z);
    }
  }
  add(strong,W,false);add(weak,1,true);
  ok(new Set(E.map(([u,v])=>u+','+v)).size==E.length,"simple graph");
  const lin=([u,v,t])=>((BigInt(t)<<BigInt(2*u))^(BigInt(t)<<BigInt(2*v)));
  function rnk(A){const P=new Map();for(let x of A)while(x){
    const j=x&-x;if(P.has(j))x^=P.get(j);else{P.set(j,x);break}
  }return P.size}
  const rs=rnk(E.filter(e=>!e[3]).map(lin)),r=rnk(E.map(lin));
  ok(rs==2*n-4&&r==2*n-2,"strong/full observation rank");
  const local=E.filter(e=>e[1]<2*R);let cuts=[0,99,99];
  for(let h=1;h<(1<<(2*R))-1;h+=2)for(let t=1;t<=2;t++){
    let s=0;for(const [u,v,a] of local)if(t==a&&((h>>u^h>>v)&1))s++;
    cuts[t]=Math.min(cuts[t],s);
  }
  ok(cuts[1]==R-1&&cuts[2]>=R-1,"internal cluster cuts");
  const enumerator=Array(L+1).fill(0);
  for(let p=0;p<2;p++)for(let q=0;q<2;q++){
    const X=[0,p,q,q<<1,p|(q<<1),p^q,p,q,p^q,p,q,0];
    const y=E.filter(([u,v,t])=>bin(t&(X[Math.floor(u/(2*R))]^X[Math.floor(v/(2*R))])));
    ok(y.every(z=>z[3])&&y.length==p+q+(p^q)+p+q,"low-support codeword");
    enumerator[y.length]++;
  }
  ok(String(enumerator)=="1,0,0,2,1,0,0","enumerator");
  return {n,edges:E.length,strongRank:rs,fullRank:r,cuts:cuts.slice(1),enumerator};
}
console.log(JSON.stringify({prism:prism(),calibration:calibration(),kernelSizes:kernel(),typed:typed()}));