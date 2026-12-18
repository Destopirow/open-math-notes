"use strict";
const T=[];function p(w,s){if(!s)T.push(w); [...s].forEach((a,i)=>p(w+a,s.slice(0,i)+s.slice(i+1)))}p("","0123");
const E=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>T.map(x=>+x.includes(""+i+j))));
const all=new Map, per=Array.from({length:10},()=>new Set);
function add(a,z,rs=false){const bins=new Int32Array(24);let nv=0;const mm=new Map;for(let i=0;i<24;i++){let b=mm.get(z[i]);if(b===undefined){b=nv++;mm.set(z[i],b)}bins[b]|=1<<i}const h=Array.from(bins.subarray(0,nv)).sort((a,b)=>a-b),key=h.join(",");if(rs)per[a].add(key);if(nv>1&&(!all.has(key)||all.get(key)[0]>a)) all.set(key,[a,h]);}
const z=Array.from({length:10},()=>new Int16Array(24)),run=Array.from({length:10},()=>new Uint8Array(24));
function r(a,l){if(a)add(a,z[a],true);if(a===9)return;for(let i=0;i<5;i++){if(a)for(let k=0;k<24;k++){let touch=E[l][i][k];let d=touch?run[a][k]+1:0;run[a+1][k]=d;z[a+1][k]=z[a][k]+(d?9**(d-1):0)}r(a+1,i)}}r(0,0);
function g(w,n){if(w.length<Math.min(n,4)){for(let i=0;i<5;i++)g(w+i,n);return}for(let c=1;c<Math.max(n,2);c++) add(n,T.map(t=>[...w].reduce((z,x,j)=>z+(x===t[j]?(j<c?10:1):0),0)));}
for(let i=1;i<=9;i++)g("",i);
function l(w){if(w.length)add(w.length,T.map(t=>{const d=[0,0,0,0,0];for(let x of w){let prev=0;for(let j=1;j<=4;j++){let v=d[j];d[j]=Math.max(v,d[j-1],prev+(x===t[j-1]));prev=v}}return d[4];}));if(w.length<9)for(let i=0;i<4;i++)l(w+i);}l("");
console.log([per.map(s=>s.size),all.size]);

const cats=Array.from(all.values());
const pop=new Uint8Array(1<<24);for(let i=1;i<pop.length;i++)pop[i]=pop[i>>1]+(i&1);
let P=[];function go(w,s){if(!s)P.push(w);else [...s].forEach((a,i)=>go(w+a,s.slice(0,i)+s.slice(i+1)))}go("","0123");
const perms=P.map(s=>P.map(w=>1<<P.indexOf([...w].map(t=>s[t]).join("")))),cm=new Map;
function canon(H){let z=cm.get(H);if(z!==undefined)return z;z=H;for(let p of perms){let q=0;for(let h=H;h;h&=h-1)q|=p[31-Math.clz32(h&-h)];if(q<z)z=q}cm.set(H,z);return z}
const profiles=new Map;for(let [a,H] of cats){let C=H.map(canon).sort((a,b)=>a-b),key=C.join(","),x=profiles.get(key);if(!x||x[0]>a)profiles.set(key,[a,C]);}
const memo=new Map;
function stats(S){let res=memo.get(S);if(res)return res;let n=pop[S],m1=new Uint8Array(10),m2=new Uint8Array(70),A=new Uint8Array(25),i=0;
for(let [w,H] of cats){let one=0,occ=0;for(let h of H){let v=pop[h&S];if(v){A[occ++]=v;one+=v===1;}}if(occ<2)continue;if(one>m1[w])m1[w]=one;
for(let f=1;f<=6;f++){let sum=0;for(let j=0;j<occ;j++)sum+=Math.max(0,f+1-A[j]);let ix=w*7+f;if(sum>m2[ix])m2[ix]=sum;}}
res={m1,m2};memo.set(S,res);return res;}
let out=[];
for(let b of [6,7]){let B=[0,0];for(let [w,C] of profiles.values()){let M=0;for(let i=b;i<=9;i++)M|=1<<i;let a=w;while(a<=9&&(M>>a&1))a++;let g=b-(a<=9?1:2);if(a<=9)M|=1<<a;let cut=9;while(cut>0&&(M>>cut&1))cut--;if(process.argv.includes("--cut")&&(g-1)*24+C.filter(x=>pop[x]===1).length<=(b===6?98:122))continue;let val=[0,0];for(let S of C){let n=pop[S],V=[Math.max(0,g+1-n),Math.max(0,g+1-n)];if(n>1){let {m1,m2}=stats(S);for(let i=1;i<=9;i++){let f=g-(i<=cut?1:2);if(f<=0)continue;V[0]=Math.max(V[0],m2[i*7+f]);V[1]=Math.max(V[1],(f-1)*n+m1[i]);}}val[0]+=V[0];val[1]+=V[1];}
B[0]=Math.max(B[0],val[0]);B[1]=Math.max(B[1],val[1]);}out.push(B);}
console.log({out,profiles:profiles.size,memo:memo.size});