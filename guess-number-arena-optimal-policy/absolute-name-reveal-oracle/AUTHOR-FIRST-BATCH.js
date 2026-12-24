const input={M:Number(process.argv[2]||7)};
const F=[1,1,2,6,24,120,720,5040,40320,362880],pc=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
function info(Q,P,J){let u=10-pc(Q),p=pc(P),mass=0,W=0,n=0;for(let k=0;k<=9;k++){if(P>>k&1||J>>k||p>k)continue;let a=u-(Q>>k&1?0:1),r=k-p;if(r<0||r>a||a<0)continue;let c=F[a]/F[a-r];n+=c;mass+=c*F[9-k];W=Math.max(W,F[9-k]);}return{mass,W,n};}

let M=input.M,memo=new Map();
function V(Q,P,J){let key=(Q*1024+P)*512+J;if(memo.has(key))return memo.get(key);let I=info(Q,P,J);if(!I.n){memo.set(key,0);return 0;}let v=Math.max(0,9*I.W-I.mass);if(pc(Q)<M)for(let x=0;x<10;x++)if(!(Q>>x&1)){let Q1=Q|1<<x,s=V(Q1,P,J);for(let j=0;j<9;j++)if(!(J>>j&1))s+=V(Q1,P|1<<x,J|1<<j);if(s>v)v=s;}memo.set(key,v);return v;}
let best=0,arg=0,rows=[];
for(let Q=1;Q<1024;Q++){let n=pc(Q);if(n>M)continue;let v=0;for(let P=Q;;P=(P-1)&Q){let p=pc(P);if(p<=9)for(let J=0;J<512;J++)if(pc(J)===p){let I=info(Q,P,J);if(I.n)v+=F[p]*Math.max(0,10*I.W-I.mass,V(Q,P,J));}if(!P)break;}if(v>best){best=v;arg=Q;}rows.push({Q,n,v});}
let by=[];for(let n=1;n<=M;n++){let z=rows.filter(x=>x.n===n).sort((a,b)=>b.v-a.v)[0];by.push(z);}console.log(JSON.stringify({M,best,arg,by,states:memo.size}));