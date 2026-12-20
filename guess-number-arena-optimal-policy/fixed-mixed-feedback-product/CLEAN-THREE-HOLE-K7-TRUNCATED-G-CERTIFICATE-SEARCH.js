function search(k){
let B="012345678".slice(0,k-3),U="012345678".slice(k-3,k),T=[];
function gen(s,i,a){if(s.length===k){T.push(s);return;}if(i<B.length)gen(s+B[i],i+1,a);for(let j=0;j<3;j++)if(!(a>>j&1))gen(s+U[j],i,a|1<<j);}gen("",0,0);
let Q=[],L=new Set(T);
for(let s of T.slice(0,100))for(let j=0;j<k;j++)for(let d=0;d<k;d++)L.add(s.slice(0,j)+d+s.slice(j+1));
for(let q0 of L)for(let q of new Set([q0,q0.slice(0,6),q0.slice(0,5)]))for(let c=1;c<q.length;c++)Q.push([q,c,Uint8Array.from(T.map(t=>{let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])i<c?a++:b++;return 10*a+b;}))]);
let cache=new Map,inner=0;
function part(I,a){let H=[];for(let i of I){let r=a[i];(H[r]??=[]).push(i);}return H;}
function opt1(I){if(I.length<=1)return [];let key=I.join(","),z=cache.get(key);if(z!==undefined)return z;
for(let [q,c,a] of Q){let seen=new Uint8Array(100),ok=true;for(let i of I){let b=a[i];if(seen[b]){ok=false;break;}seen[b]=1;}if(ok){z=[q,c];break;}}
cache.set(key,z??null);return z??null;}
function opts(I,n,short=false){let Z=[],seen=new Set;
for(let Q0 of Q){if(short&&Q0[0].length!==short)continue;let H=part(I,Q0[2]),cts=H.filter(Boolean).map(a=>a.length);if(cts.length<2)continue;
let sc=cts.reduce((z,x)=>z+x*x,0);if(Z.length===n&&sc>=Z.at(-1)[0])continue;
let sig=H.filter(Boolean).map(a=>a.join(",")).sort().join("/");if(seen.has(sig))continue;seen.add(sig);
Z.push([sc,Q0,H]);Z.sort((a,b)=>a[0]-b[0]);if(Z.length>n)Z.pop();}
return Z;}
function opt2(I,n){if(I.length<=1)return {leaf:true};let q0=opt1(I);if(q0)return {q:q0};
for(let [, [q,c],H] of opts(I,n,5)){let z={};for(let [r,F]of H.entries()){if(!F)continue;let x=opt1(F);if(x===null){z=null;break;}z[r]=x;}
if(z)return {q:[q,c],Z:z};}return null;}
for(let [, [q,c],H] of opts(T.map((_,i)=>i),20,6)){let z={};for(let[r,F]of H.entries()){if(!F)continue;let x=opt2(F,20);if(x===null){z=null;break;}z[r]=x;}if(z)return {k,N:T.length,bank:Q.length,q:[q,c],Z:z,cache:cache.size};}return {k,N:T.length,bank:Q.length,cache:cache.size};
}const Z7=search(7);console.log(JSON.stringify(Z7));
