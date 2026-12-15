'use strict';
// Independent local replay from Siefken v2 Figure 1 (PDF page 2).
// Row-major reading of the actual picture; each record is BOTTOM, LEFT, TOP, RIGHT.
const print=[
 ['1','0/3','0','1/3'],['1','1/3','0','2/3'],['1','2/3','1','0/3'],
 ['2','0/3','0','2/3'],['2','1/3','1','0/3'],['2','2/3','1','1/3'],
 ['0','-1',"0'",'-1'],['0','0',"0'",'0'],['0','0','1','-1'],
 ['1','-1','1','0'],['1','-1','2','-1'],['1','0','2','0'],["0'",'0','1','-1']
];
const F=print.map(([bottom,left,top,right],i)=>({bottom,left,top,right,div:i<6}));
const integer=u=>u==="0'"?0:Number(u);
const side3=u=>u.includes('/')?Number(u.split('/')[0]):3*integer(u);
const ok=(v,m)=>{if(!v)throw Error(m);};
const eq=(a,b,m)=>ok(a===b,m+': '+a+' != '+b);
const matchH=(l,r)=>l.right===r.left, matchV=(d,u)=>d.top===u.bottom;
let normalizedCross=0;
for(const t of F) {
  eq((t.div?1:6)*integer(t.bottom)-3*integer(t.top),side3(t.right)-side3(t.left),'3 times the exact multiplier equation');
  eq(t.left.includes('/'),t.div,'printed left carry class');
  eq(t.right.includes('/'),t.div,'printed right carry class');
  if(t.bottom==="0'")eq(t.top,'1','unique marked-zero transition');
}
const h=F.map(a=>F.map(b=>matchH(a,b)));
const v=F.map(a=>F.map(b=>matchV(a,b)));
for(let i=0;i<13;i++)for(let j=0;j<13;j++){
  if(h[i][j])eq(F[i].div,F[j].div,'no mixed horizontal row');
  if(F[i].div!==F[j].div && side3(F[i].right)===side3(F[j].left))normalizedCross++;
}
ok(normalizedCross>0,'the untagged zero would break the row rule');
const alphabet=[];
for(let i=0;i<13;i++)for(let j=0;j<13;j++)if(!(F[i].div&&F[j].div))alphabet.push([i,j]);
eq(alphabet.length,13**2-6**2,'alphabet');
const HH=alphabet.map(([i,j])=>alphabet.map(([k,l])=>h[i][k]&&h[j][l]));
const VV=alphabet.map(([i,j])=>alphabet.map(([k,l])=>v[i][k]&&v[j][l]));
const num=L=>L.reduce((a,row)=>a+row.filter(Boolean).length,0);
function rows(k,mat) {
  if(k===1)return mat.map((_,i)=>[i]);
  const out=[];for(const r of rows(k-1,mat))for(let i=0;i<mat.length;i++)
    if(mat[r.at(-1)][i])out.push([...r,i]);
  return out;
}
let telescopes=0;
for(let k=1;k<=7;k++)for(const ids of rows(k,h)) {
  const row=ids.map(i=>F[i]), bottom=row.reduce((n,t)=>n+integer(t.bottom),0), top=row.reduce((n,t)=>n+integer(t.top),0);
  eq((row[0].div?1:6)*bottom-3*top,side3(row.at(-1).right)-side3(row[0].left),'segment telescoping');
  if(k===3 && row[0].div)ok(row.some(t=>t.top!=='0'),'no /3 all-zero upper seam');
  if(k===2)ok(!row.every(t=>t.bottom==="0'"),'no consecutive marked-zero bottom');
  telescopes++;
}
function strips(K,H,V) {
  const R=rows(K,H),out=[];
  for(const r of R)for(const s of R)if(r.every((a,j)=>V[a][s[j]]))out.push([...r,...s]);
  return out;
}
const slabs=strips(3,h,v);
for(const S of slabs){const upper=S.slice(3).map(i=>F[i]);ok(upper.some(t=>integer(t.bottom)>0),'no three numeric-zero bottom labels with a valid row below');}
const base=strips(2,h,v), lifted=strips(2,HH,VV);
const Akey=alphabet.map(([i,j])=>i*13+j);
const check=(a,b)=>a.every((i,k)=>!(F[i].div&&F[b[k]].div));
const other=new Set();
for(const a of base)for(const b of base)if(check(a,b))other.add(a.map((i,k)=>i*13+b[k]).join(','));
eq(lifted.length,other.size,'same count from rectangle product and NN pair rule');
for(const S of lifted)ok(other.has(S.map(i=>Akey[i]).join(',')),'same actual 2x2 rectangles');
// Rational circle examples exercise exact interval arithmetic, not irrational orbit realizability.
// A test assigns the whole cell [t/q,(t+1)/q) to t, avoiding boundary rounding.
const addPow=(A,k,c,q)=>{
  while(k>=q){k-=q;c*=6n;}A[k]+=c;
};
let rotationTests=0,weightedTests=0;
ok(2n**3n>6n&&2n**2n<6n,'exact comparison of the true rotation with 1/3 and 1/2');
for(let q=7;q<=61;q++)for(let u=1;2*u<q;u++)if(3*u>q)for(let z=0;z<q;z++) {
  const chi=k=>((k%q+q)%q)>=q-u;
  let overlap=0,advanced=0;const coeff=Array(q).fill(0n),expect=Array(q).fill(0n);rotationTests++;
  for(let t=0;t<q;t++) {
    if(chi(t)&&chi(t+z))overlap++;
    if(chi(t)&&chi(t+z+u))advanced++;
    if(chi(t+z)) {
      addPow(coeff,t+z+1,1n,q);addPow(coeff,t+z,-1n,q);
    }
  }
  eq(overlap,Math.max(0,u-z)+Math.max(0,u-(q-z)),'rational overlap formula');
  eq(overlap===0,z>=u&&z<=q-u,'allowed interval');if(overlap)continue;
  eq(advanced,z+2*u-q,'linear vertical readout');
  // Integral numerator, times X^z, with X=6^(1/q): exact in Q[X]/(X^q-6).
  addPow(expect,q,1n,q);addPow(expect,q-u,-1n,q);
  eq(coeff.map(String).join(','),expect.map(String).join(','),'formal exponential integral');
  weightedTests++;
}
const out={alphabet:alphabet.length,baseHorizontal:num(h),baseVertical:num(v),productHorizontal:num(HH),productVertical:num(VV),normalizedCross,telescopes,slabs:slabs.length,baseSquares:base.length,productSquares:lifted.length,rotationTests,weightedTests};
if(typeof text==='function')text(out);else console.log(JSON.stringify(out));
