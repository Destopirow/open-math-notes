
function affineInfo(F){
let par=x=>{let p=0;while(x){x&=x-1;p^=1}return p},freq=[];
for(let k=1;k<128;k++)if(F.reduce((s,x)=>s+1-2*par(k&x),0)%3===0)freq.push(k);
let k=freq.length,N=128,E=Array.from({length:N},(_,x)=>freq.map(y=>par(x&y)?2:1)),B=[],info=[],piv=[];
for(let i=0;i<N;i++){let a=E[i].slice();for(let t=0;t<B.length;t++){let j=piv[t],u=a[j];if(u)for(let q=j;q<k;q++)a[q]=(a[q]-u*B[t][q]+6)%3}let j=a.findIndex(x=>x);if(j<0)continue;let c=a[j];for(let q=j;q<k;q++)a[q]=a[q]*c%3;B.push(a);piv.push(j);info.push(i);if(B.length===k)break}
if(info.length!==k)throw Error('rank');
let M=info.map((i,j)=>E[i].concat(Array.from({length:k},(_,h)=>h===j?1:0)));
for(let j=0;j<k;j++){let t=M.findIndex((a,i)=>i>=j&&a[j]);if(t<0)throw Error('inverse');[M[j],M[t]]=[M[t],M[j]];let c=M[j][j];for(let h=0;h<2*k;h++)M[j][h]=M[j][h]*c%3;for(let i=0;i<k;i++)if(i!==j){let a=M[i][j];if(a)for(let h=0;h<2*k;h++)M[i][h]=(M[i][h]-a*M[j][h]+6)%3}}
let inv=M.map(a=>a.slice(k)),baseCoef=inv.map(r=>r.reduce((s,x)=>s+x,0)%3),base=E.map(r=>(2+r.reduce((s,x,j)=>s+x*baseCoef[j],0))%3),gens=Array.from({length:k},(_,j)=>{let co=inv.map(r=>r[j]),a=E.map(r=>r.reduce((s,x,h)=>s+x*co[h],0)%3);if(info.some((x,i)=>a[x]!==+(i===j)))throw Error('generator');return a});
if(info.some(x=>base[x]))throw Error('base');
return {freq,info,base,gens}
}
function binaryP13(F,cap=Infinity){
let {freq,info,base,gens}=affineInfo(F),k=info.length,bound=Math.floor(13*k/128),nodes=0,solutions=[],hist={},stop=false;
function mask(a){let p=new Uint32Array(4),n=new Uint32Array(4);for(let i=0;i<128;i++){if(a[i]===1)p[i>>5]|=1<<(i&31);if(a[i]===2)n[i>>5]|=1<<(i&31)}return [p,n]}
let g=gens.map(mask),[P,N]=mask(base),choices=[];
function pop(x){x>>>=0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
function add(a,b,sgn){if(sgn<0){let z=a;a=b;b=z}for(let i=0;i<4;i++){let p=P[i],n=N[i],x=a[i],y=b[i];P[i]=(p&~(x|y))|(x&~(p|n))|(n&y);N[i]=(n&~(x|y))|(y&~(p|n))|(p&x)}}
function dfs(start,depth){nodes++;if(nodes>cap){stop=true;return}
if(!(N[0]|N[1]|N[2]|N[3])){let w=pop(P[0])+pop(P[1])+pop(P[2])+pop(P[3]);hist[w]=(hist[w]||0)+1;if(w===13){let S=[];for(let x=0;x<128;x++)if(P[x>>5]>>>(x&31)&1)S.push(x);solutions.push(S)}}
if(depth===bound)return;
for(let j=start;j<k;j++){add(g[j][0],g[j][1],1);choices.push(j);dfs(j+1,depth+1);choices.pop();add(g[j][0],g[j][1],-1);if(stop)return}
}
dfs(0,0);return {k,bound,info,nodes,complete:!stop,hist,solutions}
}
