'use strict';
const F=[1,1,2,6,24,120,720,5040,40320,362880];const S=[];for(let m=0;m<1024;m++){let k=m.toString(2).replaceAll('0','').length;if(k<10&&!(m>>k&1))S.push([m,k,F[k]*F[9-k]]);}
function g3(t,q,c){let v=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])v+=i<c?10:1;return v;}
const pop10=Array.from({length:1024},(_,m)=>m.toString(2).replaceAll('0','').length);
const digits=Array.from({length:1024},(_,m)=>[...Array(10).keys()].filter(i=>m>>i&1));
const extCache=new Map;
function ext(m,g){
 if(!g.length)return F[pop10[m]];
 let E=[];for(let xy of g){let [a,b]=xy;if((m>>a&1)&&(m>>b&1))E.push(xy);}if(!E.length)return F[pop10[m]];
 let key=m+':'+E.join(','),v=extCache.get(key);if(v!==undefined)return v;
 let pre=Array(10).fill(0),succ=Array(11).fill(-1),pred=Array(10).fill(-1),forb=Array(11).fill(0);
 for(let [a,b,t]of E){if(!t)pre[b]|=1<<a;else if(t==='N')forb[a]|=1<<b;else{if(succ[a]>=0&&succ[a]!==b||pred[b]>=0&&pred[b]!==a){extCache.set(key,0);return 0;}succ[a]=b;pred[b]=a;}}
 let me=new Map();function f(x,last){if(!x)return +(succ[last]<0);let u=11*x+last;if(me.has(u))return me.get(u);let z=0;for(let a of digits[x])if(!(pre[a]&x)&&(pred[a]<0||pred[a]===last)&&(succ[last]<0||succ[last]===a)&&!(forb[last]>>a&1))z+=f(x^(1<<a),a);me.set(u,z);return z;}v=f(m,10);extCache.set(key,v);return v;
}
function holds(t,a,b,w){let x=t.indexOf(String(a)),y=t.indexOf(String(b));return w==='A'?x>=0&&y===x+1:w==='N'?x<0||y!==x+1:x<0||y<0||x<y;}

const Y=[];const Yseen=new Set;
function addY(q){q=[...q].sort().join('');if(Yseen.has(q))return;Yseen.add(q);Y.push({m:'Y',q,h:Array.from({length:1024},(_,m)=>[...q].reduce((r,d)=>r+(m>>d&1),0))});}
for(let i=0;i<10;i++){addY(String(i));let a=String(i),b=String((i+1)%10),c=String((i+2)%10),d=String((i+3)%10),e=String((i+4)%10);
addY(a+b.repeat(2)+c.repeat(4));addY(a+b+c+d);addY(a+b+c+d+e);addY(a+b+c.repeat(2)+d.repeat(3));}
for(let q of ['012345678','0123456','0112222','35566664','788999944','3456789','036914725','2581367'])addY(q);
const pairs=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)pairs.push({m:'L',q:''+i+j,i,j});
const arcs=[];for(let a=0;a<10;a++)for(let b=0;b<10;b++)if(a!==b)arcs.push({m:'R',q:''+a+b,i:a,j:b});

function split(D,g,Q){
 let Z=[];
 function push(r,m,k,n,gg){if(n===0)return;const a=Z[r]??={D:[],g:gg};a.D.push([m,k,n]);}
 if(Q.m==='Y')for(let [m,k,n]of D)push(Q.h[m],m,k,n,g);
 else if(Q.m==='R'){
 let {i,j}=Q,g0=[...g,[i,j,'N']],g1=[...g,[i,j,'A']];
 for(let [m,k,n]of D){if((m>>i&1)&&(m>>j&1)){let u=ext(m,g1);push(1,m,k,u,g1);push(0,m,k,n-u,g0);}else push(0,m,k,n,g0);}
 }else{
 let {i,j}=Q,g1=[...g,[j,i]],g2=[...g,[i,j]];
 for(let [m,k,n]of D){let a=m>>i&1,b=m>>j&1;
 if(a&&b){let u=ext(m,g2);push(2,m,k,u,g2);push(1,m,k,n-u,g1);}
 else if(a||b)push(1,m,k,n,g1);else push(0,m,k,n,g);}
 }return Z;
}

function y(t,q){return [...q].reduce((r,d)=>r+ +t.includes(d),0)}
function l(t,q){let row=Array(t.length+1).fill(0);for(let d of q){let p=0;for(let j=1;j<=t.length;j++){let v=row[j];row[j]=t[j-1]===d?p+1:Math.max(row[j-1],row[j]);p=v;}}return row[t.length];}

function polyG(m,g,q,c){
 let E=g.filter(([a,b])=>(m>>a&1)&&(m>>b&1)),pre=Array(10).fill(0),succ=Array(11).fill(-1),pred=Array(10).fill(-1),forb=Array(11).fill(0);
 for(const [a,b,t]of E){if(!t)pre[b]|=1<<a;else if(t==='N')forb[a]|=1<<b;else{if(succ[a]>=0&&succ[a]!==b||pred[b]>=0&&pred[b]!==a)return [new Map(),0];succ[a]=b;pred[b]=a;}}
 let seen=new Map(),k=pop10[m];function f(x,last){if(!x)return succ[last]<0?new Map([[0,1]]):new Map();let key=x*11+last;if(seen.has(key))return seen.get(key);let j=k-pop10[x],result=new Map();
 for(let a of digits[x])if(!(pre[a]&x)&&(pred[a]<0||pred[a]===last)&&(succ[last]<0||succ[last]===a)&&!(forb[last]>>a&1)){let mark=String(a)===q[j]?(j<c?10:1):0;for(let [z,n]of f(x^(1<<a),a))result.set(z+mark,(result.get(z+mark)||0)+n);}
 seen.set(key,result);return result;}
 return [f(m,10),seen.size];
}
const root0=S.map(([m,k,w])=>[m,k,F[k]]);
const planCases=[
[['Y','012345678',3],['L','21',1],['L','32',1],['R','04',0]],
[['Y','012345678',4],['L','45',1],['R','12',1],['R','24',0]],
];
const next='019887',cut=3;
let actual=planCases.map(()=>new Map()),seen0=0;
function direct(t,m){let k=t.length;if(!(m>>k&1)){seen0++;for(let i=0;i<planCases.length;i++)if(planCases[i].every(([m,q,a])=>(m==='Y'?y(t,q):m==='L'?l(t,q):+t.includes(q))===a)){const z=m+':'+g3(t,next,cut);actual[i].set(z,(actual[i].get(z)||0)+1);}}if(k<9)for(let a=0;a<10;a++)if(!(m>>a&1))direct(t+a,m|1<<a);}
direct('',0);if(seen0!==986410)throw Error('prior');
const results=[];
for(let i=0;i<planCases.length;i++){
 let X={D:root0,g:[]};for(let [m,q,r]of planCases[i])X=split(X.D,X.g,m==='Y'?Y.find(a=>a.q===q):{m,q,i:+q[0],j:+q[1]})[r];
 let target=new Map(),s=0,n=0,by={},hist={},mixed=0;
 for(let [m,k,N]of X.D){let [P,mem]=polyG(m,X.g,next,cut);if([...P.values()].reduce((s,z)=>s+z,0)!==N)throw Error('G coefficient sum');
  s+=mem;n+=N;by[k]=(by[k]||0)+N*F[9-k];for(let [r,u]of P){target.set(m+':'+r,u);hist[r]=(hist[r]||0)+u*F[9-k];}}
 if(target.size!==actual[i].size||[...target].some(([z,v])=>actual[i].get(z)!==v))throw Error('independent histogram');
 results.push({i,targets:n,supports:X.D.length,guards:X.g,states:s,by,hist,cells:target.size});
}
let h=planCases[0].slice(1,3);
if(l('31','21')!==1||l('31','32')!==1||l('13','21')!==1||l('13','32')!==1)throw Error('guard closure witness');
console.log(JSON.stringify({seen0,results}));
