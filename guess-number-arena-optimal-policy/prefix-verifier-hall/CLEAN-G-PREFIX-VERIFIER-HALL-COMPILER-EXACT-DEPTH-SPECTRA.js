const roots=['023456789','02345678','002344578','012345','0123','0011'];
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const fact=n=>n<2?1:n*fact(n-1);
const result=[];
for(const q of roots){
 const a=Array(10).fill(0);for(const d of q)a[+d]++;
 const z=a.reduce((m,x,i)=>x?m:m|1<<i,0);
 const admissible=[];
 for(let S=0;S<1024;S++){const k=pop(S);if(k>9||(S>>k&1))continue;
 admissible.push({S,k,r:a.reduce((s,x,i)=>s+(S>>i&1)*x,0)});}
 const counts={};
 for(const {S,k,r} of admissible){
 const D=z&~S,n=pop(D);
 const E=admissible.filter(v=>v.r===r&&v.k>k&&(v.S&S)===S).map(v=>v.S&~S);
 const hs=[];for(let h=1;k+h<=9;h++)if(!(S>>(k+h)&1)&&pop(D&~(1<<(k+h)))>=h)hs.push(h);
 if(hs.length!==0!==Boolean(E.length))throw 'extension mismatch';
 if(!E.length)continue;
 const h=hs[0],t=pop(D&~(1<<(k+h)))-h+1;
 let tau=n+1;for(let T=D;;T=(T-1)&D){if(E.every(B=>B&T))tau=Math.min(tau,pop(T));if(!T)break;}
 if(tau!==t)throw 'transversal mismatch';
 const w=fact(k)*fact(9-k);
 counts[r]??={};counts[r][t]=(counts[r][t]||0)+w;
 }
 result.push([q,counts]);
}
console.log(JSON.stringify(result));