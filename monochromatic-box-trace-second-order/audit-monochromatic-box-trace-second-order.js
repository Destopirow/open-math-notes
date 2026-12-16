"use strict";
function assert(x,m){if(!x)throw Error(m);}
function field(q,mod){
 function mul(x,y){let z=0;while(y){if(y&1)z^=x;y>>=1;x<<=1;if(x&q)x^=mod;}return z;}
 const table=Array.from({length:q},(_,x)=>Array.from({length:q},(_,y)=>mul(x,y)));
 const tr=Array.from({length:q},(_,x)=>{let c=0,z=x;for(let j=1;j<q;j*=2){c^=z;z=table[z][z];}assert(c===0||c===1,"trace");return c;});
 for(let a=1;a<q;a++)assert(new Set(table[a]).size===q,"not a field");
 return {table,tr};
}
function policy(q,M,tr){
 const ans=[0,0,0,0];let total=0;
 for(let a=2;a<q;a++)for(let b=2;b<q;b++){
   const w=[1,a,b,M[a][b]], span=new Set([0]);let odd=false;
   for(let mask=1;mask<16;mask++){
     let h=0,k=0;for(let j=0;j<4;j++)if(mask&(1<<j)){h^=w[j];k++;}
     span.add(h);if(!h&&(k&1))odd=true;
   }
   const type=span.size===16?0:span.size===8?(odd?2:1):span.size===4&&odd?3:-1;
   assert(type>=0,"bad rank/parity");ans[type]++;
   const z=[0,0];
   for(let c=1;c<q;c++)if(w.every(x=>tr[M[x][c]]===tr[c]))z[tr[c]]++;
   const h=q/span.size;
   assert(z[0]===h-1&&z[1]===(odd?0:h),"layer count");
   total+=z[0]*(z[0]-1)+z[1]*(z[1]-1);
 }
 return {types:ans,total};
}
const choose2=n=>n*(n-1)/2;
function brute(S,M,tr){
 const pairs=S.map(A=>A.flatMap((i,x)=>A.slice(x+1).map(j=>[i,j])));
 let mono=0;
 for(const [x,y] of pairs[0])for(const [u,v] of pairs[1]){
   const forms=[M[x][u],M[x][v],M[y][u],M[y][v]],z=[0,0];
   for(const c of S[2]){const clr=tr[M[forms[0]][c]];if(forms.every(a=>tr[M[a][c]]===clr))z[clr]++;}
   mono+=choose2(z[0])+choose2(z[1]);
 }
 return mono;
}
function greedyTraceTo8(q,M,tr){
 const S=Array.from({length:3},()=>Array.from({length:q-1},(_,j)=>j+1));
 let B=brute(S,M,tr);const counts=[];
 for(let target=q-2;target>=8;target--){
   for(let i=0;i<3;i++){
     const s=S[i].length, originals=S[i], candidates=[];
     for(const remove of originals){
       S[i]=originals.filter(x=>x!==remove);candidates.push([remove,brute(S,M,tr)]);
     }
     assert(candidates.reduce((a,b)=>a+b[1],0)===(s-2)*B,"deletion double count");
     candidates.sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
     S[i]=originals.filter(x=>x!==candidates[0][0]);B=candidates[0][1];
   }
   counts.push([target,B]);
 }
 return counts;
}
let exactCounts=[];
for(const [q,mod] of [[4,7],[8,13],[16,25],[32,37],[64,67],[128,131]]){
 const {table:M,tr}=field(q,mod), r=policy(q,M,tr);
 const m=q-2,e=Number.isInteger(Math.log2(q)/2)?2:0;
 assert(String(r.types)===String([m*m-6*m+4*e,2*(m-e),4*(m-e),2*e]),"type totals");
 const Q=BigInt(q), E=BigInt(e);
 const pol=Q**4n-26n*Q**3n+(240n+4n*E)*Q**2n-896n*Q+1024n;
 assert(128n*BigInt(r.total)===pol,"quartic");
 if(q<=32){
   const A=Array.from({length:q-1},(_,i)=>i+1), b=brute([A,A,A],M,tr);
   assert(BigInt(b)*8n===BigInt(r.total)*BigInt((q-1)**2),"unordered total");
   exactCounts.push([q,r.types,b,r.total]);
 }
 if(q===16) console.log({deletionTo8:greedyTraceTo8(q,M,tr)});
}
console.log({exactCounts,formulaAndRankVerifiedAt:[4,8,16,32,64,128]});
