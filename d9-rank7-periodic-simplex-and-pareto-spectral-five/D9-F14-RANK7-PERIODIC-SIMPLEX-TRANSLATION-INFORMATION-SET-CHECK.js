
function matRankAndInverse(freq,N){
let k=freq.length,par=x=>{let p=0;while(x){x&=x-1;p^=1}return p},E=Array.from({length:N},(_,x)=>freq.map(y=>par(x&y)?2:1));
let B=[],info=[],piv=[];
for(let i=0;i<N;i++){let a=E[i].slice();for(let t=0;t<B.length;t++){let j=piv[t],u=a[j];if(u)for(let q=j;q<k;q++)a[q]=(a[q]-u*B[t][q]+6)%3}let j=a.findIndex(x=>x);if(j<0)continue;let c=a[j];for(let q=j;q<k;q++)a[q]=a[q]*c%3;B.push(a);piv.push(j);info.push(i);if(B.length===k)break}
if(info.length!==k)throw Error('rank');
let M=info.map((i,j)=>E[i].concat(Array.from({length:k},(_,h)=>h===j?1:0)));
for(let j=0;j<k;j++){let t=M.findIndex((a,i)=>i>=j&&a[j]);if(t<0)throw Error('inverse');[M[j],M[t]]=[M[t],M[j]];let c=M[j][j];for(let h=0;h<2*k;h++)M[j][h]=M[j][h]*c%3;for(let i=0;i<k;i++)if(i!==j){let a=M[i][j];if(a)for(let h=0;h<2*k;h++)M[i][h]=(M[i][h]-a*M[j][h]+6)%3}}
let inv=M.map(a=>a.slice(k)),gens=Array.from({length:k},(_,j)=>{let coef=inv.map(r=>r[j]),val=E.map(r=>r.reduce((s,x,i)=>s+x*coef[i],0)%3);if(info.some((x,i)=>val[x]!==+(i===j)))throw Error('systematic');return {coef,val}});
return {info,gens,E}
}
function periodicTest(){
let N=64,freq=[0];for(let x=1;x<N;x++){let w=0;for(let y=x;y;y&=y-1)w++;if(w===2||w===5)freq.push(x)}
let k=freq.length,{info,gens,E}=matRankAndInverse(freq,N),v=new Uint8Array(N),a=new Uint8Array(k),nodes=0,solutions=0,best=new Map(),bound=Math.floor(k*13/N);
function dfs(start,depth){nodes++;if(a[0]===2){let w=v.reduce((s,x)=>s+!!x,0);if(w<=13){solutions++;let m=0;for(let j=1;j<k;j++)if(a[j])m|=1<<(j-1);let old=best.get(m);if(!old||w<old.w)best.set(m,{w,coef:Array.from(a),v:Array.from(v)})}}
if(depth===bound)return;for(let j=start;j<k;j++)for(let s=1;s<3;s++){let g=gens[j];for(let i=0;i<N;i++)v[i]=(v[i]+s*g.val[i])%3;for(let i=0;i<k;i++)a[i]=(a[i]+s*g.coef[i])%3;dfs(j+1,depth+1);for(let i=0;i<N;i++)v[i]=(v[i]+(3-s)*g.val[i])%3;for(let i=0;i<k;i++)a[i]=(a[i]+(3-s)*g.coef[i])%3}}
dfs(0,0);
let tests=[];for(let [mask,L]of best){let ids=[];for(let j=1;j<k;j++)if(!(mask>>(j-1)&1))ids.push(j);let val=new Uint8Array(N).fill(2),coef=new Uint8Array(k);coef[0]=2;let bestW=Infinity,bestC=null,count=0;
function rec(t){if(t===ids.length){count++;let w=val.reduce((s,x)=>s+!!x,0);if(w<bestW){bestW=w;bestC=Array.from(coef)}return}let j=ids[t];for(let s=1;s<=2;s++){coef[j]=s;for(let x=0;x<N;x++)val[x]=(val[x]+s*E[x][j])%3;rec(t+1);for(let x=0;x<N;x++)val[x]=(val[x]+(3-s)*E[x][j])%3}}
rec(0);tests.push({mask,L,bestW,bestC,count,sum:L.w+bestW})
}
return {freq,info,bound,nodes,solutions,patterns:best.size,tests}
}
