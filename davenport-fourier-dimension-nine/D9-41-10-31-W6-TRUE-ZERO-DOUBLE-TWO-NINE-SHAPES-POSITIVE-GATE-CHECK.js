'use strict';
const out=[];
for(let r=4;r<=6;r++){
 const q=1<<r,B=[0,...Array.from({length:r},(_,i)=>1<<i)],other=Array.from({length:q},(_,i)=>i).filter(i=>!B.includes(i));
 let supports=0,parityPassed=0,both=0;
 function rec(i,T){
  if(T.length===9){
   supports++;
   const tri=new Uint8Array(64),pair=new Uint8Array(64),indicator=new Uint8Array(64);
   for(const t of T)indicator[t]=1;
   for(let a=0;a<9;a++)for(let b=a+1;b<9;b++){
    pair[T[a]^T[b]]++;
    for(let c=b+1;c<9;c++)tri[T[a]^T[b]^T[c]]^=1;
   }
   for(let f=1;f<64;f++){
    let n=0;for(let y=0;y<64;y++)if(!indicator[y]&&(tri[y]^indicator[y^f]))n++;
    if(n>6)continue;
    parityPassed++;
    if(pair.some((m,y)=>m>(y===f?3:2)))continue;
    both++;
   }
   return;
  }
  for(let j=i;j<=other.length-9+T.length;j++)rec(j+1,T.concat(other[j]));
 }
 rec(0,B);out.push([r,supports,parityPassed,both]);
}
console.log(JSON.stringify(out));
if(JSON.stringify(out)!=='[[4,330,4530,0],[5,2600,780,0],[6,1596,0,0]]')throw Error('census');