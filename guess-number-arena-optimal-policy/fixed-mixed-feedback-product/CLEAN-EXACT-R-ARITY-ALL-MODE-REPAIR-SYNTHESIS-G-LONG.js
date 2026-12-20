
const F=[1,1,2,6,24,120,720,5040,40320,362880], C=(n,r)=>r>n?0:F[n]/F[r]/F[n-r];
function spectrum(k,P){let R=Array.from({length:k+1},()=>Array(k+1).fill(0));R[0][0]=1;let d=0;
for(let[a,b]of P){for(let i=d+1;i>=0;i--)for(let j=d+1-i;j>=0;j--)R[i][j]+=(i?a*R[i-1][j]:0)+(j?b*R[i][j-1]:0);d++;}
let H=Array.from({length:k+1},()=>Array(k+1).fill(0));
for(let u=0;u<=d;u++)for(let v=0;u+v<=d;v++)if(R[u][v])for(let i=0;i<=u;i++)for(let j=0;j<=v;j++)H[i][j]+=(-1)**(u-i+v-j)*C(u,i)*C(v,j)*F[k-u-v]*R[u][v];
let A=H.flat().filter(x=>x);if(A.some(z=>z<0)||A.reduce((z,x)=>z+x,0)!==F[k])throw Error("bad histogram");return A;}
const out=[];
for(let k=5;k<=9;k++){
let E=[];for(let a=0;a<=k;a++)for(let b=0;b<=k-a;b++)if(a+b)E.push([a,b]);
let U=[],n=0;
function gen(P,r,z){let H=spectrum(k,P);U.push([H,P]);n++;for(let j=z;j<E.length;j++){let [a,b]=E[j];if(a+b<=r)gen([...P,E[j]],r-a-b,j);}}gen([],k,0);
let ar=Math.max(k,[15,19,24,28,30][k-5],...U.map(a=>a[0].length)),best=[0,null],first={};
for(let [H,P]of U){if(P.reduce((s,[a,b])=>s+a+b,0)>4)continue;let z=H.reduce((s,n)=>s+Math.max(9,8*Math.min(n,ar)),0);if(z>best[0])best=[z,P,H];
let w=P.reduce((z,[a,b])=>z+a+b,0);if((first[w]||0)<z)first[w]=z;}
out.push([k,n,ar,best,first]);}
console.log(out.map(x=>[x[0],x[3][0]]),out.reduce((s,x)=>s+x[3][0]*362880/F[x[0]],0));
