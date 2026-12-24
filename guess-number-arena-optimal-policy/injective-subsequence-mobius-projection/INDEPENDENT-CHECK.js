
const f=[1,1,2,6,24,120,720,5040,40320,362880], pop=new Uint8Array(1024);
for(let i=1;i<1024;i++)pop[i]=pop[i>>1]+(i&1);
const choose=Array.from({length:11},(_,n)=>Array.from({length:11},(_,k)=>k<=n? (k===0||k===n?1:0):0));
for(let n=1;n<=10;n++)for(let k=1;k<n;k++)choose[n][k]=choose[n-1][k-1]+choose[n-1][k];
function fall(a,b){if(b<0||a<b||a<0)return 0;let c=1;for(let i=0;i<b;i++)c*=a-i;return c}
function words(Q){const z=[];function rec(w,m,c){z.push({w,m,c});for(let x=0;x<10;x++)if((Q&(1<<x))&&!(m&(1<<x)))rec([...w,x],m|(1<<x),11*c+x+1)}rec([],0,0);return z}
function lis(w){let a=[];for(let x of w){let i=a.findIndex(y=>y>=x);if(i<0)a.push(x);else a[i]=x}return a.length}
const ts=words(7).map(t=>({...t,r:lis(t.w)}));
function merge(v,V,t,T,common){
 if((V&common)!==(T&common))return 0;
 let a=0,b=0,g=1;
 while(true){
 let i=a;while(i<v.length&&!(common&(1<<v[i])))i++;
 let j=b;while(j<t.length&&!(common&(1<<t[j])))j++;
 g*=choose[i-a+j-b][i-a];
 if(i===v.length||j===t.length)return i===v.length&&j===t.length?g:0;
 if(v[i]!==t[j])return 0;a=i+1;b=j+1;
 }
}
function atom(Q,o){
 const count=new Int32Array(40), U=Q|7,common=Q&7;
 for(const t of ts){let g=merge(o.w,o.m,t.w,t.m,common);if(!g)continue;let P=o.m|t.m,p=pop[P];for(let k=p;k<=9;k++){if(P&(1<<k))continue;let a=10-pop[U]-Number(!(U&(1<<k)));let c=fall(a,k-p)*choose[k][p]*g;if(c)count[10*t.r+k]+=c}}
 return count
}
const states=new Map(),meta=[],sat=Array.from({length:4},()=>({keys:0,positive:0,v:-1e9})),root=[];
for(let m=0;m<=6;m++){let masks=0,nwords=0;for(let Q=0;Q<1024;Q++)if(pop[Q]===m){let W=words(Q), index=new Map(W.map((o,i)=>[o.c,i])),mass=new Int32Array(W.length*4),top=new Int32Array(W.length*4);let n=Array(4).fill(0),raw=Array(4).fill(0);
 for(let i=0;i<W.length;i++){const o=W[i],cnt=atom(Q,o);for(let r=0;r<4;r++){let N=0,T=0,M=0;for(let k=0;k<=9;k++){let c=cnt[r*10+k];N+=c;M+=c*f[9-k];if(c&&!T)T=f[9-k]}mass[i*4+r]=M;top[i*4+r]=T;n[r]+=N;raw[r]+=M;if(m>=1&&m<=4&&o.m===Q&&N){let s=sat[r],v=9*T-M;s.keys++;if(v>0)s.positive++;if(v>s.v){s.v=v;s.mass=M;s.top=T;s.q=o.w.join('');s.n=N;}}}
 }
 if(m===0)for(let r=0;r<4;r++)root.push({n:n[r],raw:raw[r]});else for(let r=0;r<4;r++)if(n[r]!==root[r].n||raw[r]!==root[r].raw)throw Error('partition');
 states.set(Q,{W,index,mass,top});masks++;nwords+=W.length}
 meta.push({m,masks,nwords})
}
const cases=[];
for(let cap=1;cap<=6;cap++){let next=new Map(),fixed=Array(4).fill(0),fixedPost=Array(4).fill(0);
 for(let m=cap;m>=0;m--){let now=new Map();for(const [Q,T] of states){if(pop[Q]!==m)continue;const A=new Int32Array(T.W.length*4),B=new Int32Array(T.W.length*4);
 const ch=[];if(m<cap)for(let x=0;x<10;x++)if(!(Q&(1<<x)))ch.push([x,states.get(Q|(1<<x)).index,next.get(Q|(1<<x))]);
 for(let i=0;i<T.W.length;i++){const o=T.W[i];for(let r=0;r<4;r++){let j=i*4+r;A[j]=Math.max(0,10*T.top[j]-T.mass[j]);B[j]=Math.max(0,(m?9:10)*T.top[j]-T.mass[j])}
 for(const [x,ind,ab] of ch){let ids=[ind.get(o.c)];for(let g=0;g<=o.w.length;g++){let c=0;for(let z=0;z<=o.w.length;z++){if(z===g)c=11*c+x+1;if(z<o.w.length)c=11*c+o.w[z]+1}ids.push(ind.get(c))}
 for(let r=0;r<4;r++){let a=0,b=0;for(const j of ids){a+=ab.A[j*4+r];b+=ab.B[j*4+r]}A[i*4+r]=Math.max(A[i*4+r],a);B[i*4+r]=Math.max(B[i*4+r],b)}
 }}
 if(m===cap)for(let r=0;r<4;r++){let a=0,b=0;for(let i=0;i<T.W.length;i++){a+=A[i*4+r];b+=B[i*4+r]}fixed[r]=Math.max(fixed[r],a);fixedPost[r]=Math.max(fixedPost[r],b)}
 now.set(Q,{A,B});
 }
 next=now;
 }
 const z=next.get(0),A=[...z.A],B=[...z.B];cases.push({cap,fixed,fixedPost,adaptive:A,chargeFirst:B,total:A.reduce((a,b)=>a+b),totalCharge:B.reduce((a,b)=>a+b)})
}
console.log(JSON.stringify({root,meta,sat,cases}));
