// Independent exact replay: 6x6 Schur complements and rational S3 phase witnesses.
// No author matrix elimination code and no search for a new explicit direction list.
const ck=(z,s)=>{if(!z)throw Error(s)};
const P=[[0,1,2],[1,2,0],[2,0,1],[1,0,2],[2,1,0],[0,2,1]];
const S=[[1n,0n],[0n,1n],[-1n,-1n]];
function determinant(A) {
  if(!A.length)return 1n;
  return A[0].reduce((z,a,j)=>z+(j%2?-1n:1n)*a*determinant(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0n);
}
function reduced(D) {
  D=D.map(x=>x.map(BigInt));
  const A=D.slice(0,3), delta=determinant(A), B=[];
  ck(delta,"independent first evaluation rows");
  for(let t=3;t<6;t++){
    const coeff=A.map((_,j)=>determinant(A.map((r,i)=>i===j?D[t]:r)));
    for(let i=0;i<2;i++) B.push(coeff.flatMap((a,j)=>[0,1].map(v=>a*(S[P[j][i]][v]-S[P[t][i]][v]))));
  }
  const raw=determinant(B);
  ck(raw%(delta*delta)===0n,"Schur integrality");
  return [raw/(delta*delta),raw,delta];
}
const axes=reduced([[1,0,0],[0,1,0],[0,0,1],[1,1,1],[1,2,3],[2,3,5]]);
const cubic=reduced(Array.from({length:6},(_,t)=>[1,t,t**3]));
ck(axes[0]===189n&&cubic[0]===-13996800n,"exact independent exceptional determinants");

function* parts(n,k,p=[]) {if(k===1){yield [...p,n];return}for(let j=0;j<=n;j++)yield*parts(n-j,k-1,[...p,j])}
const memo=new Map();
function maxpairs(a){
  const k=a.join(","); if(memo.has(k))return memo.get(k);
  let z=0;
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(a[i]&&a[j]){
    const b=a.map((v,l)=>v-(l===i||l===j?1:0));z=Math.max(z,1+maxpairs(b));
  }
  memo.set(k,z); return z;
}
const sum=a=>a.reduce((x,y)=>x+y,0);
let nprofiles=0,exceptional=0;
for(let k=2;k<=10;k++)for(const a of parts(2*k,6)){
  const E=a.slice(0,3),O=a.slice(3), e=sum(E),o=sum(O),
    u=e-2*maxpairs(E),v=o-2*maxpairs(O),L=Math.max(0,2*Math.max(...E)-e,2*Math.max(...O)-o);
  if(L===0&&e%2){
    exceptional++;
    ck(Math.min(...a)>0&&2*maxpairs(E.map(x=>x-1))===e-3&&2*maxpairs(O.map(x=>x-1))===o-3,"all six with removable core");
  }else ck(Math.min(u,v)+Math.abs(u-v)===L,"independent matching DP dimensions");
  nprofiles++;
}
const prod=(a,b)=>a.reduce((q,v,i)=>{b.forEach((w,j)=>q[i+j]+=v*w);return q},Array(a.length+b.length-1).fill(0n));
const poly=xs=>xs.reduce((p,x)=>prod(p,[-x,1n]),[1n]);
const ev=(p,t)=>p.reduceRight((z,a)=>a+t*z,0n);
// Z=x+y omega, omega^2+omega+1=0, all coefficients integral.
function phase(X,Y,d){
  const u=poly(X),v=poly(Y),c=ev(v,d),f=ev(u,d);
  ck(c&&f,"disjoint prescribed phase-line nodes");
  return [u.map(x=>c*x),v.map(y=>f*y)];
}
function mult([a,b],[c,d]){
  const [ac,ad,bc,bd]=[prod(a,c),prod(a,d),prod(b,c),prod(b,d)];
  return [ac.map((x,i)=>x-bd[i]),ad.map((x,i)=>x+bc[i]-bd[i])];
}
function conj([a,b]) {return [a.map((x,i)=>x-b[i]),b.map(x=>-x)]}
function triple([a,b]) {
  return [a.map((x,i)=>2n*x-b[i]),b.map((y,i)=>2n*y-a[i]),a.map((x,i)=>-x-b[i])];
}
const key=v=>v.map(String).join(","), ordered=a=>a.map(key).sort().join(";");
let raychecks=0,fixtures=0;
for(let k=3;k<=9;k++){
  for(const nodes of [
    Array.from({length:2*k},(_,i)=>BigInt(2*i-3*k)),
    Array.from({length:2*k},(_,i)=>BigInt(i*i+4*i-3*k)).reverse(),
  ]){
    const q=k-2;
    const A=phase(nodes.slice(0,1),nodes.slice(1,2),nodes[2]);
    const B=phase(nodes.slice(3,3+q),nodes.slice(3+q,3+2*q),nodes.at(-1));
    const X=triple(mult(A,B)),Y=triple(mult(A,conj(B)));
    ck(new Set(X.map(key)).size===3&&new Set(Y.map(key)).size===3&&ordered(X)!==ordered(Y),"different genuine three-point sets");
    for(const t of nodes){
      ck(ordered(X.map(z=>[ev(z,t)]))===ordered(Y.map(z=>[ev(z,t)])),"identical sorted projections");
      raychecks++;
    }
    fixtures++;
  }
}
console.log({axes:axes.map(String),cubic:cubic.map(String),nprofiles,exceptional,fixtures,raychecks});