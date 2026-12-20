const seed=1;
function simulation(seed,scheme){
'use strict';
const alph='0123456789',W=[];
for(let k of [3,4]){function go(q,M){if(q.length===k){if(k-(M>>1&1)===3)W.push({q,M,k,w:k===3?720:120});return;}for(let z=0;z<10;z++)if(z!==k&&!(M>>z&1))go(q+z,M|1<<z);}go('',0);}
if(W.length!==1680)throw Error('posterior');
let rng0=seed;const rand=n=>{rng0^=rng0<<13;rng0^=rng0>>>17;rng0^=rng0<<5;return (rng0>>>0)%n},pick=a=>a[rand(a.length)];
function rep(a,n){return a.repeat(n)}
function H(Q,t){const {a,q,c}=Q,m=q.length,k=t.k;if(a==='Y'){let v=0;for(let x of q)v+=t.M>>+x&1;return v;}
 if(a==='G'){let u=0,v=0;for(let i=0;i<Math.min(k,m);i++)if(q[i]===t.q[i]){if(i<c)u++;else v++;}return u*10+v;}
 if(a==='R'){let z=0;for(let l=2;l<=Math.min(m,k);l++)for(let j=0;j+l<=m;j++)if(t.q.includes(q.slice(j,j+l)))z+=1<<(4*(l-2));return z;}
 let D=[0,0,0,0,0,0];for(let x of q){let p=0;for(let i=1;i<=k;i++){let b=D[i];D[i]=x===t.q[i-1]?p+1:Math.max(D[i-1],D[i]);p=b;}}return D[k];
}
function split(S,Q){const B=new Map();for(let t of S){let z=H(Q,t),a=B.get(z);if(a)a.push(t);else B.set(z,[t]);}return B;}
const value=(n,b)=>n===1?b:b<=1?b+1-n:Math.max(b+1-n,n*(b-0.68*Math.log(n)-0.25));
let nodes=0;
function solve(S,b,M,d){
 nodes++;const w=S[0].w;let best={p:(b+1-S.length)*w,guess:S[0].q};if(S.length===1||b<=0)return best;
 let k=S[0].k,bank=[],used=new Set();
 const add=(a,q,c=0)=>{let key=a+q+':'+c,m=q.length;if(!used.has(key)&&m>=1&&m<=9&&1+(M>>m&1)<=b){used.add(key);bank.push({a,q,c});}};
 function branch(Q){let A=split(S,Q),nb=b-1-(M>>Q.q.length&1),NM=M|1<<Q.q.length,Z={},score=0;for(let [z,B] of A){let T=solve(B,nb,NM,d+1);score+=T.p;Z[z]=T;}return {p:score,...Q,next:Z};}

 if(d===0){
   if(scheme==='paired')return branch({a:'G',q:'1122',c:2});
   return branch({a:'Y',q:'1111225',c:0});
 }
 if(d===1){
   if(scheme==='paired')return branch({a:'G',q:'22111',c:2});
   if(S.some(x=>x.k!==k))throw Error('type');
   if(scheme==='split')return branch({a:'Y',q:'0000667'+k,c:0});
   let pairs=[];
   for(let x of alph)for(let y of alph)if(x!==y)for(let c=1;c<k;c++)pairs.push({a:'G',q:rep(x,c)+rep(y,8-c),c});
   let z=branch({a:'Y',q:'0000667'+k,c:0});
   const old=z.p;
   let h=pairs.map(Q=>[...split(S,Q).values()].reduce((s,X)=>s+X.length*Math.log(X.length),0)).sort((a,b)=>a-b);
   for(let Q of pairs.map((Q)=>({Q,loss:[...split(S,Q).values()].reduce((s,X)=>s+X.length*Math.log(X.length),0)})).sort((a,b)=>a.loss-b.loss).slice(0,8).map(x=>x.Q)){
      let Z=branch(Q);if(Z.p>z.p)z=Z;
   }
   console.log(JSON.stringify({scaffold:true,n:S.length,old,new:z.p,k,q:[z.a,z.q,z.c]}));return z;
 }
 if(S.some(x=>x.k!==k||x.w!==w))throw Error('mixed after data');
 const mask0=S.reduce((t,x)=>t&x.M,1023),mask1=S.reduce((t,x)=>t|x.M,0);
 const extra=[...alph].filter(x=>(mask0^mask1)>>+x&1);const common=[...alph].filter(x=>mask0>>+x&1);
 const maxm=9;const allow=Array.from({length:maxm},(_,i)=>i+1).filter(m=>1+(M>>m&1)<=b);
 function pad(a,q,c=0){for(let m of allow)if(m>=q.length){if(a==='G'&&m>q.length&&q.length<k)continue;let tail=rep(String(k),m-q.length);add(a,q+tail,c);}}
 function g(q){if(q.length>1) for(let c=1;c<q.length;c++)pad('G',q,c);}
 if(extra.length){let y=extra.map((x,i)=>rep(x,i)).join('');if(y)pad('Y',y);}
 const tries=S.length<6?6:S.length<28?10:S.length<120?16:30;
 for(let i=0;i<tries;i++){
 let t=pick(S),v=pick(S),q=t.q;
 for(let l=k;l>=Math.max(1,k-2);l--)g(q.slice(0,l));
 let G=q.split('').map((x,j)=>rand(4)?x:(v.q[j]||x)).join('');g(G);
 pad('L',q);pad('L',q.split('').reverse().join(''));pad('R',q);
 const z=[...new Set(q+v.q)].join('');
 if(z.length<=9){pad('L',z);pad('L',z.split('').reverse().join(''));}
 const m=pick(allow);if(m===undefined)continue;let R='',L='',Y='';for(let j=0;j<m;j++){R+=pick(q+v.q);L+=j<q.length&&rand(2)?q[j]:pick(q+v.q);Y+=extra.length?pick(extra):pick(q);}
 add('R',R);add('L',L);if(extra.length)add('Y',Y);
 }
 let plans=[];
 for(let Q of bank){let B=split(S,Q);if(B.size<2)continue;let nb=b-1-(M>>Q.q.length&1),p=0;for(let q of B.values())p+=value(q.length,nb);plans.push({p,Q});}
 plans.sort((a,b)=>b.p-a.p);
 for(let {Q} of plans.slice(0,S.length<=2||b<=2?1:d===2?3:1)){let a=branch(Q);if(a.p>best.p)best=a;}
 return best;
}
const T=solve(W,9,1<<9,0);

function raw(a,q,c,t){
 if(a==='Y')return Array.from(q,x=>Number(t.includes(x))).reduce((x,y)=>x+y,0);
 if(a==='G'){if(!(c>0&&c<q.length))throw Error('real G cut');const U=[...q].map((x,i)=>Number(x===t[i]));return 10*U.slice(0,c).reduce((x,y)=>x+y,0)+U.slice(c).reduce((x,y)=>x+y,0);}
 if(a==='R'){
  let z=0;for(let l=q.length;l>=2;l--){let n=0;for(let j=0;j+l<=q.length;j++)for(let i=0;i+l<=t.length;i++)if(q.slice(j,j+l)===t.slice(i,i+l)){n++;break;}
  if(n>=16)throw Error('R packing');z=(z<<4)|n;}return z;}
 let D=Array.from({length:q.length+1},()=>Array(t.length+1).fill(0));
 for(let j=1;j<=q.length;j++)for(let i=1;i<=t.length;i++)D[j][i]=q[j-1]===t[i-1]?1+D[j-1][i-1]:Math.max(D[j-1][i],D[j][i-1]);return D[q.length][t.length];
}
let p=0,ok=0,wrong=0,pos=0,zero=0,by=[0,0],n=0;
function literal(t){
 const k=t.length;if(t.includes(String(k))||raw('Y','023456789',0,t)!==3)return;
 n++;let z=T,b=10,P=0,w=k===3?720:120;
 const ask=(a,q,c=0)=>{b=Math.max(0,b-1-(P>>q.length&1));P|=1<<q.length;return raw(a,q,c,t);};
 if(ask('Y','023456789')!==3)throw Error('true root');
 while(z.a){let m=z.q.length,c=1+(P>>m&1);if(c>b)throw Error('afford');let h=ask(z.a,z.q,z.c);z=z.next[h];if(!z)throw Error('unhandled');}
 if(t===z.guess){p+=b*w;by[k-3]+=b*w;ok++;if(b)pos++;else zero++;}else{p-=w;by[k-3]-=w;wrong++;}
}
function play(t,u){literal(t);if(t.length===4)return;for(let d=0;d<10;d++)if(!(u>>d&1))play(t+d,u|1<<d);}
play('',0);
if(n!==1680)throw Error('independent prior');
if(p!==T.p)throw Error('score');console.log(JSON.stringify({p,ok,wrong,pos,zero,nodes,seed,scheme,by,W:W.length}));return {p,ok,wrong,nodes,T};

}
for(let v of ['split'])simulation(1,v);
