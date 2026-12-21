
const A=['0','1','2','7'],T=[];for(let S of ['012','017','127'])for(let a of S)for(let b of S)for(let c of S)if(new Set([a,b,c]).size===3)T.push(a+b+c);
function good(t,q){let i=0;for(let x of q)if(x===t[i])i++;return i===t.length;}
let P=[''],N=[];
for(let w=1;w<=9;w++){P=P.flatMap(p=>A.map(a=>p+a));let K=P.filter(q=>T.every(t=>good(t,q)));N.push([w,K.length,K[0]??null]);}
if(N.some(([w,n])=>n!==(w===9?78:0)))throw Error('short physical superword');console.log(JSON.stringify({orders:T,N}));
