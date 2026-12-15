// Run with Node.js. Rank regression over the prime 1009.
console.log(JSON.stringify((() => {
 const p=1009, mod=(v)=>((v%p)+p)%p;
 const chk=(b)=>{if(!b)throw Error('rank regression failed');};
 function inv(x){let y=1,n=p-2;for(;n;n>>=1,x=x*x%p)if(n&1)y=y*x%p;return y;}
 function rank(A){let q=0,A0=A.map(r=>r.map(mod));
  for(let j=0;j<A0[0].length&&q<A0.length;j++){
    const i=A0.findIndex((r,i)=>i>=q&&r[j]);if(i===-1)continue;
    [A0[i],A0[q]]=[A0[q],A0[i]];
    const s=inv(A0[q][j]);for(let a=j;a<A0[q].length;a++) A0[q][a]=A0[q][a]*s%p;
    for(let i=q+1;i<A0.length;i++) if(A0[i][j]){
      const t=A0[i][j];for(let a=j;a<A0[i].length;a++) A0[i][a]=mod(A0[i][a]-t*A0[q][a]);
    }q++;
  }return q;
 }
 function mult(r,s){const o=Array(r.length+s.length-1).fill(0);r.forEach((v,i)=>s.forEach((u,j)=>o[i+j]=mod(o[i+j]+v*u)));return o;}
 function shift(d,l){let r=[1];for(let i=0;i<d;i++)r=mult(r,[1,i<l?-1:1]);return r;}
 function difference(m,k,d){const N=m*k,A=[];
   for(let l=0;l<=d;l++)for(let s=l;s<=(m-1)*l+m*(k-d);s++){
    const v=Array(N+1).fill(0);shift(d,l).forEach((a,i)=>v[i+s]=a);A.push(v);
   }return A;
 }
 function walsh(m,k,d){const A=[], f=Array.from({length:m+1},(_,l)=>{let r=shift(m,l);r[0]=mod(r[0]-2);return r;});
   function go(l,s,r,u){
    if(l===k){if(s>=d)A.push(r);return;}
    for(let j=u;j<=m;j++)go(l+1,s+j,mult(r,f[j]),j);
   }go(0,0,[1],0);return A;
 }
 let testedA=0,testedB=0,diffRows=0,walshRows=0;
 for(let m=2;m<=6;m++)for(let k=2;k<=7;k++){
    const N=m*k,DA=difference(m,k,k-1),WA=walsh(m,k,k-1);
    chk(rank(DA)===N+1 && rank(WA)===N+1);
    testedA++;diffRows+=DA.length;walshRows+=WA.length;
    if(m>=3){const DB=difference(m,k,k),WB=walsh(m,k,k);
      chk(rank(DB)===N && rank(WB)===N+1);
      testedB++;diffRows+=DB.length;walshRows+=WB.length;
    }
 }
 return {prime:p,partA:testedA,partB:testedB,diffRows,walshRows};
})()));
