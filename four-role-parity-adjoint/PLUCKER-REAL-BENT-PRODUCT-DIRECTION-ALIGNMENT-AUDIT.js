function run(){
const pop=x=>{let s=0;while(x){x&=x-1;s++}return s};
const planes=[];let seen=new Set;for(let a=1;a<16;a++)for(let b=a+1;b<16;b++){let S=[0,a,b,a^b].sort((x,y)=>x-y),k=S.join();if(!seen.has(k)){seen.add(k);planes.push(S)}}
const wedge=(a,b)=>{let d=0,k=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++,k++)if(((a>>i&1)*(b>>j&1))^((a>>j&1)*(b>>i&1)))d|=1<<k;return d};
const W=S=>wedge(S[1],S[2]),signs=Array.from({length:16},(_,i)=>i).filter(i=>pop(i)%2===1),hist={};let folds=0,impulse=0;
for(const U of planes)for(const L of planes){let intersection=U.filter(x=>L.includes(x)).length,omega=W(U)^W(L),directions=new Set;
for(let b=1;b<16;b++)for(let q=0;q<16;q++)if(wedge(b,q)===omega)directions.add(b);
for(const x of signs)for(const y of signs){let z=new Int8Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)z[U[i]^L[j]]+=(x>>i&1?-1:1)*(y>>j&1?-1:1);
let S=Array.from({length:16},(_,i)=>i).filter(t=>z[t]),D=S.map(s=>s^S[0]).sort((a,b)=>a-b);
if(intersection===4){if(S.length!==1||Math.abs(z[S[0]])!==4)throw Error("same")}
else if(intersection===2){if(S.length!==4||S.some(s=>Math.abs(z[s])!==2)||W(D)!==omega||directions.size!==3||[...directions].some(b=>!D.includes(b)))throw Error("line");for(let b of directions){let pair=[];for(let s of S)if(s<(s^b))pair.push([z[s],z[s^b]]);if(pair.length!==2||pair.filter(([a,b])=>a===b).length!==1||pair.filter(([a,b])=>a===-b).length!==1)throw Error("fold");folds++}}
else if(S.length!==16||directions.size!==0)throw Error("disjoint");
hist[intersection]=(hist[intersection]||0)+1
}}
for(const U of planes)for(const s of signs)for(let d of U.slice(1)){let z=U.map((p,i)=>s>>i&1?-1:1);let pair=[];for(let i=0;i<4;i++)if(U[i]<(U[i]^d))pair.push([z[i],z[U.indexOf(U[i]^d)]]);if(pair.filter(([a,b])=>a===b).length!==1||pair.filter(([a,b])=>a===-b).length!==1)throw Error("impulse");impulse++}
return {planeCount:planes.length,hist,folds,impulse}
}return run();