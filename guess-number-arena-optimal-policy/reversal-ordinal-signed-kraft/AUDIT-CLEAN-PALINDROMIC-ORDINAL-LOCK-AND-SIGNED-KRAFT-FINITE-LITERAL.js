"use strict";
const D=[0,0,2,3,7,7,7,7,7,7],A="0123456789";
const f=Array(10).fill(1);for(let n=1;n<10;n++)f[n]=n*f[n-1];
function check(b,s){if(!b)throw Error(s);}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function combine(pool,k,fn,p="",start=0){
  if(k===0){fn(p);return;}
  for(let j=start;j<=pool.length-k;j++)combine(pool,k-1,fn,p+pool[j],j+1);
}
function permute(a,fn){let ar=[...a];
  function go(i){if(i===ar.length){fn(ar.join(""));return;}
    for(let j=i;j<ar.length;j++){
      [ar[i],ar[j]]=[ar[j],ar[i]];go(i+1);[ar[i],ar[j]]=[ar[j],ar[i]];
    }
  }go(0);
}
function reversal(t){return [...t].reverse().join("");}
function L(t,q){
  // Literal independent row-by-row LCS using a standard two-row recurrence.
  let previous=new Int8Array(t.length+1),current=new Int8Array(t.length+1);
  for(let j=0;j<q.length;j++){
    for(let i=1;i<=t.length;i++)
      current[i]=q[j]===t[i-1]?previous[i-1]+1:Math.max(current[i-1],previous[i]);
    [current,previous]=[previous,current];
  }
  return previous[t.length];
}
const Rroot="301242103",Lroot="012373210";
const rw=[];
for(let len=Rroot.length;len>=2;len--)
  for(let j=0;j+len<=Rroot.length;j++)rw.push({win:Rroot.slice(j,j+len),tag:16**(Rroot.length-len)});
function R(t){let z=0;for(const {win,tag} of rw)if(t.includes(win))z+=tag;return z;}
const tables=Array(10);
for(let k=2;k<=9;k++){
  const N=f[k]/2,a=tables[k]=new Int32Array(N+1);let step=0,n=1;
  for(let i=1;i<=N;i++){if(n<i){n*=D[k];step++;}
    a[i]=Math.max(a[i-1],(8-step)*i+Math.floor((n-i)/(D[k]-1)));}
}
function headR4(){
  const q1="12721",q2="217122",q2pal="21712",z={};let worlds=0,triple=0;
  check([...q1].reverse().join("")===q1&&[...q2pal].reverse().join("")===q2pal,"true prefix and semantic palindrome");
  for(const k of [4,5]){
    const pool=[...A].filter(d=>Number(d)!==k);
    combine(pool,k,s=>{
      const c=[..."023456789"].filter(d=>s.includes(d)).length;
      if(c!==4)return;
      const present=[..."127"].filter(d=>s.includes(d));
      permute(s,t=>{
        worlds++;
        const a=L(t,q1),b=L(t,q2),r=a+"/"+b;
        check(b===L(t,q2pal),"terminal repeat neutral");
        check(Math.max(a,b)===present.length,"joint cardinality");
        let p=z[r];if(!p) p=z[r]={labels:[a,b],lengthCounts:{},weight:0,tagCount:present.length,middle:null};
        check(p.tagCount===present.length,"shared cardinality label");
        p.lengthCounts[k]=(p.lengthCounts[k]??0)+1;
        p.weight+=f[9-k];
        if(present.length===3){
          const m=[...t].filter(d=>"127".includes(d))[1];
          if(p.middle===null)p.middle=m;else check(p.middle===m,"whole triple middle identified");
          check(k===5,"full triple gives true long type");
          triple+=f[9-k];
        }
      });
    });
  }
  const rows=Object.values(z).sort((a,b)=>a.labels[0]-b.labels[0]||a.labels[1]-b.labels[1]);
  const unknown=rows.filter(x=>Object.keys(x.lengthCounts).length===2).reduce((a,b)=>a+b.weight,0);
  check(worlds===10080&&triple===43200&&unknown===316800&&
    same(rows.map(x=>x.weight).sort((a,b)=>a-b),[14400,14400,14400,43200,158400,158400]),"true r4 head bins");
  return {worlds,rows,triple,unknown,headResource:{literalWidths:[9,5,6],fees:[1,1,1],bank:7,paid:[5,6,9]}};
}
const layers={R:[],L:[]};
let literal=0,pairs=0;
for(let k=2;k<=9;k++){
  const pool=[...A].filter(d=>Number(d)!==k);
  let uL=0,uR=0,nS=0;
  combine(pool,k,s=>{
    nS++;
    const RL=new Map,RR=new Map;let n=0;
    permute(s,t=>{
      literal++;
      const rev=reversal(t);if(t>rev)return;
      pairs++;n++;
      const lr=L(t,Lroot),rr=R(t);
      check(lr===L(rev,Lroot)&&rr===R(rev),"reversal literal equality");
      RL.set(lr,(RL.get(lr)??0)+1);RR.set(rr,(RR.get(rr)??0)+1);
    });
    check(n===f[k]/2,"fixed real support pair count");
    for(const z of RL.values())uL+=f[9-k]*tables[k][z];
    for(const z of RR.values())uR+=f[9-k]*tables[k][z];
  });
  layers.L.push(uL);layers.R.push(uR);
}
const named={L:{q:Lroot,layers:layers.L,raw:6531840+layers.L.reduce((a,b)=>a+b,0)},
  R:{q:Rroot,layers:layers.R,raw:6531840+layers.R.reduce((a,b)=>a+b,0)}};
check(named.L.raw===14187170&&named.R.raw===14318507,"direct literal named certificates");
console.log(JSON.stringify({literal,pairs,named,r4Head:headR4()},null,2));
