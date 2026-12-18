
"use strict";
function key(s,[m,w,c]){
 if(m===0)return [...w].filter(d=>s.includes(d)).length;
 if(m===1){let l=0,r=0;for(let i=0;i<Math.min(s.length,w.length);i++)if(s[i]===w[i])i<c?l++:r++;return 10*l+r;}
 if(m===2){let z=0,j=0;for(let i=1;i<w.length;i++)if(s.includes(w.slice(i-1,i+1)))z+=9**j++;else j=0;return z;}
 let L=0;for(let m=0;m<1<<s.length;m++){let n=0,j=0;for(let i=0;i<s.length;i++)if(m>>i&1){j=w.indexOf(s[i],j);if(j<0){n=-1;break;}j++;n++;}L=Math.max(L,n);}return L;
}
const pool=[];for(let a of "0123456789")for(let b of "0123456789")for(let c of "0123456789"){let t=a+b+c;if(new Set(t).size===3&&!t.includes("3"))pool.push(t);}
let rr=[];
for(let a of [1,2]){
 let Q=[[[0,"012",0],3],[[0,"3456789",0],0],[[1,"0333",1],10],...[5,6,8,9,a].map(w=>[[0,"3".repeat(w),0],0])];
 let S=pool.filter(x=>Q.every(([q,r])=>key(x,q)===r));if(S.join()!=='012,021'||new Set(Q.map(([q])=>q[1].length)).size!==8)throw Error('real history');
 // Y012→3 and Y3456789→0 also exclude all other target lengths.
 const single=[0,1,2,3].every(m=>[..."0123456789"].every(d=>key(S[0],[m,d,1])===key(S[1],[m,d,1])));
 if(!single||key(S[0],[3,"12",0])!==2||key(S[1],[3,"12",0])!==1)throw Error('queries');
 rr.push({paidSmall:a,b:2,S,free:a===1?2:1,exactUnitValue:a===1?2:1,exactRaw:a===1?1440:720});
}
console.log(JSON.stringify(rr));