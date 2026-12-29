'use strict';const F=require('fs'),E=require('../inputs/native.cjs'),S=require('../inputs/names.json'),P=require('../inputs/r49-policy.json'),R=require('../inputs/r49-mixed.json'),wt=S.map(t=>E.weight(t)),id=new Map(S.map((t,i)=>[t,i])),acts=[],idx=new Map,nodes=[[-1,new Map]];function act(k,q){let ky=k+':'+q;if(idx.has(ky))return idx.get(ky);let j=acts.length;acts.push({k,q,seen:new Map});idx.set(ky,j);return j;}
function rf(j,i){let a=acts[j],x=a.seen.get(i);if(x!==undefined)return x;x=E.obs(a.k,a.q,S[i]);a.seen.set(i,x);return x;}
function dis(p){if(!p)return 0;let j=act(p[0],p[1]),U=new Map;for(let[t,v]of p[2])U.set(rf(j,id.get(t)),dis(v));let i=nodes.length;nodes.push([j,U]);return i;}
const sw=s=>s.replace(/[12]/g,x=>x==='1'?'2':'1'),cj=p=>p&&[p[0],sw(p[1]),p[2].map(([t,u])=>[sw(t),cj(u)])];let refs=[P,cj(P),R,cj(R)].map(dis),memo=new Map,ncall=0,hit=0;
function parts(C,j){let X=new Map;for(let i of C){let r=rf(j,i),v=X.get(r);if(!v)X.set(r,v=[]);v.push(i);}return X;}
function hold(C,b){let w=0,h=0;for(let i of C)w+=wt[i],h=Math.max(h,wt[i]);return Math.max(0,(b+1)*h-w);}
function solve(C,b,M,path,forced=-1){let base=hold(C,b);if(b<=0||C.length<=1)return [base,null];let key=C.join(',')+'/'+b+'/'+M;let mk=forced<0,known=mk?memo.get(key):null;if(known){hit++;return known}
 let A=new Set;for(let n of refs){let g=C;while(n){let [j,tab]=nodes[n],part=parts(g,j),top=null,bin=null;for(let [r,T]of part)if(!top||T.length>top.length)top=T,bin=r;
 if(part.size>1||g.length!==C.length){let o=rf(j,C[0]);if(C.some(i=>rf(j,i)!==o))A.add(j);}
 if(top.length<2||top.length*100<Number(process.argv[2])*C.length)break;n=tab.get(bin)||0;g=top;}}
 let best=[base,null];ncall++;for(let j of A){if(forced>=0&&j!==forced)continue;let a=acts[j],f=1+(M>>a.q.length&1);if(f>b)continue;let v=0,ch=[];for(let T of parts(C,j).values()){let [s,p]=solve(T,b-f,M|1<<a.q.length,[]);v+=s;if(p)ch.push([S[T[0]],p]);}
 if(v>best[0])best=[v,[a.k,a.q,ch]];}
 if(mk)memo.set(key,best);return best;}
for(let n of refs){let a=nodes[n][0], [v,p]=solve(S.map((t,i)=>i),8,768,refs,a);console.log(acts[a].q,v,E.signed(S,8,768,p),memo.size,ncall,hit);F.writeFileSync('work/maj'+process.argv[2]+'-'+acts[a].q+'.json',JSON.stringify(p)+'\n');}
