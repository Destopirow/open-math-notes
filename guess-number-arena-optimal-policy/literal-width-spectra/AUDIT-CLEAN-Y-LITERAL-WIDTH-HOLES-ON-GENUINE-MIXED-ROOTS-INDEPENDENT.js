"use strict";
const D="0123456789", R="023456789", A="0237", B="7899", C="67899",
H="788999", oldQ="69", padded="6899";
const check=(x,s)=>{if(!x)throw Error(s);};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const Y=(s,q)=>{let n=0;for(let i=0;i<q.length;i++) if(s.includes(q[i])) n++;return n;};
const G=(s,q,j)=>{let L=0,R=0;for(let i=0;i<q.length;i++)
  if(q[i]===s[i]){if(i<j)L++;else R++;}return j===0?R:10*L+R;};
const L2=(s,q)=>{const a=s.indexOf(q[0]),b=s.indexOf(q[1]);return a>=0&&b>=0&&a<b?2:+(a>=0||b>=0);};
const S=[], W=[];
function eachCombination(names,k,f,p="",i=0){
  if(k===0){f(p);return;}
  for(let j=i;j<=names.length-k;j++)eachCombination(names,k-1,f,p+names[j],j+1);
}
function eachPermutation(s,f){
  const a=[...s];
  for(;;){
    f(a.join(""));
    let i=a.length-2;while(i>=0&&a[i]>=a[i+1])i--;
    if(i<0)break;
    let j=a.length-1;while(a[j]<=a[i])j--;
    [a[i],a[j]]=[a[j],a[i]];
    for(let k=i+1,l=a.length-1;k<l;k++,l--)[a[k],a[l]]=[a[l],a[k]];
  }
}
for(const k of [5,6]){
  const pool=[...R].filter(d=>d!==String(k));
  eachCombination(pool,5,s=>{
    if(k===6)s=[...s+"1"].sort().join("");
    check(s.length===k&&!s.includes(String(k))&&Y(s,R)===5,"invalid target");
    S.push(s);eachPermutation(s,t=>W.push(t));
  });
}
S.sort();W.sort();
check(S.length===112&&W.length===47040&&new Set(W).size===47040,"cohort");
const H1=W.filter(t=>G(t,"012345",3)===0);
const H2=H1.filter(t=>G(t,"12345000",3)===0);
const J=W.filter(t=>G(t,"01234500",3)===0);
const J2=J.filter(t=>Y(t,A)===2), J3=J.filter(t=>Y(t,A)===3);
const support=t=>[...t].sort().join("");
const supports=(T)=>[...new Set(T.map(support))].sort();
check(same(supports(J),S)&&same(supports(H2),S)&&same(supports(H1),S),"full supports preserved");
check(same([H1.length,H2.length,J.length,J2.length],[24024,11252,24024,10554]),"head counts");
const Mon=W.filter(t=>Y(t,H)===3&&G(t,"01",1)===0);
const SC=supports(Mon), S2=supports(J2), S3=supports(J3);
check(same(SC,S.filter(s=>Y(s,H)===3))&&Mon.length===9600,"constant-child support & worlds");
check(same([S2.length,S3.length,SC.length],[48,48,30]),"fibre supports");
check(SC.every(s=>Y(s,padded)===Y(s,oldQ)+1)&&new Set(SC.map(s=>Y(s,oldQ))).size===3&&
 [...D].every(d=>new Set(SC.map(s=>+s.includes(d))).size===2),"genuine padding");

const masks=S.map(s=>[...s].reduce((z,d)=>z|(1<<Number(d)),0));
const idx=new Map(S.map((s,i)=>[s,i]));
const i2=S2.map(s=>idx.get(s)),i3=S3.map(s=>idx.get(s)),ic=SC.map(s=>idx.get(s)),is=S.map((s,i)=>i);
const inc=[...D].map(d=>Uint8Array.from(masks,m=>m>>Number(d)&1));
const resp=new Uint8Array(S.length), seen=new Int8Array(10), key=(seq,rows)=>{
  seen.fill(-1);let k="",j=0; for(const i of rows){
    const c=seq[i];if(seen[c]<0)seen[c]=j++;k+=String.fromCharCode(65+seen[c]);
  }
  return [k,j];
};
const target=(q,ix)=>key(S.map(s=>Y(s,q)),ix)[0];
const queries=[["hole",H,is],["A",A,is],["B",B,i2],["C",C,i3],["child69",oldQ,ic],["m2","23",is],["m3","237",is],["m4",A,is]];
const sig=queries.map(([,q,ix])=>target(q,ix)), reps=queries.map(()=>[]);
const all=new Map,constant={root:[0],child:[0]},constCounts={root:{0:1},child:{0:1}};
function distinctWidths(words){return [...new Set(words.map(q=>q.length))].sort((a,b)=>a-b);}
let words=0,constRoot=0;
function visit(q,code){
  ++words;
  const [k,n]=key(resp,is),w=q.length;
  if(n===1){constRoot++;constant.root.push(w);constCounts.root[w]=(constCounts.root[w]??0)+1;}
  else {
    let a=all.get(k);
    if(!a){a={m:0,firstCode:code,firstWord:q};all.set(k,a);}
    if(code<a.firstCode){a.firstCode=code;a.firstWord=q;}
    a.m|=1<<w;
  }
  if(ic.every(i=>resp[i]===resp[ic[0]])){
    constant.child.push(w);constCounts.child[w]=(constCounts.child[w]??0)+1;
  }
  for(let j=0;j<queries.length;j++) if((j===0||j===1||j>=5?k:key(resp,queries[j][2])[0])===sig[j])reps[j].push(q);
}
function multisets(q,d,code){
  if(q.length===9)return;
  for(let j=d;j<10;j++){
    const col=inc[j];for(let i=0;i<resp.length;i++)resp[i]+=col[i];
    const s=q+D[j],c=code+10**(9-j);visit(s,c);multisets(s,j,c);
    for(let i=0;i<resp.length;i++)resp[i]-=col[i];
  }
}
multisets("",0,0);
let holes=0,nonUp=0,nonMultiple=0,legacyNonMultiple=0,falsePos=0,falseNeg=0,counterexample=null;
for(const [k,{m,firstWord}] of all){
  const a=[];for(let j=1;j<=9;j++)if(m&(1<<j))a.push(j);
  const x=a[0];holes+=+(a.length<a.at(-1)-x+1);nonUp+=+(a.length<10-x);const truth=a.some(j=>j%x!==0), legacy=a.some(j=>j%firstWord.length!==0);
  nonMultiple+=+truth;legacyNonMultiple+=+legacy;falsePos+=+(!truth&&legacy);falseNeg+=+(truth&&!legacy);
  if(!truth&&legacy&&!counterexample){
    const small=firstWord.length===x?firstWord:null;
    counterexample={spectrum:a,firstWord,minimum:x,key:k,small};
  }
}
const spectrum=Object.fromEntries(queries.map(([label],i)=>[label,distinctWidths(reps[i])]));
const equivalentWords=Object.fromEntries(queries.slice(0,5).map(([label],i)=>[label,reps[i].sort()]));
check(same([words,all.size,holes,nonUp,nonMultiple,legacyNonMultiple,falsePos,falseNeg],[92377,68102,1116,30755,3297,3326,29,0]),"global finite spectra");
function find(q,d,w){
  if(w===0)return target(q,is)===counterexample.key?q:null;
  for(let j=d;j<10;j++){const v=find(q+D[j],j,w-1);if(v!==null)return v;}
  return null;
}
counterexample.small=find("",0,counterexample.minimum);
check(counterexample.small!==null,"specific counterexample");
delete counterexample.key;
check(same(spectrum,{hole:[6,8],A:[4,5,8],B:[4,8,9],C:[5,9],child69:[2,4,6,7,8,9],m2:[2,4,6,7,8],m3:[3,6,9],m4:[4,5,8]}),"named spectra");
for(const k of Object.keys(constant))constant[k]=[...new Set(constant[k])].sort((a,b)=>a-b);
check(same(constant,{root:[0,9],child:[0,2,4,6,7,8,9]}),"constant widths");

const mod=(k,p)=>(k%p+p)%p;
function rank(rows,p){
  rows=rows.map(R=>R.map(x=>mod(x,p)));
  let r=0;
  for(let j=0;j<rows[0].length;j++){
    const i=rows.findIndex((a,k)=>k>=r&&a[j]!==0);
    if(i<0)continue;
    [rows[i],rows[r]]=[rows[r],rows[i]];
    let iv=1;while(mod(iv*rows[r][j],p)!==1)iv++;
    rows[r]=rows[r].map(x=>mod(x*iv,p));
    for(let k=r+1;k<rows.length;k++){
      const v=rows[k][j];rows[k]=rows[k].map((x,z)=>mod(x-v*rows[r][z],p));
    }
    r++;
  }
  return r;
}
const pairs=[["123457","02346",1],["013457","02346",1],["012457","02346",1],["012348","02346",1],["012358","02346",1],["02349","02467",2],["02478","02467",2]];
const eq=pairs.map(([s,t,n])=>{
  check(S3.includes(s)&&S3.includes(t)&&Y(s,C)===n&&Y(t,C)===n,"C equality true");
  return [...D].map(d=>+s.includes(d)-+t.includes(d));
});
const basis=[[1,0,1,1,0,0,0,1,0,0],[0,0,0,0,1,1,0,-1,0,-1],[0,0,0,0,0,0,1,1,1,2]];
check(rank(eq,101)===7&&rank(basis,101)===3&&eq.every(r=>basis.every(u=>r.reduce((z,x,i)=>z+x*u[i],0)===0)),"C exact rational rank");
const plainFee=(w,p)=>1+ +(p.has(w));
const holeFees=[6,7,8].map(w=>plainFee(w,new Set([6,8,9])));
check(same(holeFees,[2,1,2]),"hole fee");
const greedyBench=spectrum.A.map(a=>{
  const p=new Set([8,9,a]),inc=plainFee(a,new Set([8,9]));
  return [a,inc,...[spectrum.B,spectrum.C].map(V=>inc+Math.min(...V.map(w=>plainFee(w,p))))];
});
check(same(greedyBench,[[4,1,3,2],[5,1,2,3],[8,2,3,3]]),"online and offline bills");
check(same([plainFee(oldQ.length,new Set([2,6,9])),plainFee(padded.length,new Set([2,6,9]))],[2,1]),"child fees");

// Reconstruct announced deterministic winners; any selected long target must
// have fully verified 3+3 hits before positive submit, never an oracle guess.
const winners=new Map;
for(const t of J)if(t.length===6){
  const u=Y(t,A); if(u!==2&&u!==3)continue;
  const z=u+"/"+Y(t,u===2?B:C);
  if(!winners.has(z))winners.set(z,t);
}
check(winners.size===9,"winner count");
function open(t) {
  let balance=10, paid=new Set, actions=0, debit=0;
  return {act(mode,q,c=0){
    check(q.length>=1&&q.length<=9&&[...q].every(x=>D.includes(x)),"literal legal");
    let r;
    if(mode==="Y"){check(c===0,"Y cut");r=Y(t,q);}
    else if(mode==="G"){check(c===0||(c>0&&c<q.length),"G cut");r=G(t,q,c);}
    else if(mode==="L"){check(q.length===2&&q[0]!==q[1]&&c===0,"L2 legal");r=L2(t,q);}
    else throw Error("unneeded mode");
    const f=plainFee(q.length,paid);paid.add(q.length);debit+=Math.min(balance,f);balance=Math.max(balance-f,0);actions++;
    return r;
  },submit(s){ return {score:s===t?balance:-1,correct:s===t,balance,actions,debit};},bank(){return balance;},widths(){return [...paid].sort((a,b)=>a-b);}};
}
for(const t of H2){
 const bank=open(t);
 check(bank.act("Y",R)===5&&bank.act("G","012345",3)===0&&bank.act("G","12345000",3)===0&&bank.bank()===7&&same(bank.widths(),[6,8,9]),"hole physical");
}
for(const t of J2){
  const fees=[A,"45689"].map(word=>{const bank=open(t);bank.act("Y",R);bank.act("G","01234500",3);bank.act("Y",word);bank.act("Y",B);return bank.bank();});
  check(same(fees,[5,6]),"actual child balance");
}
for(const t of Mon){
 const bank=open(t);
 check(bank.act("Y",R)===5&&bank.act("Y",H)===3&&bank.act("G","01",1)===0&&bank.bank()===7&&same(bank.widths(),[2,6,9]),"padding physical");
}
check(open(W[0]).submit(W[1]).score===-1,"wrong penalty");
function replay(word){
  const split=[0,0],headCounts={}, n={positive:0,correctZero:0,wrong:0,submits:0,questions:0};
  for(const t of W){
    const k=open(t);let s=null,u=-1;
    check(k.act("Y",R)===5,"root receipt");
    if(k.act("G","01234500",3)===0){
      check(k.bank()===8&&same(k.widths(),[8,9]),"shared bank before A");
      const x=k.act("Y",word);u=word===A?x:word==="45689"?5-x:x/2;
      check(u===Y(t,A),"A conjugate reply");
      headCounts[u]=(headCounts[u]??0)+1;
      if(u===2||u===3){
        const z=k.act("Y",u===2?B:C);const v=winners.get(u+"/"+z);
        check(v!==undefined,"genuine next label");
        if(k.act("G",v,3)===33)s=v;
      }
    }
    if(s===null){
      while(k.bank()>0)k.act("Y","0");
      // Choose fixed sorting comparisons at zero only; recover actual symbols.
      const out=[];
      for(const d of D)if(k.act("Y",d)){
        let lo=0,hi=out.length;
        while(lo<hi){
          const m=lo+hi>>1;
          if(k.act("L",out[m]+d)===2)lo=m+1;else hi=m;
        }
        out.splice(lo,0,d);
      }
      s=out.join("");
    }
    const a=k.submit(s);n.submits++;n.questions+=a.actions;
    if(!a.correct)n.wrong++;
    else if(!a.balance)n.correctZero++;
    else {n.positive++;split[u-2]+=6*a.score;}
  }
  return {word,split,r5Raw:split[0]+split[1],...n,headCounts};
}
const variants=[A,"45689","00223377"].map(replay);
check(same(variants.map(x=>x.split),[[96,150],[120,120],[96,120]])&&
  variants.every(x=>x.positive===9&&x.correctZero===47031&&x.wrong===0&&x.submits===47040),"signed replay");
const pathwiseOracle=Math.max(...variants.map(x=>x.split[0]))+Math.max(...variants.map(x=>x.split[1]));
console.log(JSON.stringify({cohort:{supports:S.length,worlds:W.length,H1:H1.length,H2:H2.length,
  J:J.length,J2:J2.length,J3:J3.length,S2:S2.length,S3:S3.length,childWorlds:Mon.length,childSupports:SC.length},
  scan:{words,constRoot,partitions:all.size,holes,nonUp,nonMultiple,legacyNonMultiple,falsePos,falseNeg,counterexample},
  spectrum,equivalentWords,constant,constCounts,
  cEqualities:{rank:7,pairs},holeFees,greedyBench,winners:[...winners],variants,pathwiseOracle},null,2));

