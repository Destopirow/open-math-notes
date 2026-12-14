"use strict";
function verifyTernaryTensor() {
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const pow=Array.from({length:11},(_,i)=>3**i);
 const pts=Array.from({length:27},(_,i)=>[i%3,(i/3|0)%3,i/9|0]);
 const keys=[], idx=new Int8Array(27);
 for(let i=0;i<3;i++)for(let j=0;j<=i;j++)for(let k=0;k<=j;k++)keys.push([i,j,k]);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
   const sorted=[i,j,k].sort((a,b)=>b-a).join("");
   idx[9*i+3*j+k]=keys.findIndex(x=>x.join("")===sorted);
 }
 const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
 const bases=[];
 for(let i=1;i<27;i++)for(let j=1;j<27;j++)for(let k=1;k<27;k++)
   if(det(pts[i],pts[j],pts[k])%3)bases.push([i,j,k]);
 assert(bases.length===11232,"GL3");
 const bit=(n,j)=>(n>>>j)&1;
 const pc=n=>{let c=0;while(n){n&=n-1;c++}return c};
 const words=Array.from({length:16},(_,u)=>Array.from({length:12},(_,i)=>(pc(u&(i+4))%2)<<i).reduce((a,b)=>a+b,0));
 const group=new Map();
 for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++){
   let m=(1<<i)+(1<<j)+(1<<k);
   let bucket=Math.min(...words.map(u=>u^m)); // includes non-weight-3 representatives
   if(!group.has(bucket))group.set(bucket,[]);
   group.get(bucket).push([i,j,k]);
 }
 assert(group.size===116,"cosets");
 const byC=Array.from({length:16},()=>[]);
 for(const q of group.values()){
   let m=0;
   for(const t of q)for(const i of t)if(i>=8)m|=1<<(i-8);
   byC[m].push(q);
 }
 function build(seed){
  const s=keys.map((_,i)=>(seed/pow[i]|0)%3);
  const T=new Uint8Array(27**3);
  const M=new Uint32Array(27**2);
  for(let a=0;a<27;a++)for(let b=0;b<27;b++){
   const w=[0,0,0];
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)
     w[k]+=pts[a][i]*pts[b][j]*s[idx[9*i+3*j+k]];
   for(let c=0;c<27;c++){
     const q=(w[0]*pts[c][0]+w[1]*pts[c][1]+w[2]*pts[c][2])%3;
     T[(27*a+b)*27+c]=q;
     if(q===1)M[27*a+b]|=1<<c;
   }
  }
  return [T,M];
 }
 const h=(a,b,c)=>(27*a+b)*27+c;
 const checked=new Uint8Array(pow[10]); checked[0]=1;
 const orbit=[], out=[];
 for(let seed=1;seed<pow[10];seed++)if(!checked[seed]){
   const [T,M]=build(seed), members=new Set();
   for(const b of bases){
     let z=0;
     for(let q=0;q<10;q++){const [i,j,k]=keys[q];z+=pow[q]*T[h(b[i],b[j],b[k])]}
     assert(z>=seed,"smallest orbit representative");members.add(z);
   }
   for(const z of members){assert(!checked[z],"overlapping full GL orbits");checked[z]=1}
   orbit.push([seed,members.size]);
   const A=[],B=[];
   function addB(a,b,c,d){B.push([a,b,c,d])}
   for(let a=1;a<27;a++)for(let b=a;b<27;b++)for(let c=b;c<27;c++)for(let d=c;d<27;d++){
     if(T[h(a,b,c)]!==1||T[h(a,b,d)]!==1||T[h(a,c,d)]!==1||T[h(b,c,d)]!==1)continue;
     A.push([a,b,c,d]);
     addB(a,b,c,d);
     if(c!==d)addB(a,b,d,c);
     if(b!==c)addB(a,c,b,d);
     if(b!==c&&b!==d)addB(a,c,d,b);
     if(d!==c&&b!==d)addB(a,d,b,c);
     if(d!==c&&b!==c)addB(a,d,c,b);
   }
   const V=new Uint8Array(12), masks=new Uint32Array(4);
   function ok(eqns){
     for(const q of eqns){
       let m=0;for(const [i,j,k] of q)m+=T[h(V[i],V[j],V[k])];
       if(m%3!==1)return false;
     }
     return true;
   }
   function search(taken){
     if(taken===15){out.push([seed,...V]);return}
     let best=-1,bn=30;
     for(let i=0;i<4;i++)if(!bit(taken,i)){
       let n=pc(masks[i]);if(n<bn){best=i;bn=n}
     }
     const add=1<<best;
     let w=masks[best];
     while(w){
       const z=w&-w;w^=z;V[8+best]=31-Math.clz32(z);
       let ready=true,s=taken;
       for(;;){
         if(!ok(byC[s|add])){ready=false;break}
         if(!s)break;s=(s-1)&taken;
       }
       if(ready)search(taken|add);
     }
   }
   for(const a of A){
     V.set(a,0);
     eachB: for(const b of B){
       for(let k=0;k<4;k++){
         const m=M[27*a[0]+b[k]]&M[27*a[1]+b[k^1]]&M[27*a[2]+b[k^2]]&M[27*a[3]+b[k^3]];
         if(!m)continue eachB;masks[k]=m;
       }
       V.set(b,4);
       if(ok(byC[0]))search(0);
     }
   }
 }
 assert(orbit.length===25&&orbit.reduce((a,x)=>a+x[1],0)===59048&&checked.every(Boolean),"orbit partition");
 const expected=[
 [1,1,8,8,12,12,21,21,25,25,16,16],
 [1,1,8,8,16,16,25,25,21,21,12,12],
 [12,12,21,21,1,1,8,8,25,25,16,16],
 [12,12,21,21,16,16,25,25,8,8,1,1],
 [16,16,25,25,1,1,8,8,21,21,12,12],
 [16,16,25,25,12,12,21,21,8,8,1,1],
 ].map(x=>[2220,...x].join(" ")).sort();
 assert(JSON.stringify(out.map(x=>x.join(" ")).sort())===JSON.stringify(expected),"exact ordered rows");
 return {orbit,orderedRows:out};
}

console.log(JSON.stringify(verifyTernaryTensor()));
