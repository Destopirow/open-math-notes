function solve(){
let memo=new Map;
function rec(n,b,P){let key=[n,b,P].join(),v=memo.get(key);if(v!==undefined)return v;let hi=Math.max(0,b+1-n),parts=[];
function go(a,left,max){if(!left){if(a.length>1)parts.push(a);return;}for(let i=1;i<=Math.min(left,max);i++)go([...a,i],left-i,i);}go([],n,n);
for(let a of parts){let min=a.reduce((s,v,i)=>s+i*v,0);if(a.length===2&&a[1]===1)min=1;for(let w=min;w<=9;w++){let p=1<<w,f=1+Number(!!(P&p));if(f<=b)hi=Math.max(hi,a.reduce((s,x)=>s+rec(x,b-f,P|p),0));}}
memo.set(key,hi);return hi;}
return [5,6,7,8,9].map(n=>[n,rec(n,8,(1<<(10-n))|(1<<(n===5?6:n))),7*n]);}
console.log(JSON.stringify(solve()));