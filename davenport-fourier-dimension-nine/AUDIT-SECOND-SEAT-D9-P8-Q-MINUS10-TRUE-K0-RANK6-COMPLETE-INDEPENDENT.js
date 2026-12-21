(()=>{
const bit=n=>n?1^bit(n&(n-1)):0, pc=n=>n?1+pc(n&(n-1)):0;
function span(v){let a=[0];for(let x of v)if(!a.includes(x))a=a.concat(a.map(y=>y^x));return a}
const R=Array.from({length:9},(_,w)=>Array.from({length:4},(_,j)=>{let l=[];for(let p=-17;p<=15;p+=4)for(let c=-6;c<=6;c+=2)for(let f=0;f<=16;f+=2)if(!((c-6+2*(j>>1))%4)&&!((f-2*(j&1))%4)&&(2*p+c)**2+f*f===85-12*w+3*p*p)l.push(f*f);return Math.min(...l)}));
let out={};for(let a=0;a<=8;a++)for(let b=0;b<=8-a;b++)for(let c=b;c<=8-a-b;c++){let d=8-a-b-c;if(d<c||b+c<2)continue;
let colors=[...Array(a).fill(0),...Array(b).fill(1),...Array(c).fill(2),...Array(d).fill(3)],V=[];for(let x=0;x<256;x++)if(colors.reduce((z,k,i)=>z^((x>>i&1)?k:0),0)===0&&!span(V).includes(x))V.push(x);
let U=colors.map((_,i)=>V.reduce((z,v,j)=>z|((v>>i&1)<<j),0)), omega=U.reduce((x,y)=>x^y), W=Array.from({length:256},(_,x)=>U.reduce((z,y)=>z+bit(x&y),0)),count=0,keep=[];
for(let t=0;t<256;t++){let M=W.map((w,x)=>x?R[w][2*bit(x&(t^omega))+bit(x&t)]:256), anti=M.reduce((s,m,x)=>s+(bit(x&t)?m:0),0);if(M.reduce((x,y)=>x+y)>4096||anti>2048)continue;if(t)count++;if(!t&&W.includes(7))continue;
if(t&&anti===2048){let good=true;for(let y=1;y<256;y++)if(y!==t){let A=M.reduce((s,m,x)=>s+(bit(x&t)?(bit(x&y)?-m:m):0),0)/128, B=4+6*U.filter(z=>z===(A<0?(y^t):y)).length;if(Math.abs(A)>B){good=false;break}}if(!good)continue;}keep.push(t);}
out[[a,b,c,d].join("")]=[count,keep.length>8?keep.length:keep];}console.log(out);
})();
(()=>{

const parity=n=>n?1^parity(n&(n-1)):0, pc=n=>n?1+pc(n&(n-1)):0;
function table(K,t){let u=K.reduce((x,k)=>x^k,t);return Array.from({length:256},(_,x)=>{let L=[],w=K.reduce((s,k)=>s+parity(x&k),0);for(let p=-17;p<19;p+=4)for(let c=-6;c<=6;c+=2)for(let f=-16;f<=16;f+=2)if(!((c-6+2*parity(x&u))%4)&&!((f+2*parity(x&t))%4)&&(2*p+c)**2+f*f===85-12*w+3*p*p)L.push([f*f,((19-p)>>2&1)|((6-c)>>2&1)*2|((16-f)>>2&1)*4]);return L})}
const M=Array.from({length:256},(_,x)=>{let v=BigInt(x),i=8n;for(let a=1;a<256;a*=2)for(let b=2*a;b<256;b*=2){if((x&a)&&(x&b))v|=1n<<i;i++}return v;});
const rows=Array.from({length:256},(_,x)=>Array.from({length:8},(_,l)=>[0,1,2].reduce((z,j)=>z^((l>>j&1)?M[x]<<BigInt(1+36*j):0n),0n)));
function check(T,G){let B={};for(let x=1;x<256;x++){let vals=T[x].filter(([q])=>G[x]<0||q===G[x]).map(z=>z[1]);if(!vals.length)return false;
for(let l=1;l<8;l++){let b=parity(l&vals[0]);if(vals.some(y=>parity(l&y)!==b))continue;let r=rows[x][l]|BigInt(b);while(r>1n){let key=r.toString(2).length;if(!B[key]){B[key]=r;break}r^=B[key]}if(r===1n)return false;}}return true}
let out={};for(let [n,K,t,d] of [[4112,[1,2,4,8,48,48,16,32],15,48],[4022,[1,2,4,8,16,16,32,32],63,48]]){let T=table(K,t),G=T.map((r,x)=>parity(x&t)?Math.min(...r.map(z=>z[0])):-1);
if(n===4112){out[n]=check(T,G);continue}
let Z=G.flatMap((r,x)=>r>=0&&parity(x&d)?[x]:[]), A={4:new Set(),8:new Set()}, counts={4:[0,0],8:[0,0]};
for(let a of Z)for(let b of Z)if(a<b)for(let c of Z)if(b<c){let q=[a,b,c,a^b^c].sort((x,y)=>x-y);if(q[0]!==a||q[1]!==b||q[2]!==c)continue;A[4].add(q.join());for(let e of Z)if(!q.includes(e)){let v=q.concat(q.map(x=>x^a^e)).sort((x,y)=>x-y);A[8].add(v.join())}}
for(let h of [4,8])for(let f of A[h]){let V=f.split(',').map(Number);if(!V.every(x=>T[x].some(z=>z[0]===G[x]+256/h)))continue;counts[h][0]++;let H=G.slice();for(let x of V)H[x]+=256/h;if(check(T,H))counts[h][1]++}
out[n]=[A[4].size,A[8].size,counts];}
console.log(out);
})();
(()=>{

const parity=n=>n?1^parity(n&(n-1)):0, pc=n=>n?1+pc(n&(n-1)):0;
function table(K,t){let u=K.reduce((x,k)=>x^k,t);return Array.from({length:256},(_,x)=>{let L=[],w=K.reduce((s,k)=>s+parity(x&k),0);for(let p=-17;p<19;p+=4)for(let c=-6;c<=6;c+=2)for(let f=-16;f<=16;f+=2)if(!((c-6+2*parity(x&u))%4)&&!((f+2*parity(x&t))%4)&&(2*p+c)**2+f*f===85-12*w+3*p*p)L.push([f*f,((19-p)>>2&1)|((6-c)>>2&1)*2|((16-f)>>2&1)*4]);return L})}
const M=Array.from({length:256},(_,x)=>{let v=BigInt(x),i=8n;for(let a=1;a<256;a*=2)for(let b=2*a;b<256;b*=2){if((x&a)&&(x&b))v|=1n<<i;i++}return v;});
const rows=Array.from({length:256},(_,x)=>Array.from({length:8},(_,l)=>[0,1,2].reduce((z,j)=>z^((l>>j&1)?M[x]<<BigInt(1+36*j):0n),0n)));
function check(T,G){let B={};for(let x=1;x<256;x++){let vals=T[x].filter(([q])=>G[x]<0||q===G[x]).map(z=>z[1]);if(!vals.length)return false;
for(let l=1;l<8;l++){let b=parity(l&vals[0]);if(vals.some(y=>parity(l&y)!==b))continue;let r=rows[x][l]|BigInt(b);while(r>1n){let key=r.toString(2).length;if(!B[key]){B[key]=r;break}r^=B[key]}if(r===1n)return false;}}return true}
for(let [n,K,t,d] of [[5111,[1,2,4,8,16,32,32,32],31,32],[4112,[1,2,4,8,48,48,16,32],31,32],[4112,[1,2,4,8,48,48,16,32],47,16],[4112,[1,2,4,8,48,48,16,32],15,48],[4022,[1,2,4,8,16,16,32,32],63,48]]){let T=table(K,t),A=T.flatMap((r,x)=>parity(x&t)?[[x,Math.min(...r.map(z=>z[0]))]]:[]);console.log([n,t,A.reduce((s,[x,q])=>s+q,0),A.reduce((s,[x,q])=>s+(parity(x&d)?-q:q),0)/128,A.filter(([x,q])=>parity(x&d)&&q===36).map(z=>z[0]),Array.from({length:256},(_,y)=>A.reduce((s,[x,q])=>s+(parity(x&y)?-q:q),0)%256).every(z=>z===0)]);}
for(let K of [[1,1,62,2,4,8,16,32],[3,1,2,60,4,8,16,32],[7,1,2,4,56,8,16,32]]){let o={};for(let t=0;t<64;t++){let n=0;for(let x=1;x<64;x++)if([2,4].includes(K.reduce((z,k)=>z+parity(x&k),0))&&!parity(x&t))n++;o[n]=(o[n]||0)+1;if(n===20){let T=table(K,t);console.log([t,T.reduce((z,R,x)=>z+(parity(x&t)?Math.min(...R.map(a=>a[0])):0),0)])}}console.log(o)}
for(let K of [[2,8,3,12,16,32,1,4],[1,2,12,4,8,48,16,32]]){let T=table(K,0);let vals={};for(let x=1;x<256;x++){let w=K.reduce((z,k)=>z+parity(x&k),0);vals[w]??=new Set();for(let [f] of T[x]) vals[w].add(Math.sqrt(f))}console.log(Object.fromEntries(Object.entries(vals).map(([v,s])=>[v,[...s]])));}
})();