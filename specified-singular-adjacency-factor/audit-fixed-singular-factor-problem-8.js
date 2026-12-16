"use strict";
const fail=(v,m)=>{if(!v)throw Error(m);};
const make=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+f(i,j)));
const incid=(m,edge)=>make(2*m,(i,j)=>i<m&&j>=m?edge(i,j-m):j<m&&i>=m?edge(j,i-m):false);
const unit=A=>A.every((r,i)=>r[i]===0&&r.every((v,j)=>v===A[j][i]&&(v===0||v===1)));
const times=(P,Q)=>P.map(r=>Q[0].map((_,j)=>r.reduce((s,x,k)=>s+x*Q[k][j],0)));
const eq=(P,Q)=>JSON.stringify(P)===JSON.stringify(Q);
const trans=(r,j)=>r[j];
const degree=A=>A.map(r=>r.reduce((a,b)=>a+b,0));
function conn(A){const seen=new Set([0]);let q=[0];for(let k=0;k<q.length;k++)A[q[k]].forEach((x,j)=>{if(x&&!seen.has(j)){seen.add(j);q.push(j);}});return seen.size===A.length;}
function reduction(U){
 const m=U.length/2, h=2*m,N=h+6,p=k=>k>=h&&k<h+3,q=k=>k>=h+3,L=k=>k<m,R=k=>k>=m&&k<h;
 const B=make(N,(i,j)=>i<h&&j<h?U[i][j]:p(i)&&q(j)||q(i)&&p(j)),
  A=make(N,(i,j)=>L(i)&&q(j)||q(i)&&L(j)||R(i)&&p(j)||p(i)&&R(j)),
  Z=make(N,(i,j)=>L(i)&&p(j)||p(i)&&L(j)||R(i)&&q(j)||q(i)&&R(j)),
  S=make(N,(i,j)=>j===(L(i)?i+m:R(i)?i-m:p(i)?i+3:i-3));
 fail([A,B,Z,S].every(unit)&&degree(B).every(d=>d===3)&&conn(U),"graph shape");
 fail(B.every(r=>r[h]===r[h+1]),"explicit singularity");
 const T=A.map(r=>r.map(v=>3*v));
 fail(eq(times(B,Z),T)&&eq(times(Z,B),T),"fractional witness");
 const D=times(S,A);fail(unit(D)&&eq(times(S,D),A),"different first factor");
 return {B,A};
}
// Generic complete solver on the whole symmetric binary C, no cover-based support or partition assumptions.
function matrixSolutions(B,A){
 const N=A.length, varId=Array.from({length:N},()=>Array(N).fill(-1));let k=0;
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)varId[i][j]=varId[j][i]=k++;
 const clauses=[];
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   const f=[];for(let t=0;t<N;t++)if(B[i][t]&&t!==j)f.push(varId[t][j]);
   clauses.push([A[i][j],f]);
 }
 let leaves=0;
 function dfs(s){
   let change=true;while(change){change=false;
    for(const [v,F] of clauses){
     let ones=0,unknown=[];
     for(const j of F){if(s[j]===1)ones++;else if(s[j]===-1)unknown.push(j);}
     if(ones>v||ones+unknown.length<v)return;
     if(unknown.length&&(ones===v||ones+unknown.length===v)){
      const x=ones===v?0:1;for(const u of unknown)s[u]=x;change=true;
     }
    }
   }
   let j=s.indexOf(-1);
   if(j===-1){const C=make(N,(i,t)=>i!==t&&s[varId[i][t]]===1);fail(unit(C)&&eq(times(B,C),A)&&eq(times(C,B),A),"bad witness");leaves++;return;}
   for(const v of [0,1]){const x=s.slice();x[j]=v;dfs(x);}
 }
 dfs(Array(k).fill(-1));return leaves;
}
const cube=incid(4,(i,j)=>i!==j);
const coverTwo=incid(6,(i,j)=>(i%2)===((j%2)^+(i>>1===0&&j>>1===0)));
const partner=incid(6,(i,j)=>[0,1,3].includes((j-i+6)%6));
const K=incid(3,()=>true);
function splice(U,V){
 const a=U.length,b=V.length;
 const G=make(a+b,(i,j)=>i<a&&j<a?U[i][j]:i>=a&&j>=a?V[i-a][j-a]:false);
 const z=a/2,w=a+b/2;
 for(const [i,j,v] of [[0,z,0],[a,w,0],[0,w,1],[a,z,1]])G[i][j]=G[j][i]=v;
 const o=[...Array.from({length:z},(_,i)=>i),...Array.from({length:b/2},(_,i)=>a+i),...Array.from({length:z},(_,i)=>z+i),...Array.from({length:b/2},(_,i)=>w+i)];
 return o.map(i=>o.map(j=>G[i][j]));
}
const answers={};
for(const [name,U,c] of [["cube-no",cube,0],["connected-twisted-2-lift-yes",coverTwo,144],["connected-no",partner,0],["splice-yes-yes",splice(K,K),144],["splice-yes-no",splice(K,partner),0]]){
 const {B,A}=reduction(U);const k=matrixSolutions(B,A);
 fail(k===c,"unexpected count "+name+" "+k);answers[name]=k;
}
console.log({answers,fullSymmetricCSearch:true,fractionalAndAlternativeFactorOnEveryCase:true});
