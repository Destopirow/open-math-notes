"use strict";
// Only frozen team-generated literal policy data are quoted below. No contestant sources or runtime.
const BASE=[["Y","11267899",0],{"0":[["Y","344555",0],{"0":["T","0"],"1":["T","3"],"2":["T","4"],"3":["T","5"]}],"1":[["Y","222788",0],{"0":["T","6"],"1":["T","7"],"2":["T","8"],"3":["T","2"]}],"2":[["Y","1344555",0],{"0":["T","9"],"1":[["G","0",1],{"0":["T","10"],"10":["T","01"]}],"2":[["G","1",1],{"0":["T","31"],"10":["T","13"]}],"3":[["G","1",1],{"0":["T","41"],"10":["T","14"]}],"4":[["G","1",1],{"0":["T","51"],"10":["T","15"]}]}],"3":[["Y","788",0],{"0":[["G","1",1],{"0":["T","61"],"10":["T","16"]}],"1":[["G","1",1],{"0":["T","71"],"10":["T","17"]}],"2":[["G","1",1],{"0":["T","81"],"10":["T","18"]}]}],"4":[["G","1",1],{"0":["T","91"],"10":["T","19"]}]}];
const T0=[["Y","11267899",0],{"0":[["Y","344555",0],{"0":["T","0"],"1":["T","3"],"2":["T","4"],"3":["T","5"]}],"1":[["Y","222788",0],{"0":["T","6"],"1":["T","7"],"2":["T","8"],"3":["T","2"]}],"2":[["Y","1344555",0],{"0":["T","9"],"1":[["G","0",1],{"0":["T","10"],"10":["T","01"]}],"2":[["G","1",1],{"0":["T","31"],"10":["T","13"]}],"3":[["G","1",1],{"0":["T","41"],"10":["T","14"]}],"4":[["G","1",1],{"0":["T","51"],"10":["T","15"]}]}],"3":[["R","7161616",0],{"0":[["G","18",1],{"0":["T","81"],"10":["T","17"],"11":["T","18"]}],"1":["T","71"],"2":["T","61"],"3":["T","16"]}],"4":[["G","1",1],{"0":["T","91"],"10":["T","19"]}]}];

const result=(()=>{
const alphabet="0123456789", first="023456789";
const targets=[];for(let k of [1,2]){function go(w){if(w.length===k){if([...first].filter(c=>w.includes(c)).length===1) targets.push(w);return;}for(let x of alphabet)if(x!==String(k)&&!w.includes(x))go(w+x);}go("");}
if(targets.length!==25)throw Error('posterior');
const A=Array.from({length:10},()=>Array(26).fill(0)),Q=A.map(a=>[...a]);
for(let b=1;b<=9;b++)for(let n=1;n<26;n++){let v=0;for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++)for(let k=0;k<=n-i-j;k++)v=Math.max(v,A[b-1][i]+A[b-1][j]+A[b-1][k]+A[b-1][n-i-j-k]);Q[b][n]=v;A[b][n]=Math.max(b+1-n,v,0);}
function order(w,t){let j=0,n=0;for(let x of t){let p=w.indexOf(x,j);if(p<0)return 0;j=p+1;n++;}return n;}
function obs(m,q,c,t){if(m==="Y")return [...q].reduce((z,x)=>z+ +t.includes(x),0);if(m==="R"){const n=[];for(let l=2;l<=q.length;l++){let h=0;for(let i=0;i+l<=q.length;i++)h+=+t.includes(q.slice(i,i+l));n.push(h);}return n[0]??0;}if(m==="L"){let b=0;for(let S=1;S<1<<t.length;S++)b=Math.max(b,order(q,[...t].filter((_,j)=>S>>j&1).join("")));return b;}if(m!=="G"||!(q.length===1?c===1:c>0&&c<q.length))throw Error("G cut");return [...t].reduce((z,x,i)=>z+(x===q[i]?(i<c?10:1):0),0);}
function run(tree){let points=0,dist={};for(let t of targets){let n=tree,M=new Set(),b=10,d=0;let charge=w=>{b=Math.max(0,b-1-Number(M.has(w.length)));M.add(w.length);d++;};charge(first);let r=obs("Y",n[0][1],0,t);while(n[0]!=="T"){let [a,H]=n,[m,q,c]=a;let x=obs(m,q,c,t);if(!/^\d{1,9}$/.test(q)||!Object.hasOwn(H,x))throw Error("transcript");charge(q);n=H[x];}if(n[1]!==t)throw Error("wrong");let w=(t.length===1?8:1)*b;points+=w;dist[r]=(dist[r]??0)+w;}return {points,dist};}
const st=(s,p,b)=>Math.max(0,(b+1)*(s?8:1)-8*s-p);
const V=(s,p,b)=>s&&p?Math.max(st(s,p,b),8*Q[b][s]+Q[b][p]):s?8*A[b][s]:A[b][p];
function H(J,b,m,yOnly=false){let s=J.filter(t=>t.length===1).length,p=J.length-s;
if(!s||!p)return V(s,p,b);
let mx=st(s,p,b);for(let i=0;!yOnly&&i<=s;i++)mx=Math.max(mx,8*(A[b-1][i]+A[b-1][s-i])+A[b][p]);
let D=[...new Set(J.join(""))],X=Array(10).fill(0),idx=J.map(t=>[...t].map(Number));
function f(j,w){if(j<D.length){const v=+D[j];for(let q=0;q+w<=9;q++){X[v]=q;f(j+1,w+q);}X[v]=0;return;}
const h=Array.from({length:10},()=>[0,0]);for(let a of idx)h[a.reduce((z,x)=>z+X[x],0)][a.length-1]++;
for(let a=Math.max(1,w);a<=(D.length<10?9:w);a++){let c=b-1-Number(a===9||a===m);mx=Math.max(mx,h.reduce((v,[x,y])=>v+V(x,y,c),0));}
}f(0,0);return mx;}

function exact(J,b,m){
let s=J.filter(t=>t.length===1).length,p=J.length-s;
if(!s||!p)return V(s,p,b);
let base=st(s,p,b),max=[base,base,base],count=[0,0,0];
let A=[...new Set(J.join(""))],abs=[...alphabet].find(d=>!A.includes(d));if(abs!==undefined)A.push(abs);
let [h0,h1]=[new Int32Array(10),new Int32Array(10)];
function val(labels,w,mode){
h0.fill(0);h1.fill(0);for(let n=0;n<J.length;n++)(J[n].length===1?h0:h1)[labels[n]]++;
let z=0,c=b-1-Number(w===9||w===m);for(let i=0;i<10;i++)if(h0[i]+h1[i])z+=V(h0[i],h1[i],c);if(z>max[mode])max[mode]=z;count[mode]++;
}
for(let w=1;w<=9;w++){for(let x of A){if(w===1){val(J.map(t=>Number(t[0]===x)),w,0);continue;}
for(let y of A){val(J.map(t=>2*Number(t[0]===x)+Number(t[1]===y)),w,0);if(w>=3)val(J.map(t=>Number(t[0]===x)+Number(t[1]===y)),w,0);}}}
let pairs=J.filter(t=>t.length===2),R=new Map();
function arcs(j,b){if(j===pairs.length){let L=J.map(t=>R.get(t)??0);for(let w=1+b;w<=9;w++)val(L,w,1);return;}for(let z=0;z+b<9;z++){R.set(pairs[j],z);arcs(j+1,b+z);}}
arcs(0,0);
const names=A.filter(x=>x!=="1"&&x!==abs),D=new Map();
for(let k=0;k<=2;k++){
function pc(i,b){if(i===names.length){
let lab=J.map(t=>{if(t.length===1)return +(D.get(t)!==0);if(!k)return +(D.get(t[0]==="1"?t[1]:t[0])!==0);
const u=D.get(t[0]==="1"?t[1]:t[0]);return u===3||u===(t[0]==="1"?2:1)?2:1;});
for(let w=Math.max(1,b);w<=9;w++)val(lab,w,2);return;}for(let z=0;z<=(k?3:1);z++){const c=(z?1:0)+(k===1&&z===3?1:0);if(b+c>9)continue;D.set(names[i],z);pc(i+1,b+c);}}
pc(0,k);
}
return {best:Math.max(...max,H(J,b,m,true)),max,count,J};
}

const hard=[];let best=0,active=0,profiles=0,lf=0,lcount=0,good=[];
function firstY(P,left){if(P.length<8){for(let j=P.at(-1)??0;j<=left;j++)firstY([...P,j],left-j);return;}const o="03456789";
for(let a=0;a<=left;a++)for(let c=0;c<=left-a;c++){let m=9-left+a+c;if(!m)continue;profiles++;let B=Array.from({length:10},()=>[]);for(let t of targets){let r=0;for(let d of t)r+=d==='1'?a:d==='2'?c:P[o.indexOf(d)];B[r].push(t);}
let b=8-Number(m===9),base=B.reduce((v,J)=>{let n=J.filter(t=>t.length===1).length;return v+8*A[b][n]+A[b][J.length-n]},0);
if(B.every(J=>J.every(t=>t.length===J[0].length))){lcount++;lf=Math.max(lf,base);}
let result=base;if(base>602){active++;result=B.reduce((s,J)=>s+H(J,b,m),0);if(result>605){const h=B.filter(J=>J.length&&J.some(x=>x.length===1)&&J.some(x=>x.length===2)).map(J=>exact(J,b,m));result=B.reduce((s,J)=>s+(!J.length?0:(h.find(o=>o.J===J)?.best??H(J,b,m))),0);hard.push([m,P,a,c,result,h]);}if(result>=605)good.push([m,P,a,c,base,result]);}best=Math.max(best,result);}
}firstY([],9);
return {raw:run(T0),baseline:run(BASE),A:[[A[9][9],A[9][16]],[A[8][9],A[8][16],A[8][8]]],best,active,profiles,lf,lcount,good,hard};})();
if(result.best!==605||result.lf!==600||result.raw.points!==605||result.baseline.points!==602||result.hard.length!==3||result.hard.map(x=>x[4]).join()!=="605,604,604")throw Error(JSON.stringify(result));
console.log(JSON.stringify(result));