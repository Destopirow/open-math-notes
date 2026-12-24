function evaluate(A,fans,tree,queries,leaves){
 const F=[1,1,2,6,24,120,720,5040,40320,362880],H=new Map,U=new Map;
 const fee=(paid,w)=>paid>>w&1?2:1;
 // Gifted hull constructed by slope-maximizing walk (not author's stack), with exact integer coordinates.
 function hull(k,b,m){if(b===0)return [[0,0]];let key=k+":"+b+":"+m;if(H.has(key))return H.get(key);let pts=new Map([[0,0],[1,b]]);for(let w=1;w<=9;w++){let B=b-fee(m,w);if(B<=0)continue;let f=fans[k][w];for(let [x,y] of hull(k,B,m|1<<w)){let X=x*f,Y=y*f;pts.set(X,Math.max(pts.get(X)??0,Y))}}
 let P=[...pts.entries()].sort((a,b)=>a[0]-b[0]),out=[[0,0]],i=0;
 for(;;){let a=P[i],j=-1;for(let r=i+1;r<P.length;r++){let b=P[r];if(b[1]<=a[1])continue;if(j<0){j=r;continue}let c=P[j];let L=BigInt(b[1]-a[1])*BigInt(c[0]-a[0]),R=BigInt(c[1]-a[1])*BigInt(b[0]-a[0]);if(L>=R)j=r}
 if(j<0)break;out.push(P[j]);i=j}
 H.set(key,out);return out}
 function frac(k,n,b,m){let h=hull(k,b,m),a=h[0];for(let j=1;j<h.length;j++){let p=h[j];if(n<=p[0])return[BigInt(a[1])*BigInt(p[0]-n)+BigInt(p[1])*BigInt(n-a[0]),BigInt(p[0]-a[0])];a=p}return[BigInt(a[1]),1n]}
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a};
 function value(k,b,m){if(b<=0)return 0;let key=k+":"+b+":"+m;if(U.has(key))return U.get(key);let best=BigInt(Math.max(0,b+1-F[k]));for(let w=1;w<=9;w++){let B=b-fee(m,w);if(B<=0)continue;for(let h of A[k][w]){let a=0n,d=1n;for(let n of h){let [x,y]=frac(k,n,B,m|1<<w);a=a*y+x*d;d*=y;let g=gcd(a,d);a/=g;d/=g}let v=a/d;if(v>best)best=v}}
 U.set(key,Number(best));return Number(best)}
 function getY(m,q){let y=0;for(let x of q)y+=m>>x&1;return y}
 function follow(m){let b=10,paid=0,node=tree;while(node.mode==='Y'){let w=node.q.length;b=Math.max(0,b-fee(paid,w));paid|=1<<w;let y=getY(m,node.q);node=node.children[y];if(!node)throw "tree missing"}if(node.mode!=="order"||node.support!==m)throw "tree wrong support";return{b,paid}}
 let S=[];for(let m=0;m<1024;m++){let k=0,x=m;while(x){x&=x-1;k++}if(k<=9&&!(m>>k&1))S.push({m,k})}
 let fixed=[];function rec(ss,b,m,d){if(ss.length===1){let{k,m:s}=ss[0];fixed.push({m:s,k,b,paid:m,v:value(k,b,m)*F[9-k]});return}let q=queries[d];if(!q)throw "unresolved support";let g=new Map;for(let s of ss){let y=getY(s.m,q);if(!g.has(y))g.set(y,[]);g.get(y).push(s)}for(let s of g.values())rec(s,b-fee(m,q.length),m|1<<q.length,d+1)}
 rec(S,10,0,0);
 let out=[];for(let {m,k} of S){let {b,paid}=follow(m);out.push({m,k,b,paid,v:value(k,b,paid)*F[9-k]})}
 let perLength=Array(10).fill(0),fixedLength=Array(10).fill(0);for(let s of out)perLength[s.k]+=s.v;for(let s of fixed)fixedLength[s.k]+=s.v;
 let saved=new Map(leaves.map(x=>[x.m,x])),states=0,mismatch=[];for(let f of out){let a=saved.get(f.m);if(!a||a.k!==f.k||a.b!==f.b||a.paid!==f.paid)states++;if(a?.v!==f.v)mismatch.push({m:f.m,v:f.v,old:a?.v})}
 return{fixed:fixedLength.reduce((s,v)=>s+v,0),score:perLength.reduce((s,v)=>s+v,0),perLength,fixedLength,states,mismatch,leaves:out,cache:{h:H.size,u:U.size}}}

const fs=require('fs'),p=__dirname;const rd=n=>JSON.parse(fs.readFileSync(p+'/'+n,'utf8'));const expected=Array.from({length:10},(_,k)=>rd('ALL-'+k+'-0.json').A.concat(rd('ALL-'+k+'-7.json').A));
const A=expected.map(row=>row.map(ls=>ls.map(p=>p.h))),I=rd('INPUT.json'),tree=rd('TREE.json'),leaves=rd('LEAVES.json');let old=evaluate(A,I.fans,tree,I.queries,leaves),fans=A.map(row=>row.map(ls=>ls.length?Math.max(...ls.map(h=>h.length)):1)),exact=evaluate(A,fans,tree,I.queries,leaves);console.log(JSON.stringify({old,fans,exact}));