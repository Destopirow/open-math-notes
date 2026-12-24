/* Author certificate. Node >=16. Usage: node verify.cjs /path/to/open-math-notes
   Input blob IDs are checked before decoding. Core is pure and uses only exact small integers. */
function certify(ordinaryText, shard) {
  'use strict';
  const check=(x,m)=>{if(!x)throw Error(m)};
  const R=[0,1,2,3], total=a=>a.reduce((s,x)=>s+x,0), eq=(a,b)=>String(a)===String(b);
  const comp=n=>{const a=[];for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++)for(let k=0;k<=n-i-j;k++)a.push([i,j,k,n-i-j-k]);return a};
  const signAt=(x,j)=>{let z=x&j,s=1;while(z){s=-s;z&=z-1}return s};
  // Actual true support, XOR b, ordinary b-fold, Walsh zeros.
  const beta=[0,16,8,4,28,2,1,19], b=beta.reduce((a,x)=>a^x,0);check(b===16,'b');
  const B=Array(16).fill(0);beta.forEach(x=>B[x&15]++);
  const BH=B.map((_,h)=>B.reduce((s,t,x)=>s+t*signAt(h,x),0));
  for(let h=0;h<16;h++)check(BH[h]===(h===0?8:(!(h&3)||!(h&12)?4:0)),'mixed zeros');
  // Exhaust mask representation redundantly (I,J) and its complements.
  let masks=0;for(let a=0;a<16;a++)for(let d=0;d<16;d++){
    const I=R.map(i=>(a>>i)&1),J=R.map(i=>(d>>i)&1), one=(total(I)+total(J))%2;
    const bits=I.flatMap(i=>J.map(j=>j^i)),wt=total(bits);masks++;
    if(one&&wt<=4)check(wt===4&&((new Set(I).size===1)||(new Set(J).size===1)),'line');
    if(!one&&total(J)%2)check(wt>=6,'cross gate');
  }
  const ord=JSON.parse(ordinaryText),hist={},pops=new Map(),pops2=new Set();check(shard.length===11200,'bank length');
  function mark(k){hist[k]=(hist[k]||0)+1}
  for(let i=0;i<shard.length;i+=14){
    const t=shard.slice(i,i+14),o=ord[parseInt(t.slice(0,3),36)], {h,v,C,D}=o;
    check(o.r===5&&t[3]==='8'&&C.length===4&&D.length===4,'registration');
    const p=[...t.slice(6,10)].map(x=>parseInt(x,36)-15),q=[...t.slice(10)].map(x=>parseInt(x,36)-15);
    const w=p.map((x,j)=>x+2*q[j]-3*+(j===0));
    if(w.some(x=>x!==0)){
      const J=R.filter(j=>j&&C[j]===4&&Math.abs(w[j])===4);check(J.length,'full line witness');
      if(h<2){mark(h+':spread');continue}
      if(J.some(j=>j!==v)){mark('2:outside');continue}
      check(v===1&&2*(C[0]+C[v])+D[0]+D[v]===22,'axis obstruction');
      mark('2:forced-axis');continue;
    }
    check(h===1||h===2,'no h0 zero row');
    check(eq(p,[-1,0,0,0])&&eq(q,[2,0,0,0]),'baseline');
    mark(h+':zero');
    if(h===1){check(v===2&&C[0]+C[1]===7&&C[2]+C[3]===8,'two blocks');pops.set(JSON.stringify([C,D]),[C,D]);}
    else {check(v===1&&C[2]===4&&C[3]===4&&D[2]+D[3]===6&&D[2]%2===0,'clean pair');pops2.add(JSON.stringify([C,D]));}
  }
  check(hist['0:spread']===320&&hist['1:spread']===192&&hist['1:zero']===72&&hist['2:outside']===96&&hist['2:forced-axis']===64&&hist['2:zero']===56&&pops.size===9&&pops2.size===14,'source census');

  // h1 axial pushforward. g is the projected within-V U generator, zero or GL-equivalent to 1.
  function h1([C,D],g){
    const A=R.map(j=>+(j===0)+ +(j===g)),zero=[0,0,0,0],K=[A,A,zero,zero];
    const sites=R.map(i=>{const a=[];for(const c of comp(C[i])){
      const par=c.map((x,j)=>(x+ +(i===0&&j===0))%2);
      if(par.some(x=>x!==par[0])||(par[0]&&C[i]+ +(i===0)<6))continue;
      for(const d of comp(D[i])){
        const z=c.map((x,j)=>2*x+d[j]),f=z.map(x=>4*x+total(z));
        if(f.some((x,j)=>x>32+3*K[i^2][j]))continue;
        a.push({z,f,t:c.map((x,j)=>x+2*d[j])});
      }
    }return a});
    const groups=[0,2].map(i=>{const out=[];for(const l of sites[i])for(const r of sites[i+1]){
      if(!eq(l.z,r.z))continue;
      const s=l.t.map((x,j)=>x+r.t[j]),q=s.map((x,j)=>32+3*K[i][j]-x-s[j^g]);
      if(q.every(x=>x>=0))out.push({f:l.f,q});
    }return out});
    let joins=0;for(const l of groups[0])for(const r of groups[1])if(eq(l.q,r.f)&&eq(r.q,l.f))joins++;
    return {C,D,g,cells:sites.map(a=>a.length),blocks:groups.map(a=>a.length),joins};
  }
  // h2 nondefect pair only; d may be swapped with 6-d. A is a 4-element multiset.
  function h2(d,A){
    const sites=[d,6-d].map(m=>{const out=[];for(const c of comp(4))if(c.every(x=>x%2===0))for(const v of comp(m)){
      const z=c.map((x,j)=>2*x+v[j]),t=c.map((x,j)=>x+2*v[j]),f=z.map(x=>4*x+total(z));
      const q=R.map(j=>32-A.reduce((s,u)=>s+t[j^u],0));
      if(f.every(x=>x<=32)&&q.every(x=>x>=0))out.push({f,q});
    }return out});
    let joins=0;for(const l of sites[0])for(const r of sites[1])if(eq(l.q,r.f)&&eq(r.q,l.f))joins++;
    return {d,A,cells:sites.map(a=>a.length),joins};
  }
  const rows1=[...pops.values()].flatMap(p=>[0,1].map(g=>h1(p,g)));
  const rows2=[0,2].flatMap(d=>[[0,0,0,0],[0,0,1,1],[0,1,2,3]].map(A=>h2(d,A)));
  check(rows1.length===18&&rows2.length===6&&rows1.concat(rows2).every(r=>r.joins===0),'terminal');
  return {b,B,BH,masks,source:hist,h1_profiles:pops.size,h2_profiles:pops2.size,h1:rows1,h2:rows2};
}
if(typeof module!=='undefined'){
  module.exports=certify;
  if(require.main===module){
    const fs=require('fs'),path=require('path'),crypto=require('crypto');
    if(!process.argv[2])throw Error('usage: node verify.cjs /path/to/open-math-notes');
    const dir=path.join(process.argv[2],'four-role-parity-adjoint','beta8-signed-quotient-bank');
    function read(p,sha){
      const b=fs.readFileSync(path.join(dir,p));
      const id=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
      if(id!==sha)throw Error('unexpected input blob '+p+': '+id);
      return b.toString('utf8');
    }
    const ordinary=read('author-ordinary-order.json','79c69dcf01a9e3ec212fe015fe2a6020adeeaa1f');
    const shard=read('shards/D9-BETA8-ALL-RANK-QUOTIENT-SIGNED-JOIN-5-8-0.txt','17a48959e4c604413464ff10972089100951ccee');
    console.log(JSON.stringify(certify(ordinary,shard),null,2));
  }
}
