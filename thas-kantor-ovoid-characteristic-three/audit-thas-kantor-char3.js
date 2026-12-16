'use strict';
// Run: node audit-thas-kantor-char3.js
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=x=>((x%3)+3)%3;
function field(q){
  // F9 = F3[j]/(j^2+j+2), not the author's model.
  const add=(x,y)=>q===3?mod(x+y):mod((x%3)+(y%3))+3*mod((x/3|0)+(y/3|0));
  const neg=x=>add(x,x);
  const sub=(x,y)=>add(x,neg(y));
  const mul=(x,y)=>{
    if(q===3)return mod(x*y);
    const a=x%3,b=x/3|0,c=y%3,d=y/3|0;
    return mod(a*c+b*d)+3*mod(a*d+b*c-b*d);
  };
  function p(x,n){let z=1;while(n-- >0)z=mul(z,x);return z;}
  const els=Array.from({length:q},(_,i)=>i);
  const inv=x=>p(x,q-2);
  const sum=(...xs)=>xs.reduce(add,0), prod=(...xs)=>xs.reduce(mul,1);
  assert(els.slice(1).every(x=>mul(x,inv(x))===1),'field inverse');
  const ns=els.filter(x=>p(x,(q-1)/2)===2);
  return {q,add,neg,sub,mul,p,els,inv,sum,prod,ns};
}
function univariate(k){
  const {q,els,p,sum,mul,ns}=k;
  let fixed=0, fixedWithoutU2=0, fixedQuartic=0, checks=0;
  const squareCatalog=new Set();
  for(const t of ns)for(const g0 of els)for(const g1 of els)for(const g2 of els){
    const g=[g0,g1,g2], f=[0,0,0,0,0];
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)f[i+j]=k.add(f[i+j],k.prod(t,g[i],g[j]));
    squareCatalog.add(f.join(','));
  }
  for(const a of els)for(const b of els)for(const c of els)for(const d of els)for(const e of els){
    const f=[a,b,c,d,e]; checks++;
    if(els.every(x=>ns.includes(f.reduceRight((v,z)=>k.add(mul(v,x),z),0)))){
      fixed++;
      if(e){fixedQuartic++;}
      if(!c){
        fixedWithoutU2++;
        assert(!b&&!d&&!e,'no U^2 nonsquare quartic must be constant');
      }
      assert(squareCatalog.has(f.join(',')),'quartic fixed nonsquare must be a scaled square');
    }
  }
  const exponentChecks=els.flatMap(a=>els.flatMap(b=>els.map(c=>[a,b,c]))).filter(([a])=>a);
  for(const [a,b,c] of exponentChecks){
    assert(sum(p(b,2),k.prod(2,a,c))===k.sub(p(b,2),mul(a,c)),'discriminant comparison');
    if(sum(p(b,2),k.prod(2,a,c))===0)
      assert(els.some(x=>sum(k.prod(a,x,x),mul(b,x),c)===0),'zero discriminant root');
  }
  assert(fixed===148&&fixedQuartic===144&&fixedWithoutU2===4,'complete F9 counts');
  return {checks,fixed,fixedQuartic,fixedWithoutU2,exponentChecks:exponentChecks.length};
}
function ovoid(k){
  const {q,els,p,add,sub,sum,mul,prod,neg,inv,ns}=k;
  const all=els.flatMap(x=>els.flatMap(y=>els.map(z=>[x,y,z])));
  let pairs=0, normChecks=0, degreeBasisChecks=0;
  for(const delta of ns){
    const mu=inv(delta);
    const normal=([x,y,z])=>[x,
      sum(prod(2,x,z),prod(y,z,z),neg(mul(mu,p(y,3)))),
      sum(neg(prod(2,x,y)),prod(y,y,z),neg(mul(delta,p(z,3))))];
    const source=([X,Y,Z])=>[Z,
      sum(neg(mul(mu,p(Y,3))),prod(X,X,Y),neg(mul(X,Z))),
      sum(neg(mul(delta,p(X,3))),prod(X,Y,Y),mul(Y,Z))];
    const outputs=all.map(a=>{
      const f=normal(a),b=source(a.slice().reverse());
      assert(f.every((x,i)=>x===b[i]),'source label reversal');
      return f;
    });
    for(const v of els)for(const w of els){
      if(v||w){
        const norm=sub(p(v,2),prod(delta,w,w));
        assert(norm!==0&&ns.includes(prod(mu,norm,norm)),'fixed nonsquare norm');
        normChecks++;
      }
    }
    // Compare the original Q^+ polar value (negative) to the midpoint gap.
    for(let j=0;j<all.length;j++)for(let i=0;i<j;i++){
      const A=all[i],B=all[j],F=outputs[i],G=outputs[j],v=A.map((a,l)=>sub(a,B[l]));
      const [u,V,W]=v, y=prod(2,add(A[1],B[1])), z=prod(2,add(A[2],B[2]));
      const polar=sum(...A.map((a,l)=>mul(a,sub(G[l],F[l]))),...B.map((a,l)=>mul(a,sub(F[l],G[l]))));
      const norm=sub(p(V,2),prod(delta,W,W));
      const gap=sub(p(sum(u,mul(V,z),neg(mul(W,y))),2),prod(mu,norm,norm));
      assert(polar!==0&&gap===neg(polar),'ambient polar / midpoint norm');
      pairs++;
    }
  }
  // Independently compare midpoint expansion over the base field on every
  // unit output vector times every degree <=3 monomial.
  const a=field(3);
  const grid=a.els.flatMap(x=>a.els.flatMap(y=>a.els.map(z=>[x,y,z])));
  const dot=(x,y)=>a.sum(...x.map((u,j)=>a.mul(u,y[j])));
  const mon=(x,pow)=>a.prod(...x.map((u,j)=>a.p(u,pow[j])));
  for(let e0=0;e0<=3;e0++)for(let e1=0;e0+e1<=3;e1++)for(let e2=0;e0+e1+e2<=3;e2++){
    const exp=[e0,e1,e2];
    for(const x of grid)for(const v of grid)for(let output=0;output<3;output++){
      const plus=x.map((a0,j)=>a.add(a0,a.mul(2,v[j]))), minus=x.map((a0,j)=>a.sub(a0,a.mul(2,v[j])));
      const partial=exp.map((e,j)=>e?a.mul(e%3,mon(x,exp.map((v,l)=>v-(j===l)))):0);
      const cubic=e0+e1+e2===3?mon(v,exp):0;
      assert(a.mul(v[output],a.sub(mon(plus,exp),mon(minus,exp)))===a.mul(v[output],a.add(dot(partial,v),cubic)),'midpoint monomial');
      degreeBasisChecks++;
    }
  }
  return {q,params:ns.length,pairs,normChecks,degreeBasisChecks};
}
const F9=field(9);
console.log(JSON.stringify({quartics:univariate(F9),ovoids:[ovoid(field(3)),ovoid(F9)]},null,2));