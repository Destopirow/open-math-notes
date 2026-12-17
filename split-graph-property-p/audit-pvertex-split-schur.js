'use strict';
// node audit-pvertex-split-schur.js  (Node.js 18+, no dependencies)
// All determinant, adjugate, support, and differential computations are exact.
function ck(b,msg){if(!b)throw Error(msg);}
const minor=(A,i,j)=>A.filter((_,x)=>x!==i).map(row=>row.filter((_,x)=>x!==j));
function det(A){
 const n=A.length;if(n===0)return 1n;
 const M=A.map(row=>row.slice());let prev=1n,sign=1n;
 for(let k=0;k<n-1;k++){
  let p=k;while(p<n&&M[p][k]===0n)p++;if(p===n)return 0n;
  if(p!==k){[M[k],M[p]]=[M[p],M[k]];sign=-sign;}
  const pivot=M[k][k];
  for(let i=k+1;i<n;i++){
   for(let j=k+1;j<n;j++){const v=M[i][j]*pivot-M[i][k]*M[k][j];ck(v%prev===0n,'Bareiss division');M[i][j]=v/prev;}
   M[i][k]=0n;
  }prev=pivot;
 }
 return sign*M[n-1][n-1];
}
function abs(x){return x<0n?-x:x;}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function pivots(M){
 M=M.map(r=>r.slice());let row=0;const cols=[];
 for(let j=0;M.length&&j<M[0].length&&row<M.length;j++){
  let p=row;while(p<M.length&&M[p][j]===0n)p++;if(p===M.length)continue;
  [M[row],M[p]]=[M[p],M[row]];cols.push(j);
  for(let k=row+1;k<M.length;k++){
   if(M[k][j]===0n)continue;
   const a=M[row][j],b=M[k][j];
   for(let l=j;l<M[0].length;l++)M[k][l]=a*M[k][l]-b*M[row][l];
   const g=M[k].slice(j).reduce(gcd,0n);if(g>1n)for(let l=j;l<M[0].length;l++)M[k][l]/=g;
  }
  row++;
 }return cols;
}
function matrix(H,rows,diag){
 const n=H.length+rows.length,h=H.length;
 return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(
  i<h&&j<h?H[i][j]:i>=h&&j>=h?(i===j?diag[i-h]:0):i<h?rows[j-h][i]:rows[i-h][j])));
}
function support(Hsize,forbiddenCore,incidence){
 const set=new Set();
 const allow=(i,j)=>set.add(Math.min(i,j)+','+Math.max(i,j));
 for(let i=0;i<Hsize;i++)for(let j=i+1;j<Hsize;j++)if(!forbiddenCore.some(([p,q])=>i===p&&j===q))allow(i,j);
 incidence.forEach((ns,i)=>ns.forEach(j=>allow(j,i+Hsize)));
 return set;
}
function verify(name,A,edges){
 const n=A.length, d=det(A);ck(d!==0n,name+': determinant');
 const B=A.map((r,i)=>r.map((x,j)=>((i+j)%2?-1n:1n)*det(minor(A,j,i))));
 for(let i=0;i<n;i++){
  ck(B[i][i]===0n,name+': principal deletion determinant');
  for(let j=0;j<n;j++){
   const [lo,hi]=i<j?[i,j]:[j,i];
   if(i!==j)ck((A[i][j]!==0n)===edges.has(lo+','+hi),name+': exact graph support');
   ck(A[i].reduce((s,a,k)=>s+a*B[k][j],0n)===(i===j?d:0n),name+': adjugate multiplication');
  }
 }
 const coords=Array.from({length:n},(_,i)=>[i,i]).concat([...edges].map(s=>s.split(',').map(Number)));
 // Columns are -det(A)^2 times derivatives, so rank is unchanged.
 const D=B.map(r=>coords.map(([i,j])=>(i===j?1n:2n)*r[i]*r[j]));
 const piv=pivots(D);ck(piv.length===n,name+': full supported derivative');
 const md=det(D.map(r=>piv.map(i=>r[i])));ck(md!==0n,name+': explicit derivative minor');
 return {name,n,det:String(d),zeroPrincipalMinors:n,diagonalRank:pivots(D.map(r=>r.slice(0,n))).length,rank:piv.length,pivotCoordinates:piv.map(i=>coords[i]),scaledDerivativeMinor:String(md)};
}
const two=matrix([[0,0],[0,0]],[[1,1],[1,2]],[2,4]);two[2][3]=two[3][2]=3n;
const tEdges=support(2,[[0,1]],[[0,1],[0,1]]);tEdges.add('2,3');
const new8=matrix([[0,1,1,0],[1,1,3,-2],[1,3,5,-1],[0,-2,-1,0]],
 [[0,1,0,1],[0,1,0,1],[0,0,1,1],[0,0,1,1]],[-2,-2,2,2]);
const e8=support(4,[[0,3]],[[1,3],[1,3],[2,3],[2,3]]);
const published11=matrix([[0,2,2,0],[2,17,22,-13],[2,22,28,-8],[0,-13,-8,1]],
 [...Array(3).fill([0,2,0,2]),...Array(4).fill([0,0,2,2])],[-4,-4,-4,4,4,4,4]);
const e11=support(4,[[0,3]],[...Array(3).fill([1,3]),...Array(4).fill([2,3])]);
const nine=matrix(Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?-13:-1)),Array(5).fill([12,12,12,12]),Array(5).fill(-144));
const e9=support(4,[],Array(5).fill([0,1,2,3]));
ck([0,4,5,6,7].every((x,i,a)=>a.slice(i+1).every(y=>!e8.has(x+','+y))),'independent 5 prohibits matching on 8');
const after=new Set(e8);after.add('4,6');after.add('5,7'); // genuinely batch; induces C4 on 4-1-2-6.
const cyc=[4,1,2,6];
const edge=(i,j)=>after.has(Math.min(i,j)+','+Math.max(i,j));
ck(cyc.every((v,i)=>edge(v,cyc[(i+1)%4]))&&!edge(cyc[0],cyc[2])&&!edge(cyc[1],cyc[3]),'induced C4 in augmented graph');
const report=[verify('two-clique D=0',two,tEdges),verify('independent three-clique exception',new8,e8),verify('author three-clique fixture',published11,e11),verify('four-clique join five independent',nine,e9)];
ck(report[1].det==='16'&&report[2].det==='-262144','determinant checks');
console.log(JSON.stringify({report,augmentedInducedC4:cyc.map(v=>v+1)}));
