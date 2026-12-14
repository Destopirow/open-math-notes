'use strict';
const K=55,N=200,P=10n**31n,Z=4096n;
const assert=b=>{if(!b)throw Error('assert');};
function fl(n,d){return n>=0n?n/d:(n-d+1n)/d;}
function ce(n,d){return -fl(-n,d);}
function bounds(n,d){return [fl(n*P,d),ce(n*P,d)];}
function mul(a,b,c,d){ // scaled endpoints, return interval at scale P^2
 if(a>=0n){if(c>=0n)return [a*c,b*d];if(d<=0n)return [b*c,a*d];return [b*c,b*d];}
 if(b<=0n){if(c>=0n)return [a*d,b*c];if(d<=0n)return [b*d,a*c];return [a*d,a*c];}
 if(c>=0n)return [a*d,b*d];if(d<=0n)return [b*c,a*c];
 return [a*d<b*c?a*d:b*c,a*c>b*d?a*c:b*d];
}
const rows=()=>Array.from({length:N+1},()=>Array(K+1).fill(0n));
const L=rows(),U=rows();L[0][0]=P;U[0][0]=P;
for(let d=1;d<=N;d++){
 L[d][0]=P;U[d][0]=P;
 for(let k=1;k<=K;k++){
  L[d][k]=L[d-1][k]+fl(L[d][k-1],BigInt(d));
  U[d][k]=U[d-1][k]+ce(U[d][k-1],BigInt(d));
 }
}
const zeta=Array(K+1);
for(let k=1;k<=K;k++){
 let a=0n,b=0n,s=BigInt(k+1);
 for(let j=1n;j<=Z;j++){let v=j**s;a+=P/v;b+=ce(P,v);}
 zeta[k]=[a+fl(P,BigInt(k)*(Z+1n)**BigInt(k)),b+ce(P,BigInt(k)*Z**BigInt(k))];
}
// q>=3, rho=3/2, z-radius=63/64: log|H| <= 9.
assert(11n**9n < 10n**4n*4n**9n);
assert(64n**55n < 3n*63n**55n);
assert(5760000n*2n**201n*10n**24n < 3n**201n);
const tail=P/10n**24n;
function solve(q0){
 const q=BigInt(q0),qp=Array.from({length:N+1},(_,i)=>q**BigInt(i)),dp=Array(N+1).fill(0n);
 for(let m=1;m<=N;m++){
  dp[m]=qp[m];for(let d=1;d<m;d++)if(m%d===0)dp[m]-=dp[d];
 }
 const log=Array.from({length:N+1},()=>[]);
 for(let m=1;m<=N;m++){
   let c=bounds(dp[m]-qp[m],qp[m]);if(c[0]!==0n||c[1]!==0n)log[m].push([1,...c]);
   for(let j=2;j<=K&&j<=m;j++)if(m%j===0)log[m].push([j,...bounds(dp[m/j],qp[m])]);
 }
 const A=rows(),B=rows();A[0][0]=P;B[0][0]=P;
 for(let m=1;m<=N;m++){
   for(let s=1;s<=m;s++){
     const M=m-s;
     for(const [j,l,u] of log[s]){
       if(M===0){A[m][j]+=l*P;B[m][j]+=u*P;continue;}
       for(let kk=1;kk+j<=K&&kk<=M;kk++){
          if(A[M][kk]===0n&&B[M][kk]===0n)continue;
          const [a,b]=mul(l,u,A[M][kk],B[M][kk]); A[m][j+kk]+=a;B[m][j+kk]+=b;
       }
     }
   }
   for(let k=1;k<=K;k++){A[m][k]=fl(A[m][k],BigInt(m)*P);B[m][k]=ce(B[m][k],BigInt(m)*P);}
 }
 const cert=[];
 for(let k=1;k<=K;k++){
   let a=zeta[k][0]-tail,b=zeta[k][1]+tail;
   for(let d=1;d<=N;d++){
     let al=0n,bu=0n;
     for(let j=1;j<=k&&j<=d;j++){
       if(A[d][j]===0n&&B[d][j]===0n)continue;
       const [x,y]=mul(A[d][j],B[d][j],L[d][k-j],U[d][k-j]);al+=x;bu+=y;
     }
     a+=fl(al,P*BigInt(d));b+=ce(bu,P*BigInt(d));
   }
   cert.push([k,a,b]);
 }
 return cert;
}
const results=[];
for(const [q,win,cutoff] of [[3,6,55],[4,9,45]]){
 const C=solve(q);
 let up=null,down=null;
 for(let k=1;k<cutoff;k++){
  const left=C[k-1],right=C[k];
  const gap = k<win ? left[1]-right[2] : right[1]-left[2];
  assert(gap>0n);
  if(k<win){if(down===null||gap<down)down=gap;}
  else if(up===null||gap<up)up=gap;
 }
 results.push({q,win,cutoff,down:String(down),up:String(up),denominator:String(P)});
}
console.log(JSON.stringify(results));