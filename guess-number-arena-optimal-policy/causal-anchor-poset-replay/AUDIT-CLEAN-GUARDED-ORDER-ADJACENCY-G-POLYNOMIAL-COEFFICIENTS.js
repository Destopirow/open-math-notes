'use strict';
const text=x=>console.log(JSON.stringify(x));
const D='0123456789',fact=n=>n<=1?1:n*fact(n-1);
const reports=[{s:new Set(),h:{},by:{},n:0,tab:new Map()},{s:new Set(),h:{},by:{},n:0,tab:new Map()}];
const pri=[{y:3,L:['21','32'],A:[],N:['04']},{y:4,L:['45'],A:['12'],N:['24']}];
function next(t){let l=0,r=0;for(let i=0;i<6;i++)if(t[i]==='019887'[i])i<3?l++:r++;return [l,r].join(',');}
function place(r,s,t){const g=next(t),k=s.length,w=fact(9-k),key=s+'|'+g;r.s.add(s);r.n++;r.h[g]=(r.h[g]??0)+w;r.by[k]=(r.by[k]??0)+w;r.tab.set(key,(r.tab.get(key)??0)+1);}
function linear(t,q){let j=t.indexOf(q[0]),k=t.indexOf(q[1]);return (j>=0||k>=0)&&!(j>=0&&k>=0&&j<k);}
function permutation(s,p,f){if(!s.length)return f(p);for(let i=0;i<s.length;i++)permutation(s.slice(0,i)+s.slice(i+1),p+s[i],f);}
let allWeight=0,allCount=0;for(let mask=0;mask<1024;mask++){let s=[...D].filter((_,j)=>mask>>j&1).join(''),k=s.length;if(k>9||s.includes(''+k))continue;allWeight+=fact(k)*fact(9-k);allCount+=fact(k);let py=k-+s.includes('9');for(let i=0;i<2;i++){let p=pri[i];if(py!==p.y)continue;permutation(s,'',t=>{if(p.L.every(q=>linear(t,q))&&p.A.every(q=>t.includes(q))&&p.N.every(q=>!t.includes(q)))place(reports[i],s,t);});}}
text({allCount,allWeight,reports:reports.map(r=>({n:r.n,s:r.s.size,h:r.h,by:r.by,cells:r.tab.size}))});