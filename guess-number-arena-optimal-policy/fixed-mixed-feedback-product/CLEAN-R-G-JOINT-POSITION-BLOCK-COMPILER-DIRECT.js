const F=[1,1,2,6,24,120,720,5040,40320,362880],Q=["012345","501234","012","505","050"];let H=Q.map(()=>new Map),S=Q.map(()=>new Map);
for(let k=0;k<=9;k++){function go(t,m){if(t.length<k){for(let d=0;d<10;d++)if(d!==k&&!(m>>d&1))go([...t,d],m|1<<d);return;}
if(t.some((d,i)=>i>0&&((d===0&&t[i-1]<5)||(t[i-1]===0&&d<5))))return;
for(let j=0;j<Q.length;j++){let q=Q[j],a=0,b=0;for(let i=0;i<q.length;i++)if(+q[i]===t[i]){if(i<Math.floor(q.length/2))a++;else b++;}let z=10*a+b,r=H[j].get(z)||[0,0];r[0]+=F[9-k];r[1]=Math.max(r[1],F[9-k]);H[j].set(z,r);if(k===6&&m===63)S[j].set(z,(S[j].get(z)||0)+1);}
}go([],0);}
for(let j=0;j<Q.length;j++)console.log(Q[j],H[j].size,[...H[j].values()].reduce((s,[w,m])=>s+Math.max(0,9*m-w),0),[...S[j]].sort((a,b)=>a[0]-b[0]));
