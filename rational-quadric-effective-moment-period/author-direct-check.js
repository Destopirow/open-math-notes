
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b]}return a}
function v2(x){if(x===0n)return Infinity;if(x<0n)x=-x;let a=0;while((x&1n)===0n){x>>=1n;a++}return a}
function multis(m,k){let out=[];function f(a,left){if(a.length===m){out.push(a);return}for(let j=0;j<=left;j++)f([...a,j],left-j)}f([],k);return out}
function key(a){return a.join(',')}
function factodd(a){let t=1n;for(let j=1;j<=a;j++)t*=BigInt(2*j-1);return t}
function run(d,k,L=512){
 let S=d===3?1n:2n, R2=S*S, rows=multis(d,k).filter(a=>a[d-1]<=1), index=new Map(rows.map((a,i)=>[key(a),i])), r=rows.length, MOD=1n<<BigInt(L), mask=MOD-1n;
 let deg=rows.map(a=>a.reduce((u,v)=>u+v,0)), piv=Array(r).fill(L), B=rows.map((_,i)=>rows.map((_,j)=>i===j?MOD:0n)), insertions=0, updates=0;
 function inv(o){if((o&1n)===0n)throw Error('not odd');let z=1n;for(let j=1;j<L;j*=2)z=(z*(2n-o*z))&mask;return z}
 function insert(raw){insertions++;let c=raw.map(x=>x&mask),changed=false;for(let i=0;i<r;i++){
  if(!c[i])continue;let v=v2(c[i]),a=piv[i];
  if(v>=a){let q=c[i]>>BigInt(a);for(let j=i;j<r;j++)c[j]=(c[j]-q*B[i][j])&mask}
  else {let old=B[i],p=1n<<BigInt(a),z=inv(c[i]>>BigInt(v)),b=Array(r).fill(0n);for(let j=i;j<r;j++)b[j]=(c[j]*z)&mask;
   if(b[i]!==1n<<BigInt(v))throw Error('pivot norm');
   B[i]=b;piv[i]=v;updates++;changed=true;let q=p>>BigInt(v);c=Array(r).fill(0n);for(let j=i;j<r;j++)c[j]=(old[j]-q*b[j])&mask;
  }
 }return changed}
 function reflectPoly(ex){let out=new Map();function rec(a,c){if(!c)return;if(a[d-1]<=1){let i=index.get(key(a));if(i===undefined)throw Error('row');out.set(i,(out.get(i)||0n)+c);return}
  let b=a.slice();b[d-1]-=2;rec(b,c*R2);for(let j=0;j<d-1;j++){let z=b.slice();z[j]+=2;rec(z,-c)}
 }rec(ex,1n);return out}
 function sparsePerm(swap,sign){return rows.map(a=>{let b=a.slice(),c=1n;if(swap>=0)[b[swap],b[swap+1]]=[b[swap+1],b[swap]];if(sign&&a[0]%2)c=-1n;return [...reflectPoly(b)].filter(([i,z])=>z).map(([i,z])=>[i,z*c])})}
 function apply(M,b){return M.map(row=>row.reduce((acc,[i,c])=>acc+c*b[i],0n))}

 // Direct exhaustive physical chart dictionary, no symbolic symmetry closure.
 let par=Array.from({length:1<<(d-1)},(_,i)=>Array.from({length:d-1},(_,j)=>i>>j&1)).filter(a=>a.reduce((x,y)=>x+y,0)%2===0);
 let hs=d===4?[null,...Array.from({length:16},(_,s)=>{let[a,b,c,e]=Array.from({length:4},(_,j)=>s>>j&1?-1n:1n);return [[a,-b,-c,-e],[b,a,-e,c],[c,e,a,-b],[e,-c,b,a]]})]:[null];
 let vs=multis(d-1,2*k);
 for(let H of hs)for(let axis=0;axis<d;axis++)for(let eps of [-1n,1n])for(let b of par)for(let v of vs){
   let u=v.map((x,j)=>BigInt(2*x+b[j])),q=u.reduce((z,x)=>z+x*x,0n),D=1n+q;let n=[],c=0;
   for(let j=0;j<d;j++)n.push(j===axis?eps*(1n-q):2n*u[c++]);
   let y=H?H.map(row=>row.reduce((z,h,i)=>z+h*n[i],0n)):n.map(x=>x*S);
   insert(rows.map((a,i)=>a.reduce((z,e,j)=>z*y[j]**BigInt(e),D**BigInt(k-deg[i]))));
 }
 let intSum=null,rounds=0;
 let sum=piv.reduce((x,y)=>x+y,0);if(sum>=L)throw Error('increase L for exact full basis '+sum);
 let Y=rows.map((a,i)=>{if(a.some(x=>x%2))return [0n,1n];let u=a.map(x=>x/2),m=u.reduce((x,y)=>x+y,0);let n=u.reduce((z,x)=>z*factodd(x),S**BigInt(deg[i])),den=1n;for(let j=0;j<m;j++)den*=BigInt(d+2*j);let g=gcd(n,den);return[n/g,den/g]});
 let emin=Math.max(0,...Y.map(([u,v])=>u? v2(v)-v2(u):0));
 function member(e){let c=Y.map(([u,v])=>{if(!u)return 0n;let a=v2(v),b=v2(u),shift=e+b-a;if(shift<0)throw Error('nonintegral target');return (((u>>BigInt(b))<<BigInt(shift))*inv(v>>BigInt(a)))&mask});for(let i=0;i<r;i++){if(!c[i])continue;let a=piv[i];if(v2(c[i])<a)return false;let q=c[i]>>BigInt(a);for(let j=i;j<r;j++)c[j]=(c[j]-q*B[i][j])&mask}return true}
 let e=emin;while(!member(e)){e++;if(e>emin+sum)throw Error('membership bound')}
 return {d,k,r,L,intSum,sum,emin,e,period:(1n<<BigInt(e)).toString(),rounds,insertions,updates,piv};
}

// node DIRECT-CHECK.js [d k L]; default independently enumerates every physical chart for small degrees.
if(typeof process!=="undefined"){let a=process.argv.slice(2);if(a.length)console.log(JSON.stringify(run(+a[0],+a[1],a[2]?+a[2]:128)));else for(let [d,k,L] of [[3,3,128],[3,4,128],[4,1,64],[4,2,64],[4,3,128]])console.log(JSON.stringify(run(d,k,L)));}
