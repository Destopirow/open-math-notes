function test(){
 const N=8,arr=Array.from({length:1<<N},(_,m)=>Array.from({length:N},(_,i)=>i).filter(i=>m>>i&1));
 function conv(A,B){let o=Array(N).fill(0);for(let x of A)for(let y of B)o[x^y]++;return o}
 let cover=0,equality=0,slack={},sharp=[],cases=[];
 for(let A of arr)if(A.length>=3&&A.length%2)for(let B of arr){let M=conv(A,B);if(M.some(x=>!x))continue;cover++;let E=M.map((x,i)=>x%2===0?i:-1).filter(i=>i>=0),a=A.length,b=B.length,e=(a-1)*b-N,D=a*b-N-E.length,DE=E.reduce((s,x)=>s+M[x]-2,0),s=(a-1)*e-(a-2)*D-DE;if(e<0||D<0||D%2||s<0)throw "failed";slack[s]=(slack[s]||0)+1;if(e===0){equality++;if(M.some((v,i)=>v!==1+(E.includes(i)?1:0)))throw "M";let ae=conv(A,E);if(ae.some((v,i)=>v!==1+(B.includes(i)?1:0)))throw "A*E";if(conv(B,B).join()!=conv(E,E).join())throw "square";if(!sharp.some(x=>x.a===a&&x.b===b))sharp.push({a,b,A,B,E})}}
 let splits=[];for(let n=1;n<=11;n++)for(let z=-n+2;z<=n-2;z+=2)if(3*n*(41-n)+z*(z+3)>=1024&&((-z*(z+3)+256)%3===0))splits.push({n,z,K:(3*n*(41-n)+z*(z+3)-1024)/6});
 let eq=[];for(let [a,b] of [[33,8],[9,32]]){let r=[];for(let x=-a;x<=a;x+=2)for(let y=-b;y<=b;y+=2)if(x*y===-(256-3*b))r.push({x,y,signs:[(41+x+y)/2,(41-x-y)/2]});eq.push({a,b,r})}return{cover,equality,sharp,slack,splits,eq}
}
console.log(JSON.stringify(test()))