function verify() {
  function check(c, msg) { if (!c) throw new Error(msg); }
  // The four graph columns are (00,01,10,11), in low-to-high bit order.
  // In these two examples each edge has a fixed nonzero probability across its support.
  // Therefore any nonzero prefix likelihood is a positive scalar times its support mask.
  function profile(modified) {
    const n=16, end=15, adj=Array.from({length:n},()=>[]);
    function edge(u,v,label,mask=15) {adj[u].push([v,label,mask]);}
    for(let i=0;i<3;i++) {
      const s=5*i, r0=s+1, r1=s+2, u=s+3, v=s+4;
      let mask0=0;
      for(let g=0;g<4;g++) {
        let x=g>>1, y=g&1, z=[x,y,x^y][i];
        if(z===0) mask0|=1<<g;
      }
      const stem=modified&&i===2?'B':'K';
      edge(s,r0,stem,mask0);edge(s,r1,stem,15^mask0);
      edge(r0,u,'K');edge(r1,u,'K');
      edge(u,v,'A');edge(u,end,'K');edge(v,u,modified&&i===2?'A':'B');
    }
    const q=[],seen=new Set(), masks=new Set();
    function put(v,a,b,m) {if(!m)return;const k=[v,a,b,m].join(',');if(!seen.has(k)){seen.add(k);q.push([v,a,b,m]);}}
    for(let v=0;v<n;v++) put(v,0,0,15);
    for(let h=0;h<q.length;h++) {
      const [u,a,b,m]=q[h]; if(a===n&&b===n)masks.add(m);
      for(const [v,l,f] of adj[u]) put(v,Math.min(n,a+(l==='A')),Math.min(n,b+(l==='B')),m&f);
    }
    return [...masks].sort((a,b)=>a-b);
  }
  function rank(masks) {
    const w=masks.map(x=>Array.from({length:4},(_,j)=>BigInt((x>>j)&1)));
    let i=0;
    for(let j=0;j<4&&i<w.length;j++){
      let k=i;while(k<w.length&&w[k][j]===0n)k++;
      if(k===w.length)continue;
      [w[k],w[i]]=[w[i],w[k]];
      for(let l=i+1;l<w.length;l++) {
        const a=w[i][j],b=w[l][j];
        for(let t=j;t<4;t++)w[l][t]=a*w[l][t]-b*w[i][t];
      }
      i++;
    }
    return i;
  }
  const first=profile(false), second=profile(true);
  const pair=[...new Set([...second,6,9])]; // third start + a separate full-label path
  check(first.join()==='3,5,6,9,10,12,15','original prefix masks');
  check(second.join()==='3,5,10,12,15','changed prefix masks');
  check(rank(first)===4&&rank(second)===3&&rank(pair)===4,'ranks');
  check(second.every(m=>[1,-1,-1,1].reduce((s,a,j)=>s+a*((m>>j)&1),0)===0),'kernel');
  return {base:{masks:first,rank:rank(first)},moved:{masks:second,rank:rank(second)},pairedRank:rank(pair)};
}
console.log(JSON.stringify(verify()));
