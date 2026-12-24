
const fact=Array.from({length:10},(_,i)=>i?0:1);for(let i=1;i<10;i++)fact[i]=fact[i-1]*i;
const pop=new Uint8Array(1024);for(let i=1;i<1024;i++)pop[i]=pop[i>>1]+(i&1);
const qBy=Array.from({length:11},()=>[]), jBy=Array.from({length:10},()=>[]), loc=new Uint8Array(512);
for(let q=0;q<1024;q++)qBy[pop[q]].push(q);
for(let j=0;j<512;j++){jBy[pop[j]].push(j);loc[j]=j===0?0:32-Math.clz32(j)}
function mass(q,p,j){let total=0, best=0,n=0;const s=pop[p];for(let k=loc[j];k<=9;k++){if((p&(1<<k))||k<s)continue;let a=9-pop[q]+Number(!!(q&(1<<k)));let z=1;for(let h=0;h<k-s;h++){if(a-h<=0){z=0;break}z*=a-h}if(!z)continue;n+=z;total+=z*fact[9-k];if(!best)best=fact[9-k]}
return [total,best,n]}
function solve(M,b,firstBatch){let prev=new Map(),by=[],totalStates=0,root=0;for(let m=M;m>=0;m--){let now=new Map(),best=-1,arg=-1,nonempty=0;for(const q of qBy[m]){const arr=new Int32Array(512*(1<<m));const names=[];for(let x=0;x<10;x++)if(q&(1<<x))names.push(x);const children=[];if(m<M)for(let x=0;x<10;x++)if(!(q&(1<<x))){let r=pop[q&((1<<x)-1)], mask=(1<<r)-1;children.push([prev.get(q|(1<<x)),r,mask]);}
let batch=0;
for(let cp=0;cp<(1<<m);cp++){const s=pop[cp];if(s>9)continue;let p=0;for(let a=0;a<m;a++)if(cp&(1<<a))p|=1<<names[a];
for(const j of jBy[s]){
const [total,bestw,n]=mass(q,p,j);if(!n)continue;nonempty++;let v=Math.max(0,((m?b:10)+1)*bestw-total);for(const [ch,r,mask] of children){const ap=(cp&mask)|((cp&~mask)<<1),pp=ap|(1<<r);let t=ch[ap*512+j];for(let z=0;z<9;z++)if(!(j&(1<<z)))t+=ch[pp*512+(j|(1<<z))];if(t>v)v=t}
arr[cp*512+j]=v;if(firstBatch&&m>0)batch+=fact[s]*Math.max(v,10*bestw-total,0);
}}
now.set(q,arr);if(firstBatch&&m>0&&batch>best){best=batch;arg=q}
if(m===0)root=arr[0];
}totalStates+=nonempty;if(m>0&&firstBatch)by.push({n:m,v:best,Q:arg});prev=now;}
return {M,b,root,by:by.reverse(),totalStates}}
const cases=[];for(const M of [1,2,3,4,5,6,7,8,9])cases.push(solve(M,9,false));cases.push(solve(7,8,true));console.log(JSON.stringify({initial:mass(0,0,0),cases}));
