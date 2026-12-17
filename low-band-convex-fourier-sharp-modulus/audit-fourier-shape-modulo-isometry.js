
'use strict';
const check=(x,s)=>{if(!x)throw Error(s);};
const A=[0,1,3],B=[0,1,4];
const mod8=i=>(i%8+8)%8;
const differences=T=>[...new Set(T.flatMap(u=>T.map(v=>mod8(v-u))))].sort((a,b)=>a-b);
const gaps=T=>T.map((t,i)=>mod8(T[(i+1)%T.length]-t)).sort((a,b)=>a-b);
let congruences=0; for(const s of [-1,1])for(let t=0;t<8;t++)
  if(A.map(i=>mod8(s*i+t)).sort((a,b)=>a-b).join()==B.join())congruences++;
check(!congruences,'dihedral match');
const diff=differences(B);
check(!diff.includes(2)&&!diff.includes(6),'difference 2 or -2');
const onlyInteger=[];for(let i=0;i<8;i++){if(20*i>=27&&20*i<=55)onlyInteger.push(i);}
check(onlyInteger.join()==='2','post-tolerance band');
const firstHarmonicDiff=[0,0,0,0];  // Z[z]/(z^4+1), exact for a primitive eighth root.
for (const [S,sign] of [[A,1],[B,-1]])for(const u of S)
  firstHarmonicDiff[u%4]+=sign*(u<4?1:-1);
check(firstHarmonicDiff.join()==='1,0,0,1','first allowed moment accidentally cancels');
console.log(JSON.stringify({gaps:[gaps(A),gaps(B)],diff,congruences,onlyInteger,firstHarmonicDiff}));
