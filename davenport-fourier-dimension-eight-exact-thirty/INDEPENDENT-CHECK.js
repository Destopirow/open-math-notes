function a27Independent(){
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n},par=x=>pop(x)&1,sg=x=>1-2*par(x);
function choose(A,k,cb,cur=[],start=0){if(cur.length===k){cb(cur.slice());return}for(let i=start;i<=A.length-(k-cur.length);i++){cur.push(A[i]);choose(A,k,cb,cur,i+1);cur.pop()}}
function wh(a){let v=a.slice();for(let l=1;l<v.length;l<<=1)for(let j=0;j<v.length;j+=2*l)for(let i=j;i<j+l;i++){let x=v[i],y=v[i+l];v[i]=x+y;v[i+l]=x-y}return v}
function mod3(a,k){let v=wh(a);return v.every((n,i)=>i===0?n%3===0:n%3!==0)}
let fullCircuit=[],A=Array.from({length:16},(_,i)=>i);
for(let a=0;a<=5;a++)for(let b=0;b<=7;b++)for(let c=0;c<=10;c++)for(let d=0;d<=21;d++)if(4*a+3*b+2*c+d===21&&12*a+12*b+10*c+6*d<=74&&a+c+d>=6&&a+b+c+d<=16){
let counts=[0,0],orig=[0,0];choose(A.slice(1),a,Q=>{
let forbidden=new Set;for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)forbidden.add(Q[i]^Q[j]);if(Q.some(x=>forbidden.has(x)))return;let R=A.filter(x=>!Q.includes(x)&&!forbidden.has(x));
choose(R.filter(x=>x!==0),b,B=>choose(R.filter(x=>x!==0&&!B.includes(x)),c,C=>choose(R.filter(x=>!B.includes(x)&&!C.includes(x)),d,D=>{counts[0]++;let m=Array(16).fill(0);Q.forEach(x=>m[x]=4);B.forEach(x=>m[x]=3);C.forEach(x=>m[x]=2);D.forEach(x=>m[x]=1);if(mod3(m)){counts[1]++;orig[m[0]]++}})))});
fullCircuit.push({a,b,c,d,counts,orig})
}
function localData(P,Q,n){let M=Array(n).fill(0),N=Array(n).fill(0);for(let x of P)for(let y of Q)M[x^y]++;for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)N[Q[i]^Q[j]]++;return {M,N,c:M.filter(x=>x>0).length}}
function canon(Q,n){let best=null;for(let t of Q.length?Q:[0]){let s=Q.map(x=>x^t).sort((a,b)=>a-b).map(x=>String(x).padStart(2,"0")).join(".");if(best===null||s<best)best=s}return best}
function P2(P,n){return Array.from({length:n},(_,t)=>P.filter(x=>P.includes(x^t)).length)}
let P=[0,1,2,3,4,8],p2=P2(P,16),types=new Map,roots=[],localHist={};
for(let mask=0;mask<65536;mask++){let j=pop(mask);if(j>5)continue;let Q=A.filter(x=>mask>>x&1),T=localData(P,Q,16);if(T.M.some(m=>m>2)||T.N.some((x,t)=>t&&p2[t]+2*x>8))continue;let key=canon(Q,16);if(!types.has(key))types.set(key,{j,c:T.c,N:T.N});if(!Q.some(x=>P.includes(x))&&!T.M.some((m,t)=>t&&p2[t]+4*m+2*T.N[t]>8))roots.push({j,c:T.c,cap:T.N.map((x,t)=>t?Math.floor((8-p2[t]-4*T.M[t])/2)-x:999)})}
for(let T of types.values())localHist[T.j+","+T.c]=(localHist[T.j+","+T.c]||0)+1;
let packTypes=[...new Map([...types.values()].filter(T=>T.j>0).map(T=>[[T.j,T.c,...T.N].join(","),T])).values()].sort((a,b)=>b.j-a.j||a.c-b.c),packNodes=0,pass=0;
for(let R of roots){function search(i,m,c,cap,b){packNodes++;if(!m){pass++;return}if(m>4*b||c<3*m||b===0)return;for(let j=i;j<packTypes.length;j++){let T=packTypes[j];if(T.j>m||T.c>c||T.N.some((x,t)=>x>cap[t]))continue;search(j,m-T.j,c-T.c,cap.map((v,t)=>v-T.N[t]),b-1)}}search(0,21-R.j,74-R.c,R.cap,15)}
let rank4={types:types.size,localHist,roots:roots.length,rootHist:Object.fromEntries([0,1,2].map(j=>[j,roots.filter(x=>x.j===j).length])),packTypes:packTypes.length,packNodes,pass};
P=[0,1,2,4,8,16];p2=P2(P,32);let U=Array.from({length:32},(_,i)=>i),min=Array(11).fill(99),min0=Array(11).fill(99),seen=new Set,rootMasks=new Set([""]),nodes=0,validTypes=0,M=Array(32).fill(0),N=Array(32).fill(0);min[0]=min0[0]=0;for(let x of P)M[x]=1;
function visit(Q,start){nodes++;let j=Q.length,k=canon(Q,32);if(!seen.has(k)){seen.add(k);validTypes++;let c=M.filter(x=>x>0).length;min[j]=Math.min(min[j],c);for(let u of U){let T=Q.map(x=>x^u);if(T.some(x=>P.includes(x)))continue;if(U.some(t=>t&&p2[t]+4*M[t^u]+2*N[t]>8))continue;min0[j]=Math.min(min0[j],c);rootMasks.add(T.slice().sort((a,b)=>a-b).join(","))}}
if(j===10)return;
for(let x=start;x<32;x++){if(P.some(p=>M[p^x]===2)||Q.some(y=>p2[x^y]+2*(N[x^y]+1)>8))continue;for(let p of P)M[p^x]++;for(let y of Q)N[x^y]++;visit(Q.concat(x),x+1);for(let p of P)M[p^x]--;for(let y of Q)N[x^y]--}}
visit([0],1);
let qN=0,qPass=0,z=Array(8).fill(0);function quotient(i,total,cost){qN++;if(i===8){if(total===21&&mod3(z))qPass++;return}for(let j=0;j<=10&&total+j<=21;j++){let c=(i===0?min0:min)[j];if(cost+c+3*(21-total-j)>74)continue;z[i]=j;quotient(i+1,total+j,cost+c)}}quotient(0,0,0);
let rank5={nodes,validTypes,min,min0,rootMasks:rootMasks.size,qN,qPass};let pureMom=[],survivors=[];
for(let z0=0;z0<=1;z0++)for(let a=0;a<=255;a++)for(let e=0;e<=255-a;e++){
let R=255-a-e,S=256*z0-27-11*a+13*e,T=256*27-729-121*a-169*e;
let b=(T-R+6*(S+R))/96,d=(8*b-(S+R))/4,c=R-b-d;if([b,c,d].some(x=>x<0||x%1!==0))continue;if(27**4+11**4*a+7**4*b+c+5**4*d+13**4*e!==256*(27**2+4*(223+32*16)))continue;
let row={present:z0,n:[a,b,c,d,e],oddQuadratic:b+c};pureMom.push(row);if([0,64,96,112,120,128,136,144,160,192,256].includes(b+c))survivors.push(row)}
let quotientCount=0,good=0,hist={};choose(A.slice(1),8,B=>{quotientCount++;let M=Array(16).fill(-5);M[0]=27;for(let x of B)M[x]=11;let m=wh(M).map(x=>x/16);if(m.some(x=>x<0||x%1))return;good++;let k=m.slice(1).sort((a,b)=>a-b).join(",");hist[k]=(hist[k]||0)+1});
let packs=0;choose(A,8,T=>{let C=new Set(T);if([1,2,7,11,15].every(t=>T.filter(x=>C.has(x^t)).length<=2))packs++});
return {fullCircuit,rank4,rank5,pure:{moments:pureMom,survivors,quotientCount,good,hist,packs}}}

if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(a27Independent(),null,2));
