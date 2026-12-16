"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)};
const pop=v=>{let a=0;for(;v;v&=v-1)a++;return a;};
const lsb=x=>x&-x, pos=b=>31-Math.clz32(b);
function reach(A,a,b,keep){
 let seen=1<<a, q=seen, goal=1<<b;
 while(q){
   const f=lsb(q);q^=f;if(f===goal)return true;
   const news=A[pos(f)]&keep&~seen;seen|=news;q|=news;
 }
 return false;
}
function inseparable(A,a,b){
 if(A[a]&(1<<b))return true;
 const n=A.length, all=(1<<n)-1, avail=all^((1<<a)|(1<<b));
 if(n<=3){
   if(!reach(A,a,b,all))return false;
   for(let p=avail;p;p&=p-1)if(!reach(A,a,b,all^lsb(p)))return false;
   return true;
 }
 // If a smaller separator exists, add arbitrary other vertices to make size two.
 for(let p=avail;p;p&=p-1){const x=lsb(p);
   for(let q=p^x;q;q&=q-1)if(!reach(A,a,b,all^x^lsb(q)))return false;
 }
 return true;
}
function connectedTriple(A){
 for(let a=0;a<A.length;a++)for(let b=0;b<a;b++){
   if((A[a]&A[b])&&inseparable(A,a,b))return true;
 }
 return false;
}
function ordinaryTriple(A){
 for(let a=0;a<A.length;a++)for(let b=0;b<a;b++)if(inseparable(A,a,b))
   for(let c=0;c<b;c++)if(inseparable(A,a,c)&&inseparable(A,b,c))return true;
 return false;
}
const edges=A=>A.reduce((v,x)=>v+pop(x),0)/2, limit=n=>Math.floor((3*n-4)/2);
const sizes=[];let total=0;
for(let n=2;n<=7;n++){
 const pairs=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)pairs.push([i,j]);
 const A=new Int32Array(n);let last=0,e=0,best=-1,number=0,above=0;
 for(let k=0;k< 2**pairs.length;k++){
   const gray=k^(k>>1); if(k){const bit=gray^last, [i,j]=pairs[pos(bit)];
     A[i]^=1<<j; A[j]^=1<<i;e+=(gray&bit)?1:-1;}
   last=gray;
   if(e<best)continue;
   if(connectedTriple(A)){if(e>limit(n))above++;continue;}
   ok(e<=limit(n),"theorem incidence bound");
   if(e>best){best=e;number=1}else number++;
 }
 ok(best===limit(n),"sharp through order seven");total+=2**pairs.length;
 sizes.push({n,best,labelledSharp:number,above});
}
const build=(n,L)=>{const a=new Int32Array(n);for(const [i,j] of L){a[i]|=1<<j;a[j]|=1<<i;}return a;};
function sharedEdge(n){
 const L=[[0,1]];for(let i=2;i+1<n;i+=2)L.push([0,i],[i,i+1],[i+1,1]);
 if(n%2)L.push([0,n-1]);return build(n,L);
}
for(let n=2;n<=30;n++){
 const A=sharedEdge(n);ok(edges(A)===limit(n)&&!connectedTriple(A)&&!ordinaryTriple(A),"Devine k=3 exact sharpness");
}
const K4=[...Array(4)].flatMap((_,i)=>Array.from({length:i},(_,j)=>[i,j]));
const expanded=(retain,newShortcut=false)=>{
 const L=retain.slice();let n=4;
 for(const [u,v] of K4){L.push([u,n],[n,n+1],[n+1,v]);n+=2;}
 if(newShortcut){L.push([0,n],[n,1]);n++;}
 return build(n,L);
};
ok(!connectedTriple(expanded([])),"fully long R");
ok(!connectedTriple(expanded([[0,1],[2,3]])),"matching real edges behind P nodes at R");
ok(connectedTriple(expanded([[0,1],[1,2]])),"nonmatching real edges behind P nodes at R");
ok(connectedTriple(expanded([],true)),"two-edge ear across virtually inseparable R pair");
ok(connectedTriple(build(7,[[0,1],[0,2],[2,1],[0,3],[3,4],[4,1],[0,5],[5,6],[6,1]])),"one short branch at P with a real edge");
console.log({total,sizes,sharpConstructionOrders:29,selectedSPQRBoundaries:5});
