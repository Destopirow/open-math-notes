const F=[1n];for(let i=1;i<=9;i++)F.push(F[i-1]*BigInt(i));const T=10000,base=[1,10,100,1000],one=()=>new Map([[0,1n]]);
function plus(A,B){let C=new Map(A);for(let [k,v]of B){let x=(C.get(k)||0n)+v;if(x)C.set(k,x);else C.delete(k)}return C}
function mul(A,B){let C=new Map;for(let [a,x]of A)for(let [b,y]of B){let k=a+b,z=(C.get(k)||0n)+x*y;if(z)C.set(k,z);else C.delete(k)}return C}
function edgePoly(e){return new Map([[T+e,1n],[T,-1n]])}
function path(E){let a=one(),b=one();for(let e of E){let c=plus(b,mul(a,edgePoly(e)));a=b;b=c}return b}
function poly(k,qs,prefix="",given=null){let fix=given||new Map([...prefix].map((d,i)=>[i,d])),m=fix.size,used=new Set(fix.values()),G=new Map,edges=new Map,known=0;if(used.size!==m||[...fix].some(([i,d])=>i>=k||+d===k))return {weighted:new Map,components:[],terms:0};
 for(let h=0;h<2;h++){let {q,c}=qs[h];if(new Set(q).size!==q.length)throw Error("not clean");for(let i=0;i<Math.min(k,q.length);i++){let j=+q[i],z=base[2*h+(i<c?0:1)];if(fix.has(i)){if(fix.get(i)===q[i])known+=z;continue}if(j===k||used.has(q[i]))continue;let key=i+","+j;edges.set(key,(edges.get(key)||0)+z)}}
 let E=[];for(let [key,v]of edges){let [i,j]=key.split(",").map(Number),a=i,b=10+j,e=E.length;E.push({a,b,v});for(let x of [a,b]){if(!G.has(x))G.set(x,[]);G.get(x).push(e)}}
 if([...G.values()].some(a=>a.length>2))throw Error("degree");
 let seen=new Set,R=one(),components=[];for(let e=0;e<E.length;e++)if(!seen.has(e)){
 let vertices=[],Q=[E[e].a],vis=new Set(Q);for(let i=0;i<Q.length;i++)for(let f of G.get(Q[i])){let u=E[f].a===Q[i]?E[f].b:E[f].a;if(!vis.has(u)){vis.add(u);Q.push(u)}}
 let start=Q.find(v=>G.get(v).length===1),cycle=start===undefined;if(cycle)start=Q[0];let order=[],v=start;
 for(;;){let f=G.get(v).find(x=>!seen.has(x));if(f===undefined)break;seen.add(f);order.push(E[f].v);v=E[f].a===v?E[f].b:E[f].a}
 let P=cycle?plus(path(order.slice(1)),mul(edgePoly(order[0]),path(order.slice(2,-1)))):path(order);R=mul(R,P);components.push({cycle,len:order.length})
 }
 let weighted=new Map;for(let [z,v]of R){let h=Math.floor(z/T),key=z%T+known,x=(weighted.get(key)||0n)+v*F[9-m-h];if(x)weighted.set(key,x);else weighted.delete(key)}
 if([...weighted.values()].some(x=>x<0n))throw Error("negative");let total=[...weighted.values()].reduce((a,b)=>a+b,0n);if(total!==F[9-m])throw Error("mass "+k+" "+prefix+" "+total);return {weighted,components,terms:R.size}
}
function literal(t,qs){let z=0;for(let h=0;h<2;h++){let {q,c}=qs[h];for(let i=0;i<q.length;i++)if(q[i]===t[i])z+=base[2*h+(i<c?0:1)]}return z}
function count(qs,key,k,p){if(p.includes(String(k))||new Set(p).size!==p.length||p.length>k)return 0n;return poly(k,qs,p).weighted.get(key)||0n}
function unrank(qs,key,r){let k=0;for(;k<=9;k++){let n=count(qs,key,k,"");if(r<n)break;r-=n}if(k>9)throw Error("rank");let p="";while(p.length<k){let done=false;for(let d=0;d<=9;d++)if(d!==k&&!p.includes(String(d))){let n=count(qs,key,k,p+d);if(r<n){p+=d;done=true;break}r-=n}if(!done)throw Error("unrank")}return {t:p,offset:String(r)}}
function main(){let Q=[[{q:"012345678",c:4},{q:"103254769",c:5}],[{q:"012345678",c:4},{q:"345678901",c:5}]],theory=[],literalHist=[],rank=[];
 for(let qs of Q){let H=new Map,K=[];for(let k=0;k<=9;k++){let r=poly(k,qs);for(let [z,v]of r.weighted)H.set(z,(H.get(z)||0n)+v);K.push({k,terms:r.terms,components:r.components,n:r.weighted.size})}theory.push({H,K});literalHist.push(new Map)}
 let targets=[],N=0,M=0n;function visit(t,k,mask){if(t.length===k){N++;let w=F[9-k];M+=w;for(let h=0;h<Q.length;h++){let key=literal(t,Q[h]),H=literalHist[h];H.set(key,(H.get(key)||0n)+w);if(h===0&&key===0)targets.push([t,w])}return}for(let d=0;d<=9;d++)if(d!==k&&!(mask>>d&1))visit(t+d,k,mask|1<<d)}
 for(let k=0;k<=9;k++)visit("",k,0);
 for(let h=0;h<Q.length;h++){let H=theory[h].H,J=literalHist[h];if(H.size!==J.size||[...H].some(([k,v])=>J.get(k)!==v))throw Error("joint");}
 let total=theory[0].H.get(0);for(let r of [0n,total/7n,total/2n,total-1n]){let x=unrank(Q[0],0,r),z=r,y=null;for(let [t,w]of targets){if(z<w){y={t,offset:String(z)};break}z-=w}if(JSON.stringify(x)!==JSON.stringify(y))throw Error("rank");rank.push({r:String(r),...x})}
 return {N,M:String(M),pairs:Q.map((q,i)=>({q,labels:theory[i].H.size,rows:theory[i].K,zero:String(theory[i].H.get(0)),hist:Object.fromEntries([...theory[i].H].map(([k,v])=>[k,String(v)]))})),zeroRank:rank}
}
function moments(){let qs=[{q:"012345678",c:4},{q:"103254769",c:5}],q="234567890",c=4,key=0,A={},B={},calls=0;
 for(let i=0;i<=3;i++)for(let j=0;i+j<=3;j++)A[i+","+j]=0n,B[i+","+j]=0n;
 function subsets(a,r){if(!r)return[[]];let O=[];for(let i=0;i<=a.length-r;i++)for(let b of subsets(a.slice(i+1),r-1))O.push([a[i],...b]);return O}
 for(let k=0;k<=9;k++){let left=[],right=[];for(let i=0;i<k;i++)if(+q[i]!==k)(i<c?left:right).push(i);for(let a=0;a<=3;a++)for(let b=0;a+b<=3;b++)for(let x of subsets(left,a))for(let y of subsets(right,b)){let fix=new Map([...x,...y].map(i=>[i,q[i]]));let v=poly(k,qs,"",fix).weighted.get(key)||0n;A[a+","+b]+=v;calls++}}
 let H=new Map,ev=0n,tail2=0n;function bin(n,k){if(k>n)return 0n;return F[n]/F[k]/F[n-k]}
 function visit(t,k,mask){if(t.length===k){if(literal(t,qs)!==key)return;let l=0,r=0;for(let i=0;i<k;i++)if(t[i]===q[i]){if(i<c)l++;else r++}let w=F[9-k];for(let a=0;a<=3;a++)for(let b=0;a+b<=3;b++)B[a+","+b]+=w*bin(l,a)*bin(r,b);let z=l+","+r;H.set(z,(H.get(z)||0n)+w);if(l&&r)ev+=w;if(l+r>=2)tail2+=w;return}for(let d=0;d<=9;d++)if(d!==k&&!(mask>>d&1))visit(t+d,k,mask|1<<d)}
 for(let k=0;k<=9;k++)visit("",k,0);if(Object.keys(A).some(k=>A[k]!==B[k]))throw Error("moments");let h2=A["2,0"]+A["1,1"]+A["0,2"],h3=A["3,0"]+A["2,1"]+A["1,2"]+A["0,3"];return {q,c,calls,moments:Object.fromEntries(Object.entries(A).map(([k,v])=>[k,String(v)])),hist:Object.fromEntries([...H].map(([k,v])=>[k,String(v)])),both:{mass:String(ev),lo:String(A["1,1"]-A["2,1"]-A["1,2"]),hi:String(A["1,1"])},tail2:{mass:String(tail2),lo:String(h2-2n*h3),hi:String(h2)}}
}
console.log(JSON.stringify({joint:main(),moments:moments()},null,2));