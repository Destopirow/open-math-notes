// Run under Node or V8. Exact BigInt outward interval arithmetic; author §4.9 regression.
const P=1n<<16384n, I=(x)=>[x*P,x*P];
const floor=(a,b)=>{if(b<0n)return floor(-a,-b); if(!b)throw Error("zero"); return a>=0n?a/b:-((-a+b-1n)/b)};
const ceil=(a,b)=>-floor(-a,b);
const mn=(xs)=>xs.reduce((a,b)=>a<b?a:b), mx=(xs)=>xs.reduce((a,b)=>a>b?a:b);
const add=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-b,-a], sub=(a,b)=>add(a,neg(b));
const mul=([a,b],[c,d])=>{const p=[a*c,a*d,b*c,b*d];return [floor(mn(p),P),ceil(mx(p),P)]};
const div=([a,b],[c,d])=>{if(c<=0n)throw Error("nonpositive divisor");const z=[[a,c],[a,d],[b,c],[b,d]];return [mn(z.map(([u,v])=>floor(u*P,v))),mx(z.map(([u,v])=>ceil(u*P,v)))]};
const isqrt=(a)=>{if(a<0n)throw Error("negative radicand"); if(!a)return a;let b=1n<<BigInt(Math.ceil(a.toString(2).length/2));while(true){const c=(b+a/b)>>1n;if(c>=b)return b;b=c}};
const sq=(a)=>mul(a,a), rt=([a,b])=>[isqrt(a*P),isqrt(b*P)+1n], q=(a,b)=>div(I(BigInt(a)),I(BigInt(b)));
const assert=(v,msg)=>{if(!v)throw Error(msg)};
const lt=(u,v)=>u[1]<v[0], abs=(u)=>[u[0]>0n?u[0]:u[1]<0n?-u[1]:0n,mx([u[1],-u[0]])];
const cosSin=(t)=>[div(sub(I(1n),sq(t)),add(I(1n),sq(t))),div(mul(I(2n),t),add(I(1n),sq(t)))];
const rot=([c,s],[d,t])=>[sub(mul(c,d),mul(s,t)),add(mul(c,t),mul(s,d))];

const Cx=([a,b],[c,d])=>[sub(mul(a,c),mul(b,d)),add(mul(a,d),mul(b,c))];
const term=(h,l,u)=>Cx([h,add(l,u)],[h,neg(u)]);
const middle=([a,b])=>{const m=(a+b)/2n;return [m,m]};
function sins(x){
 const a=sq(x);let s=x,c=I(1n),ts=x,tc=I(1n);
 for(let k=1;k<=40;k++){
  ts=div(neg(mul(ts,a)),I(BigInt(2*k*(2*k+1))));
  tc=div(neg(mul(tc,a)),I(BigInt((2*k-1)*(2*k))));
  s=add(s,ts);c=add(c,tc);
 }
 // Uniform Taylor tail bound below 2^-200 at |x|<= 1.26.
 const E=P>>200n;
 return [[c[0]-E,c[1]+E],[s[0]-E,s[1]+E]];
}
let yes=0,no=0,points=0;
const cases=[[[1,2,3],3],[[2,4,8],7],[[1,7,11,13],20],[[2,5,9,12,15],1],[[1001,100003,1000003],101004],[[1,1],2]];
for(const [w,B] of cases){
 const n=w.length,S=w.reduce((a,b)=>a+b,0);
 const e=q(1,BigInt(100*n*(S+1))**100n),e2=sq(e),e4=sq(e2),one=I(1n),L=q(1,4*n);
 const K=div(mul(I(4n),sq(L)),add(one,sq(L)));
 const [h0,s0]=cosSin(q(1,100*n)),lg=add(s0,div(e4,s0));
 const hh=w.map(x=>cosSin(mul(e,q(x,2))));
 const [co,si]=sins(q(5,2*n));const [cl,sl]=Cx([co,si],[h0,neg(s0)]);
 const l0=middle(add(s0,div(mul(h0,sl),cl)));
 // Enclose rather than assume the accepted target angle for the ordinary connector:
 const actual=term(h0,l0,neg(s0));
 const [cA,sA]=sins(q(501,200*n)),[cB,sB]=sins(q(499,200*n));
 assert(lt(I(0n),Cx(actual,[cB,neg(sB)])[1])&&lt(Cx(actual,[cA,neg(sA)])[1],I(0n)),"connector tuning");
 let base=[one,I(0n)];for(const [h,s] of hh)base=Cx(base,term(h,L,neg(s)));
 for(let i=0;i<n;i++)base=Cx(base,term(h0,l0,neg(s0)));
 base=Cx(base,term(h0,lg,neg(s0)));
 const shift=mul(q(1,2),add(mul(K,mul(e,I(BigInt(B)))),div(e2,I(100n))));
 const [real,imag]=Cx([neg(base[0]),base[1]],[one,shift]);
 const ltune=middle(div(imag,real));
 assert(lt(q(1,4),ltune)&&lt(ltune,q(1,2)),"tune length");
 const vmax=sub(sq(lg),sq(s0));assert(lt(e4,vmax)&&lt(vmax,mul(I(3n),e4)),"guard");
 for(let mask=0;mask<1<<n;mask++){
  let a=0;for(let i=0;i<n;i++)if(mask>>i&1)a+=w[i];
  for(const k of [0,1,4])for(const sg of [-1,1]){
   const d=mul(q(k,4),e4);let z=[one,I(0n)];
   for(let i=0;i<n;i++){const [h,s]=hh[i],u=k?rt(add(sq(s),d)):s;z=Cx(z,term(h,L,((mask>>i)&1)?u:neg(u)));}
   const v=k?rt(add(sq(s0),d)):s0;
   for(let i=0;i<n;i++)z=Cx(z,term(h0,l0,neg(v)));
   z=Cx(z,term(h0,lg,neg(v)));
   const u=k?rt(d):I(0n); z=Cx(z,term(one,ltune,sg>0?u:neg(u)));
   assert(lt(z[0],I(0n)),"not near half-angle pi");
   const sign=a!==B?(a<B?1:-1):sg<0||k===0?1:-1;
   assert(sign>0?lt(z[1],I(0n)):lt(I(0n),z[1]),"oriented discrepancy");
   points++;
  }
  if(a===B)yes++;else no++;
 }
}
console.log("target masks",yes,"nontarget masks",no,"exact half-angle interval checks",points);