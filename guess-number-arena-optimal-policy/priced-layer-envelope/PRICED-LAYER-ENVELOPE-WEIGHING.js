function test(N,b0){
 let mask=(1<<N)-1,F=(1<<(2*N))-1, Q=[];
 const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
 for(let P=1;P<=mask;P++)for(let Z=P+1;Z<=mask;Z++)if(!(P&Z)&&pop(P)===pop(Z)){
   let a=0,c=0;for(let i=0;i<N;i++){
    if(P>>i&1){a|=1<<(2*i);c|=1<<(2*i+1)}
    if(Z>>i&1){c|=1<<(2*i);a|=1<<(2*i+1)}
   }
   Q.push([pop(P),[a,c,F^a^c],P,Z])
 }
 const M=new Map, MR=new Map;
 function abstract(n,H,b){
  if(!n||b<=0)return 0;if(n===1)return b;
  let k=[n,H,b].join();if(M.has(k))return M.get(k);let v=Math.max(0,b+1-n);
  for(let m=1;m<=N>>1;m++){
   let h=b-1-(H>>m&1),K=H|1<<m;
   if(h<=0)continue;
   for(let i=1;i<=n;i++)for(let j=0;j<=i&&i+j<=n;j++){let z=n-i-j;if(z>j)continue;
    v=Math.max(v,abstract(i,K,h)+abstract(j,K,h)+abstract(z,K,h));
   }
  }
  M.set(k,v);return v
 }
 function real(B,H,b,r){
  if(!B||b<=0)return 0;
  let n=pop(B);if(n===1)return b;
  if(r===0)return abstract(n,H,b);
  let k=[B,H,b,r].join();if(MR.has(k))return MR.get(k);let v=Math.max(0,b+1-n);
  for(let [m,P] of Q){let h=b-1-(H>>m&1),K=H|1<<m;
   if(h<=0)continue;
   let U=P.reduce((z,t)=>z+real(B&t,K,h,r-1),0);v=Math.max(v,U);
  }
  MR.set(k,v);return v
 }
 return {N,b0,Q:Q.length,abstract:abstract(2*N,0,b0),one:real(F,0,b0,1),two:real(F,0,b0,2),exact:real(F,0,b0,b0)};
}
function check(){
 const r=test(4,4);
 if(JSON.stringify(r)!==JSON.stringify({N:4,b0:4,Q:9,abstract:16,one:13,two:10,exact:10}))throw Error(JSON.stringify(r));
 return r;
}
if(typeof require==='function'&&require.main===module)console.log(JSON.stringify(check()));
