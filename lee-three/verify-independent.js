'use strict';
// Independent integer determinant + exact finite-difference interpolation.
// Coefficients are indexed by ascending powers.
function det(M){
  const n=M.length;let s=1n,last=1n;
  for(let i=0;i<n-1;i++){
     if(!M[i][i]){
       let k=i+1;while(k<n&&!M[k][i])k++;
       if(k===n)return 0n;
       [M[i],M[k]]=[M[k],M[i]];s=-s;
     }
     const p=M[i][i];
     for(let r=i+1;r<n;r++){
       const v=M[r][i];
       for(let j=i+1;j<n;j++){ const num=p*M[r][j]-v*M[i][j]; if(num%last)throw Error('non-exact Bareiss division'); M[r][j]=num/last; }
       M[r][i]=0n;
     }
     last=p;
  }
  return s*M[n-1][n-1];
}
function resultant(A,B){
  const d=A.length-1,e=B.length-1,N=d+e;
  const m=Array.from({length:N},()=>Array(N).fill(0n));
  for(let i=0;i<e;i++)for(let j=0;j<=d;j++)m[i][i+j]=A[d-j];
  for(let i=0;i<d;i++)for(let j=0;j<=e;j++)m[e+i][i+j]=B[e-j];
  return det(m);
}
function trim(a){while(a.length>1&&!a.at(-1))a.pop();return a;}
function interpolate(y){
  y=y.slice();
  const N=y.length;const C=Array(N).fill(0n);
  let fac=1n;for(let k=1;k<N;k++)fac*=BigInt(k);
  let scale=fac,b=[1n];
  for(let k=0;k<N;k++){
    for(let i=0;i<b.length;i++)C[i]+=y[0]*scale*b[i];
    for(let j=0;j<y.length-1;j++)y[j]=y[j+1]-y[j];
    y.pop();
    const next=Array(b.length+1).fill(0n);
    for(let i=0;i<b.length;i++){next[i]-=BigInt(k)*b[i];next[i+1]+=b[i];}
    b=next;scale/=BigInt(k+1);
  }
  return trim(C.map(v=>{if(v%fac)throw Error("noninteger");return v/fac;}));
}
function signs(C){
  let v=null,o=[];
  C.forEach((c,i)=>{const w=c>0n?1:c<0n?-1:0;if(v!==w){o.push([i,w]);v=w;}});
  return o;
}
function binom(n,k){
  if(k<0||k>n)return 0n;
  let v=1n;
  for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);
  return v;
}
function evalAt(C,n,d){
  let y=C.at(-1),scale=d;
  for(let i=C.length-2;i>=0;i--){y=n*y+scale*C[i];scale*=d;}
  return y;
}
const assert=(a,m)=>{if(!a)throw Error(m)};
const asStr=JSON.stringify;
function bracket(P,str,integerShift=0){
  const d=10n**BigInt(str.split('.')[1].length), n=BigInt(str.replace(".",""))-BigInt(integerShift)*d;
  assert(evalAt(P,n-1n,d)*evalAt(P,n+1n,d)<0n,"bracket "+str);
}
function case43(){
  // Take 46 evaluation points: a conservative degree bound is 3*11+2*6=45 via Sylvester.
  // P: t(1+t²+t³)*(w+1)^3 − w*(1+t+t²)^3, deg_t≤6.
  // Q: (1+t²+t³)^3*w(w−1) − t(1+t³)(1+t²+t³−t), deg_t≤9.
  const y=[];
  for(let t=0n;t<=45n;t++){
    const D=1n+t*t+t**3n,F=t*D,S=(1n+t+t*t)**3n;
    y.push(resultant([F,3n*F-S,3n*F,F],[-t*(1n+t**3n)*(D-t),-(D**3n),D**3n]));
  }
  const C=interpolate(y),d=C.length-1;
  assert(d===37,"degree 4/3");
  const T=Array.from({length:d+1},(_,j)=>C.reduce((a,c,i)=>a+c*2n**BigInt(i)*3n**BigInt(d-i)*binom(d-i,j-i),0n));
  assert(asStr(signs(T))==="[[0,0],[1,-1],[15,1]]","signs 4/3");
  bracket(C,"0.23125896846062756306");
  return {d,signs:signs(T)};
}
function zw(v){
    const L=v*v+v+1n, pts=[];
    // Inner degree in z ≤4*5+3*4=32 via the Sylvester rows.
    for(let z=0n;z<=32n;z++){
        const t=1n+L*z,A=z*z*(v+1n)**4n,B=(1n+z)**3n*(v+2n)**2n*t;
        const d=-((1n-z)**2n)*(1n+z)*v*v*z*z;
        pts.push(resultant([d,t,-2n*t,t],[A,4n*A-B,6n*A,4n*A,A]));
    }
    return interpolate(pts);
}
function case32(){
    // x=v−2; this is a shift, so the degree bound still holds.
    // Inner coefficients have v-degree ≤4*2+3*4=20.
    // P has degree_v ≤4 and z-degree 3, so outer degree ≤32*4+3*20=188.
    const ints=[];for(let v=2n;v<=190n;v++)ints.push([v,zw(v)]);
    const E=Math.max(...ints.map(([,b])=>b.length));
    const pts=ints.map(([v,q])=>{
        const P=[1n,1n-2n*v,1n-v-v**3n,(v*v+v+1n)**2n];
        const B=q.slice();while(B.length<E)B.push(0n);
        return resultant(P,B);
    });
    const C=interpolate(pts),d=C.length-1;
    assert(d===123,"degree 3/2");
    assert(asStr(signs(C))==="[[0,1],[41,-1],[52,1],[99,-1]]","signs 3/2");
    for(const s of ["3.67857351042832226510370512","3.80396720881809413133710962","12.71977263801943937954894350"])bracket(C,s,2);
    return {d,signs:signs(C)};
}


const F=10n**45n;
function low(n,d){return n/d-(n<0n&&n%d!==0n?1n:0n);}
function high(n,d){return -low(-n,d);}
function point(n,d=1n){return [low(BigInt(n)*F,BigInt(d)),high(BigInt(n)*F,BigInt(d))];}
function bd(s){const d=10n**BigInt(s.split(".")[1].length), n=BigInt(s.replace(".",""));return [point(n-1n,d)[0],point(n+1n,d)[1]];}
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const minus=(a,b)=>[a[0]-b[1],a[1]-b[0]];
function times(a,b){let mn=null,mx=null;for(const x of a)for(const y of b){const t=x*y;if(mn===null||t<mn)mn=t;if(mx===null||t>mx)mx=t;}return [low(mn,F),high(mx,F)];}
function power(a,n){let r=point(1);for(let i=0;i<n;i++)r=times(r,a);return r;}
const muls=(...a)=>a.reduce(times,point(1));
const adds=(...a)=>a.reduce(plus,point(0));
const E=point(1),E2=point(2);
const sg=a=>a[0]>0n?1:a[1]<0n?-1:0;
function specs(v,z,w){
  const L=adds(power(v,2),v,E), T=plus(E,times(L,z)), minusZ=minus(E,z), plusZ=plus(E,z);
  const P=adds(muls(power(L,2),power(z,3)),muls(minus(minus(E,v),power(v,3)),power(z,2)),muls(minus(E,times(E2,v)),z),E);
  const Q=minus(muls(w,power(minus(w,E),2),T),muls(power(minusZ,2),plusZ,power(v,2),power(z,2)));
  const R=minus(muls(power(plus(E,w),4),power(z,2),power(plus(E,v),4)),muls(w,power(plusZ,3),power(plus(v,E2),2),T));
  const B2=minus(muls(v,plusZ,plus(v,E),minusZ),plus(power(plusZ,2),muls(power(plus(v,E),2),power(minusZ,2))));
  return {P,Q,R,B2};
}
function endpoints(a){return a.map(x=>[x,x]);}
function rectangle(){
  const expected=[[1,-1],[1,0],[0,-1],[1,1],[-1,-1],[0,1]],arr=[];
  const boxes=[
     ["3.67857351042832226510370512","0.13571905717959064377","1.2231569623826523"],
     ["3.67857351042832226510370512","0.16071324478583886744","1.2420588410078727"],
     ["3.80396720881809413133710962","0.12385408833685708008","1.2156525634906391"],
     ["3.80396720881809413133710962","0.16421489693908558729","1.2471644195026438"],
     ["12.71977263801943937954894350","0.01899686015687453725","1.1091369278898606"],
     ["12.71977263801943937954894350","0.07194332722285244087","1.2160047892410873"]
  ];
  for(const box of boxes){
    const [v,z,w]=box.map(bd);
    const [a,b]=endpoints(z).map(Z=>sg(specs(v,Z,w).P));
    assert(a*b===-1,"box P signs");
    const [c,d]=endpoints(w).map(W=>sg(specs(v,z,W).Q));
    assert(c===-1&&d===1,"box Q signs");
    const {R,B2}=specs(v,z,w);arr.push([sg(R),sg(B2)]);
  }
  // These inclusions may only be sharper (e.g. a formerly unknown b² sign).
  for(let i=0;i<arr.length;i++)for(let k=0;k<2;k++)
    if(expected[i][k])assert(arr[i][k]===expected[i][k],"certificate necessary strict sign "+i+" "+k);
  assert(arr.filter(([r,b])=>r===0&&b!==-1).length===1,"single survivor");
  const w=bd(boxes.at(-1)[2]), [lo,hi]=["1.03642509117440","1.03642509117441"].map(x=>point(BigInt(x.replace(".","")),10n**BigInt(x.split(".")[1].length)));
  assert(sg(minus(power(plus(E,w),4),muls(point(16),w,power(lo,6))))===1,"p32 lower");
  assert(sg(minus(power(plus(E,w),4),muls(point(16),w,power(hi,6))))===-1,"p32 upper");
  const t=bd("0.23125896846062756306"),D0=adds(E,power(t,2),power(t,3)),[a,b]=["1.01833420141557","1.01833420141558"].map(x=>point(BigInt(x.replace(".","")),10n**BigInt(x.split(".")[1].length)));
  const core=(C)=>minus(power(adds(E,t,power(t,2)),3),muls(point(8),t,D0,power(C,4)));
  assert(sg(core(a))===1&&sg(core(b))===-1,"p43 printed bounds");
  return arr;
}
console.log(JSON.stringify({p43:case43(),p32:case32(),boxes:rectangle()}));
