/* Exact independent eight-dimensional arithmetic lattice check; see WILD-CYCLIC-SUBFIELD-QUOTIENTS.md. Tame row fibres come from all cyclic quotients; wild block rows are explicit fixed-subfield generators. No dependencies. */
/* Small exact mixed p-group tests for conductor-tail descent and the norm lattice.
   Local elimination integer operations throughout (small bounded moduli). */
(() => {
  const pow=(p,e)=>p**e;
  const inv=(a,m)=>{
    let x=0,y=1,b=m;
    while(a){const q=Math.floor(b/a);[b,a]=[a,b-q*a];[x,y]=[y,x-q*y];}
    if(b!==1)throw Error("inverse");
    return (x%m+m)%m;
  };
  function localSmith(A,p,prec){
    let m=A.length,n=A[0].length,s=0,mod=pow(p,prec);
    const levels=[];
    for(let depth=0;depth<prec;depth++){
      const before=s;
      while(s<n&&s<m){
        let ii=-1,jj=-1;
        outer: for(let i=s;i<m;i++)for(let j=s;j<n;j++)if(A[i][j]%p){ii=i;jj=j;break outer;}
        if(ii<0)break;
        [A[s],A[ii]]=[A[ii],A[s]];
        if(jj!==s)for(let i=s;i<m;i++){const t=A[i][s];A[i][s]=A[i][jj];A[i][jj]=t;}
        const row=A[s], r=inv(row[s],mod);
        const norm=new Int32Array(n-s);
        for(let j=s+1;j<n;j++)norm[j-s]=row[j]*r%mod;
        for(let i=s+1;i<m;i++){
          const a=A[i], v=a[s];if(!v)continue;
          a[s]=0;
          for(let j=s+1;j<n;j++){
            const t=(a[j]-v*norm[j-s])%mod;
            a[j]= t<0?t+mod:t;
          }
        }
        s++;
      }
      levels.push(s-before);
      if(s===n||s===m)break;
      for(let i=s;i<m;i++)for(let j=s;j<n;j++){
        if(A[i][j]%p)throw Error("nondivisible");
        A[i][j]/=p;
      }
      mod/=p;
    }
    if(s!==n)throw Error("precision lost");
    return levels;
  }

  const vectors=(moduli)=>{
    const N=moduli.reduce((a,b)=>a*b,1);
    return Array.from({length:N},(_,i)=>moduli.map(q=>{const b=i%q;i=Math.floor(i/q);return b;}));
  };
  const enc=(x,q)=>{let r=0,m=1;for(let i=0;i<q.length;i++){r+=m*x[i];m*=q[i];}return r;};
  const gcd=(a,b)=>{while(b){[a,b]=[b,a%b];}return a;};
  const lcm=(a,b)=>a/gcd(a,b)*b;
  function incidence(q){
    const pts=vectors(q), Q=q.reduce(lcm,1), out=[];
    const chars=[];
    for(const b of pts){
      const o=b.reduce((m,x,i)=>lcm(m,q[i]/gcd(x,q[i])),1);
      const idx=enc(b,q);
      let least=true;
      for(let u=1;u<o;u++)if(gcd(u,o)===1&&enc(b.map((x,i)=>u*x%q[i]),q)<idx){least=false;break;}
      if(!least)continue;
      chars.push(o);
      const rows=Array.from({length:o},()=>new Int32Array(pts.length));
      for(let j=0;j<pts.length;j++){
        let e=0;for(let i=0;i<q.length;i++)e+=b[i]*pts[j][i]*(Q/q[i]);
        const t=(e/(Q/o))%o;
        if(!Number.isInteger(t))throw Error("bad conductor coordinate");
        rows[t][j]=1;
      }
      out.push(...rows);
    }
    return out;
  }

  // Degree-eight minimal example, independent construction from subgroup invariants.
  // Rows = additive generators; columns ordered (c,t) with c fastest.
  const tame=incidence([4,2]), wild=[
    Int32Array.from([1,0,0,0,0,0,0,0]),Int32Array.from([0,1,0,0,0,0,0,0]),
    Int32Array.from([0,0,1,1,0,0,0,0]),Int32Array.from([0,0,1,-1,0,0,0,0]),
    Int32Array.from([0,0,0,0,1,1,0,0]),Int32Array.from([0,0,0,0,1,-1,0,0]),
    Int32Array.from([0,0,0,0,0,0,1,1]),Int32Array.from([0,0,0,0,0,0,1,-1]),
  ];
  const mod=16, map=A=>A.map(r=>Int32Array.from(r,x=>(x+mod)%mod));
  const A=localSmith(map(tame),2,4),B=localSmith(map(wild),2,4);
  if(A.join(",")!=="6,1,1"||B.join(",")!=="5,3")throw Error("wrong basic profiles");
  return {tame:A,wild:B};
})()
