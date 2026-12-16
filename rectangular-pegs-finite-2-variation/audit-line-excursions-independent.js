// Independent exact finite diagnostic, not a proof of the general estimate.
// Run with node audit-line-excursions-independent.js or Bun.
function twiceArea(p) {
  let s = 0n;
  for (let i=0; i<p.length; i++) {
    const [x,y]=p[i], [u,v]=p[(i+1)%p.length];
    s+=x*v-y*u;
  }
  return s;
}
function slope(a,b,c) {
  return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
}
function on(a,b,c) {
  return slope(a,b,c)===0n &&
    (c[0]-a[0])*(c[0]-b[0])<=0n && (c[1]-a[1])*(c[1]-b[1])<=0n;
}
function meet(a,b,c,d) {
  return on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)||
      (slope(a,b,c)*slope(a,b,d)<0n && slope(c,d,a)*slope(c,d,b)<0n);
}
function d2(a,b) { return (a[0]-b[0])**2n+(a[1]-b[1])**2n; }
function max(a,b) { return a>b?a:b; }
function verify(name,pointPairs,a,b,expected) {
  const p=pointPairs.map(q=>q.map(BigInt));
  const n=p.length, closed=d2(p[0],p[n-1])===0n;
  const h=([x,y])=>a*x+b*y;
  for(let i=1;i<n;i++) {
    if(d2(p[i-1],p[i])===0n) throw Error("constant edge");
    if(i>1 && (on(p[i-2],p[i-1],p[i])||on(p[i-1],p[i],p[i-2])))
      throw Error("adjacent overlap");
    for(let j=i+2;j<n;j++)
      if(!(closed&&i===1&&j===n-1) && meet(p[i-1],p[i],p[j-1],p[j]))
        throw Error("non-adjacent intersection");
  }
  const knots=[];
  for(let i=0;i<n;i++) if(h(p[i])===0n) knots.push(i);
  if(knots[0]!==0||knots.at(-1)!==n-1) throw Error("wrong line");
  let A=0n, charge=0n;
  const lobes=[];
  for(let j=1;j<knots.length;j++) {
    const u=knots[j-1], v=knots[j];
    if(v===u+1) continue;  // edge contained in the line
    const lobe=p.slice(u,v+1), signs=new Set(lobe.slice(1,-1).map(z=>h(z)>0n));
    if(signs.size!==1) throw Error("non-lobe");
    let diam=0n;
    for(const z of lobe) for(const w of lobe) diam=max(diam,d2(z,w));
    const s=twiceArea(lobe);
    if((s<0n?-s:s)>2n*diam) throw Error("unpaid area");
    lobes.push([s,diam]);
    A+=s; charge+=diam;
  }
  const D=Array(n).fill(0n);
  for(let j=1;j<n;j++) for(let i=0;i<j;i++) D[j]=max(D[j],D[i]+d2(p[j],p[i]));
  if(A!==twiceArea(p)||charge>D.at(-1)) throw Error("charge decomposition failed");
  const actual=[A,charge,D.at(-1),...lobes.flat()].join(",");
  if(actual!==expected) throw Error(name+": "+actual);
  console.log(name+": (2area, sum diameter^2, V2^2, (2area, diameter^2) per lobe) = "+actual);
}
verify("nested same-sign lobes",
   [[0,0],[0,3],[6,3],[6,0],[6,-1],[1,-1],[1,0],[1,2],[4,2],[4,0]],
   0n,1n,"-58,84,108,-36,45,-10,26,-12,13");
verify("endpoint-coincident lobe",[[0,0],[1,0],[1,1],[0,1],[0,0]],
   1n,1n,"2,2,4,2,2");
