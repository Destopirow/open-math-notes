// Independent finite certificate. Node >=14, no dependencies, no floats in assertions.
// Actual complex EDGE factors (not author's half-angle product).
let P;
const assert=(x,s)=>{if(!x)throw Error(s)};
const fl=(a,b)=>{assert(b>0n,"denominator");return a>=0n?a/b:-((-a+b-1n)/b)};
const cl=(a,b)=>-fl(-a,b);
const Q=(a,b=1)=>{a=BigInt(a)*P;b=BigInt(b);return[fl(a,b),cl(a,b)]};
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]], neg=x=>[-x[1],-x[0]], sub=(x,y)=>add(x,neg(y));
const lo=a=>a.reduce((x,y)=>x<y?x:y),hi=a=>a.reduce((x,y)=>x>y?x:y);
const ends=(x,y,f)=>[f(x[0],y[0]),f(x[0],y[1]),f(x[1],y[0]),f(x[1],y[1])];
const mul=(x,y)=>{const t=ends(x,y,(a,b)=>a*b);return[fl(lo(t),P),cl(hi(t),P)]};
const sq=x=>mul(x,x);
const div=(x,y)=>[lo(ends(x,y,(a,b)=>fl(a*P,b))),hi(ends(x,y,(a,b)=>cl(a*P,b)))];
const root=n=>{assert(n>=0n,"sqrt radicand");if(!n)return 0n;
  let x=1n<<BigInt((n.toString(2).length+1)>>1),y;
  while((y=(x+n/x)>>1n)<x)x=y;
  return x};
const rt=x=>[root(x[0]*P),root(x[1]*P)+1n];
const pos=x=>x[0]>0n,lt=(x,y)=>x[1]<y[0],contains=(x,y)=>x[0]<=y[0]&&x[1]>=y[1];
const point=x=>{const a=(x[0]+x[1])/2n;return[a,a]};
const prod=([a,b],[c,d])=>[sub(mul(a,c),mul(b,d)),add(mul(a,d),mul(b,c))];
const conj=([a,b])=>[a,neg(b)];
const norm2=([a,b])=>add(sq(a),sq(b));
function circle(p){
  const z=sq(p),a=add(Q(1),z);
  return [div(sub(Q(1),z),a),div(mul(Q(2),p),a)];
}
// For these independently chosen fixture connector values only, absolute atan error < 2^-60.
function smallAtan(x){
  assert(!lt(x,Q(-1,2))&&!lt(Q(1,2),x)&&x[1]<=P/2n&&x[0]>=-P/2n,"atan range");
  const u=neg(sq(x));let pow=x,sum=x;
  for(let k=1;k<34;k++){pow=mul(pow,u);sum=add(sum,div(pow,Q(2*k+1)))}
  const er=P>>60n;
  return [sum[0]-er,sum[1]+er];
}
function atan(x,pi){
  if(x[1]<0n)return neg(atan(neg(x),pi));
  if(lt(Q(1),x))return sub(div(pi,Q(2)),atan(div(Q(1),x),pi));
  if(lt(Q(1,2),x))return add(div(pi,Q(4)),smallAtan(div(sub(x,Q(1)),add(x,Q(1)))));
  return smallAtan(x);
}
// V_next/V, computed directly from n=V/(h+it), E=i L n.
function edge(h,t,L){
  const a=add(sq(h),sq(t));
  return [div(add(sq(h),mul(t,add(t,L))),a),div(mul(h,L),a)];
}
function steps(h,t,L){return [edge(h,t,L),edge(h,neg(add(t,L)),L)]}
function pa(h,t,L){const [x,y]=steps(h,t,L);assert(pos(x[1])&&pos(y[1]),"each ray advances < pi");return prod(x,y)}
const cases=[[[1,1],2],[[2,4],3],[[1,3,8],0],[[2,4,8],14],[[1,1,3,5],2],[[99991,100003,100019],100004],[[1,5,6,9,21],26]];
// Rational L0 for n=2..5, fixed rather than calling the author's Taylor construction.
const LC={2:292178,3:109278,4:71890,5:54512};
let yes=0,no=0,stitches=0,draws=0,radii=0,guard=0;
for(const [w,B] of cases){
  const n=w.length,S=w.reduce((a,b)=>a+b,0),M=BigInt(100*n*(S+1)),D=M**100n;
  P=1n<<BigInt(4*D.toString(2).length+170);
  const one=Q(1),zero=Q(0),e=Q(1,D),e2=sq(e),e4=sq(e2),L=Q(1,4*n),K=div(mul(Q(4),sq(L)),add(one,sq(L)));
  const [h0,s0]=circle(Q(1,100*n)),Lg=add(s0,div(e4,s0)),L0=Q(LC[n],100000);
  const pi=sub(mul(Q(16),smallAtan(Q(1,5))),mul(Q(4),smallAtan(Q(1,239))));
  const d0=mul(Q(2),add(atan(div(sub(L0,s0),h0),pi),atan(div(s0,h0),pi)));
  assert(lt(Q(499,100*n),d0)&&lt(d0,Q(501,100*n)),"rational connector bracket");
  const data=w.map(a=>circle(Q(a,2n*D)));
  let b=[one,zero];for(const [h,s] of data)b=prod(b,pa(h,neg(s),L));
  for(let i=0;i<n;i++)b=prod(b,pa(h0,neg(s0),L0));
  b=prod(b,pa(h0,neg(s0),Lg));
  assert(contains(norm2(b),one),"baseline is a full unit rotation");
  const q=add(mul(K,mul(e,Q(B))),div(e2,Q(100)));
  // Full target ray rotation 2pi+atan(q); rotate baseline back and take the half tan
  // of remainder via sin/(1+cos). Finally choose an exact dyadic midpoint.
  const z=prod(conj(b),[one,q]);
  const ltBox=div(z[1],add(rt(add(one,sq(q))),z[0])),Lt=point(ltBox);
  assert(lt(Q(1,4),Lt)&&lt(Lt,Q(1,2)),"tune in bracket");
  assert(lt([0n,ltBox[1]-ltBox[0]],div(e2,Q(100000))),"tuning roundoff");
  assert(lt(Lg,rt(add(sq(s0),mul(Q(3),e4)))),"guard rejects d=3e^4");guard++;
  for(let mask=0;mask<(1<<n);mask++){
    let A=0;for(let i=0;i<n;i++)if(mask&(1<<i))A+=w[i];
    if(A===B)yes++;else no++;
    for(const [ua,ub] of [[0,1],[-1,4],[1,4],[-1,1],[1,1],[-6,5],[6,5]]){
      const t=mul(Q(ua,ub),e2),d=ua?sq(t):zero;
      const v=rt(add(sq(s0),d));
      const seq=[[one,t,Lt],[h0,neg(v),Lg]];
      for(let j=0;j<n;j++){
        const [h,s]=data[j],g=ua?rt(add(sq(s),d)):s;
        seq.push([h,mask&(1<<j)?g:neg(g),L],[h0,neg(v),L0]);
      }
      let r=[one,zero];
      for(let j=0;j<seq.length;j++){
        const [h,f,l]=seq[j],[k,u]=seq[(j+1)%seq.length];
        assert(pos(add(f,l)),"middle normal strictly turns");
        assert(pos(neg(add(mul(k,f),mul(h,u)))),"junction strictly turns");
        const rotation=pa(h,f,l); assert(contains(norm2(rotation),one),"pair returns original radius");
        r=prod(r,rotation);stitches+=2;radii++;
      }
      assert(lt(Q(9,10),r[0]),"full ray near a turn");
      const sign=A<B?1:A>B?-1:ua>0?-1:1;
      assert(pos(sign>0?r[1]:neg(r[1])),"discrepancy or IVT bracket sign");
      draws++;
    }
  }
}
console.log({cases:cases.length,yes,no,fullRaySigns:draws,pairRadiusInclusions:radii,localTurns:stitches,guard});
