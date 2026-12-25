// Node, exact checks of the safeguarded empirical packet and derivative example.
let edits=0,derivs=0;for(let L=1;L<=24;L++){for(let N=0;N<=L-1;N++)for(let a=0;a<=N;a++)for(let b=0;b<=N;b++){
let states=[[0,0,0],[1,0,0],[1,0,1],[1,1,0],[1,1,1]];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let x=states[i],y=states[j],d0=Math.max(4*(N+x[0]),L),d1=Math.max(4*(N+y[0]),L);
// atoms moved between 1/3 and 2/3; dummy is 1/3; W1 for both coordinates times 3.
let delta=4*(Math.abs((a+x[1])*d1-(a+y[1])*d0)+Math.abs((b+x[2])*d1-(b+y[2])*d0));
let cost3=x[0]!==y[0]?6:Math.abs(x[1]-y[1])+Math.abs(x[2]-y[2]);if(L*delta>12*d0*d1*cost3)throw 'empirical packet Lipschitz';edits++}}}
function bin(n,k){if(k<0||k>n)return 0n;let a=1n;for(let t=1;t<=k;t++)a=a*BigInt(n-t+1)/BigInt(t);return a}
for(let l=3;l<=120;l+=3){let L=BigInt(l),v=0n;for(let n=0;n<=l;n++){let t=BigInt(n),r=L-t,signless=BigInt(Math.abs(3*n-l));v+=bin(l,n)*2n**r*signless*(4n*t*(t-1n)-4n*t*r+r*(r-1n))}
let k=l/3-1, rhs=12n*L*2n*(L-1n)*bin(l-2,k)*2n**BigInt(l-2-k);if(v!==rhs)throw 'derivative identity';derivs++}
console.log(JSON.stringify({exactPacketEdits:edits,maxSlots:24,exactScoreCurvatures:derivs,maxScoreSlots:120}));