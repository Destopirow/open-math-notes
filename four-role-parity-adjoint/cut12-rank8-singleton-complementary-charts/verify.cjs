// node verify.cjs. Uses only the explicit quotient witnesses, no discovery limits.
const cert=JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'witnesses.json'),'utf8'));
function parity(x){let p=0;while(x){p^=1;x&=x-1}return p}
function rank(xs){let b=[];for(let x of xs){while(x){let i=31-Math.clz32(x);if(!b[i]){b[i]=x;break}x^=b[i]}}return b.filter(Boolean).length}
function affirm(v){if(!v)throw Error("certificate check failed")}
function GL(){let maps=[];for(let x=1;x<8;x++)for(let y=1;y<8;y++)for(let z=1;z<8;z++)if(rank([x,y,z])===3)maps.push(Array.from({length:8},(_,j)=>(j&1?x:0)^(j&2?y:0)^(j&4?z:0)));return maps}
function key(N,j){return N.join(',')+';'+j}
function completeness(C){
  let maps=GL(),cover=new Set(),geoms=new Set();affirm(maps.length===168);
  for(let rec of C){const n=rec.columns, j=rec.minority;affirm(n.length===8&&n.every(x=>Number.isInteger(x)&&x>=0)&&n.reduce((s,x)=>s+x,0)===12&&n[j]>0);
    for(let r=1;r<8;r++){let w=n.reduce((s,x,i)=>s+x*parity(r&i),0);affirm(w>=4&&w%2===0)}
    affirm(!cover.has(key(n,j)));geoms.add(n.join(','));
    for(let f of maps){let q=Array(8);for(let i=0;i<8;i++)q[f[i]]=n[i];cover.add(key(q,f[j]))}
  }
  let total=0,valid=0,marked=0;function go(n,left){if(n.length<7){for(let x=0;x<=left;x++)go(n.concat(x),left-x);return}
    n=n.concat(left);total++;for(let r=1;r<8;r++){let w=n.reduce((s,x,i)=>s+x*parity(r&i),0);if(w<4||w%2)return}valid++;
    for(let j=0;j<8;j++)if(n[j]){marked++;affirm(cover.has(key(n,j)))}
  }go([],12);affirm(cover.size===marked);
  return {allCompositions:total,admissibleLabeled:valid,admissibleMarkedLabeled:marked,unmarkedRepresentatives:geoms.size,markedRepresentatives:C.length}
}
function char(k,x){return 1-2*parity(k&x)}
function check(rec,p){
  const n=rec.columns,cols=n.flatMap((x,i)=>Array(x).fill(i)),i0=cols.indexOf(rec.minority),v=p.chart;
  affirm(v.length===12&&v.every(i=>Number.isInteger(i)&&i>=0&&i<64)&&rank(v.map(x=>x^v[0]))===6);
  for(let t of [1,2,4]){let sum=0;for(let j=0;j<12;j++)if(t&cols[j])sum^=v[j];affirm(sum===0)}
  let Z=[];for(let k=1;k<64;k++){let s=0;for(let i=0;i<12;i++)s+=(i===i0?-1:1)*char(k,v[i]);if(s%3===0)Z.push(k)}
  let B=[],R=[];for(let k of Z){if(rank([...B,k])>B.length)B.push(k);else R.push(k)}
  affirm(R.length<25&&['both','p1','p11'].includes(p.for));
  let rf=R.map(k=>Array.from({length:64},(_,x)=>char(k,x))),num=2**R.length;
  let minweight=65,minExcess=100,passed=0,lifts=[],minvals=[],below=[];
  let f=Array.from({length:64},(_,x)=>1+Z.reduce((s,k)=>s+char(k,x),0));
  for(let i=0;i<num;i++){
    if(i){let pivot=31-Math.clz32(i&(-i));let gray=i^(i>>1),sign=(gray>>pivot)&1?-2:2;for(let t=0;t<64;t++)f[t]+=sign*rf[pivot][t]}
    let cp=0,cm=0,r=f.map(x=>(x%3+3)%3);for(let x of r){if(x===1)cp++;if(x===2)cm++}
    minweight=Math.min(minweight,cp+cm);if(p.for==='both')continue;
    let [P,N]=p.for==='p1'?[18,11]:[21,8];
    let excess=Math.max(cp+2*cm-(P+2*N),2*cp+cm-(2*P+N));minExcess=Math.min(minExcess,excess);
    if(excess>0)continue;passed++;
    // For the single exceptional projection, all integer possibilities have forced shape.
    affirm(p.for==='p1'&&cp===16&&cm===12);
    let A=Array(64).fill(0),B=A.slice(),C=r.map(x=>Number(x===1)),D=r.map(x=>Number(x===2));
    for(let j=0;j<12;j++)(j===i0?A:B)[v[j]]++;
    for(let h=0;h<64;h++)if(D[h]){
      D[h]=0;C[h]=2;let w=Array.from({length:64},(_,x)=>A.reduce((s,a,y)=>s+a*(C[x^y]+2*D[x^y])+B[y]*(2*C[x^y]+D[x^y]),0));
      affirm(w.every(x=>x%3===2)&&w.some(x=>x<8));
      lifts.push(h);minvals.push(Math.min(...w));below.push(w.filter(x=>x<8).length);D[h]=1;C[h]=0
    }
  }
  if(p.for==='both')affirm(minweight>29);
  if(p.for==='p11')affirm(!passed);
  return {sizeZ:Z.length,gaugeRank:B.length,signTests:num,minweight,
    ...(p.for==='both'?{}:{minExcess,passed,lifts,minvals,below})}
}
function solve(C){let census=completeness(C),summary={bothCharts:0,p1Charts:0,p11Charts:0,bothSignTests:0,p1SignTests:0,p11SignTests:0,detailed:[]},common={};
  for(let rec of C){let kinds=rec.plan.map(p=>p.for).sort().join(',');affirm(kinds==='both'||kinds==='p1,p11');
    for(let p of rec.plan){let r=check(rec,p);
      summary[p.for+'Charts']++;summary[p.for+'SignTests']+=r.signTests;
      if(p.for==='both')common[r.minweight]=(common[r.minweight]||0)+1;
      else summary.detailed.push({columns:rec.columns,minority:rec.minority,profile:p.for,...r})
    }
  }
  return {census,commonMinProjectedSupport:common,summary}
}
console.log(JSON.stringify(solve(cert),null,2));
