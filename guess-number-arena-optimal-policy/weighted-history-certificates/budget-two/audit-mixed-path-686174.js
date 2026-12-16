"use strict";
// Independent exact diagnosis: complete lists of concrete digrams, existential endpoints,
// a literal R counter, and full short G, Y, L scans. Node.js or Bun; no imports.
const D="0123456789", C=["0413865","0493865","042376518","042376581","042387516"];
function fac(n){let t=1;for(let j=2;j<=n;j++)t*=j;return t;}
const W=C.map(s=>fac(9-s.length)),F=(1<<C.length)-1;
const assert=(p,m)=>{if(!p)throw Error(m);};
assert(W.join()==="2,2,1,1,1"&&C.every(s=>s.length===new Set(s).size&&!s.includes(String(s.length))),"invalid listed posterior");
function scoreBlock(bits,single=false){
  let a=[];for(let i=0;i<C.length;i++)if(bits>>i&1)a.push(W[i]);
  if(!a.length)return 0;
  if(single)return a.length===1?a[0]:0;
  return Math.max(0,2*Math.max(...a)-a.reduce((x,y)=>x+y,0));
}
function literal(q,kind,cut=0){
  const b=new Map();
  C.forEach((s,i)=>{
    let val;
    if(kind==="R"){
      const v=[];for(let h=q.length;h>=2;h--){
        let n=0;for(let j=0;j+h<=q.length;j++)if(s.includes(q.substring(j,j+h)))n++;
        v.push(n);
      }
      val=v.join(",");
    } else if(kind==="G"){
      if(q.length===1)val=+(q[0]===s[0]);
      else {
        let l=0,h=0;for(let j=0;j<q.length;j++)if(q[j]===s[j]){if(j<cut)l++;else h++;}
        val=l+":"+h;
      }
    } else if(kind==="Y"){
      val=[...q].reduce((n,z)=>n+(s.includes(z)?1:0),0);
    } else {
      let r=Array(s.length+1).fill(0);
      for(const z of q){
        const p=[0];for(let j=0;j<s.length;j++)p.push(z===s[j]?r[j]+1:Math.max(r[j+1],p[j]));r=p;
      }
      val=r.at(-1);
    }
    b.set(val,(b.get(val)??0)|1<<i);
  });
  return [...b.values()].sort((a,b)=>a-b);
}
const A=new Map(),E=new Map();
for(const i of D)for(const j of D){
  const p=i+j, mask=C.reduce((n,s,z)=>n|(s.includes(p)?1<<z:0),0);
  E.set(p,mask);
  if(!A.has(mask))A.set(mask,[]);
  A.get(mask).push(p);
}
assert(100-A.get(0).length===19&&A.size-1===12,"positive arcs/classes");
const P=(m,n)=>[F^(m|n),m^n,m&n].filter(Boolean).sort((a,b)=>a-b);
const S=B=>[B.reduce((n,z)=>n+scoreBlock(z),0),B.reduce((n,z)=>n+scoreBlock(z,true),0)];
const proj=(m,n)=>[Math.min(m,n),Math.max(m,n)].join(",");
const pathPairs=new Set(),literalPairs=new Set();
let weak=[0,0],path=[0,0],litR=[0,0];
const raise=(M,b)=>b.forEach((v,j)=>M[j]=Math.max(M[j],v));
function join(a,b){return a[1]===b[0]||b[1]===a[0];}
for(const [m,U] of A)for(const [n,V] of A)if(m<=n){
  raise(weak,S(P(m,n)));
  if(U.some(a=>V.some(b=>join(a,b)))){
    pathPairs.add(proj(m,n));raise(path,S(P(m,n)));
  }
}
assert(!join("49","38")&&join("93","38")&&E.get("49")===E.get("93")&&S(literal("938","R"))[0]===3,"representative-only counterexample");
const opt={},tests={G:0,Y:0,L:0,R:0};
function visit(q,k,c=0){
  const part=literal(q,k,c), v=S(part)[0];
  tests[k]++;
  if(v>(opt[k]?.[0]??-1))opt[k]=[v,q,c];
}
for(let m=1;m<=3;m++)for(let i=0;i<10**m;i++){
  const q=String(i).padStart(m,"0");
  if(m===3){
    const a=E.get(q.slice(0,2)),b=E.get(q.slice(1)),part=literal(q,"R");
    assert(part.join()===P(a,b).join(),"literal R count differs from path cycle");
    literalPairs.add(proj(a,b));
  }
  raise(litR,S(literal(q,"R")));
  for(const k of ["Y","L","R"])visit(q,k);
  if(m===1)visit(q,"G");else for(let c=1;c<m;c++)visit(q,"G",c);
}
assert([...pathPairs].sort().join("|")===[...literalPairs].sort().join("|"),"projected path classes differ");
assert(weak.join()==="4,4"&&path.join()==="3,2"&&litR.join()==="3,2","wrong weak/path/literal maxima");
assert(["G","Y","L","R"].map(k=>opt[k][0]).join()==="2,4,4,3","short mode maxima");
assert(S(literal("Y12".slice(1),"Y"))[0]===4&&S(literal("21","L"))[0]===4&&S(literal("138","R"))[0]===3,"witness");
const oldS=3*Math.max(...W)-W.reduce((a,b)=>a+b,0);
console.log(JSON.stringify({positiveArcs:100-A.get(0).length,positiveMasks:A.size-1,
compatibleMaskPairs:pathPairs.size,weak,path,litR,opt,tests,oldS,demonstration:"49/93 share a mask; only 93 joins 38"}));

