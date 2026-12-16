'use strict';
// Independent replay: unlabeled matchings generated first, and cell integrals (not Chen).
const check=(x,msg)=>{if(!x)throw Error(msg)};
function* matchings(a){
 if (!a.length) {yield [];return;}
 const [j,...b]=a;
 for(let h=0;h<b.length;h++)for(const out of matchings(b.filter((_,k)=>k!==h)))yield [[j,b[h]],...out];
}
function* orders(a){
 if(!a.length){yield [];return;}
 for(let i=0;i<a.length;i++)for(const b of orders(a.filter((_,j)=>i!==j)))yield [a[i],...b];
}
function signatureKey(l){
 const edges=[];const types=new Map();
 for(let j=0;j<l.length;j++)for(let i=0;i<j;i++){
  const [a,b]=l[i],[c,d]=l[j],k=i+','+j;
  if(b<c)types.set(k,'>');else if(d<a)types.set(k,'<');
  else{edges.push([i,j]);types.set(k,a<c?(b<d?'x':'N'):(b<d?'n':'X'));}
 }
 for(const [i,j] of edges){
  const reach=new Set([i]),pending=[i];
  while(pending.length){const s=pending.pop();
   for(const [u,v] of edges){if(u===i&&v===j)continue;
    const w=u===s?v:v===s?u:-1;if(w>=0&&!reach.has(w)){reach.add(w);pending.push(w);}
   }
  }
  if(!reach.has(j))types.set(i+','+j,'*');
 }
 return [...types.values()].join('');
}
const rows=[];
for(let m=1;m<=5;m++){
 let match=0,words=0;const classes=new Map();
 const perms=[...orders(Array.from({length:m},(_,i)=>i))];
 for(const pat of matchings(Array.from({length:2*m},(_,i)=>i))){
  if(Array.from({length:2*m-1},(_,k)=>k).some(k=>pat.every(([a,b])=>b<=k||a>k)))continue;
  match++;
  for(const perm of perms){
   const k=signatureKey(perm.map(i=>pat[i]));classes.set(k,1+(classes.get(k)||0));words++;
  }
 }
 const hist={};for(const x of classes.values())hist[x]=(hist[x]||0)+1;
 rows.push([m,match,words,classes.size,hist]);
}
const expected=[[1,1,1],[4,1,2],[60,42,10],[1776,1344,74],[84720,68160,706]];
for (let i=0;i<rows.length;i++)check(JSON.stringify([rows[i][2],rows[i][3],rows[i][1]])===JSON.stringify(expected[i]),'counts');
check(rows[2][4][1]===36&&rows[2][4][4]===6,'three-bar hist');
const min=(u,v)=>u<v?u:v,max=(u,v)=>u>v?u:v;
function pair(a,b,c,d){
 // A2=2 S_ij, B3=6 S_iij; exact on each unit cell.
 let A2=0n,B3=0n;
 for(let t=c;t<d;t++){const x=max(0n,min(b-a,t-a)), y=t>=a&&t<b?1n:0n;
  A2+=2n*x+y; B3+=3n*x*x+3n*x*y+y*y;
 }
 return [A2,B3];
}
function polys(p,q,A2,B3){
 return [
  4n*q*B3-3n*A2*A2-q**4n,
  2n*B3-3n*p*A2+p**3n,
  (B3-3n*p*A2+3n*p*p*q)**2n-(2n*p*q-A2)**3n,
  B3**2n-A2**3n
 ];
}
let pairs=0;const offDiag=Array.from({length:4},()=>[0,0,0,0]);
for(let a=0n;a<11n;a++)for(let b=a+1n;b<=11n;b++)
 for(let c=0n;c<11n;c++)for(let d=c+1n;d<=11n;d++){
  if(new Set([a,b,c,d]).size!==4)continue;
  pairs++;
  const p=b-a,q=d-c,[A2,B3]=pair(a,b,c,d);
  const [A2r]=pair(c,d,a,b);
  check(A2+A2r===2n*p*q,'shuffle k2');
  if(b<c){check(A2===2n*p*q,'disjoint earlier');continue;}
  if(d<a){check(A2===0n,'disjoint later');continue;}
  const row=a<c?(d<b?0:2):(b<d?1:3), delta=c+d-a-b;
  const w=min(b,d)-max(a,c);
  const a2expected=[p*q+q*delta,p*q+p*delta,2n*p*q-w*w,w*w][row];
  check(A2===a2expected,'A2 pair formula');
  const vals=polys(p,q,A2,B3);
  check(vals[row]===0n,'k3 implicit equation');
  for(let j=0;j<4;j++)if(vals[j]!==0n)offDiag[row][j]++;
 }
for(let i=0;i<4;i++)for(let j=0;j<4;j++)check(i===j?offDiag[i][j]===0:offDiag[i][j]>0,'k3 separation witness');
const samples=[
 [[0n,8n],[4n,24n],[20n,28n]],
 [[2n,10n],[0n,20n],[11n,19n]]
];
const sampleOut=samples.map(([I,J,K])=>[...pair(...I,...J),pair(...K,...I)[0]].map(String));
check(JSON.stringify(sampleOut)===JSON.stringify([['304','3520','0'],['224','2432','0']]),'witness scaling 1/4');
console.log(JSON.stringify({rows,pairs,offDiag,sampleOut}));
