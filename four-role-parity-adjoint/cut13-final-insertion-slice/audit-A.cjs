const fs=require('fs'),path=require('path');const read=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f),'utf8'));const A=read('atlas.json'),W=Object.fromEntries([1,3,4,6].map(q=>[q,read('witnesses-'+q+'.json')]));
const assert=(x,m)=>{if(!x)throw Error(m)};
const pop=Array.from({length:8192},(_,i)=>i.toString(2).replace(/0/g,'').length);
const parity=x=>pop[x]&1;
const gl=[]; for(let a=1;a<16;a++)for(let b=1;b<16;b++)if(b!==a)for(let c=1;c<16;c++)if(![a,b,a^b].includes(c))for(let d=1;d<16;d++)if(![a,b,c,a^b,a^c,b^c,a^b^c].includes(d))gl.push(Array.from({length:16},(_,i)=>((i&1)?a:0)^((i&2)?b:0)^((i&4)?c:0)^((i&8)?d:0)));
assert(gl.length===20160,'GL');
const coll=new Map(),stab=[];let valid=0,normalized=0,markOrbits={};
for(let i=0;i<A.G.length;i++){
 const [n,v]=A.G[i];assert(v.length===13&&new Set(v).size===13&&v.every(x=>x>=0&&x<256),'points');
 // direct enumerate all points' subsets and reconstruct all affine relations.
 const rel=[];for(let w=1;w<8192;w++)if(!(pop[w]&1)){
  let xor=0;for(let k=0;k<13;k++)if(w>>k&1)xor^=v[k];if(!xor)rel.push(w);
 }
 assert(rel.length===15&&rel.every(w=>pop[w]>=4),'actual rank');
 let labels=n.flatMap((m,l)=>Array(m).fill(l));
 for(let u=1;u<16;u++){let w=0;for(let k=0;k<13;k++)if(parity(u&labels[k]))w|=1<<k;assert(rel.includes(w),'label agreement')}
 const key=n.join(',');assert(!coll.has(key),'dupe geom');
 let st=[]; for(const f of gl){
   // retain only greedy-normalized count images, sufficient coverage for every orbit.
   const r=f.map(x=>n[x]);if(r[1]!==Math.max(...r.slice(1))||r[2]!==Math.max(...r.slice(2))||r[4]!==Math.max(...r.slice(4))||r[8]!==Math.max(...r.slice(8)))continue;
   const k=r.join(',');assert(!coll.has(k)||coll.get(k)===i,'orbit overlap');coll.set(k,i);if(k===key)st.push(f);
 }stab.push(st);
}
// Direct population enumeration with constraints n1>=n2>=n4>=n8, and each outside basis prefix <= pivot.
// Ascending coordinates, n0 unrestricted. At end require all 15 weights even 4+.
let N=new Uint8Array(16);
function go(i,left){
 if(i===16){if(left)return;for(let w=1;w<16;w++){let z=0;for(let j=1;j<16;j++)if(parity(w&j))z+=N[j];if(z<4||z%2)return;}
  normalized++;assert(coll.has(Array.from(N).join(',')),'missing normalized profile '+N);return;
 }
 const lim=i===0||i===1?left:Math.min(left,N[i<2?1:i<4?2:i<8?4:8]||0);
 // independent pivot coordinates must choose <= previous pivot
 const cap=i===2?Math.min(left,N[1]):i===4?Math.min(left,N[2]):i===8?Math.min(left,N[4]):lim;
 for(let x=0;x<=cap;x++){N[i]=x;go(i+1,left-x)}
}
go(0,13);assert(normalized===coll.size,'normalized coverage');
for(let q of [1,3,4,6]){
 let total=0,orbits=0,bincount=0;
 for(let i=0;i<A.G.length;i++){
  let [n,v]=A.G[i],labels=n.flatMap((m,l)=>Array(m).fill(l)), all=new Map();
  function bins(w){let z=Array(16).fill(0);for(let j=0;j<13;j++)if(w>>j&1)z[labels[j]]++;return z}
  for(let w=0;w<8192;w++)if(pop[w]===q){total++;let z=bins(w),key=z.join(',');if(!all.has(key))all.set(key,false);}
  for(let [w,...chs] of W[q][i]){
    assert(pop[w]===q&&w<8192&&(chs.length===1||chs.length===2),'mark');
    let z=bins(w),key=z.join(',');assert(all.get(key)===false,'mark duplicate');let orbit=new Set(stab[i].map(f=>f.map(l=>z[l]).join(',')));
    for(let k of orbit){assert(all.get(k)===false,'overlap mark orbit');all.set(k,true)}orbits++;
  }assert([...all.values()].every(Boolean),'mark gap');bincount+=all.size;
 }markOrbits[q]={total,orbits,bincount};
}
console.log(JSON.stringify({gl:gl.length,normalized,geometry:A.G.length,markOrbits}));
