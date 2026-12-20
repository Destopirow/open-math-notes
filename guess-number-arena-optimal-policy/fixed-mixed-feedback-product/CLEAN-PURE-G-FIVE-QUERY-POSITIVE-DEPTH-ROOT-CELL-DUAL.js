
const F=[1,1,2,6,24,120,720,5040,40320,362880],M=new Map;
function rec(U,b,p,l,t){if(b<=l)return 0;if(!U||t===0)return b-l;let key=((((U*1024+p)*16+b)*16+l)*6+t),q=M.get(key);if(q!==undefined)return q;let v=b-l;
for(let w=1;w<=9;w++){let a=U&((1<<w)-1),c=1+(p>>w&1);if(!a||b<=c+l)continue;
let z=0,j=a;
if(t===1){let A0=0;for(let i=0;i<w;i++)if(a>>i&1)A0++;
let b0=0,ar=1;for(let i=0;i<w-1;i++){if(a>>i&1)b0++;ar=Math.max(ar,(b0+1)*(A0-b0+1));}
if(w===1)ar=A0+1;z=ar*(b-c-l);
}else for(;;){z+=rec(U^j,b-c,p|1<<w,l,t-1);if(!j)break;j=(j-1)&a;}v=Math.max(v,z);}
M.set(key,v);return v;}

function cells(k,w){
const O=[];let zmax=Math.min(k,w);
function gen(P,left,b){O.push(P);for(let z=b;z<=left;z++)gen([...P,z],left-z,z);}gen([],zmax,1);return O;}
function hist(P,k,fun){
function go(i,e,r,m){if(i===P.length){
 let R=[1],d=0;for(let a of r){d++;for(let j=d;j>=1;j--)R[j]=(R[j]||0)+a*R[j-1];}
 let N=R.reduce((s,n,j)=>s+(-1)**j*n*F[9-e-j]/F[9-k],0);if(N)fun(e,N,m);return;}
go(i+1,e,[...r,P[i]],m);go(i+1,e+1,r,m*P[i]);}
go(0,0,[],1);}
let W=[];for(let w=1;w<=9;w++){let Q=[];
for(let k=0;k<=9;k++){
 let B=Array.from({length:k+1},(_,e)=>Array.from({length:10},(_,l)=>rec((1<<(k-e))-1,9,1<<w,l,4)));
 let best=0;
 for(let P of cells(k,w)){let v=0,n0=0;hist(P,k,(e,N,m)=>{v+=m*Math.min(...B[e].map((x,l)=>x+l*N));n0+=m*N;});
 if(n0!==F[9]/F[9-k])throw Error("bad root mass");best=Math.max(best,v);}
 Q.push(best*F[9-k]);}
W.push([w,Q,Q.reduce((z,x)=>z+x,0)]);}console.log(W,M.size);
