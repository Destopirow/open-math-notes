let P=[0,1,2,4,8,16],p2=Array.from({length:32},(_,t)=>P.filter(x=>P.includes(x^t)).length),M=new Uint8Array(32),min=Array(11).fill(99),min0=Array(11).fill(99),hist={},types=0,nodes=0,rootMasks=new Set([0]);
min[0]=min0[0]=0;for(let p of P)M[p]=1;
function dfs(st,Q){
 nodes++;let j=Q.length,c=M.filter(Boolean).length,N=Array(32).fill(0);
 for(let x of Q)for(let y of Q)if(x<y)N[x^y]++;
 if(N.every((v,t)=>!t||v<=4-p2[t]/2)){
 let canon=Math.min(...Q.map(t=>Q.reduce((s,x)=>s+2**(x^t),0))),mask=Q.reduce((s,x)=>s+2**x,0);
 if(mask===canon){types++;hist[j+','+c]=(hist[j+','+c]||0)+1;min[j]=Math.min(min[j],c);
 for(let a=0;a<32;a++){
 if(Q.some(x=>P.includes(x^a)))continue;
 if(N.some((v,t)=>t&&p2[t]+4*M[t^a]+2*v>8))continue;
 min0[j]=Math.min(min0[j],c);rootMasks.add(Q.reduce((s,x)=>s+2**(x^a),0));
 }}}
 if(j===10)return;
 for(let x=st;x<32;x++){if(P.some(p=>M[p^x]>=2))continue;for(let p of P)M[p^x]++;dfs(x+1,Q.concat(x));for(let p of P)M[p^x]--}
}
dfs(1,[0]);
let A=Array(8).fill(0),quotientNodes=0,pass=0;
function visit(i,m,c){quotientNodes++;if(i===8){if(m)return;for(let t=0;t<8;t++){let s=0;for(let x=0;x<8;x++)s+=A[x]*A[x^t];if(s%3!==(t?1:2))return;}pass++;return;}
 for(let j=0;j<=Math.min(10,m);j++){let cost=(i===0?min0:min)[j];if(cost>c||c-cost<3*(m-j))continue;A[i]=j;visit(i+1,m-j,c-cost);}}
visit(0,21,74);
JSON.stringify({nodes,types,hist,rootMasks:rootMasks.size,min,min0,quotientNodes,pass})