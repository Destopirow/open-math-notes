
let F=[1,1,2,6,24,120,720,5040,40320,362880], D=[1,2,3,4,5,6,7],P=[];
for(let b=1;b<128;b++){let U=D.filter((_,i)=>b>>i&1),k=U.length;if(U.includes(k))continue;P.push([b,F[9-k],U.slice().reverse().join('')]);}
text({n:P.length,mass:P.reduce((a,t)=>a+t[1],0)});
let C=Array.from({length:10},()=>[]);
function gen(d,left,A){if(d==7){let n=A.reduce((a,b)=>a+b,0);if(!n)return;let v=P.map(([b])=>A.reduce((s,x,i)=>s+(b>>i&1)*x,0));C[n].push([A.slice(),v]);return;}for(let a=0;a<=left;a++){A.push(a);gen(d+1,left-a,A);A.pop()}}gen(0,9,[]);
let cache=new Map;
function sep(I,widths){let key=I.join()+':'+widths.join();if(cache.has(key))return cache.get(key);
for(let w of widths)for(let [A,v] of C[w]){let M=0,ok=true;for(let i of I){let x=1<<v[i];if(M&x){ok=false;break;}M|=x;}if(ok){cache.set(key,[w,A]);return[w,A];}}
cache.set(key,false);return false;}

let wP=[1,2,3,4,5,6,9],A=Array.from({length:6},(_,j)=>[...new Set(['0',...P.map(x=>x[2][j]).filter(Boolean)])]);
let bank=[],nBy=new Map;
for(let w of wP){let length=Math.min(6,w),q=[];let out=new Map;
 function ins(){let hits=P.map(([,wt,t])=>q.map((x,j)=>+(t[j]==x)));for(let c=1;c<=Math.max(1,w-1);c++){let v=hits.map(a=>a.reduce((s,x,j)=>s+x*(j<c?1:10),0));let key=v.join();if(!out.has(key))out.set(key,{w,c,q:q.join('')+'0'.repeat(w-length),v,n:new Set(v).size});}}
 function gen(j){if(j==length)return ins();for(let x of A[j]){q.push(x);gen(j+1);q.pop()}}gen(0);
 let vals=[...out.values()].sort((a,b)=>b.n-a.n);nBy.set(w,vals[0].n);bank.push(...vals);let z=63;for(let q of vals){let M={};for(let v of q.v)M[v]=(M[v]||0)+1;z=Math.min(z,Math.max(...Object.values(M)));}text([w,vals.length,vals[0].n,z]);
}

let U=new Map;
function sep(I,ws){let key=I.join()+':'+ws.join(),ret=U.get(key);if(ret!==undefined)return ret;
for(let Q of bank){if(!ws.includes(Q.w)||Q.n<I.length)continue;let M0=0,M1=0,ok=true;
for(let i of I){let z=Q.v[i],b=1<<(z&31);if(z<32){if(M0&b){ok=false;break;}M0|=b;}else{if(M1&b){ok=false;break;}M1|=b;}}
if(ok){ret=[Q.q,Q.c];U.set(key,ret);return ret;}}
U.set(key,false);return false;}
let yMin=[];for(let w=1;w<=9;w++){let min=Infinity;for(let [A,v] of C[w]){let M=Array(10).fill(0);for(let z of v)M[z]++;min=Math.min(min,Math.max(...M));}yMin.push(min);}text({yMin});
let stats=[];
for(let w of [6,9]){let tried=0,rejected=0,passed=[];
for(let [A,v] of C.slice(1,w+1).flat()){let g=Array.from({length:10},()=>[]);for(let z=0;z<63;z++)g[v[z]].push(z);
if(g.some(I=>I.length>12))continue;
if(w==9&&g.some(I=>I.length>7&&I.filter(i=>P[i][2].length==1).length>2))continue;tried++;
let H=g.filter(I=>I.length>(w==6?10:7)).sort((a,b)=>b.length-a.length);
if(w==6)H=H.filter(I=>I.filter(i=>P[i][2].length==1).length>=2);
if(H.some(I=>!sep(I,w==6?[9]:[6]))){rejected++;continue;}passed.push({A,H,g});}
stats.push({w,tried,rejected,n:passed.length,pass:passed.slice(0,20)});}
text(stats);