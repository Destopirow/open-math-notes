/* Independent bounded exact replay for the order-four centered core audit.
   No external packages. The continuous theorem is proved in the audit, not by this grid. */
"use strict";
const run = () => {
  const a=(x,y)=>[x[0]+y[0],x[1]+y[1]], m=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]];
  const c=x=>[x[0],-x[1]], eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
  const N=[0,1,2,3], R=[1,0], I=[0,1], Z=[0,0], mi=[0,-1], P=[R,I,[-1,0],mi];
  const B=[[Z,R,R,R],[R,Z,I,mi],[R,mi,Z,I],[R,I,mi,Z]];
  const sig=[-1,1,1,1], swap=[0,1,3,2];
  const assert=(ok,what)=>{if(!ok) throw Error(what)};
  for(const i of N) for(const j of N) {
    const sq=N.reduce((sum,k)=>a(sum,m(B[i][k],B[k][j])),Z);
    assert(eq(sq,[i===j?3:0,0]),"B²");
    assert(eq(m([sig[i]*sig[j],0],B[swap[i]][swap[j]]), m([-1,0],B[i][j])),"signed transposition");
  }
  const cases={};
  for(const u of P)for(const v of P)for(const w of P){
    const z=[R,u,v,w], E=N.reduce((sum,i)=>N.reduce((prev,j)=>a(prev,m(c(z[i]),m(B[i][j],z[j]))),sum),Z);
    assert(E[1]===0&&Math.abs(E[0])<=6,"grid energy");
    (cases[E[0]]??=[]).push(z);
  }
  for(const sign of [-1,1]){
    assert(cases[6*sign].length===4,"four contact atoms");
    for(const i of N)for(const j of N){
      const total=cases[6*sign].reduce((acc,z)=>a(acc,m(z[i],c(z[j]))),Z);
      assert(eq(total,i===j?[4,0]:m([2*sign,0],B[i][j])),"contact atom sum");
    }
  }
  // Check that diag zero plus two-sided support in either exact SIC range
  // leaves no matrix. A minor nonsingular mod 13 is nonzero in Q(i,sqrt(3)).
  const mod=x=>(x%13+13)%13, val=z=>mod(z[0]+5*z[1]);
  assert(mod(5*5)===12&&mod(4*4)===3,"prime reduction");
  function rank(rows){
    let r=0;
    for(let j=0;j<16;j++){
      const k=rows.findIndex((row,i)=>i>=r&&row[j]);
      if(k<0)continue;
      [rows[k],rows[r]]=[rows[r],rows[k]];
      const p=rows[r][j], pinv=N.concat([4,5,6,7,8,9,10,11,12]).find(x=>mod(x*p)===1);
      rows[r]=rows[r].map(x=>mod(x*pinv));
      for(let s=r+1;s<rows.length;s++){const q=rows[s][j];rows[s]=rows[s].map((x,h)=>mod(x-q*rows[r][h]));}
      ++r;
    }
    return r;
  }
  const ranks=[];
  for(const sign of [-1,1]){
    const W=B.map((row,i)=>row.map((z,j)=>mod(val(z)-(i===j?sign*4:0))));
    const rr=[];
    for(const i of N) for(const j of N) {
      const L=Array(16).fill(0), U=Array(16).fill(0);
      for(const k of N){L[4*k+j]=W[i][k];U[4*i+k]=W[k][j];}
      rr.push(L,U);
    }
    for(const i of N){const d=Array(16).fill(0);d[5*i]=1;rr.push(d);}
    ranks.push(rank(rr));
  }
  assert(ranks.every(r=>r===16),"support diagonal injectivity");
  const odd=(i,j,k)=>m(B[i][j],m(B[j][k],B[k][i]))[1];
  const O=odd(1,2,3)-odd(0,2,3)+odd(0,1,3)-odd(0,1,2);
  assert(Math.abs(O)===4,"oriented triangles");
  // Exact tangent factor after clearing denominators, as integer polynomial evaluations.
  let tangent=0;
  for(let b=1;b<=8;b++)for(let s=0;s<=20;s++){
    const L=(2*(b+1)+(2*b+1)*(s*s-1))*(b+s)-2*(b+1)**2*s*s;
    const G=(s-1)**2*((2*b+1)*s+b);
    assert(L===G && (s===1?G===0:G>0),"tangent remainder");
    tangent++;
  }
  function cross([x,y,z],[u,v,w]){return [y*w-z*v,z*u-x*w,x*v-y*u];}
  const sub=(x,y)=>x.map((v,i)=>v-y[i]), dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
  const geometry={};
  for(const [kind,pts] of Object.entries({
    interiorRegular:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],
    interiorIrregular:[[3,0,0],[0,3,0],[0,0,3],[-1,-2,-2]],
    boundary:[[1,0,0],[0,1,0],[-1,0,0],[0,0,1]],
    outside:[[0,0,5],[3,0,4],[0,3,4],[-3,0,4]],
    coplanar:[[1,0,0],[0,1,0],[-1,0,0],[0,-1,0]]
  })){
    for(const n of pts)assert(dot(n,n)===dot(pts[0],pts[0]),"common sphere");
    const signs=N.map(i=>{
      const [x,y,z]=N.filter(j=>j!==i).map(j=>pts[j]);
      const v=cross(sub(y,x),sub(z,x)), h=dot(v,sub(pts[i],x));
      return Math.sign(h)*Math.sign(dot(v,x));
    });
    const flat=dot(cross(sub(pts[1],pts[0]),sub(pts[2],pts[0])),sub(pts[3],pts[0]))===0;
    assert(kind==="coplanar"?flat:!flat,"dimension");
    assert(kind.startsWith("interior")?signs.every(x=>x<0):kind==="boundary"?Math.max(...signs)===0:kind==="outside"?Math.max(...signs)>0:true,"facet branch");
    geometry[kind]=signs.join(",");
  }
  return {phaseGrid:64,contacts:[cases[-6].length,cases[6].length],supportRemainderRanks:ranks,orientedTriangleSum:O,tangent,geometry};
};
if(typeof module!=="undefined") module.exports=run;
console.log(run());