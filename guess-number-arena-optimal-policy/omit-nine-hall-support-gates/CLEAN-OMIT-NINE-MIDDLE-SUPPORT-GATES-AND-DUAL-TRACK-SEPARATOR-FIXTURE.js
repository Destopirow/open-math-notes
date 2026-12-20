
'use strict';
const D=[...Array(10).keys()],F=[1];for(let j=1;j<=9;j++)F[j]=F[j-1]*j;
function T(k,S,fn){function p(a,R){if(a.length===k)return fn(a);for(let d of D)if((R>>d)&1)p(a+d,R^(1<<d));}p('',S);}
const G=(t,q,c)=>{let l=0,r=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])i<c?l++:r++;return 10*l+r;};
const Y=(t,q)=>[...q].reduce((n,d)=>n+t.includes(d),0);
let masses={},a0={},a1={},a2={};
for(let S=0;S<1024;S++){let k=S.toString(2).replaceAll('0','').length;if((k!==6&&k!==7)||(S>>k&1)||k-(S>>9&1)!==6)continue;
T(k,S,t=>{if(Y(t,'012345678')!==6||Y(t,'45668888')!==4||Y(t,'122333')!==6)return;
masses[S]=(masses[S]??0)+1;let u=G(t,'0000001',6);a0[u]=(a0[u]??0)+1;
if(G(t,'11',1)!==10||G(t,'111100',1)!==10)return;
a1[S]=(a1[S]??0)+1;let v=G(t,'1000',2);a2[v]=(a2[v]??0)+1;
});}
const S0=[masses,a0,a1,a2],expect=[{399:720,638:5040},{0:4320,1:720,10:720},{399:72,638:720},{10:720,11:48,20:24}];if(JSON.stringify(S0)!==JSON.stringify(expect))throw Error(JSON.stringify(S0));
let keys=0;
function perm(n){let out=[];function go(a,u){if(a.length===n){out.push(a);return;}for(let i=0;i<n;i++)if(!(u>>i&1))go([...a,i],u|1<<i);}go([],0);return out;}
for(let k=2;k<=3;k++){let P=perm(k),F=(1<<k)-1,nk=1<<(k*k);for(let T=0;T<nk;T++){
 let H=Array.from({length:k},(_,i)=>(T>>(i*k))&F),X=P.filter(t=>t.every((d,i)=>H[i]>>d&1));if(!X.length)continue;
 for(let m=1;m<=k;m++){let yes=false;for(let C=0;C<=F;C++){let n=C.toString(2).replaceAll('0','').length;for(let i=0;i<k;i++){let R=H[i]&~C;n-=Number(!R||(i<m&&!(R&(R-1))));}if(n<0)yes=true;}
  let brute=false;function q(A){if(A.length===m){if(X.every(t=>A.some((d,i)=>d===t[i])))brute=true;return;}for(let i=0;i<=k;i++)q([...A,i]);}q([]);
  if(yes!==brute)throw Error([k,T,m]);keys++;
 }
}}
console.log(JSON.stringify({masses,a0,a1,a2,checkedMatchingStates:keys}));
