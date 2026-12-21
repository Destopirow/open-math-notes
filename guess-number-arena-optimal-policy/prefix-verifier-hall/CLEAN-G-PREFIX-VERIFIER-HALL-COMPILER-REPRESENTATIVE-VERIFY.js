const assert=(x)=>{if(!x)throw Error('assert')};
const d='1', names='0123456789';
function gen(k,f,p=''){if(p.length===k){f(p);return;}for(const x of names)if(+x!==k&&!p.includes(x))gen(k,f,p+x);}
const out=[];
for(let r=2;r<=7;r++){const P=[];for(const k of [r,r+1])gen(k,t=>{if(t.length-Number(t.includes(d))===r)P.push(t);});
 const counts=[0,0,0,0],rep=[];
 for(const s of P){
 const short=s.length===r;
 const cheap=short?s.includes(String(r+1)):s.endsWith(d)&&s.includes(String(r));
 const cat=2*Number(!short)+Number(!cheap);
 counts[cat]++; if(!rep[cat])rep[cat]=s;
 }
 const M=rep.map((s,cat)=>{
 const short=s.length===r,cheap=cat%2===0;
 const q=cheap?s.slice(0,r):short?s+d:s;
 const c=q.length-1;
 const g=t=>{let a=0,b=0;for(let i=0;i<q.length;i++) if(t[i]===q[i]){if(i<c)a++;else b++;}return a+','+b;};
 assert(P.filter(t=>g(t)===g(s)).join('')===s);
 return [s,q,c,g(s)];
 });
 out.push({r,counts,reps:M});
}
console.log(JSON.stringify(out));