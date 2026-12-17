'use strict';
const assert=require('node:assert/strict');
const eq=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));
const n=9, digit=Array.from({length:n},(_,i)=>i);
function* words(m,w=[],d=0){
  if(w.length===m){if(d>=7)yield w;return;}
  if(d+m-w.length<7)return;
  // -1 is the absent symbol. Other names are canonically first-use numbered.
  for(let a=-1;a<=Math.min(d,n-1);a++)yield* words(m,[...w,a],d+(a===d));
}
function* permutations(a){
  const w=[...a];
  while(true){
    yield [...w];
    let i=w.length-2;
    while(i>=0&&w[i]>w[i+1])i--;
    if(i<0)return;
    let j=w.length-1;
    while(w[j]<w[i])j--;
    [w[i],w[j]]=[w[j],w[i]];
    for(let b=i+1,c=w.length-1;b<c;b++,c--)[w[b],w[c]]=[w[c],w[b]];
  }
}
function gKeys(q,p,cut){
  let a=0,b=0;
  for(let i=0;i<q.length;i++)if(q[i]===p[i])i<cut?a++:b++;
  return a+':'+b;
}
function stereoMiss(q,miss){
  const p=Array(n).fill(-1), used=new Set;
  for(let i=0;i<n;i++)if(!miss.includes(i)){
    if(q[i]===undefined||q[i]===-1||used.has(q[i]))return [];
    p[i]=q[i];used.add(q[i]);
  }
  const left=digit.filter(i=>!used.has(i)), rr=[];
  const tests=[left];
  if(left.length===2)tests.push(left.slice().reverse());
  for(const z of tests)if(miss.every((i,j)=>q[i]!==z[j])){
    const pp=[...p];miss.forEach((i,j)=>pp[i]=z[j]);rr.push(pp);
  }
  return rr;
}
const oneTwo=[[],...digit.map(i=>[i])];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)oneTwo.push([i,j]);
function near(q){return oneTwo.flatMap(miss=>stereoMiss(q,miss));}

const history=[['2567778',7],['9999999',0],['9999999',0],['9999999',0],['9',0]];
const supports=[];
for(let mask=0;mask<1024;mask++){
  const a=Array.from({length:10},(_,i)=>i).filter(i=>mask&(1<<i));
  if(a.length>9||a.includes(a.length))continue;
  if(history.every(([q,r])=>Array.from(q,Number).filter(i=>a.includes(i)).length===r))
    supports.push(a.join(''));
}
eq(supports,['012345678']);
const paid=new Set;
let balance=10;
for(const [q] of history){
  balance=Math.max(0,balance-(paid.has(q.length)?2:1));
  paid.add(q.length);
}
eq([balance,[...paid]],[2,[7,1]]);

const G=[];
for(let m=7;m<=9;m++){
  let patterns=0,max=0,cuts=0;
  for(const q of words(m)){
    patterns++;const A=near(q);
    for(let cut=1;cut<m;cut++){
      cuts++;const h=new Map;
      for(const p of A){const key=gKeys(q,p,cut);h.set(key,(h.get(key)||0)+1);}
      max=Math.max(max,[...h.values()].filter(v=>v===1).length);
    }
  }
  G.push({m,patterns,cuts,max});
}
eq(G.map(x=>[x.patterns,x.cuts,x.max]),[[1,6,0],[37,259,2],[796,6368,3]]);

const chosen=[6,7,0,1,2,3,4,5,7];
const Gexact=new Map, Rexact=new Map;
const identity='012345678';
const windows=Array.from({length:8},(_,j)=>{
  const m=j+2; return Array.from({length:10-m},(_,i)=>identity.slice(i,i+m));
});
let nworld=0;
for(const p of permutations(digit)){
  nworld++;
  const key=gKeys(chosen,p,2), pw=p.join('');
  if(!Gexact.has(key))Gexact.set(key,[]);
  Gexact.get(key).push(pw);
  const a=windows.map(w=>w.filter(z=>pw.includes(z)).length).join(':');
  Rexact.set(a,(Rexact.get(a)||0)+1);
}
assert.equal(nworld,362880);
assert.equal(Rexact.size,30);
assert.equal(Rexact.get('8:7:6:5:4:3:2:1'),1);
const singleton=[...Gexact].filter(([k,a])=>a.length===1).sort();
eq(singleton,[['0:7',['860123457']],['1:7',['680123457']],['2:6',['670123458']]]);

const positional=[];
for(let k=3;k<=5;k++){
  const p=[...permutations(digit.slice(0,k))];
  let maxLabels=0,maxUnique=0,tests=0;
  function check(w){
    if(w.length<k){
      for(let j=-1;j<k;j++)check([...w,j]);
      return;
    }
    const a=Array(k+1).fill(0);
    for(const z of p)a[z.reduce((v,j,i)=>v+(w[i]===j),0)]++;
    maxLabels=Math.max(maxLabels,a.filter(Boolean).length);
    maxUnique=Math.max(maxUnique,a.filter(x=>x===1).length);
    tests++;
  }
  check([]);
  positional.push({k,tests,maxLabels,maxUnique});
  eq([maxLabels,maxUnique],[k,1]);
}

const Rpatterns=new Set;
for(let mask=0;mask<256;mask++){
  const w=mask.toString(2).padStart(8,'0').split(/0+/).filter(Boolean);
  Rpatterns.add(w.map(x=>x.length).sort((a,b)=>a-b).join(','));
}
assert.equal(Rpatterns.size,30);
console.log(JSON.stringify({supports,balance,paid:[...paid],nworld,G,Rpatterns:Rpatterns.size,Rarity:Rexact.size,singleton,positional}));
