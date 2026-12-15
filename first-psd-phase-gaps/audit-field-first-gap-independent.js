'use strict';
// Independent modular replay; exact finite-field checks are supplemental to the analytic proof.
const ck=(b,s)=>{if(!b)throw Error(s)};
const pset=[241,601,1201,1321,1561].filter(n=>{for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true;});
let tangent=0,gram=0,phases=0,squareKernel=0;
for(const p of pset){
  const m=x=>(x%p+p)%p, pow=(x,k)=>{let z=1;for(;k;k>>=1,x=m(x*x))if(k&1)z=m(z*x);return z};
  const inv=x=>{ck(m(x)!==0,'denominator');return pow(m(x),p-2)};
  const q=(x,y)=>m(x*inv(y));
  const rt=n=>{for(let i=0;i<p;i++)if(m(i*i)===m(n))return i;throw Error('nonsquare');};
  const sqrt2=rt(2),sqrt3=rt(3),sqrt5=rt(5),sqrt10=m(sqrt2*sqrt5),ii=rt(-1);
  const pmul=(A,B)=>{const C=Array(A.length+B.length-1).fill(0);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=m(C[i+j]+A[i]*B[j]);return C};
  // Work in s=y/y0: checks based on h y0 rather than the direct y quartic.
  // A,B as in the paper. P(y0*s)=2r(A+B w s²)(2s+(r/w)(1-w s²))-w s²(1-r s)^2.
  for(const [d,k,sp] of [[3,2,1],[4,sqrt3,sqrt3],[6,q(sqrt10,2),sqrt10]]) {
    const w=inv(d-1),r=q((k-1)*w,1+k*w),sig=m(sp-(d-2)),L0=q(1-sig,d),L1=m(L0+sig);
    const A=m(inv(2)-L0),B=m(inv(2)-L1);
    const P=pmul([m(2*r*A),0,m(2*r*B*w)],[q(r,w),2,m(-r)]);
    const kick=pmul([0,0,w],pmul([1,m(-r)],[1,m(-r)]));
    for(let i=0;i<5;i++)P[i]=m(P[i]-kick[i]);
    ck(m(P.reduce((x,y)=>x+y,0))===0,'root');
    ck(m(P.reduce((x,y,i)=>x+i*y,0))===0,'double root');
    const R=[P[0],m(P[1]+2*P[0]),P[4]];
    ck(pmul([1,p-2,1],R).every((x,i)=>x===P[i]),'scaled factor');
    const a=rt(q(d-2,2*(d-1)));
    for(let s=0;s<p;s++){
      const H=m(a+q(s*s-a*a,2*a)-q(m(s*s-a*a)**2,2*a*(1+a)**2));
      ck(m(H-s)===q(m(s-a)**2*(1-s)*(1+s+2*a),2*a*(1+a)**2),'quadratic majorant algebra');squareKernel++;
    }
    tangent++;
  }
  // Quaternion multiplication via 2×2 split matrix representation, with conjugate = adjugate.
  const Q=(a=0,b=0,c=0,d=0)=>[m(a+b*ii),m(c+d*ii),m(-c+d*ii),m(a-b*ii)];
  const add=(x,y)=>x.map((z,i)=>m(z+y[i])), adj=([a,b,c,d])=>[d,m(-b),m(-c),a];
  const mult=([a,b,c,d],[e,f,g,h])=>[m(a*e+b*g),m(a*f+b*h),m(c*e+d*g),m(c*f+d*h)];
  const sc=(a,x)=>x.map(v=>m(a*v)), eq=(a,b)=>a.every((x,j)=>x===b[j]);
  const inner=(x,y)=>x.reduce((A,v,i)=>add(A,mult(adj(v),y[i])),Q());
  ck(!eq(mult(Q(0,1),Q(0,0,1)),mult(Q(0,0,1),Q(0,1))),'quaternion test accidentally commutative');
  const sg=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],B=q(sqrt5,4);
  const v=[Q(1),...sg.map(([a,b,c])=>Q(-inv(4),a*B,b*B,c*B))];
  const U=[[Q(1),Q()],...v.map(x=>[Q(q(sqrt10,5)),sc(q(m(sqrt3*sqrt5),5),adj(x))])];
  const K=U.map(x=>U.map(y=>inner(x,y)));
  const N=U.length,Z=m(1+sqrt10),target=m(Z*Z);
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
    ck(eq(adj(K[i][j]),K[j][i]),'Hermitian');
    ck(eq(mult(K[i][j],adj(K[i][j])),Q(i===j?1:q(2,5))),'norm');
    ck(eq(K[i].reduce((a,x,k)=>add(a,mult(x,K[k][j])),Q()),sc(3,K[i][j])),'K^2=3K');
    gram++;
  }
  for(let j=0;j<N;j++){
    const z=K.map((row,i)=>i===j?Q(1):sc(q(5,sqrt10),row[j]));
    ck(z.every(x=>eq(mult(x,adj(x)),Q(1))),'Gram-aligned unit phases');
    const E=inner(z,K.map(row=>row.reduce((a,x,i)=>add(a,mult(x,z[i])),Q())));
    ck(eq(E,Q(target)),'all six Gram-aligned energies');phases++;
  }
}
console.log(JSON.stringify({primes:pset,exactScaledTangentChecks:tangent,squareKernelPolynomialChecks:squareKernel,
  splitQuaternionGramChecks:gram,splitQuaternionPhaseEnergies:phases,
  real:8/9,complex:(2+Math.sqrt(3))/4,quaternion:(11+2*Math.sqrt(10))/18}));
