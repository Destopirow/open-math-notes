function geoIndependent(){
 let edits=0,move=0,insert=0,curvature=0;
 for(let L=1;L<=16;L++)for(let N=0;N<L;N++)for(let i=0;i<=N;i++)for(let j=0;j<=N-i;j++){
 let count=[i,j,N-i-j]; // dummy atom 1/2, atoms 1/4,1/2,3/4
 let S=[-1,0,1,2];for(let a=0;a<S.length;a++)for(let b=a+1;b<S.length;b++){
 const z=S[a],w=S[b],q0=Math.max(4*(N+(z>=0)),L),q1=Math.max(4*(N+(w>=0)),L);
 const c0=4*(count[0]+(z===0)),c1=4*(count[0]+(w===0));
 const t0=4*(count[2]+(z===2)),t1=4*(count[2]+(w===2));
 const dist=Math.abs(c0*q1-c1*q0)+Math.abs(t0*q1-t1*q0); // 4*q0*q1*W1
 if(z<0){if(L*dist>32*q0*q1)throw Error("insertion");insert++}
 else{if(L*dist>4*Math.abs(z-w)*q0*q1)throw Error("move");move++}
 edits++
 }}
 // formal epsilon p=1/3+e. Each step unnormalized polynomial factors 2-3e,1+3e
 let a=[[1n,0n,0n]];
 for(let L=1;L<=150;L++){
 const b=Array.from({length:L+1},()=>[0n,0n,0n]);
 for(let j=0;j<a.length;j++)for(let d=0;d<3;d++){
 b[j][d]+=2n*a[j][d];b[j+1][d]+=a[j][d];
 if(d<2){b[j][d+1]-=3n*a[j][d];b[j+1][d+1]+=3n*a[j][d]}
 }a=b;
 if(L%3===0){
 let lhs=0n;for(let j=0;j<=L;j++)lhs+=2n*BigInt(Math.abs(3*j-L))*a[j][2];
 let row=[1n];for(let q=0;q<L-2;q++){const t=Array(row.length+1).fill(0n);for(let j=0;j<row.length;j++){t[j]+=2n*row[j];t[j+1]+=row[j]}row=t}
 const rhs=54n*BigInt(L)*BigInt(L-1)*row[L/3-1]; // denominator 3^L *3L; second derivative wrt p =2(L-1)*P, yields 54L(L−1) row
 if(lhs!==rhs)throw Error("curvature "+L+" "+lhs+" "+rhs);curvature++
 }}
 return {edits,move,insert,curvature,maxSlots:16,maxCurvature:150}
}
console.log(JSON.stringify(geoIndependent(),null,2));
