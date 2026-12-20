let S=Array.from({length:16},(_,a)=>Array.from({length:16},(_,b)=>{let x=a&b,k=0;for(;x;x&=x-1)k^=1;return 1-2*k})),B=[[0],...Array.from({length:15},(_,j)=>[0,j+1])];for(let i=1;i<16;i++)for(let j=i+1;j<16;j++)if((i^j)>j)B.push([0,i,j,i^j]);let P=Array(16).fill(0);for(let x of [0,1,2,4,8])P[x]=1;let count=0,s=0,st={};let o=[];function run(){count++;let pf=S.map(row=>row.reduce((x,v,i)=>x+v*P[i],0));if(pf.slice(1).some(x=>Math.abs(x)>6))return;for(let b of B){if(b.slice(1).some(i=>Math.abs(pf[i])!==2&&Math.abs(pf[i])!==6))continue;let ex=b.slice(1).filter(i=>Math.abs(pf[i])===6);if(ex.length>1)continue;let tau=i=>-Math.sign(pf[i]),aff=[];for(let a=0;a<16;a++)if(b.slice(1).every(i=>tau(i)===S[i][a]))aff.push(a);if(!aff.length)continue;let E=S.map(row=>(19+row.slice(1).reduce((x,v,i)=>x+v*(ex[0]===i+1?-13:pf[i+1]%3===0?-5:3),0))/16);if(E.some(x=>x<0||!Number.isInteger(x)))continue;let Q=Array(16).fill(0),d=0,ok=true;for(let y=0;y<16;y++){let h=aff.includes(y)?b.length:0;if(ex.length)h-=tau(ex[0])*S[ex[0]][y];let r=((h-P[y])%3+3)%3;if(!aff.includes(y)&&r){ok=false;break;}d+=r;Q[y]=r;}if(!ok||d>12||(12-d)%3)continue;
function fill(i,left){if(!left){let z=S.map(row=>row.reduce((x,v,i)=>x+v*Q[i],0));if(z.slice(1).some((q,j)=>{let a=j+1,p=pf[a],p0=Math.abs(p),u=p===0?q:Math.sign(p)*q;return b.includes(a)?q!==12*tau(a):p0===0?Math.abs(q)!==6:p0===2?u!==4:p0===4?u!==2:q!==0;}))return;s++;let key=[P.map((p,i)=>''+p+Q[i]).sort().join(','),E.slice().sort((a,b)=>a-b).join(',')].join('|');st[key]=(st[key]??0)+1;o.push({P:[...P],Q:[...Q],E,b,ex});return;}for(let j=i;j<aff.length;j++){Q[aff[j]]+=3;fill(j,left-1);Q[aff[j]]-=3;}}fill(0,(12-d)/3);}
}function rec(n,i){if(!n){run();return;}for(let j=i;j<16;j++){P[j]++;rec(n-1,j);P[j]--;}}rec(5,0);console.log({count,s,st});if(count!==15504||s!==720)throw Error('projection replay');
const TYPE=[[0,0,7],[2,-10,5],[2,2,5],[4,-12,9],[4,-4,9],[6,-6,11],[8,-12,15],[10,-2,5]];
const checked=new Set;
for(const f of o){
  const key=f.P.map((v,i)=>[v,f.Q[i]].join(':')).sort().join(',')+'|'+f.E.slice().sort((a,b)=>a-b).join(',');
  if(checked.has(key))continue;checked.add(key);
  function partial(A){let D=new Set([0]);for(const a of A){const G=new Set;for(const x of D)for(let y=-a;y<=a;y+=2)G.add(x+y*y);D=G;}return D;}
  const QP=new Set;
  // Factor the many slots with no mixed term before enumerating.
  const mixed=f.P.map((p,i)=>p&&f.Q[i]?i:-1).filter(i=>i>=0);
  if(mixed.length!==1)throw Error('expected single mixed slot');
  let i=mixed[0],PP=partial(f.P.map((v,j)=>j===i?0:v)),QQ=partial(f.Q.map((v,j)=>j===i?0:v)),EE=partial(f.E);
  for(let p=-f.P[i];p<=f.P[i];p+=2)for(let q=-f.Q[i];q<=f.Q[i];q+=2)for(const a of PP)for(const b of QQ)QP.add([16*(a+p*p),16*(b+q*q),16*p*q].join(','));
  let passes=0;
  function hist(j,left,a,b,c,d){
    if(j===8){if(!left&&QP.has([a,b,c].join(','))&&EE.has(d/16))passes++;return;}
    const [p,q,v]=TYPE[j];
    for(let k=0;k<=left;k++){if(p===10&&k>1)continue;hist(j+1,left-k,a+k*p*p,b+k*q*q,c+k*p*q,d+k*v*v);}
  }
  hist(0,16,0,0,0,0); console.log({key,passes});if(passes)throw Error('unexpected moment survivor');
}
if(checked.size!==3)throw Error('unexpected mass templates');