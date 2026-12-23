const v=[0,2,0,0,1,5,1,0,0,0];

const D='0123456789',f=[1];for(let i=1;i<=9;i++)f[i]=i*f[i-1];
const h=Array.from({length:10},()=>Array(10).fill(0));let n=0;
function go(t,k,S){if(t.length<k){for(let d of S)go(t+d,k,S.replace(d,''));return;}let r=[...t].reduce((s,d)=>s+v[+d],0);h[k][r]++;n++;}
for(let k=0;k<=9;k++)go('',k,D.replace(k,''));
const c=Array.from({length:10},()=>Array(10).fill(0));for(let k=0;k<=9;k++){let a=Array.from({length:k+1},()=>Array(10).fill(0));a[0][0]=1;
for(let j=0;j<10;j++)if(j!==k)for(let i=k;i>0;i--)for(let r=v[j];r<=9;r++)a[i][r]+=a[i-1][r-v[j]];
for(let r=0;r<=9;r++)c[k][r]=a[k][r]*f[k];}
if(n!==986410||JSON.stringify(h)!==JSON.stringify(c))throw Error('real physical Y9 histogram');
text({v,n,h});