// Independent finite regression for intrinsic connectors and truncated decoding.
 const A=[1,2,3], P=[[[]]];
 for(let k=1;k<=3;k++)P.push(P[k-1].flatMap(a=>A.filter(x=>!a.includes(x)).map(x=>[...a,x])));
 const cases=P.flat().filter(x=>x.length>0), check=(ok,msg)=>{if(!ok)throw Error(msg);};
 let chains=0,crossing=0,both=0;
 for(const a of cases)for(const b of cases)for(const c of cases){
   const blocks=[a,b,c], symbols=[], where=[];
   for(let i=0;i<3;i++){
     for(const x of blocks[i]){symbols.push(x);where.push(i);}
     if(i<2){symbols.push(blocks[i].at(-1),blocks[i+1][0]);where.push(-i-1,-i-1);}
   }
   for(let n=3;n<=symbols.length;n++)for(let j=0;j+n<=symbols.length;j++){
     const w=where.slice(j,j+n);
     if(w[0]>=0&&w.every(x=>x===w[0]))continue;
     const v=symbols.slice(j,j+n);
     check(v.some((x,t)=>t>0&&x===v[t-1]),'bridge match without adjacent equal symbols');
     crossing++;
     if(w.includes(-1)&&w.includes(-2))both++;
   }
   chains++;
 }
 const D=[1,2,3,4,5,6,7], p=11n;
 function* perms(A){if(!A.length){yield [];return;}for(let i=0;i<A.length;i++)
  for(const rest of perms(A.filter((_,k)=>k!==i)))yield [A[i],...rest];}
 const mod=x=>(x%p+p)%p, field=(u,v,e)=>mod(BigInt(u)**BigInt(e)*BigInt(v));
 let decoded=0;
 for(const w of perms(D)){
  const E3=[0,1,2,4,6],E4=[0,1,3,5], x=w.at(-3),y=w.at(-2);
  // A deliberately independent arithmetic oracle for two truncated width scans.
  const oracle=(j,e)=>mod(w.slice(0,w.length-j+1).reduce((s,u,i)=>s+field(u,w[i+1],e),0n));
  const dv=mod(oracle(3,0)-oracle(4,0)),duv=mod(oracle(3,1)-oracle(4,1));
  const dx=D.find(u=>mod(BigInt(u)*dv)===duv);
  check(dx===x&&Number(dv)===y,'difference did not identify lost arc');
  const moments=Array(D.length);
  for(const e of E3)moments[e]=oracle(3,e);
  for(const e of E4){
    const value=mod(oracle(4,e)+field(dx,Number(dv),e));
    check(moments[e]===undefined||moments[e]===value,'moment inconsistency');moments[e]=value;
  }
  // Recover the coefficients via inverse Vandermonde using Lagrange basis polynomials.
  const succ=new Map;
  for(const u of D){
    let poly=[1n],den=1n;
    for(const v of D)if(v!==u){
      const nxt=Array(poly.length+1).fill(0n);
      for(let j=0;j<poly.length;j++){nxt[j]-=poly[j]*BigInt(v);nxt[j+1]+=poly[j];}
      poly=nxt.map(mod);den=mod(den*BigInt(u-v));
    }
    const inv=D.concat([8,9,10]).find(t=>mod(BigInt(t)*den)===1n);
    succ.set(u,Number(mod(BigInt(inv)*poly.reduce((s,z,i)=>s+z*moments[i],0n))));
  }
  const ends=D.filter(u=>succ.get(u)===0);
  check(ends.length===2&&ends.includes(y),'incorrect pair of truncated zeros');
  succ.set(y,ends.find(u=>u!==y));
  for(let i=0;i<w.length;i++)check(succ.get(w[i])===(w[i+1]??0),'incorrect recovered adjacency');
  decoded++;
 }
 check(chains===3375&&crossing===138105&&both===59535&&decoded===5040,'unexpected test census');
 console.log({chains,crossing_windows:crossing,windows_visiting_both_bridges:both,decoded});
