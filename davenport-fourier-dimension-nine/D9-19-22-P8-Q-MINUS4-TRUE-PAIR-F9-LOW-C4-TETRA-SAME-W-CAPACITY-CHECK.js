const cv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));
const axes=[1,2,4,8],extra=Array.from({length:15},(_,i)=>i+1).filter(x=>!axes.includes(x));
const shapes=new Map();
for(const tail of [[],...extra.map(x=>[x]),...extra.flatMap((x,i)=>extra.slice(i+1).map(y=>[x,y]))]){
 const S=[0,...axes,...tail];
 for(const H of [[0],...S.slice(1).flatMap((x,i)=>S.slice(i+2).map(y=>[0,x,y]))]){
  const ar=Array(16).fill(0);S.forEach(x=>ar[x]=H.includes(x)?1:2);
  const leftover=(11-ar.reduce((s,t)=>s+t,0))/2;if(leftover<0)continue;
  function extend(start,L){if(L.length===leftover){let A=ar.map((a,x)=>a+2*L.filter(t=>t===x).length);shapes.set(A.join(),{A,H});return}for(let p=start;p<S.length;p++)extend(p,[...L,S[p]])}
  extend(0,[]);
 }
}
const outputs=[];
for(const e of [1,7]){
 let stat=[0,0,0,0,0,0],eg;
 for(const {A,H} of shapes.values()){
  const bs=H.length===3?(e===7?[]:[H]):e===7?A.map((_,x)=>[0,0,x]):A.flatMap((_,x)=>A.slice(x).map((_,d)=>[0,x,x+d]));
  for(const B of bs){
   stat[0]++;const bc=Array(16).fill(0);B.forEach(t=>bc[t]++);const SB=[...new Set(B)];
   for(const Z of [...SB.map(x=>[x]),...(SB.length===3?[SB]:[])]){
    stat[1]++;
    const Ybits=Array(16).fill(0);for(const h of H)for(const t of B.concat(Z))Ybits[h^t]^=1;
    const Y=Ybits.flatMap((v,x)=>v?[x]:[]);if(Y.length>8)continue;
    const L=A.map((a,x)=>Z.includes(x)?1:(bc[x]===0&&a%4===2||bc[x]===1&&a%2===1)?2:0);
    const cLeft=(5-L.reduce((s,t)=>s+t,0))/2;if(cLeft<0||cLeft%1)continue;
    const cap=A.map((a,x)=>8+3*bc[x]-2*a-L[x]-Y.reduce((s,y)=>s+A[x^y],0));if(cap.some(v=>v<0))continue;
    function av(start,cap,M){
     if(M.length===(8-Y.length)/2){stat[2]++;
      const a=cap.map((_,x)=>Number(Y.includes(x))+2*M.filter(t=>t===x).length);
      function cc(start,U,N){
       if(N.length===cLeft){stat[3]++;const C=L.map((v,x)=>v+2*N.filter(t=>t===x).length),T=U.map(v=>v/2);
        if(T.some(v=>v<0||v%1||v>8))return;
        const at=cv(a,T),ac=cv(a,C);
        if(at.some((v,x)=>{const K=v+8*T[x]+2*ac[x]+4*C[x]+2*A[x]-16;return K<0||K%3;}))return;stat[4]++;
        const aa=cv(a,a),tt=cv(T,T),tc=cv(T,C),ca=cv(C,C),ff=cv(A,A);
        if(aa.some((v,x)=>{const K=v+tt[x]+16*a[x]+4*tc[x]+ca[x]+ff[x]-32-17*Number(x===0);return K<0||K%6;}))return;stat[5]++;
        if(!eg)eg={A,H,B,Z,Y,a,C,T};return;
       }
       for(let r=start;r<16;r++)if(U[r]>=2&&L[r]+2*(1+N.filter(t=>t===r).length)<=8){let V=U.slice();V[r]-=2;cc(r,V,[...N,r]);}
      }
      cc(0,cap,[]);return;
     }
     for(let r=start;r<16;r++){if(aCount(Y,M,r)>=8)continue;const u=cap.map((a,x)=>a-2*A[x^r]);if(u.some(x=>x<0))continue;av(r,u,[...M,r]);}
    }
    function aCount(Y,M,r){return 2*M.filter(t=>t===r).length+Number(Y.includes(r));}
    av(0,cap,[]);
   }
  }
 }
 outputs.push({e,stat,eg});
}
const result={shapes:shapes.size,outputs};if(shapes.size!==1591||JSON.stringify(outputs.map(x=>x.stat))!=="[[3751,13996,12,12,0,0],[256,496,12,12,0,0]]")throw Error(JSON.stringify(result));console.log(JSON.stringify(result));