"use strict";
const cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));
const pc=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24};
const st=[0,1,2,4,8],images=new Uint16Array(65536),weights=new Uint8Array(65536),cs=Array.from({length:16},(_,x)=>st.reduce((s,k)=>s|(1<<(k^x)),0));for(let m=1;m<65536;m++){const b=m&-m,r=m^b;weights[m]=weights[r]+1;images[m]=images[r]^cs[31-Math.clz32(b)];}
function table(e){if(e<16){
 const T=Array.from({length:12},()=>Array(5).fill(32));
 for(let m=0;m<65536;m++){const a=weights[m];if(a>11)continue;const D=images[m];let n2=0,n1=0;
  for(let x=0;x<16;x++)if(x<(x^e)){let p=(D>>x&1)+(D>>(x^e)&1);if(p===1)n1++;else if(p===2)n2++;}
  for(let c=0;c<=4;c++)for(let t=c%2;t<=c;t+=2)T[a][c]=Math.min(T[a][c],n1+2*n2-2*Math.min(t,n2)+2*Math.max(0,t-n2-n1));
 }
 return T;
 }
 const ts=[0,1],q=Array.from({length:5},()=>Array(12).fill(32));
 for(let i=1;i<16;i++){ts.push(1|(1<<i));for(let j=i+1;j<16;j++){ts.push(1|(1<<i)|(1<<j));for(let k=j+1;k<16;k++)ts.push(1|(1<<i)|(1<<j)|(1<<k));}}
 for(const T of ts){const wt=pc(T),z=Array(12).fill(16);
  for(let m=0;m<65536;m++)if(weights[m]<=11){const a=weights[m];z[a]=Math.min(z[a],pc(images[m]^T));}
  for(let a=0;a<=11;a++)for(let i=0;i<=a;i++)q[wt][a]=Math.min(q[wt][a],z[i]+z[a-i]);
 }
 return Array.from({length:12},(_,a)=>Array.from({length:5},(_,c)=>Math.min(...q.flatMap((z,i)=>i<=c&&i%2===c%2?[z[a]]:[]))));
}
function catalog(e,Q){const num=e<16?8:4,out=[];
 function fill(i,left,A){if(i===num){if(left||A.reduce((s,v)=>s+Math.min(...Q[v]),0)>9)return;let s=new Set([0]);for(let x=0;x<num;x++)if(A[x])for(let y of [...s])s.add(x^y);if(s.size===num)out.push(A);return;}
 for(let a=i?0:1;a<=11&&a<=left;a+=i?1:2)fill(i+1,left-a,[...A,a]);}
 fill(0,11,[]);return out;
}
const out=[];
for(const e of [1,7,16]){
 const num=e<16?8:4, unit=128/num,M=table(e),Aall=catalog(e,M);
 let n=[0,0,0,0,0,0,0,0],eg;
 for(const A of Aall){
  const Ao=A.flatMap((v,x)=>v%2?[x]:[]),max=(9-Ao.length)/2;if(max<0)continue;
  const base=A.map(a=>unit-a%2-5*(a>>1));const C=Array(num).fill(0), cap=Array(num).fill(0),B=Array(num).fill(0), indices=Array.from({length:num},(_,x)=>x).sort((a,b)=>A[b]-A[a]);
  function local(i,cl,bl){
   if(i===num){if(cl||bl)return;n[0]++;
    const Y=A.map((_,x)=>Ao.reduce((s,t)=>s+cap[x^t],0)%2),rem=8-Y.reduce((a,b)=>a+b,0);if(rem<0||rem%2)return;
    const V0=cv(A,Y),V=cap.map((a,x)=>a-V0[x]);if(V.some(v=>v<0))return;n[1]++;
    function ls(i,left,V,L){if(!left){const U=V.map(v=>v/2);if(U.some(v=>v%1))return;n[2]++;
      const LC=cv(L,C),T=cv(L,U).map((v,x)=>v+2*LC[x]+10*U[x]+5*C[x]+2*A[x]-2*unit);
      if(T.some(v=>v<0||v%3))return;n[3]++;
      const UU=cv(U,U),UC=cv(U,C),CC=cv(C,C),AA=cv(A,A),S=cv(L,L).map((v,x)=>v+UU[x]+20*L[x]+4*UC[x]+CC[x]+AA[x]-8*Number(x===0)-4*unit);
      if(S.some(v=>v<0||v%6))return;n[4]++;const AU=cv(A,U),AC=cv(A,C),high=L.map((v,x)=>2*AU[x]+AC[x]+4*v+10*Number(x===0)-2*unit);if(high.some(v=>v<0||v%3))return;n[5]++;
 if(e===16){
  const i0=A.indexOf(1), iz=A.indexOf(0);
  if(i0<0||iz<0||A.filter(v=>v===5).length!==2)throw Error("unexpected surviving A shape");
  if(A.some((v,i)=>v===5&&C[i]%2))return;
  if(C[i0]||C[iz]||B.some((v,i)=>A[i]===5&&v)||B[i0]+B[iz]!==3||B[iz]>1)throw Error("unexpected surviving local price");
  n[6]++;const j=B[iz]===1?iz:i0,f=A.slice(),g=A.map(v=>v===1?5:v===5?1:0);
  for(let z=-1;z<=1;z++){
   const gg=g.slice();gg[j]+=2*z;
   for(let p=-L[0];p<=L[0];p+=2)for(let q=-L[1];q<=L[1];q+=2)for(let r=-L[2];r<=L[2];r+=2)for(let s=-L[3];s<=L[3];s+=2){
    const Y=cv(f,[2*p+5,2*q,2*r,2*s]);if(Y.every((v,x)=>v===3*gg[x]))n[7]++;
   }
  }
 }
 if(!eg)eg={A,B:B.slice(),C:C.slice(),L,U,T,S,high};return;
     }
     for(let k=i;k<num;k++){const next=V.map((v,x)=>v-2*A[x^k]);if(next.some(v=>v<0))continue;const l=L.slice();l[k]+=2;ls(k,left-1,next,l);}
    }
    ls(0,rem/2,V,Y);return;
   }
   const x=indices[i];for(let c=0;c<=cl;c++){
    const lo=Math.max((M[A[x]][c]-A[x]%2)/2,Math.ceil((c-base[x])/3),0);
    for(let b=lo;b<=bl;b++){C[x]=c;B[x]=b;cap[x]=base[x]+3*b-c;local(i+1,cl-c,bl-b);}
   }
  }
  local(0,4,max);
 }
 out.push({e,A:Aall.length,n,eg,M});
}
if(JSON.stringify(out.map(x=>[x.e,x.A,x.n]))!=="[[1,7021,[3780,2520,11592,0,0,0,0,0]],[7,280,[0,0,0,0,0,0,0,0]],[16,31,[945,945,5439,813,81,63,45,0]]]")throw Error(JSON.stringify(out));console.log(JSON.stringify(out));