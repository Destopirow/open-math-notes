
const N=64,S=Array.from({length:N},(_,i)=>i.toString(2).replaceAll("0","").length%2?-1:1);
const ex=Array.from({length:N},(_,j)=>Int8Array.from(S,(_,x)=>S[j&x]));
let out=[],H=new Int16Array(N),sample=null;
for(let r=4;r<=6;r++){
 let B=[0,...Array.from({length:r},(_,i)=>1<<i)],other=Array.from({length:1<<r},(_,i)=>i).filter(i=>!B.includes(i));
 let b=0,passed=0,tested=[0,0,0],admit=[0,0,0],near=[0,0,0],mn=[1e6,1e6,1e6];
 function check(T,level,a=-1,c=-1){
  tested[level]++;let z;if(a<0)z=x=>H[x];else if(c<0)z=x=>H[x]+2*ex[a][x];else z=x=>H[x]+2*(ex[a][x]+ex[c][x]);
  for(let x=1;x<N;x++){let q=Math.abs(z(x));if(q!==1&&q!==3&&q!==9)return;}
  admit[level]++;
  let norm=0,V=[];for(let x=0;x<N;x++){let n=0;for(let y=0;y<N;y++)n+=ex[x][y]*(9/z(y));if(n%N||Math.abs(n/N)>2)return;V.push(n/N);norm+=Math.abs(n/N);if(norm>mn[level]&&norm>17)return;}
  if(norm<mn[level])mn[level]=norm;
  if(norm<=17){near[level]++;sample??={T: [...T],level,a,c,H:[...H],V,norm};}
 }
 function run(T){
  b++;let inT=new Set(T),J=new Uint8Array(N);for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)for(let k=j+1;k<9;k++)J[T[i]^T[j]^T[k]]^=1;let mismatch=J.reduce((z,x,i)=>z+(x&&!inT.has(i)),0);if(mismatch>4)return;passed++;let Z=new Int16Array(N);for(let t of T)for(let x=0;x<N;x++)Z[x]+=ex[t][x];
  H.set(Z);check(T,0);
  for(let i=0;i<9;i++){
   let f=T[i];for(let x=0;x<N;x++)H[x]=Z[x]-2*ex[f][x];
   for(let p=0;p<N;p++)if(!inT.has(p))check(T,1,p);
   for(let j=i+1;j<9;j++){let g=T[j];for(let x=0;x<N;x++)H[x]=Z[x]-2*(ex[f][x]+ex[g][x]);
    for(let p=0;p<N;p++)if(!inT.has(p))for(let q=p+1;q<N;q++)if(!inT.has(q))check(T,2,p,q);
   }
  }
  for(let f=0;f<N;f++)if(!inT.has(f)){
   for(let x=0;x<N;x++)H[x]=Z[x]-2*ex[f][x];
   for(let p=0;p<N;p++)if(p!==f&&!inT.has(p))check(T,2,p);
  }
 }
 function go(at,L){if(L.length===9){run(L);return;}for(let i=at;i<=other.length-9+L.length;i++)go(i+1,L.concat(other[i]));}
 go(0,B);out.push({r,b,passed,tested,admit,near,mn});out.push(sample);if(sample)break;
}
console.log(JSON.stringify(out));if(out.filter(Boolean).length!==3||out.filter(Boolean).some(r=>r.near.some(x=>x)))throw Error('bounded coefficient-9 gate');
