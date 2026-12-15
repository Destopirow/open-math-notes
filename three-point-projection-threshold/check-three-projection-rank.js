// Node. Exact determinants and ranks modulo prime 1009 certify witness ranks.
const S=[[1,0],[0,1],[-1,-1]],p=[[0,1,2],[1,2,0],[2,0,1],[1,0,2],[2,1,0],[0,2,1]];
const A=(x)=>{if(!x)throw Error("assert")};
const M=(D,labels)=>D.flatMap((d,j)=>[0,1].map(i=>[...(i===0?d:d.map(()=>0)),...(i===1?d:d.map(()=>0)),...d.map(x=>-S[p[labels[j]][i]][0]*x),...d.map(x=>-S[p[labels[j]][i]][1]*x)]));
function det(A){let B=A.map(r=>r.map(BigInt)),d=1n,s=1n;for(let i=0;i<B.length-1;i++){let p=i;while(p<B.length&&!B[p][i])p++;if(p===B.length)return 0n;if(p!==i){[B[i],B[p]]=[B[p],B[i]];s=-s}for(let j=i+1;j<B.length;j++)for(let k=i+1;k<B.length;k++)B[j][k]=(B[j][k]*B[i][i]-B[j][i]*B[i][k])/d;d=B[i][i]}return s*B.at(-1).at(-1)}
const m=(x)=>((x%1009)+1009)%1009,I=Array(1009).fill(0);for(let i=1;i<1009;i++)for(let j=1;j<1009;j++)if(m(i*j)===1){I[i]=j;break}
function rank(A){A=A.map(v=>v.map(m));let x=0;for(let c=0;c<A[0].length;c++){let r=x;while(r<A.length&&!A[r][c])r++;if(r===A.length)continue;[A[r],A[x]]=[A[x],A[r]];const inv=I[A[x][c]];for(let rr=x+1;rr<A.length;rr++)if(A[rr][c]){const k=m(A[rr][c]*inv);for(let h=c;h<A[rr].length;h++)A[rr][h]=m(A[rr][h]-k*A[x][h])}x++;}return x}
const d3=[[1,0,0],[0,1,0],[0,0,1],[1,1,1],[1,2,3],[2,3,5]], all=[0,1,2,3,4,5];
A(det(M(d3,all))===189n);
A(det(M(all.map(t=>[1,t,t*t*t]),all))===-13996800n);
function* profiles(n,j=0,acc=[]){if(j===5)yield [...acc,n];else for(let i=0;i<=n;i++)yield* profiles(n-i,j+1,[...acc,i]);}
let total=0,exceptional=0;
for(let k=2;k<=7;k++)for(const C of profiles(2*k)){
 const E=C[0]+C[1]+C[2],O=2*k-E,L=Math.max(0,2*Math.max(...C.slice(0,3))-E,2*Math.max(...C.slice(3))-O),special=L===0&&(E%2===1);
 const c=C.map(x=>x-(special?1:0)),D=[],labels=[];let axis=0;
 if(special){exceptional++;for(let j=0;j<6;j++){D.push([...d3[j],...Array(k-3).fill(0)]);labels.push(j)}axis=3}
 const pair=(a,b)=>{A(axis<k);D.push(Array.from({length:k},(_,i)=>i===axis?1:0));D.push(D.at(-1));labels.push(a,b);axis++};
 const left=[];
 for(let s=0;s<=3;s+=3){
  const R=[s,s+1,s+2];
  while(true){R.sort((a,b)=>c[b]-c[a]);if(!c[R[1]])break;pair(R[0],R[1]);c[R[0]]--;c[R[1]]--;}
  left.push(Array(c[R[0]]).fill(R[0]));
 }
 while(left[0].length&&left[1].length)pair(left[0].pop(),left[1].pop());
 const rest=left.flat();for(let j=0;j<rest.length;j+=2)pair(rest[j],rest[j+1]);
 A(axis===k);A(rank(M(D,labels))===4*k-L);total++;
}
console.log(total+" exact profile regressions, "+exceptional+" use six-label exceptional block");
