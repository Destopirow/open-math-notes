const N=19, C=(n,k)=>{if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x;};
const K=(j,w)=>{let r=0;for(let i=0;i<=j;i++)r+=(-1)**i*C(w,i)*C(N-w,j-i);return r;};
const Ws=[0,8,12,16], J=Array.from({length:20},(_,j)=>Ws.map(w=>K(j,w))), out=[];
for(let a=0;a<128;a++)for(let b=0;b<128-a;b++){
 let t=127-a-b,M=[1,a,b,t];
 let num=J.map(row=>row.reduce((s,x,i)=>s+x*M[i],0));
 if(num.every(x=>x>=0&&x%128===0))out.push([a,b,t,num[1]/128,num[2]/128]);
}
console.log(out);if(JSON.stringify(out)!=="[[78,48,1,0,0]]")throw Error("unexpected");