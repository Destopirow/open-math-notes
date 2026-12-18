// Independent mathematical audit; no imports or external inputs. Run with node.
"use strict";
const A=(v,m)=>{if(!v)throw Error(m)};
const digs="0123456789", root="023456789", hit=(q,s)=>[...q].reduce((z,d)=>z+Number(s.includes(d)),0);
let H=[],W=[];
function perm(s,pre=""){if(!s.length)return [pre];return [...s].flatMap((d,i)=>perm(s.slice(0,i)+s.slice(i+1),pre+d));}
for(let m=0;m<1024;m++){let s=[...digs].filter((d,i)=>(m>>i)&1).join("");if(s.length>9||s.includes(String(s.length))||hit(root,s)!==3)continue;
H.push({s,m,k:s.length});for(const w of perm(s))W.push({s,w});}
const cnt=ks=>H.filter(x=>x.k===ks).length;
A(H.length===112&&cnt(3)===56&&cnt(4)===56&&W.length===1680,"posterior");
const roles=[1,3,4], free=[0,2,5,6,7,8,9];
const arcs=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)arcs.push((1<<i)|(1<<j));
let sizes=[],minima=[];
for(let n=1;n<=9;n++){
 const out=new Map();const m=new Int8Array(10);
 const process=()=>{let key=roles.map(d=>m[d]).join("")+":"+free.map(d=>m[d]).sort((a,b)=>a-b).join("");
 if(out.has(key))return;
 let cells=Array.from({length:10},()=>[]);
 for(const x of H){let h=0;for(let i=0;i<10;i++)if((x.m>>i)&1)h+=m[i];cells[h].push(x);}
 let margin=-Infinity;
 for(const c of cells){if(c.length<=10)continue;let mx=0,ws=0;
 for(const x of c){mx=Math.max(mx,x.k);ws+=x.k;}
 let pairs=arcs.map(a=>c.reduce((z,x)=>z+Number((x.m&a)===a),0)).sort((a,b)=>b-a);
 margin=Math.max(margin,ws-mx-2*pairs.slice(0,4).reduce((a,b)=>a+b,0));}
 out.set(key,margin);};
 function gen(idx,rem){if(idx===9){m[9]=rem;process();return;}for(let j=0;j<=rem;j++){m[idx]=j;gen(idx+1,rem-j);}}
 gen(0,n);sizes.push(out.size);minima.push(Math.min(...out.values()));}
A(String(sizes)==="4,11,25,51,96,171,291,477,757","profiles");
A(String(minima)==="117,76,56,32,32,25,18,10,10","margins");
const y=["1055751","88988011","220061"],dec=new Map();
for(const {s} of H){let k=y.map(q=>hit(q,s)).join(",");A(!dec.has(k),"3y injective");dec.set(k,s);}
function lcs(q,s){let row=new Int8Array(s.length+1);for(const d of q){let old=0;for(let j=1;j<=s.length;j++){let cache=row[j];row[j]=d===s[j-1]?old+1:Math.max(row[j],row[j-1]);old=cache;}}return row[s.length];}
let wr=[0,0,0,0,0],sr=wr.map(()=>new Set()),points=[0,0],pos=[0,0],hist=[{},{}];
for(const {s,w} of W){const r=lcs("189023",w);wr[r]++;sr[r].add(s);
 let ds=dec.get(y.map(q=>hit(q,w)).join(",")),j=0,b=6,used=new Set([6,7,8,9]);
 const before=(x,y)=>{const a=[2,3,4,5,2][j++];A(a!==undefined,"width");
 let q=x.repeat(a-1)+y;b-=used.has(a)?2:1;used.add(a);A(b>=0,"balance");return lcs(q,w)===2;};
 const pair=(a,b)=>before(a,b)?[a,b]:[b,a];
 const merge=(a,b)=>{let o=[];while(a.length&&b.length)o.push(before(a[0],b[0])?a.shift():b.shift());return o.concat(a,b);};
 let result=ds.length===3?merge(pair(ds[0],ds[1]),[ds[2]]):merge(pair(ds[0],ds[1]),pair(ds[2],ds[3]));
 A(result.join("")===w,"active correct submission");let k=ds.length-3;points[k]+=b*[720,120][k];pos[k]+=Number(b>0);hist[k][b]=(hist[k][b]||0)+1;
}
let runOffers=new Set(), tupleCount=[0,0,0];for(let mask=0;mask<256;mask++){
 let str=mask.toString(2).padStart(8,"0"),runs=(str.match(/1+/g)||[]).map(x=>x.length);if(runs.some(r=>r>3))continue;
 runOffers.add([1,2,3].map(j=>runs.reduce((sum,r)=>sum+Math.max(0,r-j+1),0)).join(","));}
for(const v of runOffers)tupleCount[Number(v.split(",")[2])]++;
A(String(tupleCount)==="12,5,1","R alphabet");
let gmin=56;
let triples=H.filter(x=>x.k===3);
let qs=[""];for(let w=1;w<=3;w++){qs=qs.flatMap(q=>[...digs].map(d=>q+d));for(const q of qs){
 let h=triples.filter(({s})=>perm(s).some(p=>[...q].every((d,i)=>d!==p[i]))).length;
 gmin=Math.min(gmin,h);}}
A(gmin===35,"G Hall floor");
A(String(wr)==="24,554,878,214,10"&&String(sr.map(s=>s.size))==="4,108,83,44,10","L ordered ledger");
A(String(points)==="806400,107520"&&String(pos)==="336,448","literal strategy value");
console.log(JSON.stringify({sizes,minima,tupleCount,gmin,wr,sr:sr.map(s=>s.size),points,pos,hist}));