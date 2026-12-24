// Injective-word subsequence zeta moment bank, exact local projection inversion.
const F=[1,1,2,6,24,120,720,5040,40320,362880],M=14641;
let N=Array.from({length:4},()=>Array.from({length:10},()=>new Int32Array(M))),root=Array.from({length:4},()=>({n:0,raw:0}));
function L(w,q){let a=Array(q.length+1).fill(0);for(let x of w){let p=0;for(let j=1;j<=q.length;j++){let v=a[j];a[j]=x===q[j-1]?p+1:Math.max(a[j-1],v);p=v;}}return a.at(-1);}
const code=s=>[...s].reduce((x,y)=>x*11+Number(y)+1,0);
let count=0,testsQ=['0123','0456','6789','0239','1237','045','89','0'],direct=testsQ.map(q=>({q,a:Array.from({length:4},()=>Array.from({length:10},()=>new Map()))}));
for(let k=0;k<=9;k++){function gen(w,m){if(w.length===k){count++;let r=L(w,'012'),a=N[r][k],d=root[r];d.n++;d.raw+=F[9-k];a[0]++;
 function sub(i,z,j){if(j===4)return;for(let x=i;x<k;x++){let y=z*11+Number(w[x])+1;a[y]++;sub(x+1,y,j+1);}}sub(0,0,0);
 for(let d of direct){let z=code([...w].filter(x=>d.q.includes(x)).join('')),a=d.a[r][k];a.set(z,(a.get(z)||0)+1);}return;}for(let x=0;x<10;x++)if(x!==k&&!(m>>x&1))gen(w+x,m|1<<x);}gen('',0);}
function words(Q){let a=[];function g(w,m){a.push(w);for(let i=0;i<Q.length;i++)if(!(m>>i&1))g(w+Q[i],m|1<<i);}g('',0);return a;}
function invert(Q){let W=words(Q),index=new Map(W.map((w,i)=>[code(w),i])),A=Array.from({length:4},()=>Array.from({length:10},()=>new Int32Array(W.length)));
 for(let i=0;i<W.length;i++){let w=W[i],z=code(w);for(let mask=0;mask<1<<w.length;mask++){let v=[...w].filter((_,j)=>mask>>j&1).join(''),j=index.get(code(v)),sgn=(w.length-v.length)%2?-1:1;for(let r=0;r<4;r++)for(let k=0;k<=9;k++)A[r][k][j]+=sgn*N[r][k][z];}}
 for(let r=0;r<4;r++){let n=0,raw=0;for(let k=0;k<=9;k++)for(let x of A[r][k]){if(x<0)throw Error('negative');n+=x;raw+=x*F[9-k];}if(n!==root[r].n||raw!==root[r].raw)throw Error('mass');}
 return{W,A};}
for(let t of direct){let {W,A}=invert(t.q);for(let r=0;r<4;r++)for(let k=0;k<=9;k++)for(let i=0;i<W.length;i++)if(A[r][k][i]!== (t.a[r][k].get(code(W[i]))||0))throw Error('literal projection');}
let rows=[],allBest=[];
for(let m=1;m<=4;m++){let best=Array.from({length:4},()=>({gift:-1,post:-1})),masks=0;for(let Qm=1;Qm<1024;Qm++){let Q=[...'0123456789'].filter(x=>Qm>>x&1).join('');if(Q.length!==m)continue;masks++;let {W,A}=invert(Q);for(let r=0;r<4;r++){let gift=0,post=0,positive=0;for(let i=0;i<W.length;i++){let mass=0,top=0;for(let k=0;k<=9;k++){let c=A[r][k][i];mass+=c*F[9-k];if(c)top=Math.max(top,F[9-k]);}gift+=Math.max(0,10*top-mass);post+=Math.max(0,9*top-mass);if(10*top>mass)positive++;}
 if(gift>best[r].gift){best[r].gift=gift;best[r].Q=Q;best[r].positive=positive;}if(post>best[r].post){best[r].post=post;best[r].Qpost=Q;}
 allBest.push({m,Q,r,gift,post});}}
 rows.push({m,masks,best,total:best.reduce((s,x)=>s+x.gift,0)});}
let sat=[];for(let r=0;r<4;r++){let best={v:-Infinity},positive=0,keys=0;for(let z=1;z<M;z++){let mass=0,top=0,n=0;for(let k=0;k<=9;k++){let c=N[r][k][z];n+=c;mass+=c*F[9-k];if(c)top=Math.max(top,F[9-k]);}if(!n)continue;keys++;let v=9*top-mass;if(v>0)positive++;if(v>best.v)best={z,v,mass,top,n};}let q='',z=best.z;while(z){q=String(z%11-1)+q;z=Math.floor(z/11);}sat.push({r,keys,positive,best:{...best,q}});}
console.log(JSON.stringify({count,root,rows,sat,checked:testsQ,allBest}));