// Exact F5 matrix-rank and small Rado regressions for F5^2 ⋊ S3.
const A=x=>{if(!x)throw Error("assert")}, m=x=>((x%5)+5)%5;
const P=[[0,1,2],[1,2,0],[2,0,1],[1,0,2],[2,1,0],[0,2,1]],S=[[1,0],[0,1],[4,4]];
const R=P.map(a=>[S[a[0]],S[a[1]]]),pkey=a=>a.join(",");
const comp=P.map(x=>P.map(y=>P.findIndex(z=>pkey(z)===pkey(x.map(i=>y[i])))));
const enc=(g,x,y)=>25*g+5*x+y;
const dec=id=>[Math.floor(id/25),Math.floor((id%25)/5),id%5];
const times=(x,y)=>{const [a,b,c]=dec(x),[d,e,f]=dec(y),u=R[a];return enc(comp[a][d],m(b+u[0][0]*e+u[0][1]*f),m(c+u[1][0]*e+u[1][1]*f))};
const inv=Array.from({length:150},(_,i)=>{for(let j=0;j<150;j++)if(!times(i,j)&&!times(j,i))return j;throw Error("inverse")});
function group(L){const G=L.map(g=>times(g,inv[L[0]])),A=[0],H=new Set(A);for(let i=0;i<A.length;i++)for(const g of G){const v=times(A[i],g);if(!H.has(v)){A.push(v);H.add(v)}}return A}
function rank(M){if(!M.length)return 0;M=M.map(r=>r.map(m));let k=0;for(let j=0;j<M[0].length;j++){
 let p=k;while(p<M.length&&!M[p][j])p++;if(p===M.length)continue;[M[k],M[p]]=[M[p],M[k]];let z=1;while(m(z*M[k][j])!==1)z++;
 for(let i=k+1;i<M.length;i++){const t=m(z*M[i][j]);if(t)for(let h=j;h<M[i].length;h++)M[i][h]=m(M[i][h]-t*M[k][h]);}k++;}return k}
const block=g=>{const [a,b,c]=dec(g);return [[1,0,...R[a][0],b],[0,1,...R[a][1],c]]};
function verify(S,T){
 const H=group(S),J=group(T), image=new Set(J.map(x=>dec(x)[0])),U=J.filter(x=>dec(x)[0]===0);
 const codim=rank([...image].flatMap(i=>[[R[i][0][0]-1,R[i][0][1]],[R[i][1][0],R[i][1][1]-1]]));
 const rT=rank(T.flatMap(x=>block(times(x,inv[S[0]]))));
 A(rT===2+codim+Number(U.length>1));
 if(rT===rank(S.flatMap(x=>block(times(x,inv[S[0]]))))&&image.size===6)A(J.length===H.length);
}
const basis=[0,enc(1,0,0),enc(3,0,0),enc(0,1,0)];
A(group(basis).length===150);
let seed=118; const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>7)%n};
for(let j=0;j<1000;j++){
 const L=[...basis,...Array.from({length:4},()=>rand(150))],T=L.filter(()=>rand(2));
 verify(L,T.length?T:[L[0]]);
}
function sr(L,mask){return rank(L.flatMap((g,i)=>mask>>i&1?block(g):[]))}
function rado(L,T){let z=1000;let u=0;for(let j=0;j<L.length;j++)if(T>>j&1)u++;for(let B=T;;B=(B-1)&T){let t=0;for(let j=0;j<L.length;j++)if(B>>j&1)t++;z=Math.min(z,u-t+sr(L,B));if(!B)break}return z}
A(sr(basis,15)===5&&rado(basis,15)===4);
A(rado([...basis,...basis],255)===5);
console.log("1000 exact nonabelian geometric-rank checks; four labels give raw rank 5 but Rado rank 4; repeated basis permits Rado rank 5.");
