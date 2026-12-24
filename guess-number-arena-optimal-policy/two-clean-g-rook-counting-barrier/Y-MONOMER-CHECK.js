const F=[1n];for(let i=1;i<=9;i++)F.push(F[i-1]*BigInt(i));const B=[1,10,100,1000],Y=10000,T=100000,S=1000000,Q=[{q:"012345678",c:4},{q:"103254769",c:5}],yq="13579";
let coef=Array.from({length:10},(_,d)=>[...yq].filter(x=>+x===d).length);
const one=()=>new Map([[0,1n]]);
function plus(A,B){let C=new Map(A);for(let [k,v]of B){let x=(C.get(k)||0n)+v;if(x)C.set(k,x);else C.delete(k)}return C}
function mul(A,B){let C=new Map;for(let [a,x]of A)for(let [b,y]of B){let k=a+b,z=(C.get(k)||0n)+x*y;if(z)C.set(k,z);else C.delete(k)}return C}
function mon(v){return v<10?one():new Map([[0,1n],[S+Y*coef[v-10],1n]])}
function edge(e){let u=T+Y*coef[e.b-10];return new Map([[u+e.z,1n],[u,-1n]])}
function path(V,E){if(!V.length)return one();let a=one(),b=mon(V[0]);for(let j=1;j<V.length;j++){let c=plus(mul(b,mon(V[j])),mul(a,edge(E[j-1])));a=b;b=c}return b}
function poly(k){let G=new Map,edges=[],marks=new Map;for(let h=0;h<2;h++){let {q,c}=Q[h];for(let i=0;i<k;i++){let d=+q[i];if(d===k)continue;let key=i+","+d;marks.set(key,(marks.get(key)||0)+B[2*h+(i<c?0:1)])}}
 for(let [key,z]of marks){let [a,d]=key.split(",").map(Number),b=10+d,e=edges.length;edges.push({a,b,z});for(let v of [a,b]){if(!G.has(v))G.set(v,[]);G.get(v).push(e)}}
 let seen=new Set,R=one();for(let e=0;e<edges.length;e++)if(!seen.has(e)){let A=[edges[e].a],vis=new Set(A);for(let i=0;i<A.length;i++)for(let f of G.get(A[i])){let v=edges[f].a===A[i]?edges[f].b:edges[f].a;if(!vis.has(v)){vis.add(v);A.push(v)}}let s=A.find(v=>G.get(v).length===1),cycle=s===undefined;if(cycle)s=A[0];let V=[s],E=[],v=s;
 for(;;){let f=G.get(v).find(x=>!seen.has(x));if(f===undefined)break;seen.add(f);E.push(edges[f]);v=edges[f].a===v?edges[f].b:edges[f].a;V.push(v)}
 let H;if(cycle){V.pop();H=plus(path(V,E.slice(0,-1)),mul(edge(E.at(-1)),path(V.slice(1,-1),E.slice(1,-2))))}else H=path(V,E);R=mul(R,H)
 }
 for(let d=0;d<=9;d++)if(d!==k&&!G.has(10+d))R=mul(R,mon(10+d));
 let H=new Map;for(let [code,v]of R){let s=Math.floor(code/S),h=Math.floor(code%S/T),z=code%T;if(s!==k-h)continue;let w=v*F[s]*F[9-k],x=(H.get(z)||0n)+w;if(x)H.set(z,x);else H.delete(z)}
 if([...H.values()].some(x=>x<0n)||[...H.values()].reduce((a,b)=>a+b,0n)!==F[9])throw Error("mass");return {H,terms:R.size}
}
function main(){let H=new Map,rows=[];for(let k=0;k<=9;k++){let {H:A,terms}=poly(k);for(let [z,v]of A)H.set(z,(H.get(z)||0n)+v);rows.push({k,labels:A.size,terms})}let L=new Map,N=0;function visit(t,k,mask){if(t.length===k){N++;let z=[...t].reduce((s,d)=>s+coef[+d]*Y,0);for(let h=0;h<2;h++)for(let i=0;i<k;i++)if(Q[h].q[i]===t[i])z+=B[2*h+(i<Q[h].c?0:1)];L.set(z,(L.get(z)||0n)+F[9-k]);return}for(let d=0;d<=9;d++)if(d!==k&&!(mask>>d&1))visit(t+d,k,mask|1<<d)}for(let k=0;k<=9;k++)visit("",k,0);if(H.size!==L.size||[...H].some(([z,v])=>L.get(z)!==v))throw Error("Y joint");return {N,labels:H.size,rows,hist:Object.fromEntries([...H].map(([z,v])=>[z,String(v)]))}
}
console.log(JSON.stringify(main(),null,2));