
'use strict';
const qfun=(t,q,c)=>{let l=0,r=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])i<c?l++:r++;return 10*l+r;};
const D=[...Array(10).keys()],Z=[],rep={};
function tgen(k,p,m){if(p.length===k){if(k-(m>>1&1)===3)Z.push({p,m,k});return;}for(let i of D)if(i!==k&&!(m>>i&1))tgen(k,p+i,m|1<<i);}
tgen(3,'',0);tgen(4,'',0);
const Phi=t=>[Number(t.k===4),Number(t.p.includes('2'))].join('/');
for(let t of Z){
  let x=qfun(t.p,'1122',2),y=qfun(t.p,'22111',2);
  if([Math.floor(x/10)+y%10,x%10+Math.floor(y/10)].join('/')!==Phi(t))throw Error('fixed complement');
  let v=qfun(t.p,'111',2),z=v?qfun(t.p,'2222',2):qfun(t.p,'2221',3);
  if((v?[1,Number(z>0)]:[z%10,Math.floor(z/10)]).join('/')!==Phi(t))throw Error('adaptive');
  let k=[t.k,x,y,v,z,Phi(t)].join('/');
  rep[k]=(rep[k]??0)+1;
}
const raw=Object.entries(rep).filter(([a])=>a.split('/')[1]==='0').reduce((n,[x,v])=>n+v*(x[0]==='3'?720:120),0);
if(Z.length!==1680||raw!==282240)throw Error('true root');
console.log(JSON.stringify({n:Z.length,zeroRaw:raw,rep}));
