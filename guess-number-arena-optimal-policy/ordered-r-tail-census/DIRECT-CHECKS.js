'use strict';
function brute(allowed,k,q,first){
 const x=Array.from({length:2},()=>Array(q.length).fill(0));
 function perm(S,t){
  if(t.length===k){
   let r=0;
   L:for(let width=q.length;width>=2;width--){
    for(let j=0;j+width<=q.length;j++)if(t.includes(q.slice(j,j+width))){r=width-1;break L;}
   }
   let group=first===null?0:[...first].every(a=>t.includes(a))?0:1;
   for(let j=0;j<=r;j++)x[group][j]++;
   return
  }
  for(let i=0;i<S.length;i++)perm(S.slice(0,i)+S.slice(i+1),t+S[i]);
 }
 perm(allowed,'');return x;
}
function run(){
 const first='2345679',alp='012345679';
 let checks=[
  [alp,8,'23242526',first,0,1,57600],
  [alp,8,'01020304',first,1,1,185760],
  [alp,8,'23423523',first,0,2,8160],
  [alp,8,'01201301',first,1,2,24720],
  ['01234567',8,'010203040',null,0,1,31680],
  ['012345679',8,'010203040',null,0,1,230400],
  ['012345678',9,'010203040',null,0,1,262080],
  ['012345689',7,'010203040',null,0,1,99360]
 ];
 for(let [a,k,q,y,i,j,w]of checks){let r=brute(a,k,q,y);if(r[i][j]!==w)throw Error(JSON.stringify([q,r,w]));}
 return checks.length;
}
if(typeof require==='function'&&require.main===module)console.log(run());
