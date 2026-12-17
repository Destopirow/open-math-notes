'use strict';
const assert=require('node:assert/strict');
const groups=[
  [[1,0,0],[0,1000,-4],[2,5,1000]],
  [[1000,1001,0],[1002,-1000,3],[1001,6,999],[1003,-7,-1002],[-2,999,1003],[7,1001,-997]],
  [[1000,1000,1001],[998,1001,-1003],[1002,-1002,997],[1004,-996,-999]]
].map(B=>B.map(u=>u.map(BigInt)));
const abs=x=>x<0n?-x:x;
const dot=(u,v)=>u.reduce((z,x,i)=>z+x*v[i],0n);
const cross=(u,v)=>u.map((_,i)=>u[(i+1)%3]*v[(i+2)%3]-u[(i+2)%3]*v[(i+1)%3]);
const norm2=u=>dot(u,u);
const certificate=[];
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const D=groups[i].flatMap(a=>groups[j].map(b=>[dot(a,b)**2n,norm2(a)*norm2(b)]));
  for(let t=0;t<D.length;t++){
    const [a,b]=D[t];assert(a>0n&&a<b);
    for(let s=0;s<t;s++){
      const [c,d]=D[s];assert(1000000000n*abs(a*d-b*c)>b*d);
    }
  }
  certificate.push([i+1,j+1,D.length]);
}
const [a,b,c]=groups.map(G=>G[0]);const determinant=dot(a,cross(b,c));assert.equal(determinant,1002001n);
const x=cross(a,b), y=cross(a,c);
const den=norm2(x)*norm2(y), num=2n*dot(x,y)**2n-den;
// 2 cos(2 theta) is a rational noninteger: theta/pi cannot be rational.
assert((2n*num)%den!==0n);
assert.equal(num*2002001n,-2001n*den);
console.log(JSON.stringify({crossLabelSizes:certificate,strictSquaredGap:'1/1000000000',determinant:String(determinant),cosDoubleAngle:'-2001/2002001'}));
