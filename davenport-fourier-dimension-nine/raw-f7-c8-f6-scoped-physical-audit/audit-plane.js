'use strict';
const N=16,V=Array.from({length:N},(_,i)=>i), mod=x=>(x%3+3)%3;
const fw=(u)=>{let a=u.slice();for(let n=1;n<N;n*=2)for(let j=0;j<N;j+=2*n)for(let k=j;k<j+n;k++){let b=a[k],c=a[k+n];a[k]=b+c;a[k+n]=b-c;}return a;};
function words(n,cap,fn,a=[]){if(a.length===N-1){if(n<=cap)fn(a.concat(n));return}for(let k=Math.max(0,n-cap*(N-1-a.length));k<=Math.min(n,cap);k++){a.push(k);words(n-k,cap,fn,a);a.pop()}}
const sw=[];for(let a=1;a<N;a++)for(let b=1;b<N;b++)if(b!==a)for(let c=1;c<N;c++)if(![a,b,a^b].includes(c))for(let d=1;d<N;d++)if(![a,b,c,a^b,b^c,a^c,a^b^c].includes(d))sw.push(V.map(x=>(x&1?a:0)^(x&2?b:0)^(x&4?c:0)^(x&8?d:0)));
function sx(m){let set=new Set(),o=[],powers=V.map(x=>5**x);words(m,4,x=>{let k=V.reduce((s,i)=>s+x[i]*powers[i],0);if(set.has(k))return;o.push(x);let src=V.filter(i=>x[i]);for(let p of sw)for(let d of V){let n=0;for(let i of src)n+=x[i]*powers[p[i]^d];set.add(n);}});return o}
const bank=[];words(10,4,a=>{let o=a.findIndex(Boolean);for(let t=1;t<N;t++){for(let j=0;j<N;j++){if(a[j]===a[j^t])continue;if(a[j]>a[j^t])return;break;}}for(let c=1;c<N;c++){let b=c&o;b^=b>>2;b^=b>>1;let sign=b&1;if(V.every((x)=>{let p=x&c;p^=p>>2;p^=p>>1;return !a[x]||(p&1)===sign}))return;}bank.push(a);});
const co=(a,b,i)=>V.reduce((f,j)=>f+a[j]*b[i^j],0);
function low(a,x){
let u=fw(a).map(mod),z=fw(x).map(mod),arg=V.slice(1).filter(i=>u[i]&&z[i]===0),U=V.map(()=>0),J=U.slice(),ok=false;
function sign(k){if(ok)return;if(k<arg.length){let c=arg[k];for(let b of [1,2]){U[c]=b;J[c]=mod(-u[c]*b);sign(k+1);}return}
for(let m=8;m<=12;m++){U[0]=m;J[0]=20-m;let r=fw(U).map(mod),s=fw(J).map(mod),rleft=m-r.reduce((a,b)=>a+b,0),sleft=20-m-s.reduce((a,b)=>a+b,0);if(rleft<0||sleft<0||rleft%3||sleft%3)continue;let B=[],D=[];
function bb(i,k){if(ok)return;if(i===N){if(k)return;let floor=V.map(j=>s[j]+3*Math.max(0,Math.ceil((8-co(a,B,j)-4*s[j])/12)));if(floor.some(t=>t>8))return;let extra=20-m-floor.reduce((a,b)=>a+b,0);if(extra<0||extra%3)return;dd(0,extra,floor);return;}for(let t=r[i];t<=Math.min(k,8);t+=3){B.push(t);bb(i+1,k-t);B.pop();}}
function dd(i,k,f){if(ok)return;if(i===N){if(!k&&V.every(j=>co(a,D,j)+4*B[j]>=8))ok=true;return;}for(let t=f[i];t<=Math.min(k,8);t+=3){D.push(t);dd(i+1,k-t,f);D.pop();}}
bb(0,m);}
}
sign(0);return ok;}
function run(m){let X=sx(m),fold=[];for(let x of X){let supp=V.filter(i=>x[i]),f=0,g=0,k=0;for(let a of bank){let ys=[],rem=13-m,stop=false;for(let i=0;i<N;i++){let q=4;for(let j of supp)q-=a[i^j]*x[j];let r=mod(q),v=r+3*Math.max(0,Math.ceil((q-4*r)/12));if(v>4||v>rem){stop=true;break}ys.push(v);rem-=v;}if(stop||rem%3)continue;let inds=V.filter(i=>ys[i]+3<=4),ok;function chk(){f++;if(!V.every(i=>{let v=co(a,ys,i)+4*x[i]-4;return v>=0&&v%3===0}))return;g++;if(ok===undefined)ok=low(a,x);if(ok)k++;}if(rem===0)chk();else if(rem===3)for(let i of inds){ys[i]+=3;chk();ys[i]-=3;}else if(rem===6)for(let j=0;j<inds.length;j++)for(let k=0;k<j;k++){ys[inds[j]]+=3;ys[inds[k]]+=3;chk();ys[inds[j]]-=3;ys[inds[k]]-=3;}else if(rem===9)for(let j=0;j<inds.length;j++)for(let k=0;k<j;k++)for(let l=0;l<k;l++){ys[inds[j]]+=3;ys[inds[k]]+=3;ys[inds[l]]+=3;chk();ys[inds[j]]-=3;ys[inds[k]]-=3;ys[inds[l]]-=3;} }
fold.push([x,f,g,k]);}
return {m,bank:bank.length,shapes:X.length,rows:fold,total:fold.reduce((a,b)=>a.map((v,i)=>v+b[i+1]),[0,0,0])};}
console.log(JSON.stringify([4,5,6].map(run)));