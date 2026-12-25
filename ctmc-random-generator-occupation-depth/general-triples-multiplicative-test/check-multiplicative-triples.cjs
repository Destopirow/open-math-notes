'use strict';
function check(){
 const ok=(v,m)=>{if(!v)throw Error(m);};
 const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
 function G(x=0n,y=0n,d=1n){x=BigInt(x);y=BigInt(y);d=BigInt(d);ok(d!==0n,'denominator');let s=gcd(gcd(x,y),d)*(d<0n?-1n:1n);return[x/s,y/s,d/s];}
 const O=G(),I=G(1),add=(a,b)=>G(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],a[2]*b[2]),neg=a=>G(-a[0],-a[1],a[2]),sub=(a,b)=>add(a,neg(b)),con=a=>G(a[0],-a[1],a[2]);
 const mul=(a,b)=>G(a[0]*b[0]-a[1]*b[1],a[1]*b[0]+a[0]*b[1],a[2]*b[2]),pow=(a,n)=>{let b=I;if(n<0){a=con(a);n=-n;}for(let j=0;j<n;j++)b=mul(b,a);return b;};
 const eq=(a,b)=>a.every((x,i)=>x===b[i]),re=a=>G(a[0],0,a[2]),dot=(a,b)=>a.reduce((t,u,j)=>add(t,mul(u,b[j])),O);
 const unit=(v,w)=>G(w*w-v*v,2*w*v,w*w+v*v);
 const out={status:'PASS',cofactorRows:0,extraGainDividedDifferences:0,physicalPureWordCells:0,physicalPairBlindCells:0,dyadicSignedRectangles:0,finiteProductPackingBounds:0,hyperbolaTailTests:0,truncatedMomentTests:0};
 const base=[G(1,0,40),G(0,-1,40),G(-1,1,40)];
 const series=(letters,shifts)=>{let co=new Map([[0,I]]);for(let j=0;j<letters.length;j++){
  let c=mul(base[letters[j]],shifts[j]),T=new Map();
  for(const [k,u] of co)for(const [l,v] of [[-1,con(c)],[0,G(1,0,3)],[1,c]])T.set(k+l,add(T.get(k+l)||O,mul(u,v)));
  co=T;}return co;};
 const C=(q,k)=>q.get(k)||O;
 for(const [a,b] of [[unit(1,2),unit(1,3)],[unit(1,2),unit(2,3)],[unit(1,5),unit(3,5)],[unit(2,7),unit(6,7)]])for(const k of [3,4,5]){
  const nodes=[I,a,b],u=nodes.map(x=>pow(x,-k)),v=[sub(u[1],u[2]),sub(u[2],u[0]),sub(u[0],u[1])];
  const S=j=>dot(v,u.map(x=>pow(x,j)));ok(eq(S(0),O)&&eq(S(1),O),'two true pure rows');out.cofactorRows+=2;
  ok(eq(S(2),mul(mul(sub(u[0],u[1]),sub(u[0],u[2])),sub(u[1],u[2]))),'Vandermonde product');out.cofactorRows++;
  for(let b=2;b<=11;b++){let H=O;for(let i=0;i<=b-2;i++)for(let j=0;j<=b-2-i;j++)H=add(H,mul(mul(pow(u[0],i),pow(u[1],j)),pow(u[2],b-2-i-j)));
   ok(eq(S(b),mul(S(2),H)),'extra gain monomial factor');out.extraGainDividedDifferences++;}
  for(const b of [0,1,2])for(let m=k;m<=k+1;m++)for(let j=0;j<=m;j++){
   const w=[...Array(j).fill(0),...Array(m-j).fill(1)];
   const direct=re(dot(v.map(con),nodes.map(z=>C(series(w,w.map(()=>pow(z,b))),k))));
   const analytic=re(mul(con(S(b)),C(series(w,w.map(()=>I)),k)));
   ok(eq(direct,analytic)&&(b>1||eq(direct,O)),'physical ordered word at pure gain');out.physicalPureWordCells++;}
  for(const b of [1,2])for(let p=0;p<3;p++)for(let q=0;q<3;q++){let cs=nodes.map(z=>C(series([p,q],[I,pow(z,b)]),k));
   ok(cs.every(x=>eq(x,O)),'pair sees forbidden k');out.physicalPairBlindCells++;}
 }
 const layer=(x,n)=>{let u=0;while(x*2**(u+1)<=n)u++;return u;};
 // Rational finite-circle fixtures, stopping below their first exact return.
 for(const N of [23,31,47,61,97,127])for(const a of [1,3,7])for(const b of [2,8,13])for(const K of [5,11,19]){
  let nod=[0,a,b], gamma=[], GG=N*N, lists=[];
  for(let g=0;g<3;g++){let dif=nod.filter((_,j)=>j!==g).map(x=>(N+nod[g]-x)%N),list=[];
   for(let k=1;k<=K;k++){let raw=dif.map(d=>(k*d)%N),x=raw.map(n=>Math.min(n,N-n)),prod=x[0]*x[1];
    ok(prod>0,'fixture exact return');GG=Math.min(GG,prod);gamma[k]=Math.min(gamma[k]||Infinity,prod);
    list.push({u:layer(x[0],N),v:layer(x[1],N),sign:raw.map(n=>n*2>N?1:0).join('')});}lists.push(list);}
  for(const list of lists){const box=new Map();for(const p of list){let key=[p.u,p.v,p.sign].join(':');box.set(key,(box.get(key)||0)+1);}
   for(const [key,c] of box){let [u,v]=key.split(':').map(Number); // bounding area = 2^(-u-v).
    ok(c*GG*2**(u+v)<=3*N*N,'too many points in a signed rectangle');out.dyadicSignedRectangles++;}}
  const scale=100000n,G2=BigInt(GG)**2n;let upper=0n;for(let k=1;k<=K;k++){const t=BigInt(gamma[k])**2n;upper+=(scale*G2+t-1n)/t;}
  let L=0;while(GG*2**L<N*N)L++;ok(upper<=128n*scale*BigInt(1+L),'weighted packing sum');out.finiteProductPackingBounds++;
 }
 for(const N of [8,16,32,64])for(let r=2;r<=12;r++){
  const den=BigInt(4*N*N),uD=2n**BigInt(r);let cnt=0n,second=0n;
  for(let i=1;i<=N;i++)for(let j=1;j<=N;j++){let x=BigInt(i*j);
   if(x*uD<=den){cnt++;second+=uD*uD;}else{let t=x*x;second+=(den*den+t-1n)/t;}}
  ok(cnt*uD<=8n*BigInt(r+1)*BigInt(N*N),'finite uniform folded-square hyperbola tail');out.hyperbolaTailTests++;
  ok(second<=16n*BigInt(N*N)*BigInt(r+1)*uD,'finite uniform truncated inverse-square moment');out.truncatedMomentTests++;
 }
 return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(check(),null,2));
