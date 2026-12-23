'use strict';
const N=16,V=Array.from({length:N},(_,i)=>i),I=V.concat(V.map(i=>16+i)),mod=x=>(x%3+3)%3;
function fw(a){let b=a.slice();for(let k=1;k<N;k*=2)for(let i=0;i<N;i+=2*k)for(let j=i;j<i+k;j++){let x=b[j],y=b[j+k];b[j]=x+y;b[j+k]=x-y}return b}
const columns=V.map(i=>fw(V.map(j=>+(i===j))));
function fixes(a){for(let k=1;k<N;k++){for(let i=0;i<N;i++){if(a[i]===a[i^k])continue;if(a[i]>a[i^k])return false;break}}let s=new Set([0]),origin=a.findIndex(Boolean);for(let x of V)if(a[x])for(let y of [...s])s.add(y^x^origin);return s.size===N}
const conv=(a,b,k)=>a.reduce((s,x,i)=>s+x*b[k^i],0), sum=a=>a.reduce((s,x)=>s+x,0);
function iterate(f,m,step,cap,cb){let a=[],sf=[],x=0;for(let v of [...f].reverse()){x+=v;sf.unshift(x)}function go(i,rem){if(i===f.length){if(!rem)cb(a.slice());return}for(let v=f[i];v<=Math.min(cap,rem-(sf[i+1]||0));v+=step){a.push(v);go(i+1,rem-v);a.pop();}}go(0,m);}
function register(X){
let xh=fw(X).map(mod),U=V.map(()=>0),arg=V.slice(1).filter(i=>xh[i]===0),bank=[];
U[0]=11;function go(i){if(i===arg.length){let points=fw(U).map(mod);iterate(points,11,3,4,a=>{if(fixes(a))bank.push(a)});return;}let k=arg[i];for(let d=0;d<3;d++){U[k]=d;go(i+1)}U[k]=0}go(0);return bank
}
function low(A,mask){
 let ph=[],b=V.map(()=>10),d=b.slice(),all=[];
 for(let i=1;i<N;i++){if(mask&(1<<i))ph.push([i,1]);if(mask&(1<<(16+i)))ph.push([i,-1]);}
 function go(j){if(j===ph.length){
 let r=b.map(mod),s=d.map(mod);if(sum(r)>10||sum(s)>10)return;
 iterate(r,10,3,8,P=>{let f=s.map((t,i)=>t+3*Math.max(0,Math.ceil((8-conv(A,P,i)-3*t)/9)));if(f.some(v=>v>8)||sum(f)>10)return;
 iterate(f,10,3,8,Q=>{if(V.every(i=>conv(A,Q,i)+3*P[i]>=8)&&sum(P.map((x,i)=>Math.floor(x/2)+Math.floor(Q[i]/2)))>=6)all.push([P,Q]);});});
 return;}
 let [k,e]=ph[j],a=columns[k];for(let i=0;i<N;i++){b[i]+=a[i];d[i]+=e*a[i]}go(j+1);for(let i=0;i<N;i++){b[i]+=a[i];d[i]+=e*a[i]}go(j+1);for(let i=0;i<N;i++){b[i]-=2*a[i];d[i]-=2*e*a[i]}}
 go(0);return all
}
function physical(A,X,Y,B0,B1,L){
 const B=B0.concat(B1),F=A.concat([3,...Array(15).fill(0)]), Q=X.concat(Y), P=[];
 let yes=false,static0;
 function go(i,m,p0){
  if(i===16&&(p0<2||p0>4))return;
  if(i===32){if(m)return;L[1]++;
    const C=B.map((v,j)=>v-2*P[j]), opp=C.map((v,j)=>P[j]+2*v);
    if(!I.every(k=>{let w=conv(Q,opp,k)-8;return w>=0&&w%3===0}))return;L[2]++;
    static0??=I.map(k=>conv(Q,Q,k)+conv(F,F,k));
    if(!I.every(k=>{let w=static0[k]+conv(P,P,k)+4*conv(P,C,k)+conv(C,C,k)-16-(k===0?37:0);return w>=0&&w%6===0})) return;L[3]++;yes=true;return;
  }
  for(let q=Math.max(0,B[i]-4);q<=Math.min(m,Math.floor(B[i]/2));q++){P.push(q);go(i+1,m-q,p0+(i<16?q:0));P.pop();}
 }
 go(0,6,0);return yes;
}
function solve(key){
 const X=[...key].map(Number),xh=fw(X), As=register(X),log=[As.length,0,0,0,0],st=[0,0,0,0];
 for(let A of As){let ax=V.map(i=>conv(A,X,i)),ah=fw(A),cache=new Map();
 if(!ax.every(v=>mod(v-4)===0))throw Error('first ternary');let f=ax.map(v=>+(v<4));
 iterate(f,8,1,4,Y=>{log[1]++;if(!V.every(i=>{let z=conv(A,Y,i)+3*X[i]-4;return z>=0&&z%3===0}))return;log[2]++;
 let yh=fw(Y),m=0;for(let i=1;i<N;i++)if(!mod(ah[i])){if(!mod(xh[i]+yh[i]))m|=1<<i;if(!mod(xh[i]-yh[i]))m|=1<<(16+i)}
 let a=cache.get(m);if(a===undefined){log[3]++;a=low(A,m);cache.set(m,a)}let yes=false;
 for(const [P,Q] of a){st[0]++;if(physical(A,X,Y,P,Q,st))yes=true;}if(yes)log[4]++;
 });}return {key,log,st};
}
console.log(JSON.stringify(["1110200000000000","1110100010000000"].map(solve)));