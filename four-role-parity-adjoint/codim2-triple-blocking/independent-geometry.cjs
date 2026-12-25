const fs=require('fs'),{marks}=require('./decode-order.cjs'),A=require('./atlas.json'),G=A.geometries.filter(([n])=>n[0]===0);
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c},ok=(x,m)=>{if(!x)throw Error(m)},sg=(a,b)=>pop(a&b)%2?-1:1;
function extend(s,x){return s.concat(s.map(y=>x^y))}
function glmaps(a){
 let span=[0],basis=[];while(span.length<32){let x=-1;for(let j=1;j<32;j++)if(a[j]&&!span.includes(j)&&(x<0||a[j]>a[x]))x=j;ok(x>0,'rank');basis.push(x);span=extend(span,x)}
 let out=[];function rec(s){if(s.length===32){let m=[];span.forEach((x,i)=>m[x]=s[i]);out.push(m);return}let x=basis[Math.log2(s.length)];for(let y=1;y<32;y++)if(a[y]===a[x]&&!s.includes(y)){let t=extend(s,y);if(t.every((z,i)=>a[z]===a[span[i]]))rec(t)}}rec([0]);return out
}
let rels=0,raw=0,auts=0,counts=Array(7).fill(0);const out=fs.openSync('independent-marks.txt','w');fs.writeSync(out,G.length+'\n');
for(const [a,v] of G){
 let cols=a.flatMap((n,i)=>Array(n).fill(i));let expected=new Set();for(let z=0;z<32;z++)expected.add(cols.reduce((m,c,j)=>m|((sg(z,c)<0?1:0)<<j),0));
 let relations=[];for(let mask=0;mask<8192;mask++){let x=0;for(let j=0;j<13;j++)if(mask>>j&1)x^=128|v[j];if(!x)relations.push(mask)}
 ok(expected.size===32&&relations.length===32&&relations.every(m=>expected.has(m)),'actual augmented relations');rels+=relations.length;
 let aut=glmaps(a);auts+=aut.length;fs.writeSync(out,v.join(' ')+'\n');
 for(let q=0;q<=6;q++){
  let reps=marks(a,q),cov=new Set(),masks=[];
  for(let m of reps){ok(!cov.has(m.join(',')),'same orbit twice');for(let f of aut){let c=Array(32).fill(0);for(let x=0;x<32;x++)c[f[x]]=m[x];cov.add(c.join(','))}let mask=0,pos=0;for(let x=0;x<32;x++){mask|=((1<<m[x])-1)<<pos;pos+=a[x]}masks.push(mask)}
  for(let mask=0;mask<8192;mask++)if(pop(mask)===q){let c=Array(32).fill(0);for(let i=0;i<13;i++)if(mask>>i&1)c[cols[i]]++;ok(cov.has(c.join(',')),'uncovered raw mark');raw++}
  counts[q]+=masks.length;fs.writeSync(out,masks.length+'\n'+masks.join(' ')+'\n');
 }
}
fs.closeSync(out);console.log({atlas:G.length,relations:rels,autos:auts,raw,counts,total:counts.reduce((a,b)=>a+b,0)});
