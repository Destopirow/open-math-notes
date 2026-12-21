"use strict";
const D="0123456789",ROOT="023456789";
const fact=Array(11).fill(1);for(let n=1;n<11;n++)fact[n]=n*fact[n-1];
function ok(x,s){if(!x)throw Error(s);}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function weights(A){return A.reduce((x,y)=>x+y.w,0);}
function choose(pool,n,visit,p=[] ,i=0){
  if(!n){visit(p);return;}
  for(let j=i;j<=pool.length-n;j++)choose(pool,n-1,visit,p.concat(pool[j]),j+1);
}
function perm(S,visit){
  const a=S.slice();
  function f(i){
    if(i===a.length){visit(a.join(""));return;}
    for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];f(i+1);[a[i],a[j]]=[a[j],a[i]];}
  }f(0);
}
function words(){
  const W=[];
  for(const k of [3,4]){
    const pool=[...D].filter(x=>x!=="1"&&x!==String(k));
    choose(pool,3,S=>{
      const a=k===4?S.concat("1").sort():S;
      perm(a,t=>W.push({t,k,support:a.join(""),w:fact[9-k]}));
    });
  }
  ok(W.length===1680&&new Set(W.map(x=>x.t)).size===1680&&weights(W)===403200,"actual distinct r3 targets");
  return W;
}
const W=words();
function place(t){return Object.fromEntries([...t].map((x,i)=>[x,i]));}
function R(t,q){
  const pos=place(t), out=[];
  for(let d=q.length;d>=2;d--){
    let n=0;
    for(let j=0;j+d<=q.length;j++){
      const p=pos[q[j]];
      if(p===undefined)continue;
      let i=1;while(i<d&&pos[q[j+i]]===p+i)i++;
      if(i===d)n++;
    }out.push(n);
  }
  return out;
}
function L(t,q){
  const pos=place(t),chains=[];
  for(const x of q){const i=pos[x];if(i===undefined)continue;
    let j=0;while(j<chains.length&&chains[j]<i)j++;chains[j]=i;}
  return chains.length;
}
function Y(t,q){let n=0;for(const x of q)n+=+t.includes(x);return n;}
function G(t,q,c){
  if(q.length===1){ok(c===0,"actual unary no cut");return +t.startsWith(q);}
  ok(c>0&&c<q.length,"real interior cut");
  let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i]){if(i<c)a++;else b++;}
  return [a,b];
}
function fresh(b,p,w){
  const fee=1+ +p.has(w);p.add(w);return [Math.max(0,b-fee),fee];
}
function arcs(qs){
  const d={};
  for(const q of qs)for(let i=1;i<q.length;i++)if(q[i]!==q[i-1]){
    const a=q[i-1]+q[i];d[a]=(d[a]??0)+1;
  }
  return Object.fromEntries(Object.entries(d).sort());
}
function wanted(A,B){
  const d=[];
  for(const x of A)for(const y of B)if(x!==y)d.push(x+y);
  return d.sort();
}
function add(H,k,t){const z=H.get(k)??[];z.push(t);H.set(k,z);}
function stats(H,b){
  let mixed=0,soleSupport=0,single=0,pos=0;
  for(const C of H.values()){
    const raw=weights(C);
    if(new Set(C.map(x=>x.k)).size>1)mixed+=raw;
    if(new Set(C.map(x=>x.support)).size===1)soleSupport+=raw;
    if(C.length===1)single+=raw;
    pos+=Math.max(0,(b+1)*Math.max(...C.map(x=>x.w))-raw);
  }
  return {cells:H.size,mixed,soleSupport,single,pos};
}
function hist(H){
  return Object.fromEntries([...H].sort(([a],[b])=>a.localeCompare(b)).map(([k,C])=>[k,[C.length,weights(C)]]));
}
function falling(N,s){
  let a=1;for(let j=0;j<s;j++)a*=N-j;return a;
}
function anon(palette){
  const observed=new Map, scope=t=>[...t].map(d=>palette.includes(d)?d:"-").join("");
  for(const x of W)add(observed,scope(x.t),x);
  const old=[0,0,0,0,0];let no=0;
  for(const [pat,C] of observed){
    const len=pat.length,n=[...D].filter(d=>d!==String(len)&&d!=="1"&&!palette.includes(d)).length,
      s=[...pat].filter(d=>d==="-").length, raw=weights(C);
    ok(C.length===falling(n,s),"explicit actual orbit size including length and absent names");
    if(C.length>7)no+=raw;
    let j=0;while(falling(n-j,Math.max(s-j,0))>7)j++;
    old[j]+=raw;
  }
  return {palette,no,minimum:old,genie:stats(observed,7)};
}
function main(){
  const ledgers=[['full-RR','1012521','R','02051500','0125'],['cross-RR','0215061','R','12051600','01256'],['shared-RL','1012521','L','10521052','0125']];
  const result=[];
  for(const [name,q,mode,s,pal] of ledgers){
    const H1=new Map,H2=new Map;let firstZero=0;
    const A=mode==="R"?arcs([q,s]):null;
    const desired=name==="full-RR"?wanted(pal,pal):[...wanted("01","256"),...wanted("256","01")].sort();
    if(A)ok(same(Object.keys(A).sort(),desired)&&Object.values(A).every(v=>v===1),"complete literal named arcs with multiplicity");
    for(const x of W){
      ok(Y(x.t,ROOT)===3,"real root Y3");
      const o=R(x.t,q), z=mode==="R"?R(x.t,s):L(x.t,s);
      if(!o.some(Boolean))firstZero+=x.w;
      add(H1,o.join(","),x);add(H2,o.join(",")+"|"+z.toString(),x);
      if(A){
        let e=0;for(let i=1;i<x.t.length;i++)e+=A[x.t[i-1]+x.t[i]]??0;
        ok(e===o.at(-1)+z.at(-1),"true arc R2 sum");
      }
    }
    const p=new Set,b0=fresh(10,p,ROOT.length),b1=fresh(b0[0],p,q.length),b2=fresh(b1[0],p,s.length);
    ok(same([b0,b1,b2],[[9,1],[8,1],[7,1]]),"three physical first-use widths");
    result.push({name,firstZero,first:stats(H1,8),second:stats(H2,7),labels:hist(H2),namedArcs:A,
      higherEvidence:[...H2.keys()].filter(k=>k.split("|")[0].split(",").slice(0,-1).some(x=>Number(x))).length});
  }
  ok(same(result.map(x=>[x.firstZero,x.second.mixed,x.second.pos]),[[323280,394800,12480],[328560,400320,11520],[323280,353040,5040]]),"actual finite R/L head checks");
  const aa=["0125","01256"].map(anon);
  ok(same(aa.map(x=>[x.no,x.minimum,x.genie.pos]),[[288000,[115200,216000,72000,0,0],115200],[201600,[201600,201600,0,0,0],374400]]),"literal anonymous debt");
  const broadHeads={"1":"94210000","2":"20610000","3":"05810000"},B1=new Map,B2=new Map;
  let maxUnnamed=0;
  for(const x of W){
    const u=L(x.t,"0256789"),q=broadHeads[u];
    ok(q!==undefined&&q.length===8,"actual same head chosen by observed reply");
    const v=G(x.t,q,2),unknown=[...D].filter(d=>d!==String(x.k)&&!("0256789"+q).includes(d));
    maxUnnamed=Math.max(maxUnnamed,unknown.length);
    add(B1,String(u),x);add(B2,u+"|"+v.join(","),x);
  }
  const broad={...stats(B2,7),first:hist(B1),joint:hist(B2),maxUnnamed};
  ok(same([broad.cells,broad.mixed,broad.soleSupport,broad.single,broad.pos,broad.maxUnnamed],[26,391680,960,960,26040,1]),"real broad L/G and actual unseen eligible names");
  return {worlds:W.length,nByLength:[W.filter(x=>x.k===3).length,W.filter(x=>x.k===4).length],firstR:result,broad,anonymous:aa};
}
const capMemo=new Map;
function arcCapacity(b,p){
  if(b<1)return {value:0,widths:[]};
  const key=b+":"+p,o=capMemo.get(key);if(o)return o;
  let best={value:0,widths:[]};
  for(let m=1;m<=9;m++){
    const c=1+(p>>m&1);
    if(c>b)continue;
    const r=arcCapacity(b-c,p|(1<<m)), v=m-1+r.value;
    if(v>best.value)best={value:v,widths:[m,...r.widths]};
  }
  capMemo.set(key,best);return best;
}
function arithmetic(input){
  const capacity=Array.from({length:10},(_,i)=>arcCapacity(i,1<<9));
  ok(same(capacity.map(c=>c.value),[0,7,13,18,22,26,30,34,38,42]),"actual width ledger Bellman");
  const need=Array.from({length:6},(_,i)=>{const h=i+2;return capacity.findIndex(x=>x.value>=h*(h-1));});
  ok(same(need,[1,1,2,4,6,9]),"real complete arc capacities");
  const corpus=input??{"-1":13800,0:6600,1:12720,2:40320,3:116880,4:119880,5:74520,6:17520,7:960};
  const raw=Object.entries(corpus).reduce((a,[b,w])=>a+Number(b)*w,0);
  ok(raw===1394160&&Object.values(corpus).reduce((a,b)=>a+b,0)===403200,"actual spectrum aggregate");
  const old=1908720,diff=old-raw,errorGift=8*corpus[-1]+7*corpus[0];
  const required=diff-errorGift;let rem=required,frac=0;const loads=[];
  for(let d=1;d<7&&rem>0;d++){
    const amount=Math.min(corpus[d],rem/(7-d));frac+=amount;rem-=amount*(7-d);loads.push({oldBank:d,mass:amount});
  }
  const integral=120*Math.ceil(frac/120);
  ok(same([diff,errorGift,required,frac,integral],[514560,156600,357960,73050,73080]),"broad timing debt arithmetic");
  return {capacity,need,corpus,raw,diff,errorGift,required,frac,integral,loads};
}

console.log(JSON.stringify({heads:main(),debt:arithmetic()},null,2));
