const seed=Number(process.argv[2]??1);
const result=(function(seed){
'use strict';
const alph='0123456789',W=[];
for(let k of [4,5]){function go(q,M){if(q.length===k){if(k-(M>>1&1)===4)W.push({q,M,k,w:k===4?120:24});return;}for(let z=0;z<10;z++)if(z!==k&&!(M>>z&1))go(q+z,M|1<<z);}go('',0);}
if(W.length!==10080)throw Error('posterior');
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
 if(d===0)return branch({a:'Y',q:'1111223',c:0});
 if(d===1){
 if(S.some(x=>x.k!==k))throw Error('membership type leak');return branch({a:'Y',q:'0000667'+k,c:0});}
 if(S.some(x=>x.k!==k||x.w!==w))throw Error('mixed after data');
 const mask0=S.reduce((t,x)=>t&x.M,1023),mask1=S.reduce((t,x)=>t|x.M,0);
 const extra=[...alph].filter(x=>(mask0^mask1)>>+x&1);const common=[...alph].filter(x=>mask0>>+x&1);
 const maxm=9;const allow=Array.from({length:maxm},(_,i)=>i+1).filter(m=>1+(M>>m&1)<=b);
 function pad(a,q,c=0){for(let m of allow)if(m>=q.length){if(a==='G'&&m>q.length&&q.length<k)continue;let tail=rep(String(k),m-q.length);add(a,q+tail,c);}}
 function g(q){if(q.length===1)add('G',q,1);else for(let c=1;c<q.length;c++)pad('G',q,c);}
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
let p=0,ok=0,wrong=0;for(let t of W){let z=T,b=9,M=1<<9;while(z.a){let m=z.q.length,c=1+(M>>m&1);if(c>b)throw Error('afford');b-=c;M|=1<<m;z=z.next[H(z,t)];if(!z)throw Error('unhandled');}
 if(t.q===z.guess){p+=b*t.w;ok++;}else{p-=t.w;wrong++;}}
if(p!==T.p)throw Error('score');console.log(JSON.stringify({p,ok,wrong,nodes,seed,W:W.length}));return {p,ok,wrong,nodes,T};

})(seed);
if(seed===1&&result.p!==1521504)throw Error('frozen seed replay');
if(process.argv[3])require('node:fs').writeFileSync(process.argv[3],JSON.stringify(result.T));
