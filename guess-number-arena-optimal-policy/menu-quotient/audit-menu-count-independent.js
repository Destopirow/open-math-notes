"use strict";
// Independent finite checker: direct original-rule feedback, Bell saturation, two independent Bellman recurrences.
const D="0123456789",bits=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const assert=(ok,m)=>{if(!ok)throw Error(m);};
function lcs(q,s){
  let p=Array(s.length+1).fill(0);
  for(const x of q){const a=[0];for(let j=0;j<s.length;j++)a.push(x===s[j]?p[j]+1:Math.max(a[j],p[j+1]));p=a;}
  return p.at(-1);
}
function R(q,s) {
  const ans=[];
  for(let w=q.length;w>=2;w--) {
    let cnt=0;for(let j=0;j+w<=q.length;j++)if(s.includes(q.slice(j,j+w)))cnt++;
    ans.push(cnt);
  }
  return ans.join(",");
}
function feedback(C,q,type,cut=0){
  return C.map(s=>{
    if(type==="Y")return [...q].filter(x=>s.includes(x)).length;
    if(type==="L")return lcs(q,s);
    if(type==="R")return R(q,s);
    if(q.length===1)return Number(s[0]===q[0]);
    let a=0,b=0;for(let i=0;i<q.length;i++)if(s[i]===q[i]){if(i<cut)a++;else b++;}
    return a+":"+b;
  });
}
function classes(v) {
  const by=new Map();
  v.forEach((x,i)=>by.set(x,(by.get(x)??0)|1<<i));
  return [...by.values()].sort((a,b)=>a-b);
}
function label(v){const seen=[];return v.map(x=>{if(!seen.includes(x))seen.push(x);return seen.indexOf(x);}).join("");}
function menus(C){
 const P=[];
 for(let m=1;m<=3;m++){
  const all=new Map();
  function add(q,k,c){
    const p=classes(feedback(C,q,k,c));all.set(p.join(","),p);
  }
  for(let w=0;w<10**m;w++){
    const q=String(w).padStart(m,"0");
    for(const k of ["R","Y","L"])add(q,k);
    if(m===1)add(q,"G");else for(let c=1;c<m;c++)add(q,"G",c);
  }
  P[m]=[...all.values()];
 }
 assert(P[3].length===(C.length===4?15:5),"unsaturated Bell menu");
 // A common absent 9 extends all G/Y/L witnesses; repeating the last digit extends R.
 assert(C.every(s=>!s.includes("9")),"padding requires absent 9");
 for(let m=4;m<=9;m++)P[m]=P[3];
 return P;
}
function exact(C){
  const P=menus(C),Hmax=(1<<C.length)-1,weights=C.map(s=>{let x=1;for(let j=2;j<=9-s.length;j++)x*=j;return x;});
  const M=[],groups=[],owner=[];
  for(let H=1;H<=Hmax;H++){
    M[H]=[];groups[H]=[];owner[H]=[];
    const sigTo=new Map();
    for(let l=1;l<=9;l++){
      const z=new Map();
      for(const p of P[l]){
        const r=p.map(x=>x&H).filter(Boolean).sort((a,b)=>a-b);
        if(r.length>1)z.set(r.join(","),r);
      }
      M[H][l]=[...z.values()];
      const s=[...z.keys()].sort().join(";");
      if(!s){owner[H][l]=-1;continue;}
      if(!sigTo.has(s)){sigTo.set(s,groups[H].length);groups[H].push({lengths:[],parts:[...z.values()]});}
      const i=sigTo.get(s);groups[H][i].lengths.push(l);owner[H][l]=i;
    }
  }
  const base=(H,b)=>{const w=weights.filter((_,i)=>H>>i&1);return Math.max(0,(b+1)*Math.max(...w)-w.reduce((a,b)=>a+b,0));};
  const maskValues=new Map(),countValues=new Map();
  function phys(H,used,b){
    if(b===0)return 0;
    const key=[H,used,b].join(",");
    if(maskValues.has(key))return maskValues.get(key);
    let r=base(H,b);
    for(let l=1;l<=9;l++)for(const p of M[H][l]){
      const left=Math.max(0,b-1-(used>>l&1));
      r=Math.max(r,p.reduce((s,K)=>s+phys(K,used|(1<<l),left),0));
    }
    maskValues.set(key,r);return r;
  }
  function quotient(H,n,b){
    if(b===0)return 0;
    const key=[H,b,...n].join(",");
    if(countValues.has(key))return countValues.get(key);
    let r=base(H,b);
    groups[H].forEach((g,i)=>{
      const fresh=+(n[i]>0), left=Math.max(0,b-2+fresh);
      for(const p of g.parts){
        let val=0;
        for(const K of p){
          const next=groups[K].map(()=>0);
          groups[H].forEach((old,j)=>{
            const d=owner[K][old.lengths[0]];
            assert(old.lengths.every(l=>owner[K][l]===d),"parent menu split on a child");
            if(d!==-1)next[d]+=n[j]-(j===i?fresh:0);
          });
          val+=quotient(K,next,left);
        }
        r=Math.max(r,val);
      }
    });
    countValues.set(key,r);return r;
  }
  let scores=0;const rootKeys=new Set();
  for(let used=0;used<1024;used+=2)for(let b=1;b<=10;b++){
    const fresh=groups[Hmax].map(g=>g.lengths.filter(l=>!(used>>l&1)).length);
    rootKeys.add([b,...fresh].join(","));
    assert(phys(Hmax,used,b)===quotient(Hmax,fresh,b),"different exact values");scores++;
  }
  return {C,rootClasses:groups[Hmax].map(g=>g.lengths),sizes:P.slice(1).map(m=>m.length),
          scores,rootKeys:rootKeys.size,allCountKeys:countValues.size};
}
const C1=["0","34","43","04"],C2=["170345268","170345286","170345826"];
const A=exact(C1),B=exact(C2);
assert(A.rootKeys===320&&B.rootKeys===160,"wrong key count");
let padding=0;
for(const [p,q] of Object.entries({"000":"000","010":"026","001":"052","011":"068","012":"268"}))
  for(let m=3;m<=9;m++){
    const w=q+q.at(-1).repeat(m-3);
    assert(label(feedback(C2,w,"R"))===p,"literal witness failure");padding++;
  }
const anagrams=["179","197","719","791","917","971"],w="171717919";
assert(new Set(feedback(anagrams,w,"R")).size===6,"bad nine witness");
let short=0;
for(let i=0;i<4**8;i++){
  const q=i.toString(4).padStart(8,"0").replace(/[0-3]/g,x=>"0179"[+x]);
  assert(new Set(feedback(anagrams,q,"R")).size<6,"short R witness");short++;
}
for(const d of D){
  assert(new Set(feedback(anagrams,d,"L")).size===1&&new Set(feedback(anagrams,d,"Y")).size===1,"length 1 not constant");
  assert(classes(feedback(anagrams,d,"G")).map(bits).every(x=>x===2||x===4||x===6),"G1 sizes");
}
console.log(JSON.stringify({A,B,padding,short,nine:w,nineFeedback:feedback(anagrams,w,"R")}));

