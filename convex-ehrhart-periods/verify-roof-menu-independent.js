"use strict";
// Exact independent regression: finite Newton interpolation, direct expansion and exact elimination.
const abs=x=>x<0n?-x:x;function gg(a,b){for(a=abs(a),b=abs(b);b;){[a,b]=[b,a%b]}return a;}
function R(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}const c=gg(a,b);return [a/c,b/c];}
const Z=R(0n), A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), M=(a,b)=>R(a[0]*b[0],a[1]*b[1]), N=a=>[-a[0],a[1]], D=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sum=a=>a.reduce(A,Z);
function inv(C,y){let V=C.map((r,i)=>[...r,y[i]]),n=y.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!V[k][j][0])k++;if(k===n)throw Error("singular");[V[k],V[j]]=[V[j],V[k]];const x=V[j][j];V[j]=V[j].map(z=>D(z,x));for(let i=0;i<n;i++)if(i!==j&&V[i][j][0]){const q=V[i][j];V[i]=V[i].map((z,k)=>A(z,N(M(q,V[j][k]))));}}return V.map(r=>r[n]);}
const seq=n=>Array.from({length:n},(_,i)=>i);
function test(d,J,s){
  const K=10n**20n,g=K**3n;
  const poly=C=>{let a=[[0,0,1n]];for(const factor of C){const b=new Map();for(const [l,u,v] of a)for(const [k,t,w] of factor){const key=(l+k)*(d+1)+u+t;b.set(key,(b.get(key)??0n)+v*w);}a=[...b].map(([i,v])=>[Math.floor(i/(d+1)),i%(d+1),v]);}return a;};
  const box=[[0,0,1n],[0,1,K]], long=[...box,[1,0,g]], factors=[...Array(d-J-1).fill(box),...Array(J-1).fill(long)];
  const P=poly([...factors,[[0,0,1n],[1,0,6n*K],[1,1,12n*K*K]]]);
  const Q=poly([...factors,[[0,1,-K],[0,2,-2n*K*K],[1,0,K],[1,1,2n*K*K]]]);
  // At a fixed residue r, the phase is the direct r value minus the polynomial
  // interpolated on 0,s,...,(u+1)s from literal finite power sums.
  const Fu=seq(d+1).map(u=>seq(s).map(r=>{
    if(!r)return Z;
    const n=u+2;let v=0n;
    const vals=seq(n).map(i=>v+=BigInt(i*s)**BigInt(u));
    return A(R(BigInt(r)**BigInt(u)),N(sum(vals.map((a,i)=>{
      let x=a,y=1n;for(let j=0;j<n;j++)if(j!==i){x*=BigInt(r-j*s);y*=BigInt((i-j)*s);}return R(x,y);
    }))));
  }));
  const cache=P=>seq(J+1).map(l=>seq(s).map(r=>sum(P.filter(x=>x[0]===l).map(([,u,w])=>M(R(w),Fu[u][r])))));
  const U=cache(P),W=cache(Q);
  let m=[1n];for(let t=0;t<2*J+2;t++){let b=Array(m.length+s-1).fill(0n);for(let i=0;i<m.length;i++)for(let j=0;j<s;j++)b[i+j]+=m[i];m=b;}
  const H=seq(m.length).map(i=>i+s), res=seq(s).map(r=>H.filter(h=>h%s===r));
  const base=seq(J+1).map(l=>res.map(hh=>hh.reduce((t,h)=>t+BigInt(h)**BigInt(l)*m[h-s],0n)));
  if(base.some(row=>row.some(x=>x!==row[0])))throw Error("nonuniform baseline");
  const div=seq(s-1).map(i=>i+1).filter(i=>s%i===0), B=div.map(i=>s/i);
  const tar=seq(J+1).map(l=>{
    if(l===J)return seq(s).map(()=>Z);
    const coeff=inv(div.map(r=>B.map(b=>sum(seq(b).map(j=>W[l][(r*(s/b)*j)%s])))),
    div.map(r=>N(M(R(base[l][0]),sum(seq(s).map(j=>U[l][r*j%s]))))));
    return seq(s).map(r=>sum(coeff.filter((_,i)=>r%(s/B[i])===0)));
  });
  const delta=H.map(()=>Z);
  for(let r=1;r<s;r++){
    const hh=res[r].slice(0,J+1);
    const x=inv(seq(J+1).map(i=>hh.map(h=>R(BigInt(h)**BigInt(i)))),tar.map(z=>z[r]));
    hh.forEach((h,j)=>{const [p,q]=x[j];if(2n*abs(p)>=m[h-s]*q)throw Error("sign");delta[h-s]=x[j];});
  }
  const F=(l,r)=>sum(H.map(h=>M(R(BigInt(h)**BigInt(l)),A(M(R(m[h-s]),U[l][h*r%s]),M(delta[h-s],W[l][h*r%s])))));
  for(let l=0;l<J;l++)for(let r=0;r<s;r++)if(F(l,r)[0])throw Error("lower phase");
  const top=seq(s).map(r=>F(J,r));for(const a of div)if(top.every((x,r)=>!A(x,N(top[(r+a)%s]))[0]))throw Error("least period");
  return {d,J,s,lower:J*s,least:s};
}
const rows=[[3,1,2],[3,2,4],[4,3,6],[5,2,6],[5,4,3],[6,5,8]].map(row=>test(...row));
console.log(JSON.stringify(rows));
