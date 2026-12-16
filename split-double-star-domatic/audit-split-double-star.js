'use strict';
function solve(rows,b,r){
 const a=rows.length,n=a+b,colors=Array(n).fill(-1);
 const sub=Array.from({length:b},(_,i)=>rows.map((bits,j)=>bits&(1<<i)?j:-1).filter(j=>j>=0));
 const deg=[...rows.map(bits=>a-1+[...Array(b).keys()].filter(j=>bits&(1<<j)).length),...sub.map(x=>x.length)];
 const delta=Math.min(...deg),k=Math.max(1,Math.floor((delta+1)/r));
 const lex=rows.map((bits,i)=>[i,[...Array(b).keys()].filter(j=>bits&(1<<j)).length]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]);
 if(k===1)return [delta,k];
 if(a<k)throw Error('not enough seed vertices');
 for(let i=0;i<k;i++)colors[lex[i]]=i;
 const need=[];
 for(let j=0;j<b;j++)for(let i=0;i<k;i++)if(!(rows[lex[i]]&(1<<j)))need.push([j,i]);
 const mate=Array(a).fill(-1);
 function aug(t,seen){for(const x of sub[need[t][0]])if(colors[x]<0&&!seen.has(x)){seen.add(x);if(mate[x]<0||aug(mate[x],seen)){mate[x]=t;return true;}}return false;}
 for(let j=0;j<need.length;j++)if(!aug(j,new Set))throw Error('Hall failure');
 for(let x=0;x<a;x++)if(mate[x]>=0)colors[x]=need[mate[x]][1];
 for(let x=0;x<n;x++)if(colors[x]<0)colors[x]=0;
 const edges=(x,y)=>x===y||(x<a&&y<a)||(x<a&&y>=a&&!!(rows[x]&(1<<(y-a))))||(y<a&&x>=a&&!!(rows[y]&(1<<(x-a))));
 for(let x=0;x<n;x++)for(let i=0;i<k;i++)if(!colors.some((c,y)=>c===i&&edges(x,y)))throw Error('not dominating');
 return [delta,k];
}
const pop=x=>x.toString(2).replaceAll('0','').length;
const forbidden=(rs,r)=>rs.some((x,i)=>rs.slice(0,i).some(y=>pop(x&~y)>=r&&pop(y&~x)>=r));
let checked=0, meaningful=0;
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let x=0;x<2**(a*b);x++){
 const rs=Array.from({length:a},(_,i)=>(x>>(i*b))&((1<<b)-1));
 for(const r of [2,3])if(!forbidden(rs,r)){const [,k]=solve(rs,b,r);checked++;if(k>1)meaningful++;}
}
const dense=[];
for(const r of [2,3,4]) {
 const b=12,a=18,all=(1<<b)-1;
 const rs=Array.from({length:a},(_,x)=>{let B=0;for(let j=0;j<r-1;j++)B|=1<<((x+j)%b);return all&~B;});
 if(forbidden(rs,r))throw Error('bad dense fixture');
 dense.push([r,...solve(rs,b,r)]);
}
console.log(JSON.stringify({checked,meaningful,dense}));
