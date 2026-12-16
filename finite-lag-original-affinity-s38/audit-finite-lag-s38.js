"use strict";
const ok=(x,why)=>{if(!x)throw Error(why);};
const zero=n=>Array.from({length:n},()=>Array(n).fill(0n));
const eye=n=>zero(n).map((u,i)=>u.map((_,j)=>i===j?1n:0n));
const mul=(A,B)=>A.map((a,i)=>B[0].map((_,j)=>a.reduce((s,v,k)=>s+v*B[k][j],0n)));
const sum=(A,B)=>A.map((a,i)=>a.map((x,j)=>x+B[i][j]));
const sub=(A,B)=>A.map((a,i)=>a.map((x,j)=>x-B[i][j]));
const smul=(c,A)=>A.map(a=>a.map(x=>c*x));
const meq=(A,B)=>A.every((a,i)=>a.every((x,j)=>x===B[i][j]));
const bil=(a,M,b,w)=>a.reduce((s,x,i)=>s+w[i]*x*M[i].reduce((t,h,j)=>t+h*b[j],0n),0n);
const ar=(a,M,b)=>a.map((_,i)=>M[i].reduce((s,h,j)=>s+h*b[j],0n));
function adj(L,w){
  return L.map((a,i)=>a.map((_,j)=>{
    let z=w[j]*L[j][i];ok(z%w[i]===0n,"integral adjoint");
    return z/w[i];
  }));
}
function choose(n,k){
  let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);
  return r;
}
function replay(L,w,a,b,label){
  const n=L.length, lim=10, La=adj(L,w), I=eye(n);
  ok(L.every(row=>row.reduce((x,y)=>x+y,0n)===0n),"row law");
  ok(La.every(row=>row.reduce((x,y)=>x+y,0n)===0n),"stationarity");
  const p=[I],q=[I];
  for(let i=1;i<=lim;i++){p.push(mul(p[i-1],L));q.push(mul(q[i-1],La));}
  for(let j=0;j<=lim;j++){
    let dob=zero(n);
    for(let u=0;u<j;u++)dob=sum(dob,mul(mul(q[u],sub(L,La)),p[j-1-u]));
    ok(meq(dob,sub(p[j],q[j])),"Duhamel coefficient orientation");
    let qform=zero(n), dose=zero(n);
    for(let u=0;u<=j;u++){
      const cm=choose(j,u);
      qform=sum(qform,smul(cm,mul(q[u],p[j-u])));
      if(j>0&&u>0&&u<j)dose=sum(dose,smul(cm,mul(q[u],p[j-u])));
    }
    const E=sub(j===0?I:zero(n),qform);
    const D=j===0?zero(n):smul(-1n,p[j]);
    ok(2n*bil(a,D,a,w)===bil(a,E,a,w)+bil(a,dose,a,w),"2D loss identity");
    ok(bil(a,dob,b,w)===bil(a,p[j],b,w)-bil(b,p[j],a,w),"correlation ordering");
  }
  console.log(JSON.stringify({label,n,nonnormal:!meq(mul(L,La),mul(La,L)),orders:lim+1}));
}
const L=[[-24n,12n,12n],[2n,-10n,8n],[5n,2n,-7n]], w=[1n,2n,4n];
replay(L,w,[2n,-3n,5n],[-2n,4n,1n],"nonuniform nonnormal");
replay(L.map(row=>row.concat(0n)).concat([[0n,0n,0n,0n]]),w.concat(3n),
       [2n,-3n,5n,9n],[-2n,4n,1n,-6n],"reducible mix with isolated class");
replay([[-1n,1n,0n],[0n,-1n,1n],[1n,0n,-1n]],[1n,1n,1n],
  [1n,-1n,0n],[1n,1n,-2n],"one-way ring");
const R=[[-3n,2n,1n],[1n,-3n,2n],[2n,1n,-3n]],u=[2n,-1n,-1n],v=[0n,1n,-1n];
ok(ar(u,R,u).every((x,i)=>2n*x===-9n*u[i]-3n*v[i]),"cosine block");
ok(ar(v,R,v).every((x,i)=>2n*x===u[i]-9n*v[i]),"sine block");
console.log("33 exact Taylor orders, 99 Duhamel/denominator/sign checks, and 6 real ring mode entries");
