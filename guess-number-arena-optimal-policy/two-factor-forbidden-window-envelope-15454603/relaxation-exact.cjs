let g=require('./groups.json').find(r=>r.sec==='raw'&&r.id===119702), C=g.C;
const weights=[362880,40320,5040,720,120,24,6,2,1,1],w=C.map(t=>weights[t.length]),W=w.reduce((a,b)=>a+b,0);
function label(t,q){let a=[];for(let l=9;l>=2;l--){let n=0;for(let i=0;i+l<=9;i++)if(t.includes(q.slice(i,i+l)))n++;a.push(n)}return a.join(',')}
const sets=C.map(()=>new Set), labels=new Map;for(let i=0;i<10000;i++){let q='21739'+String(i).padStart(4,'0');for(let j=0;j<C.length;j++){let a=label(C[j],q);if(!labels.has(a))labels.set(a,labels.size);sets[j].add(labels.get(a));}}
let L=labels.size;if(L!==13)throw Error(L);let a=sets.map(s=>[...s].reduce((z,i)=>z|1<<i,0)),U=(1<<L)-1,pop=x=>{let s=0;while(x){s++;x&=x-1}return s};
function matching(P,bonus){let sub=[];for(let x=P;;x=(x-1)&P){sub.push(x);if(!x)break}const d=new Int16Array(1<<L);d.fill(-1);d[0]=0;for(let i=0;i<C.length;i++){let v=w[i]*(1+(bonus&&!(a[i]&~P)));for(let x of sub){if(d[x]<0)continue;for(let bits=a[i]&P&~x;bits;bits&=bits-1){let y=x|(bits&-bits);d[y]=Math.max(d[y],d[x]+v)}}}return d}
let D=matching(U,false),M=Math.max(...D),M1=0;for(let p=0;p<U;p++)M1=Math.max(M1,D[p]);let simple=Math.max(0,2*M-W,M1),best=0;
for(let P=1;P<=U;P++){let F=0;for(let i=0;i<C.length;i++)if(!(a[i]&~P))F+=w[i];let v=matching(P,true)[P];if(v>=0)best=Math.max(best,v-F);}
if(simple!==16||best!==14)throw Error(JSON.stringify({simple,best}));console.log(JSON.stringify({labels:L,matchUpper:simple,independentOptimum:best,weights:w,masks:a},null,2));
