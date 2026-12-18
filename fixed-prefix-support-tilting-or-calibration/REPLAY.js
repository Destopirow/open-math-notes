'use strict';
console.log(JSON.stringify((()=>{const C2=n=>n*(n-1)/2;
function formula(n,F,repeat=false){let best=Infinity,win=null;function keep(w,code){if(w<best){best=w;win=code;}}for(let p of F){let b=n-p, rest=F.filter(q=>repeat||q!==p);
 if(p<n)for(let q of rest){let u=n-q;if(q<n)keep(C2(b)+C2(u)-C2(Math.min(b,u-1)),['split-minus',p,q]);keep(C2(n)-C2(u)+C2(Math.max(0,b+u-n+1)),['split-plus',p,q]);}
 if(p>=2&&rest.some(q=>q<n))keep(C2(n)-C2(b)+C2(Math.max(0,b-Math.max(...rest))),['paired',p,Math.max(...rest)]);
}return {best,win};}
function pop(x){let z=0;for(;x;x&=x-1)z++;return z;}
function direct(n,F,repeat=false){const W=(1<<n)-1,H=[0,1,2],D=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)D.push((1<<i)|(1<<j));
const A=[];for(let p=1;p<=W;p++)if(F.includes(pop(p)))A.push(p);
 let best=Infinity;
 for(let p of A){let S=[[],[]],R=[[],[]];for(let x of H)S[+(!!(x&p))].push(x);if(S.some(q=>q.length>2))continue;for(let x of D)R[+(!!(x&p))].push(x);
 let total=0;for(let r=0;r<2;r++){let g=S[r],h=R[r];if(!g.length)continue;
 let v=g.length===1?h.length:Infinity;for(let q of A)if(repeat||pop(q)!==pop(p)){let l=g.map(t=>+(!!(q&t)));if(new Set(l).size!==g.length)continue;let e=h.filter(t=>l.includes(+(!!(t&q)))).length;if(e<v)v=e;}total+=v;
 }best=Math.min(best,total);
 }
return best;}
function witness(n,F,r,repeat=false){if(!r.win)return null;const U=Array.from({length:n},(_,i)=>i),[k,p,q]=r.win,S=(a,n)=>a.slice(0,n),co=x=>U.filter(i=>!x.includes(i));let P,Q0,Q1;
 if(k==="paired"){let B=S(U.slice(2),n-p);P=co(B);Q0=S(B.concat(co(B)),q);let s=F.find(s=>(repeat||s!==p)&&s<n);Q1=[0,...S(U.slice(2),s-1)];}
 else {let B=[1,...S(U.slice(2),n-p-1)],J=U.filter(x=>x!==0&&!B.includes(x)),u=n-q;
 P=co(B);let C=k==='split-minus'?[0,...S(B.concat(J),u-1)]:S(J.concat(B),u);
 Q1=co(C);Q0=[1,...S(co([1]),q-1)];}
 const A=new Set(P), Q=[new Set(Q0),new Set(Q1)],T=Array.from({length:2},()=>Array(2).fill(-1));
 if(Q.some(x=>!F.includes(x.size)||(!repeat&&x.size===A.size))||!F.includes(A.size))throw Error("fee witness");
 const bit=(P,h)=>+h.some(i=>P.has(i));
 for(let [i,h] of [[],[0],[1]].entries()){let x=bit(A,h),y=bit(Q[x],h);if(T[x][y]!==-1)throw Error('short label');T[x][y]=i;}
 let bad=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let h=[i,j],x=bit(A,h),y=bit(Q[x],h);if(T[x][y]>=0)bad.push([i,j]);}
 if(bad.length!==r.best)throw Error('error witnesses');return {P,Q0,Q1,T,bad};

}
let tested=0;
for(let n=3;n<=7;n++)for(let m=0;m<1<<n;m++)for(let repeat of [false,true]){let F=Array.from({length:n},(_,i)=>i+1).filter(i=>m>>i-1&1),r=formula(n,F,repeat),v=direct(n,F,repeat);if(r.best!==v)throw Error([n,m,repeat,r.best,v]);witness(n,F,r,repeat);tested++;}
let samples=[];for(let {n,F}of [{n:12,F:[9,10]},{n:12,F:Array.from({length:12},(_,i)=>1+i)},{n:50,F:[42,44]}])for(let repeat of [false,true]){let r=formula(n,F,repeat);samples.push({n,F,repeat,...r,witness:witness(n,F,r,repeat)});}
let prog=[];for(let k=1;k<=50;k++){let n=2*k+4,F=[n-k-2,n-k],a=formula(n,F),z=formula(n,F,true);if(a.best!==C2(k+2)||z.best!==C2(k)+k-1||a.best-z.best!==k+2)throw Error('asymptotic witness');prog.push([k,n,a.best,z.best]);}
return {tested,samples,prog};})(),null,2));
