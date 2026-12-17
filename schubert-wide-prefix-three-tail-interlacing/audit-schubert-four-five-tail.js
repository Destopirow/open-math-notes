const bin=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);return v};
const Z=()=>new Map(), mono=(u,x,s,c=1n)=>new Map([[u*1024+x*32+s,c]]);
const acc=(A,B,c=1n,k=0)=>{for(let [n,v] of B){let t=(A.get(n+k)||0n)+c*v;if(t)A.set(n+k,t);else A.delete(n+k)}return A};
const pm=(A,B)=>{let O=Z();for(let [k,v]of A)acc(O,B,v,k);return O};
const lin=i=>new Map([[0,BigInt(i)],[1024,1n]]);
function run(L){
let E=[[mono(0,0,0),Z()],[Z(),mono(0,0,0)]];
for(let j=2;j<=L;j++){
 let a=new Map([[32,BigInt(2*j+1)],[1056,2n]]),b=pm(lin(j-1),j===2?mono(0,0,0):lin(j+1));
 E[j]=[0,1].map(i=>acc(pm(a,E[j-1][i]),pm(b,E[j-2][i]),-1n));
}
for(let j=0;j<=L;j++)for(let k=Math.max(2,j+1);k<=L;k++)E[j]=E[j].map(e=>pm(e,lin(k+2)));
let cache=new Map();
function rook(mask){if(cache.has(mask))return cache.get(mask);let o=new Map;
 function go(i,g,low){if(i===L){let k=g.reduce((s,x,j)=>s+(x<<(4*j)),0);o.set(k,(o.get(k)||0n)+1n);return}go(i+1,g,low);if(mask>>i&1)for(let j=Math.max(i,low);j<L;j++){g[j]++;go(i+1,g,j);g[j]--}}
 go(0,Array(L).fill(0),0);cache.set(mask,o);return o}
function form(n,term){let out=[new Map,new Map];
 for(let k=1;k<=n;k++){if(term&&k===n-1)continue;
 function mot(j,h,b,d,w){
 if(j===n){if(h)return;let W=Z();for(let i=0;i<=d;i++)W.set(32*(n-k-2*d+2*i)+w,bin(d,i)*(-1n)**BigInt(d-i)*4n**BigInt(L-d));
 for(let z=0;z<2;z++){let P=pm(E[k-1][z],W);for(let [g,c]of rook(b)){if(!out[z].has(g))out[z].set(g,Z());acc(out[z].get(g),P,c)}}return}
 for(let step=-1;step<=1;step++){let a=h+step;if(a<0||a>n-j-1||(term&&j===n-2&&a===0))continue;mot(j+1,a,b|((j+1<n&&a>0)?1<<j:0),d+Number(step===1),w+Number(j+1<n&&a===0))}
 }
 mot(k,0,(1<<(k-1))-1,0,Number(k<n));
 }return out}
let A=form(L,false),B=form(L+1,true),D=new Map;
function emit(X,Y,sgn){for(let [a,P] of X)for(let[b,Q]of Y){let H=pm(P,Q);if(!H.size)continue;
 function combine(i,k,c){if(i===L){if(!D.has(k))D.set(k,Z());acc(D.get(k),H,c*sgn);return}let x=(a>>(4*i))&15,y=(b>>(4*i))&15;for(let t=Math.max(x,y);t<=x+y;t++)combine(i+1,k+(t<<(4*i)),c*bin(t,x)*bin(x,x+y-t));}combine(0,0,1n)
}}
emit(A[0],B[1],1n);emit(A[1],B[0],-1n);
let good=0,b0;for(let [g,T]of D){if(!T.size)continue;good++;
 let X=0,S=0,H=0;for(let k of T.keys()){let x=k>>5&31;if(x&1)throw Error('odd');X=Math.max(X,x/2);S=Math.max(S,k&31);H=Math.max(H,k>>10)}
 let elev=L===5?8:0;X+=elev;S+=elev;let C=Array((H+1)*(X+1)*(S+1)).fill(0n);
 for(let [k,v]of T){let x=(k>>5&31)/2,s=k&31,h=k>>10;for(let i=x;i<=X;i++)for(let j=s;j<=S;j++)C[(h*(X+1)+i)*(S+1)+j]+=v*bin(X-x,i-x)*bin(S-s,j-s)}
 if(C.some(c=>c<0n))throw Error('negative '+g);if(!g)b0=[H,X,S,String(C[0]),String(C[S])];
}return {L,nonzero:good,base:b0};}
for(let L of [4,5])console.log(run(L));