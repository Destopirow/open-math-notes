function run() {
  function tests(p0,q0,L) {
    const a=[];
    for(let p=-p0;p<=p0;p+=2) for(let q=-q0;q<=q0;q+=2) {
      const w=(34+6*L-p*p-4*p*q-q*q)/12;
      if(Number.isInteger(w)&&0<=w&&w<=L) a.push([p,q,w]);
    }
    return a;
  }
  function assert(ok) { if(!ok) throw Error("verification mismatch"); }
  const u=tests(13,25,2), v=tests(16,22,11), z=tests(19,19,14);
  const weights=x=>[...new Set(x.map(r=>r[2]))].sort((a,b)=>a-b).join(",");
  assert(weights(u)==="0,2" && weights(v)==="0,1,3,4,7,8,9,11" &&
         weights(z)==="0,2,6,8,10,12,14");
  assert(u.every(([p,q,w])=>w!==0||Math.abs(p)!==13));
  const sq=u.filter(([p,q,w])=>w===2&&p>0&&Math.abs(q)<=9)
      .map(([p,q])=>[p*p,q*q].join(",")).sort().join(";");
  assert(sq==="1,49;1,9;169,9;49,1;9,1");
  assert(v.filter(x=>x[2]===0).map(([p,q])=>[p,q].join(",")).sort().join(";")
      ==="-10,0;0,-10;0,10;10,0");
  const pairs=z.filter(x=>x[2]===0).map(([p,q])=>[p,q]);
  assert(pairs.map(x=>x.join(",")).sort().join(";")
      ==="-1,-9;-1,13;-13,1;-9,-1;1,-13;1,9;13,-1;9,1");
  const pc=[0,1,1,2,1,2,2,3], plus=Array(8).fill(19),minus=Array(8).fill(19);
  const sig=Array.from({length:8},(_,k)=>Array.from({length:8},(_,x)=>pc[k&x]&1?-1:1));
  let checked=0,good=0;
  function rec(k) {
    if(k===8) {
      checked++;
      for(let x=0;x<8;x++) if(plus[x]<0||minus[x]<0||plus[x]%8||minus[x]%8) return;
      good++;
      return;
    }
    for(const [p,q] of pairs) {
      for(let x=0;x<8;x++) {plus[x]+=p*sig[k][x];minus[x]+=q*sig[k][x];}
      rec(k+1);
      for(let x=0;x<8;x++) {plus[x]-=p*sig[k][x];minus[x]-=q*sig[k][x];}
    }
  }
  rec(1);
  assert(checked===2097152&&good===0);
  return {checked,good};
}

console.log(JSON.stringify(run()));
