
function envelope(C,N,maxN){
let km=x=>{let k=x&1;while(2+3*k<x)k+=2;return k},costs=Array.from({length:1+maxN},(_,x)=>km(x)),floor=Array(maxN+1).fill(Infinity),witness=Array(maxN+1).fill(null),nodes=Array(maxN+1).fill(0),X=new Uint8Array(N),B=[0];floor[0]=0;witness[0]=[];nodes[0]=1;for(let c of C)X[c]++;let cost=C.length;
function dfs(start){
let n=B.length;nodes[n]++;if(cost<floor[n]){floor[n]=cost;witness[n]=B.slice()}if(n===maxN)return;
for(let x=start;x<N;x++){let diff=0;for(let c of C){let y=x^c,a=X[y]++;diff+=costs[a+1]-costs[a]}cost+=diff;B.push(x);dfs(x+1);B.pop();cost-=diff;for(let c of C)X[x^c]--}
}
dfs(1);return {C,N,maxN,floor,witness,nodes}
}
