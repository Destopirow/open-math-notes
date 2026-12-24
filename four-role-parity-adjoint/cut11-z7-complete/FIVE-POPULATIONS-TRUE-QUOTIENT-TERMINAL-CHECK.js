let par=x=>x.toString(2).replace(/0/g,"").length%2;
let cases=[
{n:5,r:3,a:[[0,5],[1,2],[2,2]],c:[[0,6],[4,2],[8,2]],M:[[4,2],[8,2]],k:[[0,2],[4,2],[8,2]],pair:null},
{n:7,r:5,a:[[0,7],[1,2]],c:[[0,8],[2,2]],M:[[0,4]],k:[[0,4]],pair:2},
{n:7,r:4,a:[[0,7],[1,2]],c:[[0,6],[2,2],[4,2]],M:[[0,2],[2,2]],k:[[0,2],[2,2]],pair:4},
{n:9,r:6,a:[[0,9]],c:[[0,6],[1,4]],M:[[0,2],[1,4]],k:[[0,2],[1,4]],pair:null}];
function terminal(C){
 let N=1<<(7-C.r),arr=A=>{let z=Array(N).fill(0);for(let [x,v] of A)z[x]+=v;return z},a=arr(C.a),c=arr(C.c),M=arr(C.M),F=A=>Array.from({length:N},(_,t)=>A.reduce((s,x,i)=>s+x*(par(i&t)?-1:1),0)),A=F(a),B=F(c),out={},good=[];
 for(let b=0;b<N;b++){let k=arr(C.k);if(C.pair!==null)k[b^C.pair]+=2;if(k.reduce((s,x)=>s+x,0)!==6)throw "mass";let K=F(k),spec=[],free=[],reason=null;
 for(let t=0;t<N;t++){let sign=par(t&b)?-1:1,den=2*(A[t]+sign),rhs=(t?0:512)+3*K[t]-(A[t]+4*sign)*B[t];if(!den){if(rhs){reason="zero";break}free.push(t);spec[t]=0}else{let v=rhs/den;if(!Number.isInteger(v)||v%2||Math.abs(v)>20){reason="integer";break}spec[t]=v}}
 if(reason){out[reason]=(out[reason]||0)+1;continue}
 // No such branch in actual results. Keep as explicit unknown rather than assume rejection.
 good.push({b,free,spec,M});
 }return {n:C.n,r:C.r,N,out,good};
}
let small=cases.map(terminal),rels=0,hist={},unknown=[];
for(let relation=1;relation<64;relation++){
 let p=0;while(!(relation>>p&1))p++;let v=Array(6),j=0;for(let i=0;i<6;i++)if(i!==p)v[i]=1<<j++;v[p]=0;for(let i=0;i<6;i++)if(i!==p&&relation>>i&1)v[p]^=v[i];
 let L=[0,...v.slice(3)];if(new Set(L).size!==4)continue;rels++;
 let U=L.map((x,i)=>[x,i<2?1:2]),C={n:3,r:2,a:[[0,3],...v.slice(0,3).map(x=>[x,2])],c:L.map((x,i)=>[x,i<2?3:2]),M:U,k:U,pair:null};
 let z=terminal(C);for(let [k,x] of Object.entries(z.out))hist[k]=(hist[k]||0)+x;for(let g of z.good)unknown.push({relation,v,g});
}
JSON.stringify({small,alpha3:{rels,hist,unknown}})