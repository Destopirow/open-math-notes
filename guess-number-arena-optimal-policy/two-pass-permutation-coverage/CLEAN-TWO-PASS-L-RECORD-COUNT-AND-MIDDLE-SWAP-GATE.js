"use strict";
const F=[1,1,2,6,24,120,720,5040,40320,362880],mass=k=>F[9-k],D="0123";
const P=[],G=Array(16).fill(0n);
function pgen(t,M){let i=P.length;P.push([t,M]);G[M]|=1n<<BigInt(i);if(t.length<4)for(let d=0;d<4;d++)if(!(M>>d&1))pgen(t+d,M|1<<d);}
pgen("",0);const FULL=(1n<<BigInt(P.length))-1n,pc=n=>n.toString(2).replaceAll("0","").length;
const pool=[...Array(64).keys()];
function l(q,t){let a=new Uint8Array(q.length+1);for(let c of t){let p=0;for(let i=1;i<=q.length;i++){let x=a[i];a[i]=c===q[i-1]?p+1:Math.max(a[i],a[i-1]);p=x;}}return a.at(-1);}
function partition(f){let H=new Map;P.forEach(([s,m],i)=>{let r=f(s,m);H.set(r,(H.get(r)||0n)|(1n<<BigInt(i)));});return H;}
const bank=[],dup=new Set;
let arr=Array(4).fill(0);function gen(i,w){if(i===4){
 if(w<1)return;
 let v=arr.map((x,j)=>String(j).repeat(x)).join(""),H=partition((s,M)=>arr.reduce((z,a,j)=>z+((M>>j&1)?a:0),0));
 let sig=[w,...[...H.values()].sort((a,b)=>a>b?1:-1)].join("|");if(!dup.has(sig)){dup.add(sig);bank.push({mode:"Y",q:v,w,H});}return;
}
for(let j=0;j+w<=9;j++){arr[i]=j;gen(i+1,j+w);}}gen(0,0);
let rev;
const mux=Array.from({length:16},(_,a)=>pool.flatMap(b=>{let m=a|(b<<4),k=pc(m);return k<10&&!(m>>k&1)?[[m,k,F[k]/F[pc(a)]]]:[];}));
const rankMemo=new Map;
function props(A){
 let old=rankMemo.get(A);if(old)return old;
 let F=[],W=0,w=0;
 for(let a=0;a<16;a++){let n=pc(A&G[a]);if(!n)continue;F.push(a);
  for(let [m,k,c]of mux[a]){W+=c*n*mass(k);w=Math.max(w,mass(k));}}
 old={F,W,w};rankMemo.set(A,old);return old;
}
const UP=Array.from({length:10},()=>Array(10).fill(1));
for(let k=0;k<=9;k++)for(let m=1;m<=9;m++){
 const S=new Set;
 for(let a=0;a<1<<(m-1);a++){let pp=a.toString(2).split(/0+/).filter(Boolean).map(s=>s.length).sort();if(pp.every(v=>v<k))S.add(pp.join());}
 const g=m===1?Math.min(k,1)+1:Math.max(...Array.from({length:m-1},(_,i)=>(Math.min(k,i+1)+1)*(1+Math.max(0,Math.min(m,k)-i-1))));
 UP[k][m]=Math.max(1+Math.min(k,m),g,S.size);
}
const memoC=new Map,memoS=new Map;
function C(k,p,b){let key=[k,p,b].join(),v=memoC.get(key);if(v!==undefined)return v;v=1;
 for(let w=1;w<=9;w++){let a=b-1-(p>>w&1);if(a>=0)v=Math.max(v,UP[k][w]*C(k,p|1<<w,a));}memoC.set(key,v);return v;}
function S(k,p,b){let key=[k,p,b].join(),v=memoS.get(key);if(v!==undefined)return v;v=b;
 for(let w=1;w<=9;w++){let a=b-1-(p>>w&1);if(a>0)v=Math.max(v,UP[k][w]*S(k,p|1<<w,a));}memoS.set(key,v);return v;}
const closure=new Map;
function close(A,M,b){
 let key=[A,M,b].join(),x=closure.get(key);if(x)return x;
 let [a]=props(A).F,n=pc(A);if(props(A).F.length!==1)throw Error('close');
 const groups=[...Array(8)].map(()=>[]);for(let [m,k,h]of mux[a])groups[(m>>4)&7].push([m,k,h*n]);
 function now(b,M){let w=0;for(let [m,k,c]of M)w=Math.max(w,mass(k));return Math.max(0,(b+1)*w-M.reduce((z,[m,k,c])=>z+mass(k)*c,0));}
 function t(b,M,K){
  let ans=now(b,M),or=ans;
  for(let a=7;a<=9;a++){let bb=b-1-(K>>a&1);if(bb<=0)continue;let v=0,h=0;
    for(let [m,k,c]of M){v+=mass(k)*Math.min(bb*c,S(k,K|1<<a,bb),Array.from({length:bb},(_,j)=>Math.min(c,C(k,K|1<<a,j))).reduce((s,z)=>s+z,0));
    h+=mass(k)*bb*c;}
    ans=Math.max(ans,v);or=Math.max(or,h);
  }return [ans,or];
 }
 let rem=now(b,groups.flat()),O=rem;
 for(let a=7;a<=9;a++){let bb=b-1-(M>>a&1);if(bb<=0)continue;let v=0,h=0;
  for(let T of groups){let [s,u]=t(bb,T,M|1<<a);v+=s;h+=u;}
  rem=Math.max(rem,v);O=Math.max(O,h);}
 x=[rem,O];closure.set(key,x);return x;
}
let memo=new Map,did=0;
function opt(A,M,b,s,rv){
 if(!A||b<=0)return [0,0];
 let key=[A,M,b,s,+rv].join("|"),old=memo.get(key);if(old)return old;did++;
 let R=props(A),v=Math.max(0,(b+1)*R.w-R.W),o=v;
 if(R.F.length===1){const [x,y]=close(A,M,b);v=Math.max(v,x);o=Math.max(o,y);}
 else if(s&&b>1){
  let U=rv?[...bank,rev]:bank,seen=new Set;
  for(let x of U){
   let d=1+(M>>x.w&1),bb=b-d;if(bb<=0)continue;
   let B=[...x.H.values()].map(q=>q&A).filter(Boolean);if(B.length<=1)continue;
   let nrv=rv&&x!==rev,k=[x.w,+nrv,...B.sort((a,b)=>a>b?1:-1)].join();
   if(seen.has(k))continue;seen.add(k);
   let a=0,c=0;for(let y of B){let [i,j]=opt(y,M|1<<x.w,bb,s-1,nrv);a+=i;c+=j;}v=Math.max(v,a);o=Math.max(o,c);
  }
 }
 old=[v,o];memo.set(key,old);return old;
}

function permutations(t){return !t?[""]:[...t].flatMap(a=>permutations(t.replace(a,"")).map(b=>a+b));}
let res=[];
for(let q0 of permutations("0123")){
 const q="0123"+q0,r=("3210"+[...q0].reverse().join("")).padEnd(9,q0[0]);
 rev={mode:"L",q:r,w:9,H:partition(t=>l(r,t))};
 memo.clear();let H=partition(t=>l(q,t));
 for(let d of [3]){
  let rows=[...H.entries()].map(([r,A])=>[r,props(A).W,...opt(A,1<<8,9,d,true)]);
  res.push({q,r,d,rows,total:[2,3].map(i=>rows.reduce((s,x)=>s+x[i],0))});
 }
}
if(res.length!==24||bank.length!==331||Math.max(...res.map(x=>x.total[0]))!==14196353||res.find(x=>x.q==="01230123").total[0]!==14191709)throw Error('family cap');
console.log(JSON.stringify({bank:bank.length,did,memo:memo.size,closure:closure.size,res}));
