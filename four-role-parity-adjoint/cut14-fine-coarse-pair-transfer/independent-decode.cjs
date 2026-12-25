const fs=require('fs'),{marks}=require('./decode-order.cjs'),G=require('./atlas.json'),E=require('./source-823.json'),M=require('./manifest.json');
const pop=x=>{let n=0;while(x){n++;x&=x-1}return n},sgn=(a,b)=>pop(a&b)%2?-1:1,ok=(t,m)=>{if(!t)throw Error(m)};
function extend(span,x){return span.concat(span.map(y=>x^y))}
function glmaps(a,b,first=false){
 // Fixed occupied basis in source, then all compatible target images, checking every growing-span column.
 let span=[0],basis=[];while(span.length<32){let ix=-1;for(let v=1;v<32;v++)if(a[v]&&!span.includes(v)&&(ix<0||a[v]>a[ix]))ix=v;ok(ix>0,'rank');basis.push(ix);span=extend(span,ix)}
 let out=[];function rec(s){if(s.length===32){let map=[];span.forEach((x,i)=>map[x]=s[i]);out.push(map);return first}
 let v=basis[Math.log2(s.length)];for(let y=1;y<32;y++)if(b[y]===a[v]&&!s.includes(y)){
  let next=extend(s,y);if(next.every((z,i)=>b[z]===a[span[i]]))if(rec(next)&&first)return true;
 }return false}
 if(a[0]===b[0])rec([0]);return out;
}
const sig=a=>[...a].sort((x,y)=>x-y).join(',')+';'+Array.from({length:31},(_,i)=>a.reduce((s,c,j)=>s+(sgn(i+1,j)<0?c:0),0)).sort((x,y)=>x-y).join(',');
let bucket=new Map();for(let i=0;i<E.length;i++)if(!E[i][0]){let k=sig(E[i]);if(!bucket.has(k))bucket.set(k,[]);bucket.get(k).push(i)}
let used=new Set(),counts=[0,0,0,0],raw=0,orbits=0,relations=0,autos=0;
const alph='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const out=fs.openSync('independent-charts.txt','w');fs.writeSync(out,G.length+'\n');
const lines={};for(let q of [2,3,5,6]){lines[q]=M[q].flatMap(f=>fs.readFileSync(f,'utf8').trimEnd().split('\n'));ok(lines[q].length===G.length,'rows')}
for(let [idx,[a,v]] of G.entries()){
 let B=bucket.get(sig(a))||[];let hit=B.filter(i=>glmaps(a,E[i],true).length);ok(hit.length===1&&!used.has(hit[0]),'geometry match');used.add(hit[0]);
 let cols=a.flatMap((n,i)=>Array(n).fill(i));ok(cols.length===14&&new Set(v).size===14,'geometry');
 // All 2^14 raw masks compared with 32 generator relations (independent subset XOR calculation).
 let expected=new Set();for(let w=0;w<32;w++)expected.add(cols.reduce((m,c,j)=>m|((sgn(w,c)<0?1:0)<<j),0));ok(expected.size===32,'rank relation');
 let masks=[];for(let mask=0;mask<16384;mask++){let x=0;for(let j=0;j<14;j++)if(mask>>j&1)x^=256|v[j];if(!x)masks.push(mask)}
 ok(masks.length===32&&masks.every(m=>expected.has(m)),'physical relation');relations+=masks.length;
 let aut=glmaps(a,a);autos+=aut.length;
 fs.writeSync(out,v.join(' ')+'\n');
 for(let q of [2,3,5,6]){
  let rep=marks(a,q),line=lines[q][idx],ks=[];for(let i=0;i<line.length;i+=3)ks.push((alph.indexOf(line[i])<<12)|(alph.indexOf(line[i+1])<<6)|alph.indexOf(line[i+2]));
  let cov=new Set();let key=x=>x.join(',');let records=[],j=0;
  for(let m of rep){
   ok(!cov.has(key(m)),'duplicate marked orbit');
   for(let f of aut){let c=Array(32).fill(0);for(let x=0;x<32;x++)c[f[x]]=m[x];cov.add(key(c))}
   let mask=0,pos=0;for(let x=0;x<32;x++){mask|=((1<<m[x])-1)<<pos;pos+=a[x]}
   let k=ks[j++];if(k<65536)records.push([mask,0,k]);else{records.push([mask,q,k-65536]);records.push([mask,14-q,ks[j++]])}
  }ok(j===ks.length,'decode consumed');
  // Enumerate every raw physical minority marking; quotient only by exact bin permutations and actual GL stabilizer.
  for(let mask=0;mask<16384;mask++)if(pop(mask)===q){let c=Array(32).fill(0);for(let i=0;i<14;i++)if(mask>>i&1)c[cols[i]]++;ok(cov.has(key(c)),'uncovered raw mask');raw++}
  orbits+=rep.length;counts[[2,3,5,6].indexOf(q)]+=rep.length;
  fs.writeSync(out,records.length+'\n'+records.map(x=>x.join(' ')).join('\n')+'\n');
 }
}
ok(used.size===582,'source coverage');fs.closeSync(out);console.log({geo:used.size,relations,autos,raw,orbits,counts});
