const F=[1,1,2,6,24,120,720,5040,40320,362880],mass=362880;
function ar(k,w){if(w===1)return k?2:1;
let n=Math.min(k,w),g=(Math.floor(n/2)+1)*(Math.ceil(n/2)+1);
let S=new Set;for(let m=0;m<1<<(w-1);m++){let r=[],z=0;for(let i=0;i<w;i++){if(m>>i&1)z++;else if(z){r.push(z);z=0;}}if(r.every(x=>x<k))S.add(r.sort().join(","));}return Math.max(1,g,k?Math.min(k,w):1,S.size);}
const A=Array.from({length:10},(_,k)=>Array.from({length:10},(_,w)=>w?ar(k,w):1));
let memo=new Map;
function D(k,b,p,l){if(b<=l)return 0;let key=[k,b,p,l].join(":");if(memo.has(key))return memo.get(key);let v=b-l;
for(let w=1;w<=9;w++){let c=1+(p>>w&1);if(b>c+l)v=Math.max(v,A[k][w]*D(k,b-c,p|1<<w,l));}memo.set(key,v);return v;}
function solve(k,b,p){let v=[Infinity,null];for(let j=0;j<=b;j++){let a=j*F[k]+D(k,b,p,j);if(a<v[0])v=[a,j];}return v;}

let R=[];for(let p=2;p<1024;p+=2){let m=p.toString(2).replaceAll("0","").length;if(m>3)continue;
let b=4+m,U=[7,8,9].map(k=>solve(k,b,p)[0]*mass/F[k]);
R.push([p,b,U,U.reduce((a,b)=>a+b,0)]);}
let V=[0,0,0];for(let a of R)V=V.map((x,i)=>Math.max(x,a[2][i]));
console.log(R.length,V,V.reduce((a,b)=>a+b,0),R.sort((a,b)=>b[3]-a[3]).slice(0,4));
