'use strict';
const assert=require('node:assert/strict');
const eq=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));
function loads(w,E){
  const L=w.reduce((z,x)=>z+x,0),A=Array.from({length:w.length},()=>[]);
  for(const [a,b] of E)A[Math.max(a,b)].push(Math.min(a,b));
  const Z=Array.from({length:L+1},()=>Array(L+1).fill(0));
  const profiles=new Map;
  function color(s,a,b,e){
    const i=s.length;
    if(i===w.length){
      Z[a[2]][a[3]]++;
      const k=[...a,e].join(',');
      profiles.set(k,(profiles.get(k)||0)+1);
      return;
    }
    for(let c=0;c<4;c++)if(A[i].every(j=>c!==s[j])){
      a[c]+=w[i];color(s.concat(c),a,b,e+c);a[c]-=w[i];
    }
  }
  color([],[0,0,0,0],0,0);
  return {Z,profiles};
}
function decoder(Z){
  const W=[], Ed=[], degree=new Map, adj=new Set;
  const edge=(x,y)=>Math.min(x,y)+','+Math.max(x,y);
  const known=(x,y)=>adj.has(edge(x,y));
  function picks(T,u,X=[],j=0){
    if(u===0)return [X];
    if(u<0||j===T.length)return [];
    return picks(T,u,X,j+1).concat(picks(T,u-T[j],X.concat(T[j]),j+1));
  }
  const ind=T=>T.every((x,j)=>T.slice(0,j).every(y=>!known(x,y)));
  function F(R){
    const induced=R.reduce((a,x,j)=>a+R.slice(0,j).filter(y=>known(x,y)).length,0);
    const c=1-R.length+R.reduce((a,x)=>a+degree.get(x),0)-induced;assert(c>=0);return 2**c;
  }
  const log2=y=>{let b=0,v=y;for(;v>1&&v%2===0;v/=2)b++;assert.equal(v,1);return b;};
  for(let x=1;x<Z.length;x++){
    const S=picks(W,x).filter(ind);
    const residue=Z[x][0]-S.reduce((a,R)=>a+F(R),0);
    assert(residue>=0);
    if(residue===0)continue;
    degree.set(x,log2(residue));
    for(const y of W){
      const T=picks(W,y).filter(ind);
      let v=Z[x][y];
      for(const A of S)for(const B of T)if(A.every(a=>!B.includes(a)))v-=F(A.concat(B));
      for(const B of T)if(B.length!==1||B[0]!==y)v-=F([x,...B]);
      const e=degree.get(x)+degree.get(y)-1-log2(v);assert(e===0||e===1);
      if(e){adj.add(edge(x,y));Ed.push(edge(x,y));}
    }
    W.push(x);
  }
  return [W,Ed.sort()];
}
function expect(w,E){
  const Z=loads(w,E).Z;
  eq(decoder(Z),[w.slice().sort((a,b)=>a-b),E.map(([a,b])=>[Math.min(w[a],w[b]),Math.max(w[a],w[b])].join(',')).sort()]);
  return Z;
}
function prufer(seq,n){
  const d=Array(n).fill(1), E=[];
  for(const x of seq)d[x]++;
  for(const x of seq){const i=d.indexOf(1);E.push([i,x]);d[i]--;d[x]--;}
  E.push(d.flatMap((x,i)=>x===1?[i]:[]));
  return E;
}
let checked=0;
for(let n=1;n<=5;n++){
  function rec(w){
    if(w.length===Math.max(0,n-2)){
      const E=n===1?[]:prufer(w,n);
      expect(Array.from({length:n},(_,i)=>i+1),E);
      expect([3,5,8,11,16].slice(0,n).reverse(),E);
      checked+=2;
      return;
    }
    for(let i=0;i<n;i++)rec(w.concat(i));
  }
  rec([]);
}
const alias=expect([1,2,3,4,5],[[0,2],[0,3],[0,4],[4,1]]);
eq(alias.slice(1,6).map(row=>row[0]),[8,2,10,2,6]);
assert.equal(alias[4][3],6);

// Finite-field exact decoding of the complete profile from one PS4 polynomial.
// Use m=2, L=3, weights (1,2) and r above the general Wronskian bound.
const L=3,m=2, S=3*m, p=1000003n;
const cols=[];
for(let a0=0;a0<=L;a0++)for(let a1=0;a0+a1<=L;a1++)for(let a2=0;a0+a1+a2<=L;a2++)
  for(let s=0;s<=S;s++)cols.push([a0,a1,a2,L-a0-a1-a2,s]);
const M=cols.length,r=3*m+8*(M-1)*(M-2)/2+1;
function pow(a,n){
  let x=1n;
  for(let b=BigInt(n);b>0n;b>>=1n,a=a*a%p)if(b&1n)x=x*a%p;
  return x;
}
const expected=loads([1,2],[[0,1]]).profiles;
function row(q){
  const v=[1n,q,q*q%p,q*q%p*q%p], sum=v.reduce((x,a)=>x+a,0n);
  const A=v.map(x=>pow((sum-x)%p,r)), exp=Array.from({length:S+1},(_,i)=>pow(q,i));
  const values=cols.map(([a,b,c,d,s])=>pow(A[0],a)*pow(A[1],b)*pow(A[2],c)*pow(A[3],d)*exp[s]%p);
  // Raw proper two-vertex color contributions after independently eliminating actual leaves.
  const val=v.reduce((acc,x,c)=>acc+v.reduce((z,y,d)=>z+(c===d?0n:x*y*A[c]*A[d]**2n%p),0n),0n)%p;
  return [...values,val];
}
const sys=Array.from({length:M},(_,i)=>row(1n+BigInt(i)));
for(let j=0;j<M;j++){
  const pivot=sys.findIndex((a,k)=>k>=j&&a[j]!==0n);assert(pivot>=0);
  [sys[j],sys[pivot]]=[sys[pivot],sys[j]];
  const inv=pow(sys[j][j],p-2n);
  for(let c=j;c<=M;c++)sys[j][c]=sys[j][c]*inv%p;
  for(let k=j+1;k<M;k++)if(sys[k][j]!==0n){
    const a=sys[k][j];
    for(let c=j;c<=M;c++)sys[k][c]=(sys[k][c]-(a*sys[j][c])%p+p)%p;
  }
}
const sol=Array(M).fill(0n);
for(let j=M-1;j>=0;j--){
  let a=sys[j][M];for(let i=j+1;i<M;i++)a=(a-sys[j][i]*sol[i]%p+p)%p;
  sol[j]=a;
  assert.equal(a,BigInt(expected.get(cols[j].join(','))||0));
}
console.log(JSON.stringify({checked,aliasZ43:alias[4][3],m,L,M,r,modulus:String(p),nonzeroProfiles:sol.filter(x=>x!==0n).length}));
