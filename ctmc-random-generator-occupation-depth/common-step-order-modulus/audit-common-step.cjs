
const assert=(b,m)=>{if(!b)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let elim=0,cesaro=0,grid=0,jet=0,bracket=0,gain=0;
const fixtures=[[0,1],[0,1,2],[-4,0,3,6],[-7,-1,0,2,9],[0,3,6,9,12,15]];
for(const a of fixtures){
 const m=a.length,p=m-1;
 for(let q=3;q<=31;q++){
  const shift=(x,k)=>x.map((_,i)=>x[((i-k)%q+q)%q]);
  const add=(x,y,t=1)=>x.map((v,i)=>v+t*y[i]);
  const zero=()=>Array(q).fill(0);
  const x=a.map((_,g)=>Array.from({length:q},(_,j)=>((j*j+11*g*j+7*g*g+3*j)%17)-8));
  const S=Array.from({length:m},(_,b)=>x.reduce((r,v,g)=>add(r,shift(v,b*a[g])),zero()));
  for(let g=0;g<m;g++){
   // Apply the polynomial via coefficients indexed by exponent and degree.
   let terms=[[0,0,1]];
   for(let l=0;l<m;l++)if(l!==g)terms=terms.flatMap(([b,k,c])=>[[b+1,k,c],[b,k+a[l],-c]]);
   const got=terms.reduce((r,[b,k,c])=>add(r,shift(S[b],k),c),zero());
   let want=x[g];
   for(let l=0;l<m;l++)if(l!==g)want=add(shift(want,a[g]),shift(want,a[l]),-1);
   assert(got.every((v,j)=>v===want[j]),'elimination');elim+=q;
   // Exact scaled (q I-sum T^jd), compared against difference times integrated orbit kernel.
   let left=x[g],right=x[g];
   for(let l=0;l<m;l++)if(l!==g){
    const d=Math.abs(a[g]-a[l]);
    left=add(left.map(v=>q*v),Array.from({length:q},(_,j)=>shift(left,j*d)).reduce((r,v)=>add(r,v),zero()),-1);
    const diff=add(right,shift(right,d),-1);
    right=Array.from({length:q-1},(_,i)=>shift(diff,i*d).map(v=>v*(q-1-i))).reduce((r,v)=>add(r,v),zero());
   }
   assert(left.every((v,j)=>v===right[j]),"cesaro");cesaro+=q;
   let avg=zero();
   for(let b=0;b<q;b++){
    const row=x.reduce((r,v,l)=>add(r,shift(v,b*a[l])),zero());
    avg=add(avg,shift(row,-b*a[g]));
   }
   let direct=x[g].map(v=>q*v);
   for(let l=0;l<m;l++)if(l!==g){
    const d=gcd(q,Math.abs(a[l]-a[g]));
    direct=add(direct,Array.from({length:q},(_,j)=>d*x[l].reduce((s,v,i)=>s+((i-j)%d===0?v:0),0)));
   }
   assert(avg.every((v,j)=>v===direct[j]),"gain");gain+=q;
  }
  for(let u=1;u<q;u++)if(gcd(u,q)===1)for(const d of [1,2,3,4,6,9,12]){
    const counts=Array(q).fill(0);for(let j=0;j<q;j++)counts[(j*d*u)%q]++;
    const g=gcd(d,q);assert(counts.every((v,j)=>v===(j%g===0?g:0)),"orbit");grid+=q;
  }
 }
 // Integer exact null vector by common denominator product of all pair separations.
 let L=1n; for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)L*=BigInt(a[j]-a[i]);
 const v=a.map((ag,g)=>L/a.reduce((r,al,l)=>l===g?r:r*BigInt(ag-al),1n));
 for(let r=0;r<=p;r++){
   let s=v.reduce((t,vg,g)=>t+vg*BigInt(a[g])**BigInt(r),0n);
   assert(s===(r===p?L:0n),"jet");jet++;
 }
 for(let q=3;q<27;q++)for(let qp=q+1;qp<q+20;qp++){
   const delta=1/((q+qp)/2)**m;
   const lo=Math.min(1/q,delta*qp**p), candidates=[q-1,q,qp,qp+1].map(z=>1/z+delta*z**p);
   const best=Math.min(...candidates);
   assert(best>=lo*(1-1e-12)&&best<=2*lo*(1+1e-12),"bracket");bracket++;
 }
}
console.log(JSON.stringify({elim,cesaro,grid,jet,bracket,gain}));
