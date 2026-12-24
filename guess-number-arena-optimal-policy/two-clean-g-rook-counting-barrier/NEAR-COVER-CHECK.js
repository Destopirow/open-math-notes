const F=[1n];for(let i=1;i<=9;i++)F.push(F[i-1]*BigInt(i));const Q=[{q:"012345678",c:4},{q:"103254769",c:5},{q:"234567890",c:4}],P=[1,10,100,1000,10000,100000];
function label(i,d){let z=0;for(let h=0;h<Q.length;h++){let {q,c}=Q[h];if(q[i]===String(d))z+=P[2*h+(i<c?0:1)]}return z}
function mul(A,B){let C=new Map;for(let [a,x]of A)for(let [b,y]of B)C.set(a+b,(C.get(a+b)||0n)+x*y);return C}
function lit(t){let z=0,cover=0;for(let i=0;i<t.length;i++){z+=label(i,+t[i]);cover+=+(Q[0].q[i]===t[i]||Q[1].q[i]===t[i])}return {z,d:t.length-cover}}
function residual(k,fix){let used=new Set(fix.values()),G=new Map,edges=[],known=0;for(let [i,d]of fix)known+=label(i,d);
 function add(a,b){let j=edges.length;edges.push([a,b,label(a,b-10)]);for(let x of [a,b]){if(!G.has(x))G.set(x,[]);G.get(x).push(j)}}
 for(let i=0;i<k;i++)if(!fix.has(i)){for(let h=0;h<2;h++){let d=+Q[h].q[i];if(d!==k&&!used.has(d))add(i,10+d)}if(!G.has(i))return null}
 let seen=new Set,R=new Map([[known,1n]]),stats=[];
 for(let e=0;e<edges.length;e++)if(!seen.has(e)){let vis=new Set([edges[e][0]]),A=[edges[e][0]];for(let i=0;i<A.length;i++)for(let f of G.get(A[i])){let u=edges[f][0]===A[i]?edges[f][1]:edges[f][0];if(!vis.has(u)){vis.add(u);A.push(u)}}
 let s=A.find(x=>G.get(x).length===1),cycle=s===undefined;if(cycle)s=A[0];let order=[],vert=[s],v=s;for(;;){let f=G.get(v).find(x=>!seen.has(x));if(f===undefined)break;seen.add(f);order.push(f);v=edges[f][0]===v?edges[f][1]:edges[f][0];vert.push(v)}
 let opts=[];
 if(cycle){for(let r=0;r<2;r++)opts.push(order.filter((_,i)=>i%2===r))}
 else if(vert[0]<10&&vert.at(-1)<10)return null;
 else if((vert[0]<10)!==(vert.at(-1)<10)){let r=vert[0]<10?0:1;opts.push(order.filter((_,i)=>i%2===r))}
 else {for(let p=0;p<vert.length;p+=2){let L=[];for(let i=0;i<p;i+=2)L.push(order[i]);for(let i=p+1;i<order.length;i+=2)L.push(order[i]);opts.push(L)}}
 let A0=new Map;for(let O of opts){let row=new Set,col=new Set,z=0;for(let e of O){let [a,b,h]=edges[e];if(row.has(a)||col.has(b))throw Error("bad matching");row.add(a);col.add(b);z+=h}if(row.size!==A.filter(x=>x<10).length)throw Error("uncovered");A0.set(z,(A0.get(z)||0n)+1n)}R=mul(R,A0);stats.push(opts.length)
 }
 return {R,stats}
}
function solve(k,d){let H=new Map,tries=0,live=0,maxOptions=0,fix=new Map,used=new Set;function rec(i,left){if(!left){tries++;let z=residual(k,fix);if(!z)return;live++;maxOptions=Math.max(maxOptions,...z.stats,0);for(let [key,v]of z.R)H.set(key,(H.get(key)||0n)+v*F[9-k]);return}
 for(let p=i;p<=k-left;p++)for(let a=0;a<=9;a++)if(a!==k&&!used.has(a)&&String(a)!==Q[0].q[p]&&String(a)!==Q[1].q[p]){fix.set(p,a);used.add(a);rec(p+1,left-1);used.delete(a);fix.delete(p)}}
 rec(0,d);return {H,tries,live,maxOptions}}
function main(){let A=new Map,rows=[];for(let k=0;k<=9;k++)for(let d=0;d<=Math.min(k,2);d++){let z=solve(k,d);A.set(k+","+d,z.H);rows.push({k,d,tries:z.tries,live:z.live,maxOptions:z.maxOptions,labels:z.H.size,raw:String([...z.H.values()].reduce((a,b)=>a+b,0n))})}
 let B=new Map,N=0,M=0n;function visit(t,k,mask){if(t.length===k){N++;M+=F[9-k];let z=lit(t);if(z.d<=2){let key=k+","+z.d;if(!B.has(key))B.set(key,new Map);let H=B.get(key);H.set(z.z,(H.get(z.z)||0n)+F[9-k])}return}for(let a=0;a<=9;a++)if(a!==k&&!(mask>>a&1))visit(t+a,k,mask|1<<a)}
 for(let k=0;k<=9;k++)visit("",k,0);for(let [key,H]of A){let J=B.get(key)||new Map;if(H.size!==J.size||[...H].some(([z,v])=>J.get(z)!==v))throw Error("near-cover "+key)}
 return {N,M:String(M),rows,totalLabels:rows.reduce((s,x)=>s+x.labels,0),totalTries:rows.reduce((s,x)=>s+x.tries,0),totalLive:rows.reduce((s,x)=>s+x.live,0),raw:String(rows.reduce((s,x)=>s+BigInt(x.raw),0n))}
}
console.log(JSON.stringify(main(),null,2));