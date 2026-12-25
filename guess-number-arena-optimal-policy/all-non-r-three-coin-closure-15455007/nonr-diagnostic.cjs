const G=require('./groups.json'),C=G.find(x=>x.idx===34169).C,wt=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length],D='0123456789';
const groups=new Map();for(let t of C){let a=0;for(let p=0;p<3;p++)a+=t[p]==='4109'[p];if(!groups.has(a))groups.set(a,[]);groups.get(a).push(t)}
function value(C,q,k){let B=new Map;for(let t of C){let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])i<k?a++:b++;let key=a*10+b,z=B.get(key)||[0,0];z[0]+=wt(t);z[1]=Math.max(z[1],wt(t));B.set(key,z)}return [...B.values()].reduce((s,[w,h])=>s+Math.max(0,2*h-w),0)}
let max=[0,0,0,0],actual=0,best='',literal=0;for(let i=0;i<100000;i++){let q='4109'+String(i).padStart(5,'0'),vs=[...groups].sort((a,b)=>a[0]-b[0]).map(([a,g])=>value(g,q,3));for(let p=0;p<4;p++)max[p]=Math.max(max[p],vs[p]);let v=vs.reduce((a,b)=>a+b,0);if(v>actual){actual=v;best=q;}literal++;}
let fullWitness=value(C,'010237590',2);if(max.reduce((s,v)=>s+v,0)!==23||actual!==13||fullWitness!==19)throw Error('diagnostic');
console.log(JSON.stringify({literal,groups:[...groups].sort((a,b)=>a[0]-b[0]).map(([a,g])=>[a,g.length]),max,relaxed:max.reduce((s,v)=>s+v,0),actual,best,fullWitness}));
