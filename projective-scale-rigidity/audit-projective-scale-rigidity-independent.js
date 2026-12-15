// Independent integer regression for the projective scale audit.
// Finite examples only: does not numerically approximate the Fourier counterexample.
const ck=(x,s)=>{if(!x)throw Error(s)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const pow=(a,n)=>a**BigInt(n);
function bin(n,k){let b=1n;for(let j=1;j<=k;j++) b=b*BigInt(n+1-j)/BigInt(j);return b}
const sum=(v)=>v.reduce((a,b)=>a+b,0n);
function raw(P,u,j){return sum(P.map(([x,w])=>w*pow(dot(x,u),j)))}
function scaledCentered(P,u,j){const W=sum(P.map(x=>x[1])), B=raw(P,u,1);return sum(P.map(([x,w])=>w*pow(W*dot(x,u)-B,j)))}
const forms=[];
const P=[[[1n,0n],1n],[[-1n,0n],1n],[[0n,1n],1n],[[0n,-1n],1n]];
const Q=P.map(([[x,y],w])=>[[4n*x,y],w]);
for(const u of [[1n,0n],[0n,1n],[1n,1n],[1n,2n],[2n,-1n]]){
  function cert(j){const x=scaledCentered(P,u,j),y=scaledCentered(Q,u,j);
    const a=scaledCentered(P,u,2),b=scaledCentered(Q,u,2);
    ck(a>0n&&b>0n,"variance positive");
    return (x<0n)===(y<0n)&&pow(x,2)*pow(b,j)===pow(y,2)*pow(a,j);
  }
  ck([0,1,2,3].every(cert),"axis-stretched odd-zero lower jets");
  forms.push(cert(4));
}
ck(forms.join(",")==="true,true,false,true,false","fourth moment distinction");
const A=[[[0n,0n],1n],[[1n,0n],1n],[[0n,2n],1n]], B=A.map(([p,w])=>[p.map(x=>-x),w]);
const b3=scaledCentered(A,[1n,0n],3),c3=scaledCentered(B,[1n,0n],3);
ck(b3!==0n&&b3===-c3&&pow(b3,2)===pow(c3,2),"squaring alone cannot retain orientation");

let lower=0, tests=0;
for(let d=2;d<=6;d++)for(let k=2;k<=9;k++){
  const S=[[],[]], g=2*k-1, W=2n**BigInt(g-1);
  for(let i=0;i<=g;i++){const p=Array(d).fill(0n);p[0]=BigInt(i);S[i%2].push([p,bin(g,i)])}
  for(let i=1;i<d;i++){const p=Array(d).fill(0n);p[i]=1n;for(let x of S)x.push([p,W])}
  const e1=Array(d).fill(0n);e1[0]=1n;
  ck(S[0].length===k+d-1&&S[1].length===k+d-1,"atom number");
  for(const u of [e1,...[0,1,-1,7].map(a=>Array.from({length:d},(_,i)=>BigInt(a*(i+2)+i)))]) {
    for(let j=0;j<g;j++){
      ck(raw(S[0],u,j)===raw(S[1],u,j),"finite difference cancellation");tests++;
    }
  }
  let f=1n;for(let i=1;i<=g;i++)f*=BigInt(i);
  ck(raw(S[0],e1,g)-raw(S[1],e1,g)===-f,"first exact distinct moment");
  lower++;
}
function* grid(n,k,p=[]){if(k===0){yield p;return}for(let i=0;i<=n;i++)yield*grid(n-i,k-1,[...p,i])}
let triangular=0;
for(let k=1;k<=3;k++)for(let n=1;n<=8;n++){
  const z=[...grid(n,k)].sort((a,b)=>a.reduce((x,y)=>x+y)-b.reduce((x,y)=>x+y));
  for(let i=0;i<z.length;i++)for(let j=i;j<z.length;j++){
    const a=z[i],b=z[j],v=b.reduce((p,t,k)=>p*bin(a[k],t),1n);
    ck(v===(i===j?1n:0n),"Newton simplex triangular");triangular++;
  }
}
console.log({axisStretchFourthAgrees:forms,reflectionThird:[String(b3),String(c3)],finiteDifferenceFamilies:lower,signedMomentChecks:tests,newtonTriangularChecks:triangular});