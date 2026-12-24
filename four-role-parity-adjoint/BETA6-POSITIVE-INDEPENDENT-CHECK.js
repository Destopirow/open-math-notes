function verify(){
const S=(x)=>{let b=0;while(x){b^=1;x&=x-1}return b?-1:1};
function F(v){let a=v.slice();for(let k=1;k<8;k<<=1)for(let i=0;i<8;i+=2*k)for(let j=0;j<k;j++){let x=a[i+j],y=a[i+j+k];a[i+j]=x+y;a[i+j+k]=x-y;}return a}
const inv=a=>{let v=F(a);return v.every(x=>x%8===0)?v.map(x=>x/8):null};
function rank(A,C){let o=A.findIndex(x=>x>0),span=new Set([0]);const add=x=>{for(let y of [...span])span.add(x^y)};for(let i=0;i<8;i++){if(A[i])add(i^o);if(C[i])add((8+i)^o)}return span.size===16}
function comps(base,total){let slack=total-base.reduce((s,x)=>s+Math.abs(x),0),out=[],x=base.map(Math.abs);if(slack<0||slack%2)return out;let temp=x.slice();function rec(i,t){if(i===7){temp[i]=x[i]+2*t;out.push(temp.slice());return}for(let j=0;j<=t;j++){temp[i]=x[i]+2*j;rec(i+1,t-j)}}rec(0,slack/2);return out}
let unique=new Map(),stats={profile:[0,0],distinct:[0,0],joined:[0,0],hits:[0,0]};let hits=new Map();
for(let h=0;h<3;h++){
let A=h===0?[1,1,1,1,0,0,0,0]:h===1?[2,2,0,0,0,0,0,0]:[4,0,0,0,0,0,0,0],alphas=[];
if(h===0){for(let k=0;k<16;k++)if(S(k)<0)alphas.push(A.map((a,i)=>a?S(k&(1<<i)):0))}else {for(let j=0;j<(h===1?2:1);j++)for(let s of [-2,2])alphas.push(A.map((_,i)=>i===j?s:0))}
let AH=F(A),prof=new Map();
for(let a of alphas)for(let b=0;b<8;b++)for(let s of [-1,1]){
function record(p,q,m){stats.profile[m]++;let key=JSON.stringify([m,b,p,q]);let t=prof.get(key);if(t)t.mult++;else prof.set(key,{m,b,p,q,mult:1})}
record([-1,0,0,0,0,0,0,0],[2,0,0,0,0,0,0,0],0);
let signs=F(a).map((x,i)=>x/2*s*S(i&b)),pp=[],qq=[];
function scan(i){if(i===8){let p=inv(pp),q=inv(qq);if(p&&q)record(p,q,1);return}let pairs=signs[i]>0?[[9,-12]]:[[-3,12],[1,-8]];for(let [x,y]of pairs){pp[i]=x;qq[i]=y;scan(i+1)}}scan(0);
}
for(let {m,b,p,q,mult} of prof.values()){stats.distinct[m]++;let Cs=comps(p,15).filter(C=>rank(A,C)),Ds=comps(q,14).filter(D=>!m||D[0]>0);if(!Cs.length||!Ds.length)continue;let Ch=Cs.map(F),Dh=Ds.map(F);
for(let e=0;e<8;e++){
let B=Array(8).fill(0);B[b]+=6;B[e]+=2;let BH=F(B),ac=AH.map((a,i)=>a+2*BH[i]),ad=AH.map((a,i)=>2*a+BH[i]),rhs=AH.map((a,i)=>(i===0?512:0)+3*a);
let map=new Map();for(let j=0;j<Ds.length;j++){if(!rank(B,Ds[j]))continue;let key=Dh[j].map((v,t)=>v*ad[t]).join(",");if(!map.has(key))map.set(key,[]);map.get(key).push(j)}
for(let i=0;i<Cs.length;i++){stats.joined[m]+=mult;let key=Ch[i].map((v,t)=>rhs[t]-ac[t]*v).join(",");for(let j of map.get(key)||[]){stats.hits[m]+=mult;let row=[h,b,e,Cs[i],Ds[j]],rkey=JSON.stringify(row);if(m)throw Error("anomaly hit");unique.set(rkey,row)}}
}}
}
let pair=0,final=0,types={},term=[];
for(let row of unique.values()){let[h,b,e,C,D]=row;if(h!==1)throw Error("h");for(let p0 of [-1,0,1])for(let q0 of [0,-1]){if(p0&&q0)continue;let d=1-p0-2*q0;if(d<0||p0&&C[0]<1||q0&&D[0]<3)continue;let X=C.slice(),Y=D.slice();X[0]+=1+2*p0;Y[0]+=4-4*q0;let qpair=[],ok=true;for(let j=0;j<8;j+=2){let a=(Y[j]+Y[j+1]-X[j^b]-X[j^b^1])/2;if(a<0||!Number.isInteger(a)||2*a>D[j]+D[j+1]-(j===0?(q0===-1?4:2):0)){ok=false;break}qpair.push(a)}if(!ok||qpair.reduce((s,x)=>s+x,0)!==d)continue;pair++;types[p0+","+q0]=(types[p0+","+q0]||0)+1;if(p0===1||q0!==0)throw Error("origin");let witnesses=[];for(let j=1;j<8;j++)if(!D[j]){let u=b^j;if(X[u]%4!==0||X[u^1]%4!==0)witnesses.push(j)}if(!witnesses.length)final++;term.push({row,p0,q0,d,qpair,witnesses})}}
return{stats,unique:[...unique.values()],pair,types,final,term};
}
console.log(JSON.stringify(verify(),null,2));
