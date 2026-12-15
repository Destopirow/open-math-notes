// Run under Node or V8. Exact BigInt outward interval arithmetic; author regression.
const P=1n<<12288n, I=(x)=>[x*P,x*P];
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
function exactSide(u){return [(u[0]+u[1])/2n,(u[0]+u[1])/2n]}
const tests=[[[1,2,3],3],[[2,4,8],7],[[1,7,11,13],20],[[2,5,9,12,15],1],[[1001,100003,1000003],101004]];
let good=0,bad=0,observed=0;
for(const [ws,target] of tests){
 const n=ws.length,S=ws.reduce((a,b)=>a+b,0), t=q(1,100*n);
 const C=q(1,BigInt(100*n*(S+1))**100n),e=sq(C),rh=cosSin(div(C,I(1024n))),rho=rot(rh,rh),s=mul(C,rho[1]);
 const bh=cosSin(t), B=rot(bh,bh), ds=cosSin(div(t,I(2n))), c=div(I(1n),ds[0]);
 const A1=div(B[1],rot(B,[ds[0],neg(ds[1])])[1]), A0=div(B[1],rot(B,ds)[1]),G=sub(A1,A0);
 assert(lt(q(1,5),G),"G");assert(lt(div(e,I(512n)),s)&&lt(s,div(e,I(128n))),"s");
 let ph=rh;for(let i=0;i<4*n-2;i++)ph=rot(ph,bh);
 const a=neg(ph[0]),b=ph[1],D=mul(e,add(mul(A0,I(BigInt(S))),mul(G,I(BigInt(target)))));
 const q0=(x,y)=>rt(sub(add(sq(x),sq(y)),mul(I(2n),mul(a,mul(x,y)))));
 const mid=div(C,I(2n)),qL=exactSide(q0(I(1n),mid)),qR=exactSide(q0(add(I(1n),D),add(mid,mul(s,q(3,5)))));
 const F=(q,x)=>add(mul(a,x),rt(sub(sq(q),sq(mul(b,x)))));
 for(let mask=0;mask<(1<<n);mask++){
  let total=0;for(let i=0;i<n;i++)if(mask>>i&1)total+=ws[i];
  const ends=[];
  for(const z of [q(1,4),q(1,2),q(9,10)]){
   const y0=mul(C,z),u=F(qL,y0);
   assert(lt(abs(sub(u,I(1n))),mul(I(2n),C)),"guard");
   let x=u;
   for(let i=0;i<n;i++){
    const a0=mul(B[1],rt(sub(sq(c),sq(x))));
    const g=add(mul(B[0],x),(mask>>i&1)?a0:neg(a0));
    const d=add(c,mul(e,I(BigInt(ws[i]))));
    const out=add(mul(B[0],g),mul(B[1],rt(sub(sq(d),sq(g)))));
    const conn=div(I(1n),bh[0]);
    const X=(v)=>add(mul(B[0],v),mul(B[1],rt(sub(sq(conn),sq(v)))));
    if(i+1<n){
     const back=X(X(out));
     assert(!lt(back,out)&&!lt(out,back),"connector identity enclosure");
    }
    x=out; // use algebraic identity instead of widened connector interval
   }
   const pred=mul(e,add(mul(A0,I(BigInt(S))),mul(G,I(BigInt(total)))));
   assert(lt(abs(sub(sub(x,u),pred)),div(s,I(100n))),"drift");
   const y=F(qR,x),diff=sub(y,y0), upper=sub(add(mul(rho[0],y0),mul(rho[1],rt(sub(sq(C),sq(y0))))),y0);
   if(total===target){assert(lt(mul(s,q(57,100)),diff)&&lt(diff,mul(s,q(63,100))),"target"); ends.push(sub(diff,upper));}
   else assert(lt(mul(s,I(2n)),abs(diff)),"wrong sum crosses acceptance cap");
   observed++;
  }
  if(total===target){assert(lt(ends[0],I(0n))&&lt(I(0n),ends[2]),"no IVT crossing");good++} else bad++;
 }
}
console.log("target masks",good,"nontarget masks",bad,"exact interval point checks",observed);
