const H=[{"m":"L","w":"012","l":2},{"m":"R","w":"0123456","l":"1"},{"m":"R","w":"456454","l":"1,1"},{"m":"G","w":"00123456","c":4,"l":16},{"m":"L","w":"3345","l":2}];
console.log(JSON.stringify((()=>{function audit(H){
const F=[1,1,2,6,24,120,720,5040,40320,362880],pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
function lcs(w,q){let mask=Array(10).fill(0);for(let i=0;i<q.length;i++)mask[+q[i]]|=1<<i;let d=0;for(let a of w){let x=d|mask[+a],y=(d<<1)|1;d=x&~(x-y)}return pop(d)}
function R(w,q){let cnt=[];for(let n=2;n<=q.length;n++){let s=0;for(let i=0;i+n<=q.length;i++)s+=+w.includes(q.slice(i,i+n));cnt.push(s)}let z=[];for(let j=0;j<cnt.length;j++){let c=cnt[j]-2*(cnt[j+1]||0)+(cnt[j+2]||0);if(c<0)throw Error("R invariant");while(c--)z.push(j+1)}return z.join(",")}
function G(w,q,c){let x=0,y=0;for(let j=0;j<q.length;j++)if(w[j]===q[j]){if(j<c)x++;else y++}return 16*x+y}
const lab=(w,q)=>q.m==="L"?lcs(w,q.w):q.m==="G"?G(w,q.w,q.c):R(w,q.w);
let N=0,stages=H.map((_,i)=>({j:i+1,count:0,raw:0,support:0})),maps=H.map(()=>({})),coarsening={},schemes=H.map(()=>new Map()),totalSchemas=[];
let queryEdges=H.map((_,i)=>[...new Set(H.slice(0,i+1).filter(q=>q.m==="R").flatMap(q=>Array.from({length:q.w.length-1},(_,j)=>q.w.slice(j,j+2))))]);
for(let m=0;m<1024;m++){let A=Array.from({length:10},(_,i)=>i).filter(i=>m>>i&1),k=A.length;if(k>9||m>>k&1)continue;function visit(i){if(i<k){for(let j=i;j<k;j++){[A[i],A[j]]=[A[j],A[i]];visit(i+1);[A[i],A[j]]=[A[j],A[i]]}return}let w=A.join(""),wt=F[9-k];N++;let v0=lab(w,H[0]),v1=lab(w,H[1]);if(v0===H[0].l&&v1===H[1].l){let a=R(w,H[2].w),b=R(w,"455555");if((b==="1")!==["1,1","1,2"].includes(a))throw Error("coarsen");let rec=coarsening[a]??=[0,0];rec[0]++;rec[1]+=wt}for(let t=0;t<H.length;t++){if(lab(w,H[t])!==H[t].l)break;stages[t].count++;stages[t].raw+=wt;maps[t][m]=(maps[t][m]||0)+1;let z=queryEdges[t].map(q=>+w.includes(q)).join(""),ss=schemes[t].get(m)??new Set;ss.add(z);schemes[t].set(m,ss)}}visit(0)}
for(let i=0;i<H.length;i++){stages[i].support=Object.keys(maps[i]).length;totalSchemas[i]=[...schemes[i].values()].reduce((s,x)=>s+x.size,0)}
// Independent explicit alphabet 3 and one outside digit for R refinement; all 65 partial distinct words, repeated slots preserved
let local=0;function gen(w,rest){let a=R(w,"012010"),b=R(w,"011111");if((b==="1")!==["1,1","1,2"].includes(a))throw Error("local code");local++;for(let i=0;i<rest.length;i++)gen(w+rest[i],rest.slice(0,i)+rest.slice(i+1))}gen("","0123");
return {N,stages,maps,coarsening,totalSchemas,local}
}return audit(H);})()));
