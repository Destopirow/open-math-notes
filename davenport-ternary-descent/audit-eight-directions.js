'use strict';
// Independent small check of the eight-direction residue table and switches.
const assert=(p,msg)=>{if(!p)throw new Error(msg);};
const sym=Array.from({length:9},(_,i)=>[Math.floor(i/3),i%3]);
const mod=x=>((x%3)+3)%3;
const ix=(u,v)=>3*mod(u)+mod(v);
const plus=(i,j)=>ix(sym[i][0]+sym[j][0],sym[i][1]+sym[j][1]);
const neg=i=>plus(i,i);
const linear=[];
for(let a=0;a<9;a++)for(let b=0;b<9;b++){
 const g=sym.map(([s,t])=>ix(s*sym[a][0]+t*sym[b][0],s*sym[a][1]+t*sym[b][1]));
 if(new Set(g).size===9)linear.push(g);
}
assert(linear.length===48,'GL2 count');
function perm(m,g){const t=Array(9);for(let i=0;i<9;i++)t[g[i]]=m[i];return t;}
const code=m=>m.reduce((v,x)=>3*v+x,0);
const toCode=n=>Array.from({length:9},(_,i)=>Math.floor(n/3**(8-i))%3);
function polynomial(m){
 let p=new Map([[0,1]]);
 for(let i=0;i<9;i++)for(let j=0;j<m[i];j++){
  const q=new Map();
  for(const [e,z] of p)for(const [inc,c] of [[400,1],[20,sym[i][0]],[1,sym[i][1]]]){
   if(c)q.set(e+inc,((q.get(e+inc)||0)+z*c)%3);
  }
  p=q;
 }
 return p;
}
function consistent(eqs){
 const p={};
 for(const v of eqs){
  const r=v.slice();
  let i=0;for(;i<r.length-1;i++){
   if(!r[i])continue;
   const c=r[i];
   if(!p[i]){p[i]=r.map(x=>x*c%3);break;}
   for(let h=i;h<r.length;h++)r[h]=(r[h]+6-c*p[i][h])%3;
  }
  if(i===r.length-1&&r[i])return false;
 }
 return true;
}
const found=new Map();
for(let k=0;k<3**9;k++){
 const m=toCode(k),n=m.reduce((a,b)=>a+b,0);
 if(n<5||n%3!==2)continue;
 let total=0;for(let i=0;i<9;i++)for(let j=0;j<m[i];j++)total=plus(total,i);
 if(total||linear.some(g=>code(perm(m,g))<k))continue;
 const exp=[];
 for(let a=2;a<=n-3;a+=3)for(let b=2;b<=n-1-a;b+=3)if(n+1-a-b>=2)exp.push(400*a+20*b+n+1-a-b);
 const p=polynomial(m);
 const eqs=[400,20,1].map((d,i)=>exp.map(e=>p.get(e-d)||0).concat(i===0?2:0));
 if(!consistent(eqs))continue;
 const hits=[];
 for(let u=0;u<9;u++){
  const qs=[];
  for(let i=0;i<9;i++)if(m[i]){
   const z=m.slice();--z[i];++z[u];++z[neg(u)];
   const t=polynomial(z);qs.push(exp.map(e=>t.get(e)||0).concat(1));
  }
  if(consistent(eqs.concat(qs)))hits.push(u);
 }
 if(hits.length)found.set(m.join(''),hits);
}
const keys=['000022022','001122221','100122122'];
assert(JSON.stringify(Array.from(found.entries()))===JSON.stringify([[keys[0],[0,1,2,3,6]],[keys[1],[0]],[keys[2],[1,2]]]),'residue rows');
const allowed=new Set;
for(const k of keys)for(const g of linear)for(let t=0;t<9;t++)allowed.add(code(perm([...k].map(Number),g.map(j=>plus(j,t)))));
function options(key,i){
 const m=[...key].map(Number);
 const ok=(x,r)=>{
  const z=m.slice();z[i]=mod(z[i]-1);const j=neg(plus(x,r));z[j]=mod(z[j]+1);return allowed.has(code(z));
 };
 const out=[];
 for(let x=0;x<9;x++)for(let r=0;r<9;r++){
  const y=neg(plus(x,i));
  if(ok(x,r)&&ok(y,r))out.push([x,y,r]);
 }
 return out;
}
assert(options(keys[1],4).every(q=>q[2]!==0),'side impossible');
assert(options(keys[2],3).every(q=>q[2]>2),'axis impossible');
for(let i=0;i<9;i++){
 const Q=options(keys[0],i),X=new Set(Q.map(q=>q[0]));
 if(Number(keys[0][i]))assert(Q.length===1&&Q[0].every(j=>j===i),'active means equal');
 else assert(X.has(i)&&X.size<=3&&[...X].every(x=>X.has(neg(plus(i,x)))),'inactive means lie on a line');
}
console.log('PASS: 3 centered residue rows, 432 affine maps, all required switch rules.');
// The other finite input: enumerate spectra, then enumerate line multisets (not
// an ordered triple recursion). A zero-sum triple is constant or one affine line.
const par=x=>{let b=0;for(;x;x>>=1)b^=x&1;return b;};
const spec=found.get(keys[0]);
const map=new Map;let retained=0;
for(let k=0;k<5**7;k++){
 let h=k;const p=Array.from({length:7},()=>{const v=spec[h%5];h=Math.floor(h/5);return v;});
 const counts=Array(9).fill(0);
 for(let s=0;s<8;s++){
  let u=0;for(let j=0;j<7;j++){const x=p[j];u=plus(u,par(s&(j+1))?neg(x):x);}
  ++counts[u];
 }
 const act=[4,5,7,8];
 if(act.some(i=>!counts[i]))continue;
 ++retained;for(const i of act)counts[i]+=4;
 map.set(counts.join(','),counts);
}
assert(retained===15960&&map.size===11,'Walsh multiplicities');
const lines=[];
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){const k=neg(plus(i,j));if(k>j)lines.push([i,j,k]);}
assert(lines.length===12,'affine lines');
function cover(c,k){
 if(c.every(x=>x%3===0))return true;
 if(k===12)return false;
 const line=lines[k],m=Math.min(2,...line.map(i=>c[i]));
 for(let l=0;l<=m;l++){
  if(cover(c,k+1))return true;
  if(l<m)for(const i of line)--c[i];
 }
 for(const i of line)c[i]+=m;
 return false;
}
assert([...map.values()].every(c=>cover(c.slice(),0)),'line-cover existence');
console.log('PASS: 78125 spectra, 15960 retained, all 11 multiplicity vectors partition.');