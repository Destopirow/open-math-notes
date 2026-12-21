const words=[];for(let m=1;m<=9;m++){
 const a=Math.ceil(m/2);function go(w,n){if(w.length===a){words.push([w+[...w.slice(0,Math.floor(m/2))].reverse().join(''),n]);return;}
 for(let i=0;i<=n;i++)go(w+i,Math.max(n,i+1));}go('',0);}
const best=Array.from({length:10},()=>Array.from({length:6},()=>Array(6).fill(1)));
for(const [q,n] of words){
 const dictionary=Array.from({length:Math.min(q.length,n)+1},()=>new Map());
 for(let l=2;l<dictionary.length;l++)for(let j=0;j+l<=q.length;j++){
  const t=q.slice(j,j+l);if(new Set(t).size!==l)continue;
  dictionary[l].set(t,(dictionary[l].get(t)||0)+1);}
 for(let k=2;k<=9;k++){const aa=Array.from({length:1<<n},()=>new Set());function go(w,M){if(w.length===k){
  let R=0;for(let l=2;l<dictionary.length;l++)if(dictionary[l].size)for(let j=0;j+l<=k;j++)R+=(dictionary[l].get(w.slice(j,j+l))||0)*16**(l-2);aa[M].add(R);return;}
  if(k-w.length<=10- n-(w.split('-').length-1)+n-pop(M)){if(w.split('-').length-1<10-n)go(w+'-',M);
  for(let i=0;i<n;i++)if(!(M>>i&1))go(w+i,M|1<<i);}}go('',0);
 for(let M=0;M<aa.length;M++)best[k][n][pop(M)]=Math.max(best[k][n][pop(M)],aa[M].size);}}
function pop(x){let z=0;for(;x;x&=x-1)z++;return z;}
console.log(JSON.stringify(best));