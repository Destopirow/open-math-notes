function bin(n,k){if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n+1-i)/BigInt(i);return a}
function fac(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
function check(v,E){let N=E.length;let q1=E.map(e=>e[0]),q2=E.map(e=>e[1]),cut=N>>1, hist=Array(N+1).fill(0n),joint=new Map();
let T=0;function visit(s,m,a,b,c,d){if(s===N){let k=[a,b,c,d].join(',');hist[a+b+c+d]++;joint.set(k,(joint.get(k)||0)+1);T++;return}for(let x=0;x<N;x++)if(!(m>>x&1)){let l=s<cut;visit(s+1,m|1<<x,a+(l&&x===q1[s]),b+(!l&&x===q1[s]),c+(l&&x===q2[s]),d+(!l&&x===q2[s]));}}
visit(0,0,0,0,0,0);
let rook=Array.from({length:v+1},(_,j)=>hist.reduce((s,h,i)=>s+h*bin(i,j),0n)/fac(N-j));
let deg=Array(v).fill(0);for(let [a,b] of E){deg[a]++;deg[b]++}
let M=Array((v>>1)+1).fill(0n);function match(i,m,j){if(i===E.length){M[j]++;return}match(i+1,m,j);let [a,b]=E[i],bts=(1<<a)|(1<<b);if(!(m&bts))match(i+1,m|bts,j+1)}match(0,0,0);
let d=BigInt(deg[0]), recovered=[];
for(let j=0;j<M.length;j++){let val=rook[2*j];for(let h=0;h<j;h++)val-=(-1n)**BigInt(h)*recovered[h]*bin(v-2*h,2*j-2*h)*d**BigInt(2*j-2*h);recovered[j]=val*(-1n)**BigInt(j)}
if(M.some((x,i)=>x!==recovered[i]))throw Error('recover');
return {v,E,q1:q1.join(''),q2:q2.join(''),cut,N,T,labels:joint.size,hist:hist.map(String),rook:rook.map(String),M:M.map(String),recovered:recovered.map(String)}}
function orient(v,E){let F=[...E.map(e=>[...e])]; for(let x=0;x<v;x+=2)F.push([x,x+1]);let used=new Set,sign=[];for(let s=0;s<v;s++){let w=s;for(;;){let i=F.findIndex(([a,b],i)=>!used.has(i)&&(a===w||b===w));if(i<0)break;used.add(i);let z=F[i][0]===w?F[i][1]:F[i][0];sign[i]=[w,z];w=z}if(w!==s)throw Error('not Euler closed')}return sign.slice(0,E.length)}
let graphs=[[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],Array.from({length:3},(_,x)=>Array.from({length:3},(_,y)=>[x,y+3])).flat(),[[0,1],[1,2],[0,2],[3,4],[4,5],[3,5],[0,3],[1,4],[2,5]]];let fixtures=graphs.map((E,i)=>{let v=i?6:4;let D=orient(v,E);for(let lane=0;lane<2;lane++){let c=Array(v).fill(0);for(let e of D)c[e[lane]]++;if(c.some(x=>x<1||x>2))throw Error('bad orientation')}return check(v,D)});console.log(JSON.stringify(fixtures,null,2));