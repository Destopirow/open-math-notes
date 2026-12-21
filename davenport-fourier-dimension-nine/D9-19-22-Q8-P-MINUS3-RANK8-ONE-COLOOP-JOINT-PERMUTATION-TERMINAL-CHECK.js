const n=32,F=Array(n).fill(0);F[0]=4;for(const i of [1,2,4,6,8,16,24])F[i]=1;
function wt(x){let w=0;while(x){w++;x&=x-1}return w}
const M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>wt(i&j)%2?-1:1));
function hat(a){return M.map(row=>row.reduce((v,s,j)=>v+s*a[j],0))}
const f=hat(F), centers=[0,0,0,0],keep=[];
function test(K){centers[0]++;let k=hat(K), sh=k.map((x,i)=>i?3*x/f[i]:52);if(sh.some((x,i)=>x%1||(f[i]%3===0&&x%3===0)))return;let S=hat(sh).map(x=>x/n);if(S.some(x=>x<0||x%1))return;centers[1]++;let a=S.map(x=>x%2),remain=(8-a.reduce((v,x)=>v+x,0))/2;if(remain<0)return;centers[2]++;
function go(i,r){if(i===n){if(r)return;let q=S.map((s,i)=>(s-a[i])/2);for(let t=0;t<n;t++){let z=F.reduce((z,x,j)=>z+x*F[j^t]+a[j]*a[j^t]+4*a[j]*q[j^t]+q[j]*q[j^t],0)-(32+37*(t===0));if(z<0||z%6)return;}centers[3]++;if(keep.length<2)keep.push({K:K.slice(),a:a.slice(),q});return;}for(let j=0;j<=r&&a[i]<=S[i];j++,a[i]+=2)go(i+1,r-j);a[i]=S[i]%2;}
go(0,remain);}
let K=Array(32).fill(0),C=[4,4,4,4],R=[4,4,4,4],perms=[];
function pm(p){if(p.length===4)perms.push(p);else for(let i=0;i<4;i++)if(!p.includes(i))pm(p.concat(i));} pm([]);
function rec(i){if(i===16){for(const p of perms){for(let j=0;j<16;j++)K[2*j+1]=+(p[j%4]===(j>>2)); test(K);}return;}
 let r=i%4,c=i>>2;for(let j=0;j<=Math.min(R[r],C[c]);j++){if(c===3&&j!==R[r]||r===3&&j!==C[c])continue;R[r]-=j;C[c]-=j;K[2*i]=j;rec(i+1);R[r]+=j;C[c]+=j;}}rec(0);
console.log(centers,keep);
if(centers.join()!=[243528,384,0,0].join())throw Error('wrong replay');