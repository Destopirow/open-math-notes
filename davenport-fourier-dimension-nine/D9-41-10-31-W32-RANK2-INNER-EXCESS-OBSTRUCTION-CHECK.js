const N=19, C=(n,k)=>{if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x;};
const K=(j,w)=>{let r=0;for(let i=0;i<=j;i++)r+=(-1)**i*C(w,i)*C(N-w,j-i);return r;};
const Ws=[0,8,12,16], J=Array.from({length:20},(_,j)=>Ws.map(w=>K(j,w))), out=[];
for(let a=0;a<64;a++)for(let b=0;b<64-a;b++){
 let t=63-a-b,M=[1,a,b,t];
 let num=J.map(row=>row.reduce((s,x,i)=>s+x*M[i],0));
 if(num.every(x=>x>=0&&x%64===0))out.push([a,b,t,num[1]/64,num[2]/64]);
}
console.log(out);if(JSON.stringify(out)!=="[[37,26,0,0,1],[38,24,1,0,2],[39,22,2,0,3],[45,18,0,1,0],[46,16,1,1,1]]")throw Error("unexpected");