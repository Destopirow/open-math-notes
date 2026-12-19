const F=[1,1,2,6,24,120,720,5040,40320,362880];const C=(n,r)=>r<0||r>n?0:F[n]/F[r]/F[n-r];const pop=(m)=>m.toString(2).replaceAll('0','').length;
let masks=Array.from({length:1024},(_,i)=>i),Bs=masks.filter(m=>pop(m)===4),S=masks.map(m=>[m,pop(m)]).filter(([m,k])=>k>=5&&k<=9&&!(m>>k&1));
let qs=[...Array.from({length:10},(_,i)=>"0123456789".replace(String(i),"")),"011233489","001234589"];
for(let q of qs){let H=Array.from({length:10},()=>new Int32Array(Bs.length));
for(let [m,k]of S){let a=0;for(let d of q)a+=m>>d&1;
for(let i=0;i<Bs.length;i++){let r=pop(m&Bs[i]),N=r===0?1:0;for(let j=0;j<=Math.min(k-r,r-1);j++)N+=F[r]*C(r-1,j)/F[j+1];H[a][i]+=Math.max(9,8*N)*F[9-k];}}
console.log(q,H.reduce((n,h)=>n+Math.max(...h),0));}
