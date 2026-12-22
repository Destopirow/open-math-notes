"use strict";

function physical({A,T,e},B,lm,um, oddBound=24) {
 const N=A.length,foot=64/N,H=15-e; if(H%2||H<0)throw Error('E parity');const budget=H/2,idx=Array.from({length:N},(_,i)=>i),mod=v=>(v%3+3)%3,Axs=idx.filter(i=>A[i]),cv=(a,b)=>a.map((_,x)=>a.reduce((z,v,y)=>z+v*b[x^y],0));
 const W=a=>{let b=a.slice();for(let l=1;l<N;l*=2)for(let i=0;i<N;i+=2*l)for(let j=i;j<i+l;j++){let v=b[j];b[j]+=b[j+l];b[j+l]=v-b[j+l]}return b;},ord=W(A).map((v,i)=>[v,i]).filter(([v,i])=>i&&v%3).map(([,i])=>i),fw=Array(N).fill(0);
 fw[0]=mod(B.reduce((a,b)=>a+b,0)-lm);
 const cap=cv(A,B).map((v,x)=>2*foot+(3*T[x]-v)/2),AA=cv(A,A),BB=cv(B,B),n=[0,0,0,0,0],out=[];
 if(cap.some(v=>v%1))throw Error('bad cap parity');
 function emit(){
  const L=W(fw).map((v,x)=>mod(B[x]-(N%3)*v)),sum=L.reduce((a,b)=>a+b,0);if(sum>lm||(lm-sum)%3||L.some((v,x)=>v+B[x]>2*foot))return;
  function addL(i,left){
   if(left){for(let d=i;d<N;d++)if(L[d]+3+B[d]<=2*foot){L[d]+=3;addL(d,left-1);L[d]-=3;}return;}
   const al=cv(A,L),J=al.map((v,x)=>Math.max(0,Math.ceil((v-cap[x])/3))),cost=J.reduce((a,b)=>a+b,0);if(cost>budget)return;n[0]++;
   function addJ(j,left){
    if(left){for(let d=j;d<N;d++){J[d]++;addJ(d,left-1);J[d]--;}return;}
    n[1]++;const R=idx.map(x=>cap[x]+3*J[x]-al[x]);
    if(R.reduce((a,b)=>a+b,0)!==24)throw Error("actual high total");
    if(R.filter(v=>v%2).length>oddBound)return;
    const hi=cv(A,R).map((v,x)=>v+4*L[x]+2*B[x]-4*foot);if(hi.some(v=>v<0||v%3))return;n[2]++;
    const c0=cv(L,R).map((v,x)=>2*v),br=cv(B,R),s0=cv(L,L),rr=cv(R,R),lb=cv(L,B);
    for(let x of idx){c0[x]+=br[x]+2*A[x]-4*foot;s0[x]+=4*lb[x]+BB[x]+AA[x]+rr[x]-33*Number(!x)-8*foot;}
    if(c0.some(v=>v<0||v%3)||s0.some(v=>v<0||v%3))return;n[3]++;
    const U=Array(N).fill(0),C=R.map(v=>v>>1);
    function ug(i,left){
     if(i===N){if(left)return;const u=cv(U,U),v=cv(L,U);if(idx.some(x=>3*v[x]>c0[x]||s0[x]-3*u[x]<0||(s0[x]-3*u[x])%6))return;n[4]++;out.push({L:L.slice(),U:U.slice(),J:J.slice(),R,C:R.map((v,x)=>v-2*U[x])});return;}
     for(let v=0;v<=Math.min(left,C[i]);v++){U[i]=v;ug(i+1,left-v);}
    }ug(0,um);
   }addJ(0,budget-cost);
  }addL(0,(lm-sum)/3);
 }
 function dfs(i){if(i===ord.length){emit();return;}for(let e of [-1,1]){fw[ord[i]]=e;dfs(i+1);}}
 dfs(0);return {n,out};
}


function cd(n,total){let out=[];function go(a,t){if(a.length===n-1){out.push([...a,t]);return;}for(let v=0;v<=t;v++)go([...a,v],t-v);}go([],total);return out;}
function h5macro(physical,r){
 const n=1<<(6-r),T=Array(n).fill(0);T[0]=5;let As=r===3?[[5,2,2,0,2,0,0,0]]:cd(n,3).filter(D=>D.slice(1).filter(v=>v).length>=2).map(D=>D.map((v,x)=>2*v+5*+(x===0)));const out=[];
 for(let c of [3,5,7,9]){const lm=(23-c)/2,um=19-lm;for(let B0 of cd(n,(c-1)/2)){const B=B0.map((v,x)=>2*v+ +(x===0));for(let A of As){let z=physical({A,T,e:5},B,lm,um,9-c);z.out.forEach(a=>out.push({c,A,B,...a}));}}}
 return out;
}

function signedModel(r){
 const N=1<<r,base=r===3?[0,1,2,3,4]:[0,1,2,4,8],idx=Array.from({length:N},(_,i)=>i),out=[];
 const parity=x=>x?1-parity(x&(x-1)):0,chi=idx.map(y=>idx.map(x=>1-2*parity(x&y)));
 const cv=(a,b)=>a.map((_,x)=>a.reduce((z,v,y)=>z+v*b[x^y],0));
 for(let sg of r===3?[1,-1]:[1]){
 const f=idx.map(x=>base.includes(x)?(x===3?sg:1):0),zero=chi.flatMap((c,i)=>f.reduce((s,y,x)=>s+y*c[x],0)%3===0?[i]:[]);
 const main=Array(N+1).fill(99),other=Array(N+1).fill(99),profiles=[];
 function rec(i,p){
  if(i<zero.length){for(let z=-1;z<=1;z++)rec(i+1,p.map((x,t)=>x+z*chi[zero[i]][t]));return;}
  const a=p.map(x=>((x+1)%3+3)%3-1), q=cv(f,a),s=a.filter(x=>x).length,k=q.reduce((u,x)=>u+Math.abs(x),0)/3;other[s]=Math.min(other[s],k);
  if(a[0]){const p=a.map((x,t)=>t?-x:a[0]<0?-1:0),s=p.filter(x=>x).length;
   const gp=cv(f,p.map((x,t)=>2*x+Number(t===0)));if(gp.some(x=>x%3))throw Error("kernel");
   const g=gp.map(v=>v/3),j=(g.reduce((n,x)=>n+Math.abs(x),0)-5)/2;main[s]=Math.min(main[s],j);profiles.push({p,g,s,j});}
 }
 rec(0,Array(N).fill(0));out.push({H:base,sg,main,other,profiles,zero});
 }
 return out;
}
function filter(r,rows){
 const out=[],N=1<<r;
 for(let f of signedModel(r))for(let R of rows){
  const max=R.L.map((v,x)=>{const a=x?f.other:f.main;let m=99;for(let s=v%2;s<=Math.min(v,N);s+=2)if((v+s)/2<=N)m=Math.min(m,a[s]);return m;});
  if(max.every((n,x)=>n<=R.J[x]))out.push({R,f,max});}
 return out;
}
for(let [i,r] of [3,4].entries()){
 const raw=h5macro(physical,r),good=filter(r,raw);
 if(raw.length!==[52,28594][i]||good.length!==[0,5][i])throw Error('coverage');
 for(let {R,f} of good){if(r!==4||R.A.join()!=='5,2,2,2'||R.L.slice(1).some(Boolean)||R.J.join()!=='5,0,0,0'||R.B[1]!==2)throw Error('wrong terminal inlet');
 const F=f.profiles.filter(x=>x.s%2===R.L[0]%2&&x.s<=R.L[0]&&x.j<=5);
 if(F.length!==10||F.some(({p,s})=>s!==R.L[0]||Array.from({length:16},(_,i)=>i).some(t=>f.H.every(x=>!p[x^t]))))throw Error('real zero-box survivor');}
 console.log(JSON.stringify({r,raw:raw.length,good:good.map(v=>v.R)}));
}