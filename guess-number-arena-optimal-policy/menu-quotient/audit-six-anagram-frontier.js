"use strict";
// Independent finite six-anagram frontier replay; Node.js or Bun.
const C=["179","197","719","791","917","971"];
const fail=m=>{throw Error(m);};
function pattern(V){const first=new Map();return V.map(z=>{if(!first.has(z))first.set(z,first.size);return first.get(z);}).join("");}
function literalR(q) {
  return pattern(C.map(s=>{
    const v=[];for(let w=2;w<=q.length;w++){
      let n=0;for(let i=0;i+w<=q.length;i++)if(s.includes(q.substring(i,i+w)))n++;
      v.push(n);
    }
    return v.join("/");
  }));
}
function literalG(q,cut) {
  return pattern(C.map(s=>[0,1].map(side=>[...s].filter((v,j)=>v===q[j] && Number(j>=cut)===side).length).join("/")));
}
const collapse=m=>function*(max){for(let i=0;i<max;i++)yield i.toString(4).padStart(m,"0").replace(/[0-3]/g,x=>"0179"[+x]);};
const owners=new Map(),tgt="012033";
let rHitTgt=false,gHitTgt=false,rFull=false,grass=0,rr=0;
for(const q of collapse(3)(64))for(let c=1;c<=3;c++){
  const g=q+"0000",p=literalG(g,c);grass++;
  if(p===tgt)gHitTgt=true;
  if(new Set(p).size===6)fail("G6");
  if(new Set(p).size===5) owners.set(p,["G",g,c]);
}
let g5=owners.size;
for(const q of collapse(7)(4**7)){
  const p=literalR(q);rr++;
  if(p===tgt)rHitTgt=true;
  if(new Set(p).size===6)rFull=true;
  if(new Set(p).size===5&&!owners.has(p))owners.set(p,["R",q,0]);
}
if(rHitTgt||gHitTgt||rFull||owners.size!==15||g5!==9)fail("complete length7 frontier");
for(const [p,[type,q,c]] of owners){
  const p8=type==="R"?literalR(q+q.at(-1)):literalG(q+"0",c);
  if(p8!==p)fail("extension from 7 to 8");
}
if(literalR("19971917")!==tgt)fail("len8 distinct lower tier");
// Independent explicit reachability and length<=8 universal no-discrete proof are in audit.
console.log(JSON.stringify({gEffective:grass,rEffective:rr,g5,rOnly:owners.size-g5,frontier:owners.size,eightOnly:"19971917",pattern:tgt,
  examples:[...owners.entries()]}));
