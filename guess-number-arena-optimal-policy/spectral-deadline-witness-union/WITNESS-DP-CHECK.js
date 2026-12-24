// Exact minimum cumulative down-witness cover for the fixed native path.
const w='0123',qs=['1032','13'],a=[9,8,0],k=4,N=9;
const pop=x=>x.toString(2).replace(/0/g,'').length,phi=s=>s*(2*k-s-1)/2+(N-k)*s;
function masks(q){let out=[],l=-1;for(let m=0;m<1<<k;m++){let p=0;for(let i=0;i<k;i++)if(m>>i&1){let j=q.indexOf(w[i],p);if(j<0){p=-1;break;}p=j+1;}if(p<0)continue;let s=pop(m);if(s>l){l=s;out=[];}if(s===l)out.push(m);}return out;}
let sets=qs.map(masks),mem=new Map([[0,[0,[]]]]),greedy=0,gcost=0;
for(let j=0;j<qs.length;j++){let next=new Map(),x=sets[j].slice().sort((a,b)=>pop(a&~greedy)-pop(b&~greedy)||a-b)[0];greedy|=x;gcost+=(a[j]-a[j+1])*phi(pop(greedy));for(let [m,[cost,path]]of mem)for(let c of sets[j]){let u=m|c,v=cost+(a[j]-a[j+1])*phi(pop(u));if(!next.has(u)||v<next.get(u)[0])next.set(u,[v,path.concat(c)]);}mem=next;}
let best=[...mem.values()].sort((a,b)=>a[0]-b[0])[0];if(best[0]!==135||gcost!==223)throw Error('bad');console.log(JSON.stringify({w,qs,a,sets,gcost,best}));