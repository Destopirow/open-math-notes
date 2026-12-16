// Run with Node.js: node verify-examples.mjs
// Exact arithmetic and exhaustive subset/chain search on two tiny examples.
function rank(rows, n) {
  const b = rows.map(r => r.map(BigInt));
  let p = 0;
  for (let j = 0; j < n && p < b.length; ++j) {
    const k = b.findIndex((r,i) => i >= p && r[j] !== 0n);
    if(k < 0) continue;
    [b[k], b[p]] = [b[p], b[k]];
    for (let i = p + 1; i < b.length; ++i) {
      const x = b[i][j], u = b[p][j];
      for (let c = j; c < n; ++c) b[i][c] = u*b[i][c] - x*b[p][c];
    }
    ++p;
  }
  return p;
}
function exact(blocks, y, n, hUnits, betaUnits) {
  const hits=[];
  for(let mask=0;mask<2**blocks.length;mask++) {
    const rows=blocks.flatMap((b,i) => (mask>>i)&1 ? b:[]);
    const r=rank(rows,n);
    if(rank([...rows,...y],n)!==r) continue;
    const cost=hUnits*r+betaUnits.reduce((a,b,i) => a+(((mask>>i)&1)?0:b),0);
    hits.push({mask,cost});
  }
  const cost=Math.min(...hits.map(x=>x.cost));
  const opt=hits.filter(x=>x.cost===cost).map(x=>x.mask);
  const chain=[];
  for(const s of opt) chain.push(1+Math.max(0,...opt.slice(0,chain.length).map((t,j)=>((s&t)===t)?chain[j]:0)));
  return {cost, power:cost-hUnits*n, log:Math.max(...chain)-1, opt};
}
function expect(label, got, want) {
  for (const [k,v] of Object.entries(want)) if(JSON.stringify(got[k])!==JSON.stringify(v))
    throw new Error(label+': '+JSON.stringify(got));
  console.log(label,got);
}
const e1=[1,0,0], e2=[0,1,0], e3=[0,0,1], E=[e1,e2,e3];
for(let s=0;s<=3;s++) {
  expect('orthogonal support '+s,exact(E.map(x=>[x]),[Array.from({length:3},(_,i)=>+(i<s))],3,1,[1,1,1]),{power:0,log:3-s});
}
const B=[[e1],[[1,0,1]],[e2],[[0,1,1]]];
expect('nonorthogonal e3, sixteenths',exact(B,[e3],3,8,[1,1,1,1]),{cost:18,power:-6,log:0,opt:[3,12]});
expect('nonorthogonal e1, sixteenths',exact(B,[e1],3,8,[1,1,1,1]),{cost:11,power:-13,log:0,opt:[1]});
