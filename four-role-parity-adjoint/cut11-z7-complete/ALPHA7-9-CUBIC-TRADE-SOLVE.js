function solveType(C){
 const par=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996>>(x&15))&1};
 const N=1<<C.r,n=C.points.length,d0=(9-n)/2;
 let F=Array.from({length:N},(_,t)=>C.points.reduce((s,x,i)=>s+C.sign[i]*(par(t&x)?-1:1),0));
 let high=F.map((x,i)=>Math.abs(x)===5||Math.abs(x)===7?i:-1).filter(x=>x>=0),isTrade=high.length>0;
 if(isTrade){let h=high[0];F=F.map((_,t)=>F[t^h]);high=high.map(t=>t^h).filter(t=>t);}
 let h9=F.map((x,i)=>Math.abs(x)===9?i:-1).filter(x=>x>=0);if(h9.length>1)throw "rank";h9=h9[0];
 let J=Array.from({length:N},(_,x)=>F.reduce((s,v,t)=>s+(par(t&x)?-1:1)*(10*v-v*v*v)/3,0)/N);
 if(J.some(x=>!Number.isInteger(x)))throw "cubic kernel";
 let out={"0,0":0},trades=0,valid=0,div9=0,tradeType={};
 function rec(A,m,cb,a=[],i=0){if(!m)return cb(a);for(let j=i;j<A;j++)rec(A,m-1,cb,a.concat(j),j);}
 function save(n1,n2,c){valid++;let k=n1+','+n2;if(!(k in out)||out[k]>c)out[k]=c;}
 if(isTrade){
 let key=A=>high.map(t=>A.reduce((s,x)=>s+par(x&t),0)).join(",");
 for(let m=1;m<=3;m++){
 let table=new Map;rec(N,m,A=>{let k=key(A);if(!table.has(k))table.set(k,[]);table.get(k).push(A)});
 rec(N,m-1,R=>{let P=[0,...R],a=Array.from({length:N},(_,t)=>P.reduce((s,x)=>s+J[t^x],0));
 for(let Q of table.get(key(P))||[]){
 if(Q.some(x=>P.includes(x)))continue;trades++;
 let corr=0;if(h9!==undefined){let k=P.reduce((s,x)=>s+1-2*par(x&h9),0)-Q.reduce((s,x)=>s+1-2*par(x&h9),0);if(k%3){div9++;continue}corr=640*(k/3)*Math.sign(F[h9])/N;if(!Number.isInteger(corr))throw "correction";}
 let n1=0,n2=0,ok=true;
 for(let t=0;t<N;t++){let z=a[t]+(corr?(1-2*par(t&h9))*corr:0);for(let x of Q)z-=J[t^x];let v=Math.abs(z);if(v>2){ok=false;break}if(v===1)n1++;if(v===2)n2++;}
 if(ok)save(n1,n2,2*m);
 }});
 }
 }else{
 let a=Array(N).fill(0),s9=0;
 function dfs(i,r,c){trades++;let corr=0;
 if(h9!==undefined){if(s9%3)div9++;else corr=640*(s9/3)*Math.sign(F[h9])/N;}
 if(h9===undefined||s9%3===0){if(!Number.isInteger(corr))throw "correction";let n1=0,n2=0,ok=true;for(let t=0;t<N;t++){let v=Math.abs(a[t]+(corr?(1-2*par(t&h9))*corr:0));if(v>2){ok=false;break}if(v===1)n1++;if(v===2)n2++;}if(ok)save(n1,n2,c);}
 if(!r)return;
 for(let x=i;x<N;x++)for(let v=1;v<=Math.min(3,r);v++)for(let s of [-1,1]){for(let t=0;t<N;t++)a[t]+=s*v*J[t^x];if(h9!==undefined)s9+=s*v*(1-2*par(x&h9));dfs(x+1,r-v,c+v);if(h9!==undefined)s9-=s*v*(1-2*par(x&h9));for(let t=0;t<N;t++)a[t]-=s*v*J[t^x];}}
 for(let v=1;v<=3;v++){for(let t=0;t<N;t++)a[t]=v*J[t];s9=v;dfs(1,6-v,v);}
 }
 let tab=Object.entries(out).filter(([k,v])=>v).map(([k,v])=>[...k.split(',').map(Number),v]),dp=new Map([["0,0",0]]);
 for(let b=0;b<Math.min(6,1<<(7-C.r));b++){let nd=new Map(dp);for(let [k,c] of dp){let [a,d]=k.split(',').map(Number);for(let [x,y,v] of tab){if(c+v>6)continue;let j=(a+x)+','+(d+y);if(!nd.has(j)||nd.get(j)>c+v)nd.set(j,c+v)}}dp=nd;}
 let hits=[];
 for(let p=0;p<=3;p++)for(let q=0;q<=10;q++)for(let m=0;m<=3-p;m++){let k=(d0-1+p+q+2*m)/3;if(!Number.isInteger(k)||k<0||k>3)continue;let a=10-2*p,b=20-2*q-m,c=dp.get(a+','+b);if(c!==undefined)hits.push({p,q,m,a,b,c,k});}
 return {n,c:C.c,t:C.t,r:C.r,high:high.length+(isTrade?1:0),h9:h9===undefined?0:1,trades,div9,valid,out,hits};
}