'use strict';
const check=(x,s)=>{if(!x)throw Error(s)};
const rg=n=>Array.from({length:n},(_,i)=>i), V=rg(14);
const cyc=(q,f)=>V.map(i=>i>=14-f?i:q*Math.floor(i/q)+(i%q+1)%q);
const e=(i,j)=>Math.min(i,j)*14+Math.max(i,j);
const edge=x=>[Math.floor(x/14), x%14];
function fixed(g,m){return V.every(x=>m[g[x]]===g[m[x]])}
function* match(mask,m){
 if(!mask){yield m;return;}
 const x=31-Math.clz32(mask&-mask), A=mask^(1<<x);
 for(let y=x+1;y<14;y++)if(A&(1<<y)){m[x]=y;m[y]=x;yield*match(A^(1<<y),m);}
}
const cases=[[2,0],[2,2],[3,2],[3,5],[3,8],[3,11]].map(([p,f])=>({p,f,g:cyc(p,f),rows:[],items:[]}));
let total=0;
for(const m of match((1<<14)-1,Array(14).fill(-1))){
 total++;for(const a of cases)if(fixed(a.g,m))a.rows.push(m.slice());
}
check(total===135135,'ambient matchings');
let ni=0;
for(const a of V)for(let b=a+1;b<14;b++)for(let c=b+1;c<14;c++)for(let d=c+1;d<14;d++){
 for(const [x,y] of [[e(a,b),e(c,d)],[e(a,c),e(b,d)],[e(a,d),e(b,c)]]){
  ni++;
  for(const z of cases){const [i,j]=edge(x).map(k=>z.g[k]),[r,s]=edge(y).map(k=>z.g[k]);
   const p=e(i,j),q=e(r,s);
   if(p===x&&q===y||p===y&&q===x)z.items.push([x,y,p===x?'both-fixed':'edges-swapped']);
  }
 }
}
check(ni===3003,'ambient items');
function rel(x,y){
 let seen=new Set,out=[];
 for(const a of V)if(!seen.has(a)){
  let path=[a];seen.add(a);
  for(let i=0;i<path.length;i++)for(const j of [x[path[i]],y[path[i]]])if(!seen.has(j)){seen.add(j);path.push(j);}
  check(path.length%2===0,'odd alternating component');out.push(path.length/2);
 }
 return out.sort((a,b)=>a-b).join(',');
}
const [a,b,c,c5,c8,c11]=cases;
check(a.items.filter(z=>z[2]==='both-fixed').length===21&&a.items.length===63,'involution f=0 items');
check(b.items.filter(z=>z[2]==='both-fixed').length===21&&b.items.length===51,'involution f=2 items');
check(c.items.length===0&&c.rows.length===27&&c5.rows.length===0&&c8.rows.length===315&&c11.rows.length===0,'order 3 candidate types');
const self=(z,m)=>V.filter(i=>i<14-z.f&&i<z.g[i]&&m[i]===z.g[i]).length;
for(const z of [a,b]){
 const s0=(14-z.f)/2;
 const canonical=z.rows.filter(m=>self(z,m)===s0);
 check(canonical.length===1,'all self involution line');
 for(const m of z.rows)if(self(z,m)===Number(z.f===0))check(rel(canonical[0],m)==='1,2,2,2','involution relation');
}
const sol=[];
for(let n1=0;n1<=14;n1++)for(let n3=0;n3<=7;n3++)for(let n5=0;n5<=2;n5++)for(let n7=0;n7<=1;n7++)
 if(3*n3+10*n5+21*n7===21&&3*n1+2*n3+n5===42)sol.push([n1,n3,n5,n7]);
check(JSON.stringify(sol)==='[[14,0,0,1]]','fixed-line inventory');
const pair=m=>[0,3,6,9].map(i=>Math.floor(m[i]/3)).join('');
const pairs={},examples={};let goodSame=0;
for(let i=0;i<c.rows.length;i++)for(let j=i+1;j<c.rows.length;j++){
 const x=c.rows[i],y=c.rows[j];
 if(V.filter(k=>k<x[k]&&x[k]===y[k]).length>1)continue;
 const r=rel(x,y);
 if(pair(x)===pair(y)){check(r==='1,3,3','same pairing wrong relation');goodSame++}
 else {check(r==='1,2,2,2'||r==='1,6','different pairing produces (3,3,1)');pairs[r]=(pairs[r]??0)+1;examples[r]??=[x,y].map(m=>V.filter(k=>k<m[k]).map(k=>[k,m[k]]))}
}
check(goodSame===54&&pairs['1,2,2,2']===81&&pairs['1,6']===162,'phase pair count');
console.log(JSON.stringify({total,ni,ambient:cases.map(z=>[z.p,z.f,z.rows.length,z.items.length]),sol,goodSame,pairs,examples}));
