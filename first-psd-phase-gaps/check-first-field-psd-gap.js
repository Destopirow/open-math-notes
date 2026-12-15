/* Exact multiquadratic replay for the three-field tangent and quaternionic simplex. */
console.log(JSON.stringify((() => {
  const B=[2n,3n,5n];
  function gcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a;}
  const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}if(!b)throw Error("zero denominator");const g=gcd(a,b);return[a/g,b/g];};
  const add=([a,b],[c,d])=>R(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>R(a*c,b*d);
  const F=(a=0,b=1,m=0)=>Array.from({length:8},(_,j)=>j===m?R(a,b):R(0)),
    A=(a,b)=>a.map((v,i)=>add(v,b[i])),N=a=>a.map(neg),S=(a,b)=>A(a,N(b)),
    E=(a,b)=>a.every(([u,v],i)=>u===b[i][0]&&v===b[i][1]);
  function M(a,b){
    let out=F();
    for(let i=0;i<8;i++)if(a[i][0])for(let j=0;j<8;j++)if(b[j][0]){
      let m=1n;for(let k=0;k<3;k++)if((i&j)&(1<<k))m*=B[k];
      const p=i^j;out[p]=add(out[p],mul(R(m),mul(a[i],b[j])));
    }
    return out;
  }
  const sq=a=>M(a,a),one=F(1),zero=F();
  function pmul(P,Q){
    const R=Array.from({length:P.length+Q.length-1},()=>zero);
    P.forEach((v,i)=>Q.forEach((u,j)=>{R[i+j]=A(R[i+j],M(v,u));}));return R;
  }
  const fields=[
    {m:3,y:F(1,2,1),k:F(2),h:F(1,4,1),s:F(1)},
    {m:4,y:F(1,3,2),k:F(1,1,2),h:S(F(2),F(1,1,2)),s:F(1,1,2)},
    {m:6,y:F(1,5,4),k:F(1,2,5),h:S(F(2,3,1),F(1,3,4)),s:F(1,1,5)},
  ];
  for(const {m,y,k,h,s} of fields){
    if(!E(M(h,A(one,M(k,sq(y)))),M(S(k,one),y)))throw Error("angle difference");
    const sigma=S(s,F(m-2));
    const lhs=M(F(2),M(sigma,M(sq(y),sq(S(sq(k),one)))));
    const rhs=M(M(k,S(k,one)),M(S(M(k,sq(y)),one),A(one,sq(y))));
    if(!E(lhs,rhs))throw Error("tangent derivative");
    const l0=M(F(1,m),S(one,sigma)), l1=A(l0,sigma),u=S(F(1,2),l0),v=S(F(1,2),l1);
    const p=pmul([M(F(2),M(h,u)),zero,M(F(2),M(h,v))],[h,F(2),N(h)]);
    [one,M(F(-2),h),sq(h)].forEach((value,i)=>p[i+2]=S(p[i+2],value));
    const q0=p[0], q1=A(p[1],M(M(F(2*(m-1)),y),q0)), q2=M(p[4],sq(y));
    const q=pmul([one,M(F(-2*(m-1)),y),F(m-1)],[q0,q1,q2]);
    if(p.some((v,i)=>!E(v,q[i])))throw Error("exact tangent factor");
    const g=M(F(2,m*m),sq(A(one,s)));
    const expect=m===3?F(8,9):m===4?A(F(1,2),F(1,4,2)):A(F(11,18),F(1,9,5));
    if(!E(g,expect))throw Error("constant");
  }
  const Q=(a,b=zero,c=zero,d=zero)=>[a,b,c,d], qc=([a,b,c,d])=>[a,N(b),N(c),N(d)],
    qa=(a,b)=>a.map((x,i)=>A(x,b[i])), qe=(a,b)=>a.every((x,i)=>E(x,b[i]));
  function qm([a,b,c,d],[e,f,g,h]){
    return [
      S(S(S(M(a,e),M(b,f)),M(c,g)),M(d,h)),
      S(A(A(M(a,f),M(b,e)),M(c,h)),M(d,g)),
      A(S(A(M(a,g),M(c,e)),M(b,h)),M(d,f)),
      S(A(A(M(a,h),M(d,e)),M(b,g)),M(c,f))];
  }
  const low=[Q(F(1)),...[ [1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1] ].map(([a,b,c])=>Q(F(-1,4),F(a,4,4),F(b,4,4),F(c,4,4)))];
  const K=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>
    i===0&&j===0?Q(one):i*j===0?Q(F(1,5,5)):
      qa(Q(F(2,5)),qm(Q(F(3,5)),qm(low[i-1],qc(low[j-1]))))));
  let ones=Q(zero);
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    if(!qe(qm(K[i][j],qc(K[i][j])),Q(F(i===j?1:2,i===j?1:5))))throw Error("simplex overlap");
    let sum=Q(zero);for(let l=0;l<6;l++)sum=qa(sum,qm(K[i][l],K[l][j]));
    if(!qe(sum,qm(Q(F(3)),K[i][j])))throw Error("simplex projector");
    ones=qa(ones,K[i][j]);
  }
  if(!qe(ones,Q(A(F(11),F(2,1,5)))))throw Error("phase sharp witness");
  return {tangentFields:fields.map(x=>x.m),exactQuaternionMatrix:{entries:36,K2:"3K",squareOverlap:"2/5",allOnesEnergy:"11+2sqrt(10)",phaseSdpRatio:"(11+2sqrt(10))/18"}};
})()));
