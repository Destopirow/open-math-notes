const n=8,U=[0,1,2,3,4,5,6,7];
function lists(m,unit){let out=[],a=Array(8).fill(0);function go(i,m){if(i===8){if(!m&&(!unit||a[0]))out.push(a.slice());return;}for(let v=0;v<=Math.min(m,2);v++){a[i]=v;go(i+1,m-v);}}go(0,m);return out;}
const XL=lists(6,true),ZL=lists(7,false), cv=(a,b)=>U.map(t=>a.reduce((z,x,i)=>z+x*b[i^t],0));
for(let y of [[2,0,0,0,0,0,0,0],[1,1,0,0,0,0,0,0]]){
let counts=[0,0,0,0],out=[];
for(let x of XL)for(let z of ZL){
let xy=cv(x,y),yz=cv(y,z),xz=cv(x,z);if(U.some(t=>8*z[t]+xy[t]>16||8*x[t]+yz[t]>16||8*y[t]+xz[t]>16))continue;
counts[0]++;
let validQ=U.filter(q=>!U.some(t=>x[t]===2&&x[t^q]||z[t]===2&&z[t^q]||y[t]===2&&y[t^q]));
if(!validQ.length)continue;
for(let a of U){
 if(U.some(t=>4*(t===a)+8*x[t]+yz[t]>16||2*y[t^a]+8*z[t]+xy[t]>16||2*z[t^a]+8*y[t]+xz[t]>16))continue;
 let S=validQ.filter(q=>x[q^a]<2);
 if(!S.length)continue;
 counts[1]++;
 let F=U.map(t=>16-8*z[t]-2*y[t^a]-xy[t]),G=U.map(t=>16-8*x[t]-4*(t===a)-yz[t]),T=U.map(t=>16-8*y[t]-2*z[t^a]-xz[t]),Q=Array(8).fill(0);
 function fill(i,m){if(i===S.length){if(m)return;counts[2]++;if(U.some(t=>F[t]>7||G[t]>6||F[t]>8-4*z[t]-y[t^a]||G[t]>8-4*x[t]-Q[t^a]))return;
 if(U.some(t=>F.reduce((s,v,j)=>s+v*G[t^j],0)!==T[t]))return;
 counts[3]++;if(out.length<3)out.push({x,y,z,Q:Q.slice(),F:F.slice(),G:G.slice(),a});return;}
 let q=S[i],N=Math.min(m,q===0?4:8);
 for(let t of U){if(z[t^q])N=Math.min(N,Math.floor(F[t]/z[t^q]));if(x[t^q]+2*(t===q^a))N=Math.min(N,Math.floor(G[t]/(x[t^q]+2*(t===q^a))));if(y[t^q])N=Math.min(N,Math.floor(T[t]/y[t^q]));}
 for(let k=0;k<=N;k++){if(i===S.length-1&&k!==m)continue;
 Q[q]=k;for(let t of U){F[t]-=k*z[t^q];G[t]-=k*(x[t^q]+2*(t===q^a));T[t]-=k*y[t^q];}fill(i+1,m-k);
 for(let t of U){F[t]+=k*z[t^q];G[t]+=k*(x[t^q]+2*(t===q^a));T[t]+=k*y[t^q];}}
 Q[q]=0;}
 fill(0,7);}
}if(counts[2]||counts[3])throw Error('unexpected projected row');console.log(y,counts);}