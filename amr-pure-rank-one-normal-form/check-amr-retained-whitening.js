// Run with Node.js. Original noncommuting pure rank-one test, exact replay.
console.log(JSON.stringify((() => {
 const A=[[1n,1n],[0n,1n]],T=[[1n,-1n],[0n,1n]],I=[[1n,0n],[0n,1n]],R=[[1n,0n],[0n,4n]];
 const mt=B=>B[0].map((_,i)=>B.map(r=>r[i]));
 const mul=(B,C)=>B.map(r=>mt(C).map(c=>r.reduce((s,x,i)=>s+x*c[i],0n)));
 const eq=(B,C)=>B.every((r,i)=>r.every((x,j)=>x===C[i][j]));
 const ck=(ok)=>{if(!ok)throw Error('exact test failed');};
 const Q0=mul(A,mt(A)),P0=mul(mul(A,R),mt(A));
 ck(eq(mul(mul(T,Q0),mt(T)),I)&&eq(mul(mul(T,P0),mt(T)),R));
 ck(!eq(mul(P0,Q0),mul(Q0,P0)));
 const V=Array.from({length:4},(_,i)=>A[i&1][i>>1]); // local original target vector before /sqrt(3)
 const F=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>(i===j?3n:0n)-V[i]*V[j]));
 const can=[[-2n,0n],[3n,1n],[3n,-1n],[8n,0n]]; // canonical columns over 10, second has factor sqrt(7)
 const cf=Array.from({length:16},(_,i)=>[0n,0n]);
 for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(let z0=0;z0<2;z0++)for(let z1=0;z1<2;z1++)
   for(let c=0;c<2;c++)cf[((2*x+z0)<<2)+(2*y+z1)][c]+=A[z0][x]*A[z1][y]*can[2*x+y][c];
 for(let i=0;i<16;i++)for(let c=0;c<2;c++){
   let f=0n;for(let j=0;j<16;j++)f+=F[i>>2][j>>2]*F[i&3][j&3]*cf[j][c];
   ck(f===0n);
 }
 const rho=(i,j)=>cf[i][0]*cf[j][0]+7n*cf[i][1]*cf[j][1]; // divide by 324 physically
 let tr=0n;
 for(let i=0;i<16;i++)tr+=rho(i,i);
 ck(tr===324n);
 const ind=(y,z)=>(((y>>1)*2+(z>>1))<<2)+(y&1)*2+(z&1);
 for(let z=0;z<4;z++)for(let w=0;w<4;w++){
   let m=0n;for(let y=0;y<4;y++)m+=rho(ind(y,z),ind(y,w));
   ck(m===4n*P0[z>>1][w>>1]*P0[z&1][w&1]);
 }
 return {conditioning:4,channelsVia:"fixed marginal",whitenedTraceFactors:["5/9","2/3"],allFailChecks:32,marginalEntries:16,densityNumeratorTrace:String(tr)};
})()));
