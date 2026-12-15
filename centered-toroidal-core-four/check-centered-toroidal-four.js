/* Exact small replay for the known tetrahedral SIC witness + new rounding constants. */
console.log(JSON.stringify((() => {
  const g=(a,b=0)=>[a,b], ii=g(0,1),mi=g(0,-1),ee=g(1),zz=g(0);
  const a=([x,y],[u,v])=>g(x+u,y+v), m=([x,y],[u,v])=>g(x*u-y*v,x*v+y*u), c=([x,y])=>g(x,-y);
  const B=[[zz,ee,ee,ee],[ee,zz,ii,mi],[ee,mi,zz,ii],[ee,ii,mi,zz]];
  const Z=B.map((row,i)=>row.map((v,j)=>i===j?ee:v));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const [br,bi]=Array.from({length:4},(_,k)=>m(B[i][k],B[k][j])).reduce(a,zz);
    if(br!==(i===j?3:0)||bi)throw Error("B²=3I");
    const [zr,zi]=Array.from({length:4},(_,k)=>m(Z[i][k],c(Z[j][k]))).reduce(a,zz);
    if(zr!== (i===j?4:2*B[i][j][0])||zi!==2*B[i][j][1])throw Error("four-atom phase core");
    if(m(Z[i][j],c(Z[i][j]))[0]!==1)throw Error("unimodular");
  }
  const [sr,si]=B.flat().reduce(a,zz);
  if(sr!==6||si)throw Error("attaining phase witness");
  // For (3/4)(sqrt(2)-1)^2 < 1-sqrt(3)/2, the positive-square reductions
  // are 6sqrt(2)>5+2sqrt(3) and finally 7/4>sqrt(3).
  if(7*7<=16*3)throw Error("outside constant");
  // Q(1/4)=3 and ((sqrt(3)-1)^2)/4=1-sqrt(3)/2.
  if(2*(4-1)!==3*(4-2))throw Error("inside constant");
  return {B2:"3I",phaseAtoms:4,Z2:"4I+2B",onesContraction:6,torusRay:"sqrt(3)/2"};
})()));
