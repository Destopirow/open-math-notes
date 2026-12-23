function grams(w,m){let out=[];for(let i=0;i+m<=w.length;i++){let q=w.slice(i,i+m);if(new Set(q).size===m)out.push(q)}return out}
const code=(w,L)=>L.map(m=>grams(w,m).map(a=>a.join("")).sort().join(",")).join("|");
const t=[5,6,7,8,9],a=[6,7,8];
const bridge=[];
for(const blocks of [[a,t],[t,a]]){bridge.push(blocks.flat());for(const d of [0,...t])for(let p=0;p<3;p++){const v=blocks.slice();v.splice(p,0,[d]);bridge.push(v.flat())}}
let stats={};
for(const q of bridge){
 const w=q.length,keys=code(q,[2,3,4]),h=code(q,[5]),digits=[...new Set(q)],E=Array.from({length:10},()=>Array(10).fill(0));let ne=0;
 for(const [u,v] of grams(q,2)){E[u][v]++;ne++;}
 const z=stats[w]??(stats[w]={q:0,euler:0,loop:0,equal:0,bad:0});z.q++;
 function trail(p){
  if(p.length===ne+1){z.euler++;function dwell(i,ell,word){if(i===p.length){if(ell)return;z.loop++;if(code(word,[2,3,4])===keys){z.equal++;if(code(word,[5])!==h)z.bad++}return;}for(let k=0;k<=ell;k++)dwell(i+1,ell-k,[...word,...Array(k+1).fill(p[i])]);}
  dwell(0,w-1-ne,[]);return;}
  let x=p.at(-1);for(const y of digits)if(E[x][y]){E[x][y]--;p.push(y);trail(p);p.pop();E[x][y]++;}
 }
 for(const x of digits)trail([x]);
}
const order3=[...'01701801'],order3b=[...'01801701'],tgt='7018';
function literalR(q,t){q=q.join('');let a=[];for(let w=2;w<=q.length;w++){let n=0;for(let i=0;i+w<=q.length;i++)if(t.includes(q.slice(i,i+w)))n++;a.push(n)}return a}
const sharp={same:code(order3,[2,3])===code(order3b,[2,3]),other:code(order3,[4])!==code(order3b,[4]),reply:[literalR(order3,tgt),literalR(order3b,tgt)]};
function nam(w) {
 const seen=new Map;let raws=0, perms=0;
 function canon(q,r){
 if(r===1){seen.set('',[r,1]);return}
 const e=[2,3,4].flatMap(i=>grams(q,i)), p=new Array(r);let best=null,multip=0;
 function perm(i,avail){
  if(i===r){
   perms++;const u=e.map(g=>{let h=1;for(const x of g)h=10*h+p[x];return h;}).sort((a,b)=>a-b);
   let cmp=0;if(best)for(let j=0;j<u.length;j++)if(u[j]!==best[j]){cmp=u[j]-best[j];break;}
   if(!best||cmp<0){best=u;multip=1;}else if(cmp===0)multip++;return;
  }
  for(let h=avail;h;h&=h-1){let bit=h&-h;p[i]=31-Math.clz32(bit);perm(i+1,avail^bit);}
 }
 perm(0,(1<<r)-1);
 const key=best.join(',');
 if(seen.has(key)){const [r0,a0]=seen.get(key);if(r0!==r||a0!==multip)throw Error('inconsistent aut');}else seen.set(key,[r,multip]);
 }
 function rg(q,r){if(q.length===w){raws++;canon(q,r);return;}for(let i=0;i<=r;i++)rg([...q,i],Math.max(r,i+1));}
 rg([0],1);let named=0;for(const [r,a] of seen.values()){if(r===1){named++;continue;}let n=1;for(let i=0;i<r;i++)n*=10-i;if(n%a)throw Error('estate');named+=n/a;}
 return {w,raws,perms,orbits:seen.size,named};
}
const out={stats,sharp,counts:Array.from({length:9},(_,i)=>nam(i+1))};if(typeof text==='function')text(JSON.stringify(out));else console.log(JSON.stringify(out));

const expectedB=[1,2,5,15,52,203,877,4140,21147], expectedO=[1,2,4,10,30,109,446,2067,10466], expectedN=[1,91,856,8866,86311,846241,8264686,80773996,789458881];
if(out.counts.some((e,i)=>e.raws!==expectedB[i]||e.orbits!==expectedO[i]||e.named!==expectedN[i])||stats[8].bad||stats[9].bad||!sharp.same||!sharp.other)throw Error('independent mismatch');
const realq='967450123',witness='6745',target='67450123';
if(target.length!==8||target.includes('8')||new Set(target).size!==target.length||witness.includes('8')===true||!witness.includes('4'))throw Error('legal target check');
const later=grams([...target].map(Number),4).slice(1);if(later.some(g=>g.includes(4)&&g.indexOf(4)>=witness.indexOf('4')))throw Error('nondecreasing triangle');
const occurrences=(q,t)=>[...Array(q.length-t.length+1)].reduce((s,_,i)=>s+Number(q.slice(i,i+t.length)===t),0);
const recovered=literalR([...realq],target)[2]-later.reduce((s,g)=>s+occurrences(realq,g.join('')),0);
if(recovered!==1||recovered!==occurrences(realq,witness))throw Error('multi-letter taboo check');
