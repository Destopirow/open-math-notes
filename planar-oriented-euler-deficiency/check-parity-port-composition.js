// Run with Node.js. Exact feasible-word and matching enumeration.
console.log(JSON.stringify((() => {
 const ck=(ok)=>{if(!ok)throw Error('port regression failed');}, pc=(x)=>{let n=0;while(x){x&=x-1;n++;}return n;};
 function ns(n,E) {
   const A=Array(n).fill(0);for(const [i,j] of E){A[i]|=1<<j;A[j]|=1<<i;}
   return Array.from({length:1<<n},(_,s)=>s).filter(s=>{
    const rows=A.filter((r,i)=>s>>i&1).map(r=>r&s);
    let at=0;for(let j=0;j<n;j++){
      const i=rows.findIndex((r,i)=>i>=at&&(r>>j&1));if(i<0)continue;
      [rows[i],rows[at]]=[rows[at],rows[i]];
      for(let i=at+1;i<rows.length;i++)if(rows[i]>>j&1)rows[i]^=rows[at];
      at++;
    } return at===rows.length;
   });
 }
 function H(n,F,f){const S=new Set(F),A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(S.has(f^(1<<i)^(1<<j))){A[i]|=1<<j;A[j]|=1<<i;}return A;}
 function nu(A){
   const memo=new Map([[0,0]]);
   function dp(S){
    if(memo.has(S))return memo.get(S);
    const i=31-Math.clz32(S&(-S)),T=S^(1<<i);
    let k=dp(T),B=A[i]&T;
    while(B){const j=B&(-B);B^=j;k=Math.max(k,1+dp(T^j));}
    memo.set(S,k);return k;
   }return dp((1<<A.length)-1);
 }
 function mus(n,F){let v=n;for(const f of F)for(const g of F)v=Math.min(v,n-pc(f^g));return v;}
 function bet(n,F){return Math.max(...F.map(f=>n-2*nu(H(n,F,f))));}
 function adword(w) {
   const n=1+Math.max(...w), ps=Array.from({length:n},()=>[]);w.forEach((v,i)=>ps[v].push(i));
   const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const [l,r]=ps[i],p=ps[j];if((l<p[0]&&p[0]<r)!==(l<p[1]&&p[1]<r))E.push([i,j]);}
   return ns(n,E);
 }
 const gadgets=[[0,3,2,0,2,1,3,1],[0,1,2,4,5,1,3,4,0,2,3,5]];
 let trials=0, edges=0, strict=0;
 for(const w of gadgets){
  const q=1+Math.max(...w), g=adword(w), gSet=new Set(g), M=(1<<q)-1;
  ck(g.some(z=>gSet.has(M^z))&&bet(q,g)===0);
  for(let n=1;n<=4;n++){
   const allE=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)allE.push([i,j]);
   for(let lob=0;lob<1<<allE.length;lob++){
    const f=ns(n,allE.filter((e,i)=>lob>>i&1)),oldB=bet(n,f),oldM=mus(n,f);
    for(let v=0;v<n;v++)for(let x=0;x<2;x++){
     const out=Array.from({length:n},(_,i)=>i).filter(i=>i!==v);
     const I=[],N=n+q-2;
     for(const a of f)for(const b of g)if(((a>>v&1)^(b&1))===x){
      let z=(b>>1)<<(n-1);out.forEach((i,j)=>z|=(a>>i&1)<<j);I.push({a,b,z});
     }
     ck(new Set(I.map(z=>z.z)).size===I.length);
     for(const {a,b,z} of I){
      const U=H(n,f,a),V=H(q,g,b),W=H(N,I.map(t=>t.z),z);
      for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
        const same0=j<n-1, same1=i>=n-1;
        const b=same0?(U[out[i]]>>out[j]&1):same1?(V[i-n+2]>>j-n+2&1):((U[out[i]]>>v&1)&(V[0]>>j-n+2&1));
        ck((W[i]>>j&1)===b);edges++;
      }
     }
     const F=I.map(t=>t.z),B=bet(N,F);
     ck(mus(N,F)===oldM && B<=oldB);trials++;if(B<oldB)strict++;
    }
   }
  }
 }
 return {trials,pointwiseEdgeChecks:edges,strictMatchingImprovements:strict};
})()));
