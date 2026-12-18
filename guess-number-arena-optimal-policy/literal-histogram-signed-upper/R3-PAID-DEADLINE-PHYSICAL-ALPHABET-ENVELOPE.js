"use strict";
const RR={"1":[[1,1]],"2":[[2,2]],"3":[[3,3]],"4":[[4,4],[3,5]],"5":[[5,5],[4,6]],"6":[[6,6],[5,8]],"7":[[6,9]],"8":[[7,11]],"9":[[8,12]]},YY={"1":[[2,2]],"2":[[3,3]],"3":[[4,4]],"4":[[5,5]],"5":[[6,6]],"6":[[7,7]],"7":[[8,8]],"8":[[8,9]],"9":[[9,10]]};
const genR=()=>{
function certificate(){
const profiles={};const examples={};const counts=[];
const key=new Uint16Array(256);for(let z=0;z<256;z++){let j=0,v=0;for(let i=0;i<8;i++){if(z>>i&1)v+=9**j++;else j=0;}key[z]=v;}
const A=new Int16Array(100);
let q=[];
for(let w=1;w<=9;w++){let F=new Map,n=0;
function run(m){
 n++;A.fill(0);for(let j=1;j<w;j++)if(q[j]!==q[j-1])A[10*q[j-1]+q[j]]|=1<<(j-1);
 let S=new Set,T=new Set;
 for(let a=0;a<10;a++)for(let b=0;b<10;b++)if(a!==b)for(let c=0;c<10;c++)if(c!==a&&c!==b){
 let e=A[10*a+b]|A[10*b+c];S.add(key[e]);for(let d=0;d<10;d++)if(d!==a&&d!==b&&d!==c)T.add(key[e|A[10*c+d]]);
 }
 for(let r of S)T.add(r);
 let id=S.size+','+T.size;if(!F.has(id))F.set(id,q.join(""));
}
function gen(m){if(q.length===w){run(m);return;}for(let d=0;d<=m;d++){q.push(d);gen(Math.max(d+1,m));q.pop();}}
gen(0);
let best=[...F].map(([k,v])=>[k.split(',').map(Number),v]).filter(([p],_,f)=>!f.some(([x])=>x!==p&&x[0]>=p[0]&&x[1]>=p[1]));
profiles[w]=best.map(([p])=>p);examples[w]=best;counts.push(n);
}
return {profiles,examples,counts};}
return certificate();};
const genY=()=>{
function ytable(){
const Y={};
for(let w=1;w<=9;w++){
 let F=new Map;
 function go(p,left,max){
 if(!left){let z=p.concat(Array(10-p.length).fill(0)),S=new Set,T=new Set;for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let k=j+1;k<10;k++){let a=z[i]+z[j]+z[k];S.add(a);for(let l=k+1;l<10;l++)T.add(a+z[l]);}for(let a of S)T.add(a);let id=S.size+','+T.size;if(!F.has(id))F.set(id,p);return;}
 for(let n=1;n<=Math.min(left,max);n++)go(p.concat(n),left-n,n);
 }go([],w,w);
 Y[w]=[...F.keys()].map(x=>x.split(',').map(Number)).filter((p,_,f)=>!f.some(x=>x!==p&&x[0]>=p[0]&&x[1]>=p[1]));
}
return Y;}
return ytable();};
if(process.argv.includes('--tables')){const a=genR(), b=genY();if(JSON.stringify(a.profiles)!==JSON.stringify(RR)||JSON.stringify(b)!==JSON.stringify(YY)||a.counts.reduce((x,y)=>x+y)!==26442)throw Error('skyline');console.log(JSON.stringify(a));}
const HH=(()=>{
"use strict";
const D="0123456789", T=[];
function gen(k,s,m){if(s.length===k){if(k-Number(s.includes("1"))===3)T.push({s,m,k});return;}for(let d=0;d<10;d++)if(d!==k&&!(m>>d&1))gen(k,s+d,m|1<<d);}
for(let k of [3,4])gen(k,"",0);
const k3=T.filter(t=>t.k===3),supports=new Set(T.map(t=>t.m));
if(T.length!==1680||k3.length!==336||supports.size!==112)throw Error('posterior');
let R=new Set;
for(let mask=0;mask<256;mask++){
 let n=[0,0,0],j=0,long=false;
 for(let i=0;i<8;i++){if(!(mask>>i&1)){j=0;continue;}j++;if(j>3){long=true;break;}for(let a=0;a<j;a++)n[a]++;}
 if(!long)R.add(n.join(','));
}
let S=new Set;
for(let u=0;u<=4;u++)for(let v=0;v<=3;v++)for(let w=0;w<=2;w++)
 if(2*u+3*v+4*w<=9)S.add([u+2*v+3*w,v+2*w,w].join(','));
if(R.size!==18||S.size!==18||[...R].some(x=>!S.has(x)))throw Error('R alphabet');
let minG=Infinity;
for(let a=0;a<=3;a++){
 function words(w){if(w.length<a){for(let d of D)words(w+d);return;}
 let h=new Set;for(let {s,m} of k3)if([...w].every((d,i)=>s[i]!==d))h.add(m);
 minG=Math.min(minG,h.size);
 }
 words("");
}
if(minG!==35)throw Error('G zero');
let L=[...Array(5)].map(()=>[0,new Set]); let H=Array.from({length:5},()=>[0,0]);
const q="189023";
function lcs(s,w){let ans=0;for(let M=0;M<1<<s.length;M++){let j=0,v=0;for(let i=0;i<s.length;i++)if(M>>i&1){j=w.indexOf(s[i],j);if(j<0){v=-1;break;}v++;j++;}ans=Math.max(ans,v);}return ans;}
for(let {s,m} of T){let r=lcs(s,q);H[r][s.length-3]++;let h=L[r];h[0]++;h[1].add(m);}
L=L.map(([n,h])=>[n,h.size]);
if(JSON.stringify(L)!==JSON.stringify([[24,4],[554,108],[878,83],[214,44],[10,10]]))throw Error('L physical');
if(lcs("890",q)!==3||lcs("098",q)!==1||lcs("1980",q)!==3)throw Error('ordered example');
return H;
})();
const out=(()=>{
function rr(w,r){let z=0;for(let a=0;a<=4;a++)for(let b=0;b<=3;b++)for(let c=0;c<=2;c++)if((r===3?c===0:true)&&2*a+3*b+4*c<=w)z++;return z;}
function actions(prev,d){let out=[];for(let w=1;w<=9;w++){let c=1+(prev>>w&1);if(c>d)continue;
 out.push(...YY[w].map(([s,t])=>[0,w,0,c,s,t]),[3,w,0,c,1+Math.min(w,3),1+Math.min(w,4)],...RR[w].map(([s,t])=>[2,w,0,c,s,t]));
 if(w===1)out.push([1,w,1,c,2,2]);else for(let u=1;u<w;u++){let g=k=>(Math.min(u,k)+1)*(Math.min(w-u,Math.max(0,k-u))+1);out.push([1,w,u,c,g(3),g(4)]);}
 }return out;}
const hist=HH;
function cap(n,m,d,mask){let best=n?720:m?120:0,sel=null;
 for(let a of actions(mask,d)){let [,w,,c,s,t]=a;
  let u=Math.min(n,s),v=Math.min(m,t-u),z=720*u+120*v;
  if(z>best){best=z;sel=a;}
 }return [best,sel];}

function comp(erase){
 const memo=new Map;
 function A(M,d,k){let key=[M,d,k].join('/');if(memo.has(key))return memo.get(key);let v=1;for(let a of actions(erase?0:M,d)){let [,w,,c,s,t]=a;v=Math.max(v,(k===3?s:t)*A(M|1<<w,d-c,k));}memo.set(key,v);return v;}
 function E(N3,N4,d,M){
  let v=N3?720:N4?120:0,sel=null;
  for(let a of actions(erase?0:M,d)){let [,w,,c,s,t]=a,newM=M|1<<w;
  let ucap=s*A(newM,d-c,3),tcap=t*A(newM,d-c,4);
  let u=Math.min(N3,ucap,tcap),j=Math.min(N4,tcap-u),z=720*u+120*j;
  if(z>v){v=z;sel=[...a,ucap,tcap];}
  }
  return [v,sel];
 }
 let trace=[];for(let d=0;d<=7;d++){let rows=hist.map(([x,y])=>E(x,y,d,(1<<9)|(1<<6)));trace.push([rows.reduce((z,x)=>z+x[0],0),rows]);}
let fixed=hist.map(([N3,N4])=>{
 let M=(1<<9)|(1<<6),v=8*(N3?720:120),sel=null,o=null;
 for(let a of actions(erase?0:M,7)){let [,w,,c,s,t]=a,newM=M|1<<w;let z=0,dv=[];
  for(let d=c;d<=7;d++){let ucap=s*A(newM,d-c,3),tcap=t*A(newM,d-c,4);
  let u=Math.min(N3,ucap,tcap),j=Math.min(N4,tcap-u),g=720*u+120*j;z+=g;dv.push(g);}
 if(z>v){v=z;sel=a;o=dv;}
 }
 return [v,sel,o];
});
return [trace.reduce((z,x)=>z+x[0],0),trace,fixed.reduce((z,x)=>z+x[0],0),fixed];
}
return {comp:[comp(false),comp(true)],hist,fresh:hist.map(([n,m])=>cap(n,m,1,(1<<9)|(1<<6))),erase:hist.map(([n,m])=>cap(n,m,1,0)), rr:Array.from({length:9},(_,i)=>[i+1,rr(i+1,3),rr(i+1,4)])};
})();
if(out.comp.map(x=>[x[0],x[2]].join('/')).join(',')!=='2172120/2165160,2207880/2204880')throw Error('values');
console.log(JSON.stringify(out));