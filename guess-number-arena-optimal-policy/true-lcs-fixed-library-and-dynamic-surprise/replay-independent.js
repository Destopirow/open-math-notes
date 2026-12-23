'use strict';
const L=[0,1,0,2,3,4,5,2,3,6,7], R=[0,7,1,7,2,3,7,4,5], Q=[0,1,2,3,4,5];
function lcs(a,b){let d=new Uint8Array(b.length+1);for(const x of a){let prev=0;for(let j=1;j<=b.length;j++){let old=d[j];d[j]=x===b[j-1]?prev+1:Math.max(d[j],d[j-1]);prev=old}}return d[b.length]}
function perms(a,f,i=0){if(i===a.length){f(a);return;}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perms(a,f,i+1);[a[i],a[j]]=[a[j],a[i]]}}
let projection=0, placements=0, joint=0, answer={};
function expand(p,b,i=0,m=0){if(b.length===11){placements++;const d=new Uint8Array(11);b.forEach((x,k)=>d[x]=k);let r=[],s=0;for(let k=1;k<R.length;k++){if(d[R[k]]===d[R[k-1]]+1)s++;else if(s){r.push(s);s=0}}if(s)r.push(s);if(r.length===2&&r.every(x=>x===1)){joint++;const z=lcs(Q,b);answer[z]=(answer[z]||0)+1}return;}if(i<8){b.push(p[i]);expand(p,b,i+1,m);b.pop()}for(let j=0;j<3;j++)if(!(m>>j&1)){b.push(8+j);expand(p,b,i,m|1<<j);b.pop()}}
perms([0,1,2,3,4,5,6,7],p=>{if(lcs(L,p)===8){projection++;expand(p,[])}});
console.log(JSON.stringify({projection,placements,joint,answer}));