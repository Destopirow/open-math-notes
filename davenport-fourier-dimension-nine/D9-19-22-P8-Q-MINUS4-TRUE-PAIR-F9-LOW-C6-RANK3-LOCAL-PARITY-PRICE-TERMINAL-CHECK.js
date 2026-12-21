"use strict";
const cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));
const pc=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24};
const tetra=[0,1,2,3,4,5], imageBySize=Array.from({length:9},()=>new Set());
for(let f=0;f<256;f++){let v=0;for(let i=0;i<8;i++)if(f>>i&1)for(let k of tetra)v^=1<<(i^k);imageBySize[pc(f)].add(v);}
function masks(n,c){return Array.from({length:1<<n},(_,i)=>i).filter(i=>pc(i)<=c&&(pc(i)^c)%2===0);}
function table(e){if(e<8){
 return imageBySize.map(V=>[0,1,2,3].map(c=>{let m=8;for(let f of V)for(let x of Array.from({length:256},(_,i)=>i).filter(i=>pc(i)===c)){let t=0;for(let i=0;i<8;i++)if(x>>i&1)t^=(1<<i)^(1<<(i^e));m=Math.min(m,pc(f^t)/2);}return m;}));
 }
 return Array.from({length:12},(_,a)=>[0,1,2,3].map(c=>{let m=8;
  for(let i=Math.max(0,a-8);i<=Math.min(a,8);i++)for(let f of imageBySize[i])for(let g of imageBySize[a-i])for(let t of masks(8,c))m=Math.min(m,(pc(f^t)+pc(g^t))/2);
  return m;
 }));
}
function catalog(e){let out=[];
 if(e<8){
  const axes=[0,1,2,4,8],extra=Array.from({length:16},(_,i)=>i).filter(x=>!axes.includes(x));
  for(const S of [axes,...extra.map(x=>axes.concat(x))]){
   function fill(i,left,A){if(i===S.length){if(left)return;const m=Array(16).fill(0);S.forEach((s,j)=>m[s]=A[j]);if(m[0]%2!==1||m.reduce((v,a)=>v+[0,3,0,1,0,1,0,3,0][a],0)>6)return;out.push(m);return;}
    for(let a=1;a<=8&&a<=left-(S.length-i-1);a++)fill(i+1,left-a,[...A,a]);}
   fill(0,11,[]);
  }
 }else{
  function fill(i,left,A){if(i===8){if(left)return;let s=new Set([0]);for(let x=0;x<8;x++)if(A[x])for(let y of [...s])s.add(x^y);if(s.size===8)out.push(A);return;}
  for(let a=i?0:1;a<=8&&a<=left;a+=i?1:2)fill(i+1,left-a,[...A,a]);}
  fill(0,11,[]);
 }
 return out;
}
const out=[];
for(const e of [1,2,8]){
 const num=e<8?16:8, unit=128/num,M=table(e),Aall=catalog(e);
 const triples=[];for(let i=0;i<num;i++)for(let j=i;j<num;j++)for(let k=j;k<num;k++)triples.push([i,j,k]);
 let n=[0,0,0,0,0],eg;
 for(const A of Aall){
  const Ao=A.flatMap((v,x)=>v%2?[x]:[]);
  for(const t of triples){
   const C=A.map((_,x)=>t.filter(y=>y===x).length),min=A.map((a,x)=>M[a][C[x]]),sum=min.reduce((s,v)=>s+v,0);if(sum>3)continue;
   function bb(start,left,B){if(left){for(let i=start;i<num;i++){const m=B.slice();m[i]++;bb(i,left-1,m);}return}
    n[0]++;
    const Y=A.map((_,x)=>Number(x===0)^(Ao.reduce((s,a)=>s+(B[x^a]+C[x^a]),0)%2));
    let rem=7-Y.reduce((a,b)=>a+b,0);if(rem<0||rem%2)return;
    const V0=cv(A,Y),cap=A.map((a,x)=>unit+3*B[x]-3*a-C[x]-V0[x]);if(cap.some(v=>v<0))return;n[1]++;
    function ls(i,left,V,L){if(!left){const U=V.map(v=>v/2);if(U.some(v=>v%1))return;n[2]++;
      const LC=cv(L,C),T=cv(L,U).map((v,x)=>v+2*LC[x]+12*U[x]+6*C[x]+2*A[x]-2*unit);
      if(T.some(v=>v<0||v%3))return;n[3]++;
      const UU=cv(U,U),UC=cv(U,C),CC=cv(C,C),AA=cv(A,A),S=cv(L,L).map((v,x)=>v+UU[x]+24*L[x]+4*UC[x]+CC[x]+AA[x]+3*Number(x===0)-4*unit);
      if(S.some(v=>v<0||v%6))return;n[4]++;if(!eg)eg={A,B,C,L,U,T,S};return;
     }
     for(let k=i;k<num;k++){const next=V.map((v,x)=>v-2*A[x^k]);if(next.some(v=>v<0))continue;const l=L.slice();l[k]+=2;ls(k,left-1,next,l);}
    }
    ls(0,rem/2,cap,Y);
   }
   bb(0,3-sum,min);
  }
 }
 out.push({e,A:Aall.length,n,eg});
}
if(JSON.stringify(out.map(x=>[x.e,x.A,x.n]))!=="[[1,34,[39168,13570,282,0,0]],[2,34,[15415,9328,72,0,0]],[8,11123,[116011,98427,283150,0,0]]]")throw Error(JSON.stringify(out));console.log(JSON.stringify(out));