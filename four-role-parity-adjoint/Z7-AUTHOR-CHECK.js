let par=x=>x.toString(2).replace(/0/g,"").length%2,types=[[16,[0,1,2,4,8],[]],[8,[0,1,2,3,4],[]],[8,[0,1,2,3,4],[3]]],res=[];
for(let [N,S,neg] of types){
 let a=Array(N).fill(0);for(let x of S)a[x]=neg.includes(x)?-1:1;
 let F=Array.from({length:N},(_,t)=>a.reduce((s,v,x)=>s+v*(par(x&t)?-1:1),0)),J=Array.from({length:N},(_,x)=>F.reduce((s,v,t)=>s+(par(x&t)?-1:1)*15/v,0)/N);
 if(J.some(x=>!Number.isInteger(x)))throw J;
 let M=Array(N).fill(0),out={},nodes=0;
 function dfs(i,r,c){nodes++;
 if(M.every(x=>x%5===0&&Math.abs(x)<=10)){let n1=M.filter(x=>Math.abs(x)===5).length,n2=M.filter(x=>Math.abs(x)===10).length,key=n1+','+n2;if(!(key in out)||out[key]>c)out[key]=c;}
 if(!r)return;
 for(let x=i;x<N;x++)for(let v=1;v<=Math.min(3,r);v++)for(let s of [-1,1]){for(let t=0;t<N;t++)M[t]+=s*v*J[t^x];dfs(x+1,r-v,c+v);for(let t=0;t<N;t++)M[t]-=s*v*J[t^x];}
 }
 for(let v=1;v<=3;v++){for(let t=0;t<N;t++)M[t]=v*J[t];dfs(1,6-v,v)}out["0,0"]=0;
 let tab=Object.entries(out).filter(([k,v])=>v).map(([k,v])=>[...k.split(',').map(Number),v]),dp=new Map([["0,0",0]]);
 for(let b=0;b<6;b++){let nd=new Map(dp);for(let [k,c] of dp){let [a,d]=k.split(',').map(Number);for(let [x,y,v] of tab){if(c+v>6)continue;let j=(a+x)+','+(d+y);if(!nd.has(j)||nd.get(j)>c+v)nd.set(j,c+v)}}dp=nd;}
 let hits=[];
 for(let p=0;p<=3;p++)for(let q=0;q<=10;q++)for(let m=0;m<=3-p;m++){
 let k=(1+p+q+2*m)/3;if(!Number.isInteger(k)||k>3)continue;
 let a=10-2*p,b=20-2*q-m,c=dp.get(a+','+b);if(c!==undefined)hits.push({p,q,m,a,b,c,k});}
 res.push({N,S,neg,J,nodes,out,hits});
}
JSON.stringify(res)