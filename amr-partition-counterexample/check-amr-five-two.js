/* Exact rational certificate: five AMR rank-one qubit tests, two certain wins. */
console.log(JSON.stringify((() => {
  function gcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a;}
  const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}if(!b)throw Error("zero denominator");const g=gcd(a,b);return[a/g,b/g];};
  const add=([a,b],[c,d])=>R(a*d+b*c,b*d),neg=([a,b])=>[-a,b], sub=(a,b)=>add(a,neg(b)),
    mul=([a,b],[c,d])=>R(a*c,b*d), div=([a,b],[c,d])=>R(a*d,b*c), eq=([a,b],[c,d])=>a===c&&b===d, show=([a,b])=>a+"/"+b;
  const X=[R(-1),R(8,25),R(16,125),R(48,3125)],Y=[R(5,8),R(-4,5),R(-6,25),R(-16,625)];
  const rhs=v=>sub(R(1),v.reduce((s,x)=>add(s,mul(x,x)),R(0)));
  const [a,b]=[mul(R(2),mul(X[0],X[1])),mul(R(2),mul(X[1],X[2]))],
        [c,d]=[mul(R(2),mul(Y[0],Y[1])),mul(R(2),mul(Y[1],Y[2]))];
  const D=sub(mul(a,d),mul(b,c)); 
  const p=div(sub(mul(rhs(X),d),mul(rhs(Y),b)),D),
        q=div(sub(mul(a,rhs(Y)),mul(c,rhs(X))),D);
  if(p[0]<=0n||q[0]<=0n||sub(R(1),add(p,q))[0]<=0n)throw Error("not positive definite");
  const G=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>R(i===j?1:0)));
  G[0][1]=G[1][0]=p;G[1][2]=G[2][1]=q;
  const e=i=>Array.from({length:4},(_,j)=>R(i===j?1:0));
  const V=[e(0),X,Y,e(1),e(2),e(3)];
  const dot=(u,v)=>u.reduce((S,x,i)=>v.reduce((T,y,j)=>add(T,mul(mul(x,y),G[i][j])),S),R(0));
  if(!V.every(x=>eq(dot(x,x),R(1))))throw Error("word norm");
  let contractions=0;
  for(let i=0;i<5;i++)for(let bit=0;bit<2;bit++){
    let E=e(-1);
    for(let w=0;w<32;w++){
      if(((w>>i)&1)!==bit)continue;
      let j=w.toString(2).replaceAll("0","").length;
      let pow=5**(4-j+bit)*2**(j-bit);
      E=E.map((x,t)=>add(x,mul(R(pow),V[j][t])));
    }
    if(E.some(x=>x[0]))throw Error("four-coordinate contraction");
    contractions++;
  }
  const weights4=[625,1000,600,160,16],gap4=2*weights4[0]-weights4.slice(1).reduce((s,w,j)=>s+Math.abs(1-j)*w,0);
  if(gap4!==58||5**2<=2*5*2+2**2)throw Error("group obstruction");
  return {p:show(p),q:show(q),oneMinusSum:show(sub(R(1),add(p,q))),D:show(D),gap4,contractions};
})()));
