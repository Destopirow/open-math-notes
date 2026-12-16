'use strict';
const check=(x,msg)=>{if(!x)throw new Error(msg)};
const mod=(a,n)=>(a%n+n)%n, rng=n=>Array.from({length:n},(_,i)=>i);
const safe=(a,b,c)=>a!==0&&b!==0&&c!==0&&a!==b&&a!==c&&b!==c;
function saturation(n,mul){
 const yes=Array.from({length:n},(_,a)=>rng(n).map(b=>a===0||b===0||safe(a,b,mul(a,b))));
 while(true){
  let change=false;
  for(const a of rng(n))for(const b of rng(n))for(const d of rng(n)){
   const edges=[[a,b],[mul(a,b),d],[b,d],[a,mul(b,d)]];
   for(let j=0;j<4;j++) if(edges.every(([x,y],i)=>i===j||yes[x][y])){
    const [x,y]=edges[j]; if(!yes[x][y]){yes[x][y]=true;change=true}
   }
  }
  if(!change) break;
 }
 return yes.flatMap((row,a)=>row.flatMap((k,b)=>k?[]:[[a,b]]));
}
function dihedral(m){return (a,b)=>{const s=Math.floor(a/m),t=Math.floor(b/m);
 return mod(a%m+(s?-1:1)*(b%m),m)+m*(s^t);
}}
const cyclic=n=>(a,b)=>(a+b)%n;
const c4=saturation(4,cyclic(4));
check(JSON.stringify(c4)===JSON.stringify([[1,1],[1,3],[3,1],[3,3]]),'C4 missing cells');
const closure=[['V4',4,(a,b)=>a^b],['C5',5,cyclic(5)],['C6',6,cyclic(6)],['S3',6,dihedral(3)],['C7',7,cyclic(7)],['D8',8,dihedral(4)],['Q8',8,(a,b)=>{const x=a%4,y=b%4,s=a>>2,t=b>>2;return mod(x+(s?-y:y)+2*s*t,4)+4*(s^t)}]];
for(const [name,n,m] of closure)check(saturation(n,m).length===0,name+' closure');
const label=[0,0,1,1], f=(k,a)=>[mod(2*(k+label[a])+a,8),mod(k+label[a],2)];
const plus=([x,y],[z,w])=>[(x+z)%8,(y+w)%2];
const key=JSON.stringify, q=([x,y])=>(x+2*y)%4;
const A=rng(4).flatMap(a=>rng(4).map(k=>[k,a]));
check(new Set(A.map(x=>key(f(...x)))).size===16,'bijection');
for(const [k,a] of A)check(q(f(k,a))===a,'quotient');
let visible=0,different=0,all=0;
for(const [k,a] of A)for(const [l,b] of A){
 const c=(a+b)%4,F=f((k+l)%4,c),T=plus(f(k,a),f(l,b));
 const odd=(a%2===1&&b%2===1);
 check(key(T)===key(odd?plus(F,[6,1]):F),'exact translation by 3c');
 if(safe(a,b,c)){visible++;check(key(F)===key(T),'visible block changed')}
 if(key(F)!==key(T))different++;
 all++;
}
check(all===256&&visible===64&&different===64,'entry counts');
const R=a=>+(a===1), act=(a,x)=>a%2?-x:x;
const star=([p,z,a],[q,w,b])=>[dihedral(3)(p,q),mod(z+act(a,w),3),(a+b)%6];
const shift=([p,z,a])=>[p,mod(z+R(a),3),a];
const defect=(a,b)=>mod(R(a)+act(a,R(b))-R((a+b)%6),3);
const G=rng(6).flatMap(a=>rng(3).flatMap(z=>rng(6).map(p=>[p,z,a])));
let pairs=0,triples=0,nontrivial=0,untwistedFailures=0;
for(const x of G)for(const y of G){
 const target=star(shift(x),shift(y)),base=shift(star(x,y));
 check(key(target)===key(star([0,defect(x[2],y[2]),0],base)),'twisted defect on nonabelian kernel');
 pairs++;
}
for(const a of rng(6))for(const b of rng(6))for(const d of rng(6)){
 const left=mod(defect(a,b)+defect((a+b)%6,d),3);
 const right=mod(act(a,defect(b,d))+defect(a,(b+d)%6),3);
 check(left===right,'twisted cocycle'); triples++;
 if(defect(b,d)!==0)nontrivial++;
 if(left!==mod(defect(b,d)+defect(a,(b+d)%6),3))untwistedFailures++;
}
check(nontrivial>0&&untwistedFailures>0,'nontrivial check');
console.log(JSON.stringify({closure:closure.map(t=>t[0]),c4,all,visible,different,nonabelianPairs:pairs,twistedTriples:triples,untwistedFailures}));
