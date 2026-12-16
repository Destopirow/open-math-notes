// Run with Node.js. Exact, finite diagnostics for the analytic proof.
function scan(lengths,q,t) {
 const n=lengths.length,L=lengths.reduce((a,b)=>a+b,0);
 const parameters=[];
 for(let z=0;z<q**n;z++){
   const v=Array.from({length:n},(_,i)=>Math.floor(z/q**i)%q);
   if((2*v.reduce((a,b)=>a+b,0))%q===0)parameters.push(v);
 }
 // For each left-side pattern of absent/partial/full cycles compute rank by the
 // projection-cardinality formula, not by the endpoint inequality.
 const ranks=new Map;
 for(let z=0;z<3**n;z++){
   const type=Array.from({length:n},(_,i)=>Math.floor(z/3**i)%3);
   const distinct=toward=>new Set(parameters.map(v=>v.filter((_,i)=>toward(type[i])).join(','))).size;
   const k=distinct(x=>x>0)*distinct(x=>x<2)/parameters.length;
   if(!Number.isInteger(k))throw Error('noninteger');
   ranks.set(z,k);
 }
 let words=0,min=Infinity, minPeak=Infinity,witness=[];
 function go(pref,count,sum,peak) {
   if(pref.length===L) {
     words++;
     if(sum<min){min=sum;witness=pref.slice();}
     minPeak=Math.min(minPeak,peak);
     return;
   }
   for(let i=0;i<n;i++)if(count[i]<lengths[i]){
     ++count[i];pref.push(i);
     const x=count.reduce((z,a,j)=>z+3**j*(a===0?0:a===lengths[j]?2:1),0);
     const r=pref.length<L?ranks.get(x):1;
     go(pref,count,sum+Math.log2(r),Math.max(peak,r));
     pref.pop();--count[i];
   }
 }
 go([],Array(n).fill(0),0,0);
 const block=order=>{
   const W=order.flatMap(i=>Array(lengths[i]).fill(i)),c=Array(n).fill(0);
   let total=0,peak=0;
   for(const i of W.slice(0,-1)){
     c[i]++;
     const r=ranks.get(c.reduce((z,a,j)=>z+3**j*(a===0?0:a===lengths[j]?2:1),0));
     total+=Math.log2(r);peak=Math.max(peak,r);
   }
   return {total,peak};
 };
 return {words,min,minPeak,witness,best:block([1,0,2]),larger:block([0,2,1]),q,t};
}
const r=scan([3,5,7],4,2);
if(r.words!==360360||r.min!==28||r.minPeak!==8||r.best.total!==28||r.larger.total!==32||r.best.peak!==8||r.larger.peak!==8)throw Error('wrong diagnostic');
console.log(r);
