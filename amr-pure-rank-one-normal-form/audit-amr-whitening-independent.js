// Independent exact complex retained-filter certificate in Z[w] with w=i*sqrt(7).
'use strict';
const g=(a,b=0)=>[BigInt(a),BigInt(b)];
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]];
const neg=x=>[-x[0],-x[1]];
const conj=x=>[x[0],-x[1]];
const mul=(x,y)=>[x[0]*y[0]-7n*x[1]*y[1],x[0]*y[1]+x[1]*y[0]];
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const ck=(b,t)=>{if(!b)throw Error(t)};
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const M=(n,f)=>ar(n,i=>ar(n,j=>f(i,j)));
const tr=A=>A.reduce((q,r,i)=>add(q,r[i]),g(0));
const adj=A=>M(A.length,(i,j)=>conj(A[j][i]));
const prod=(A,B)=>M(A.length,(i,j)=>A[i].reduce((q,x,k)=>add(q,mul(x,B[k][j])),g(0)));
const same=(A,B)=>A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j])));
const Id=M(2,(i,j)=>g(Number(i===j)));
const A=[[g(1),g(0,1)],[g(0),g(1)]], T=[[g(1),g(0,-1)],[g(0),g(1)]];
const R=[[g(1),g(0)],[g(0),g(4)]],P=prod(prod(A,R),adj(A)),Q=prod(A,adj(A));
ck(eq(tr(P),g(33))&&eq(tr(Q),g(9)),'normalization');
ck(!same(prod(P,Q),prod(Q,P)),'original retained matrices do not commute');
ck(same(prod(prod(T,P),adj(T)),R)&&same(prod(prod(T,Q),adj(T)),Id),'retained congruence');
const V=ar(4,i=>A[i&1][i>>1]),F=M(4,(i,j)=>add(g(i===j?9:0),neg(mul(V[i],conj(V[j])))));
const src=[g(-4,12),g(62,6),g(62,6),g(128)]; // (1,2,2,4)/5 times unit phases, scaled by 160
for(let i=0;i<4;i++)ck(eq(mul(src[i],conj(src[i])),g(1024n*[1n,4n,4n,16n][i])),'canonical fixed marginal');
function coordinates(y,z){return ((y>>1)*2+(z>>1))*4+(y&1)*2+(z&1);}
let out=ar(16,()=>g(0));
for(let y=0;y<4;y++)for(let z=0;z<4;z++)out[coordinates(y,z)]=mul(src[y],mul(A[z>>1][y>>1],A[z&1][y&1]));
for(let i=0;i<16;i++){
 let v=g(0);
 for(let j=0;j<16;j++)v=add(v,mul(out[j],mul(F[i>>2][j>>2],F[i&3][j&3])));
 ck(eq(v,g(0)),'original tensor all-failure annihilation');
}
const rho=M(16,(i,j)=>mul(out[i],conj(out[j])));
ck(eq(tr(rho),g(1024n*33n*33n)),'original trace');
let mins=0;
for(let z=0;z<4;z++)for(let v=0;v<4;v++) {
 let q=g(0);
 for(let y=0;y<4;y++)q=add(q,rho[coordinates(y,z)][coordinates(y,v)]);
 ck(eq(q,mul(g(1024),mul(P[z>>1][v>>1],P[z&1][v&1]))),'fixed original marginal');mins++;
}
// Exact heterogeneous rectangular boundary (R,S)=(2,3), including intermediates.
let cross=0;
for(const r of [1,2,3,4])for(const s of [1,3,5,7,9]){
 let meanA=r-1,meanB=(3-s)/2,vA=(r-1)*(4-r),vB=(s-1)*(9-s)/4;
 ck((meanA-meanB)**2+vA+vB===r*s,'orthogonal variance lift');
 cross++;
}
// Mixed classical flag with original rank-one Bell-success tester: test two independent kernel vectors.
// Scale away positive factor in Q0. Each flagged sector has F'=2 I-|00+11><00+11|.
const f=M(4,(i,j)=>g((i===j?2:0)-((i===0||i===3)&&(j===0||j===3)?1:0)));
const q0=M(8,(i,j)=>i>>2===j>>2?f[i&3][j&3]:g(0));
let mixed=0;
for(let h=0;h<2;h++)for(let i=0;i<8;i++){
 ck(eq(add(q0[i][4*h],q0[i][4*h+3]),g(0)),'orthogonal flagged kernel');
 mixed++;
}
console.log(JSON.stringify({complexAllFail:16,complexMarginals:mins,densityNumeratorTrace:String(tr(rho)[0]),crossChecks:cross,mixedFlagKernelChecks:mixed}));