'use strict';
// Independent exact census of all literal Yellow multisets. No external input.
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const assert=(x,m)=>{if(!x)throw new Error(m);};
const fact=[1];for(let j=1;j<10;j++)fact.push(fact.at(-1)*j);
function masks(k) {
 const out=[];
 function add(s,n,m){
  if(!n){out.push(m);return;}
  for(let i=s;i<10;i++)if(i!==k)add(i+1,n-1,m|(1<<i));
 } add(0,k,0);return out;
}
function vec(word){const a=new Uint8Array(10);for(const h of word)a[+h]++;return a;}
function value(v,s){let q=0;while(s){const bit=s&-s;s^=bit;q+=v[31-Math.clz32(bit)];}return q;}
const word=(s)=>Array.from({length:10},(_,i)=>((s>>i)&1)?String(i):'').join('');
function universe(n=9,letters='0123456789',each){
 const v=new Uint8Array(10);
 function dfs(k,len,m){
  if(!len){each(v,m);return;}
  for(let i=k;i<letters.length;i++){v[+letters[i]]++;dfs(i,len-1,m);v[+letters[i]]--;}
 }
 for(let m=1;m<=n;m++)dfs(0,m,m);
}
function literal(v){return [...v].map((n,i)=>String(i).repeat(n)).join('');}
function audit(initial,r,expected,targets){
 const rows=[];
 for(let k=0;k<10;k++)for(const s of masks(k))if(value(vec(initial),s)===r)rows.push({k,w:fact[k]*fact[9-k],s});
 const W=rows.reduce((a,r)=>a+r.w,0);
 assert(eq([rows.length,W],targets),'state size and mass');
 const counts=Array.from({length:10},()=>[0,0,0]);
 for(const r of rows){counts[r.k][0]++;counts[r.k][1]+=fact[r.k];counts[r.k][2]+=r.w;}
 const priceByWidth=Array.from({length:10},()=>[Infinity,Infinity,0,Infinity]);
 let optPure=Infinity, bestPure=[];
 function groups(v){
  const G=[];
  for(const [i,x] of rows.entries())(G[value(v,x.s)]??=[]).push(i);
  return G;
 }
 function legalPay(w,used){return 1+Number(used.includes(w));}
 universe(9,'0123456789',(v,w)=>{
  const g=groups(v);
  let pure=true,A=0,P=0;
  for(const cell of g){if(!cell)continue;P++;if(cell.length===1)continue;
   for(const i of cell){A+=rows[i].w;if(rows[i].k!==rows[cell[0]].k)pure=false;}
  }
  const net=(legalPay(w,[initial.length]))*W+A;
  const q=priceByWidth[w];q[0]=Math.min(q[0],net);if(pure){q[1]=Math.min(q[1],net);q[3]=Math.min(q[3],A);}
  q[2]++;
  if(pure&&net<=optPure){
   if(net<optPure){bestPure=[];optPure=net;}
   bestPure.push([literal(v),g]);
  }
 });
 const all=priceByWidth.reduce((a,x)=>a+x[2],0);
 assert(all===92377,'all physical multisets');
 const bounds=[Math.min(...priceByWidth.map(x=>x[0])),optPure];
 assert(eq(bounds,expected),'lower bounds');
 function checkWitness(q,answers,pure){
  const H=groups(vec(q));let pay=legalPay(q.length,[initial.length])*W;const steps=[];
  for(const [a,cell] of H.entries()){
   if(!cell)continue;
   if(pure)assert(cell.every(i=>rows[i].k===rows[cell[0]].k),'first determines class');
   const inf=cell.map(i=>word(rows[i].s));
   if(cell.length<=1){steps.push([a,inf]);continue;}
   assert(a in answers,'ambiguous without decision');
   const p=answers[a],k=vec(p),c=legalPay(p.length,[initial.length,q.length]);
   assert(/^\d{1,9}$/.test(p) && new Set(cell.map(i=>value(k,rows[i].s))).size===cell.length,'second fails');
   const m=cell.reduce((a,i)=>a+rows[i].w,0);pay+=c*m;
   steps.push([a,inf,p,c,m]);
  }
  return {pay,steps};
 }
 return {rows:rows.map(x=>[word(x.s),x.k,x.w]),counts,all,priceByWidth,bounds,optPureRoots:bestPure.length,checkWitness};
}
const A=audit('04456999',8,[302400,322560],[10,221760]);
const AW=A.checkWitness('023333778',{2:'2',6:'12'},false);
const AP=A.checkWitness('122333777',{3:'1',6:'3'},true);
assert(AW.pay===302400&&AP.pay===322560,'typed witnesses');
const B=audit('000344568',8,[470880,557280],[21,302400]);
const BW=B.checkWitness('25577799',{2:'9',3:'166899',4:'1668',5:'13669'},false);
assert(BW.pay===470880,'archive branch witness');
let best=Infinity,witness,closest=[];
universe(12,'12378',(v,w)=>{
 const num=new Set(A.rows.map(([q])=>value(v,vec(q).reduce((a,b,i)=>a|((b>0)<<i),0)))).size;
 if(num===10&&w<best){best=w;witness=literal(v);}
 if(num===10&&w===12&&closest.length<5)closest.push(literal(v));
});
assert(best===12,'minimum effective width for support classifier');
console.log(JSON.stringify({A,B,AW,AP,BW,sharpWidth:{best,witness,closest}},null,2));
