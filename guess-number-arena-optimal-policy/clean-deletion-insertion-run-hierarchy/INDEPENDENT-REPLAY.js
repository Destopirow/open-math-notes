function runNative(fixture){
 const fact=n=>{let y=1;for(let j=2;j<=n;j++)y*=j;return y};
 const Y=(w,q)=>q.reduce((s,x)=>s+(w.indexOf(x)>=0?1:0),0);
 function L(w,q){let D=Array.from({length:w.length+1},()=>new Uint8Array(q.length+1));for(let i=1;i<=w.length;i++)for(let j=1;j<=q.length;j++)D[i][j]=w[i-1]===q[j-1]?D[i-1][j-1]+1:Math.max(D[i-1][j],D[i][j-1]);return D[w.length][q.length]}
 function R(w,q){let a=0,out=[];for(let i=0;i<q.length-1;i++){let p=w.indexOf(q[i]);if(p>=0&&p+1<w.length&&w[p+1]===q[i+1])a++;else if(a){out.push(a);a=0}}if(a)out.push(a);return out.sort((a,b)=>a-b).join(',')}
 function G(w,q,k){let r=[0,0];for(let i=0;i<q.length;i++)if(i<w.length&&w[i]===q[i])r[i<k?0:1]++;return r.join(',')}
 function follow(w,node,b,paid){if(node.mode==='S')return node.w.length===w.length&&node.w.every((a,i)=>a===w[i])?b:-1;if(node.mode==='Z')return 0;let len=node.q.length,fee=paid.has(len)?2:1,child=node.children[node.mode==='G'?G(w,node.q,node.c):node.mode==='Y'?Y(w,node.q):R(w,node.q)];if(!child)throw "missing actual label";let n=new Set(paid);n.add(len);return follow(w,child,Math.max(0,b-fee),n)}
 let out=fixture.fixtures.map(f=>({n:f.n,count:0,base:0,rfirst:0,wrongBase:0,wrongR:0,rs:0,bs:0,group:{}})),total=0;
 function visit(w){total++;for(let j=0;j<fixture.fixtures.length;j++){let f=fixture.fixtures[j];if(Y(w,f.q0)!==(f.q0.length+1)/2||Y(w,f.q1)!==f.n-1||L(w,f.q2)!==f.n-1)continue;let paid=new Set([f.q0.length,f.q1.length,f.q2.length]);if(paid.size!==3||f.b!==7||[...paid].reduce((m,k)=>m|1<<k,0)!==f.mask)throw "prefix fee";let o=out[j];o.count++;let a=follow(w,f.base,7,paid),b=follow(w,f.rfirst,7,paid),mul=fact(9-w.length);o.base+=a*mul;o.rfirst+=b*mul;o.bs+=a;o.rs+=b;if(a<0)o.wrongBase++;if(b<0)o.wrongR++;let g=R(w,f.q1);o.group[g]=(o.group[g]||0)+1;}}
 function perm(A,k){let W=A.slice();function go(i){if(i===W.length){visit(W);return}for(let j=i;j<W.length;j++){[W[i],W[j]]=[W[j],W[i]];go(i+1);[W[i],W[j]]=[W[j],W[i]]}}go(0)}
 for(let k=0;k<=9;k++){let A=Array.from({length:10},(_,i)=>i).filter(x=>x!==k),N=A.length;for(let s=0;s<(1<<N);s++){let a=[];for(let i=0;i<N;i++)if(s>>i&1)a.push(A[i]);if(a.length===k)perm(a,k)}}
 let rr=[];for(let n=2;n<=100;n++){let count=new Map;for(let d=0;d<n;d++)for(let p=0;p<n;p++){let pos=new Int16Array(n);let j=0;for(let i=0;i<n;i++){if(i===d){pos[i]=-1;continue;}pos[i]=j+(j>=p?1:0);j++}let run=[],k=0;for(let i=0;i<n-1;i++){if(pos[i]>=0&&pos[i+1]===pos[i]+1)k++;else if(k){run.push(k);k=0}}if(k)run.push(k);let key=run.sort((x,y)=>x-y).join(',');count.set(key,(count.get(key)||0)+1)}rr.push([n,count.size,Math.max(...count.values())])}
 return{total,out,run:rr}}

const data=JSON.parse(require('fs').readFileSync(__dirname+'/NATIVE-RESULTS.json','utf8'));
console.log(JSON.stringify(runNative(data)));
