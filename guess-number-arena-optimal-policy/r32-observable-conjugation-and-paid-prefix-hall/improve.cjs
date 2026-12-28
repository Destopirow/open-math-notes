'use strict';function improve(e,g,opts={}){let history=[],C=e.C,E=e.E;function go(A,b,M,p,level,path){let s=g.base(A,b,M),v=s[0],t=s[1],old=E.score(A.map(i=>C[i]),b,M,p),held=old;if(p){let [k,q,ch]=p,m=new Map(ch.map(([x,u])=>[E.obs(k,q,x),u])),T=g.split(A,k,q),f=0,c=[];for(let [y,S]of T){let [z,r]=go(S,b-1-(M>>q.length&1),M|1<<q.length,m.get(y)||null,level+1,path.concat([[k,q,y]]));f+=z;if(r)c.push([C[S[0]],r])}if(f>=v){v=f;t=[k,q,c]}held=f}
let m=A.reduce((a,i)=>a+E.weight(C[i]),0),pre=v;if(A.length>=2&&b>=2&&v<(b-1)*m&&A.length<=(opts.limit??170)){let value=g.solve(A,b,M,A.length<=15?1:opts.depth??1);if(value[0]>v){v=value[0];t=value[1]}}
if(v>pre)history.push({n:A.length,sample:C[A[0]],b,M,old,held,best:v,first:t.slice(0,2),path});return [v,t]}
let out=go(g.all,8,768,e.plan,0,[]);return {n:e.C.length,signed:E.signed(C,8,768,out[1]),history,plan:out[1]}}
module.exports={improve};
