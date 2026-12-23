const q="24679",exp=[[1,0,0,0,0,0],[4,5,0,0,0,0],[20,46,6,0,0,0],[24,310,160,10,0,0],[120,1761,1053,89,1,0],[0,4301,8541,2161,116,1],[0,18780,33900,7500,300,0],[0,34020,109620,35700,2100,0],[0,9744,164304,157584,29904,1344],[0,15120,196560,136080,15120,0]];

const D='0123456789',h=Array.from({length:10},()=>Array(q.length+1).fill(0));let n=0;
function go(t,k,S){if(t.length<k){for(let x of S)go(t+x,k,S.replace(x,''));return;} n++;
let R=Array(q.length+1).fill(0);for(let x of t){let d=0;for(let i=1;i<R.length;i++){let y=R[i];R[i]=x===q[i-1]?d+1:Math.max(R[i-1],R[i]);d=y;}}h[k][R.at(-1)]++;}
for(let k=0;k<=9;k++)go('',k,D.replace(k,''));
if(n!==986410||JSON.stringify(h)!==JSON.stringify(exp))throw Error(JSON.stringify({q,h,exp}));
text({q,n,exp});