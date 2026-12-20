const bad=[0,1,2,32,35,36];
const OK=r=>!bad.some(w=>[(36-r[2]-r[3])/2,(36-r[2]+r[3])/2].includes(w));
const chi=(a,b)=>{let x=a&b;x^=x>>4;x^=x>>2;x^=x>>1;return 1-2*(x&1)};
function four(a,b,c){return Array.from({length:4},(_,j)=>[a,b,c][j]??0)}
function solver(mass, p, fixed=new Map(), firstDone=false) {
 let [n,m,k,l]=mass, d=p.length, dims=[], rows=[];
 for(let h=1;h<d;h++){
  let s=[];
  for(let a=-n;a<=n;a+=2)for(let b=-m;b<=m;b+=2){
    let u=(p[h]*p[h]+4*p[h]*a+a*a+b*b-37)/6,v=(2*p[h]+a)*b/3,r=[a,b,u,v];
    if(Math.abs(u)<=k&&Math.abs(v)<=l&&(u-k)%2===0&&(v-l)%2===0&&OK(r))s.push(r);
  }
  if(fixed.has(h))s=s.filter(r=>fixed.get(h).some(z=>z.join()===r.join()));
  rows[h]=s;
 }
 let out=[], hist={};const L=[mass];
 function rec(h){
  if(h===d){out.push(L.map(x=>[...x]));return firstDone;}
  let j=0;while((1<<j)<=h)j++;
  let max=1<<j;
  for(let a of rows[h]){
   L[h]=a;
   if(h+1===max){
    let good=true;
    for(let i=0;i<max&&good;i++)for(let k=0;k<4;k++){
      let m=0;for(let t=0;t<max;t++)m+=L[t][k]*chi(t,i);
      if(m<0||m%max){good=false;break;}
    }
    if(!good)continue;
   } else {
    // All fully specified linear 2-subspaces containing h give actual 4-cell marginals.
    let good=true;for(let x=1;x<h&&good;x++){
     let y=x^h;if(y<=x||y>=h)continue;
     for(let k=0;k<4;k++){
      let n=mass[k],u=L[x][k],v=L[y][k],w=a[k];
      if([n+u+v+w,n+u-v-w,n-u+v-w,n-u-v+w].some(x=>x<0||x%4)){good=false;break;}
     }
    }
    if(!good)continue;
   }
   if(rec(h+1))return true;
  }
  return false;
 }
 rec(1);return out;
}
function fst(L){let r=L.slice();for(let d=1;d<r.length;d*=2)for(let s=0;s<r.length;s+=2*d)for(let j=s;j<s+d;j++){let a=r[j],b=r[j+d];r[j]=a+b;r[j+d]=a-b;}return r;}
function choices(M){
 let out=[];function go(k,L){if(k===M.length){out.push(fst(L));return;}for(let v=-M[k];v<=M[k];v+=2)go(k+1,[...L,v]);}go(0,[]);return out;
}
function trie(R){let T=new Map;for(let row of R){let t=T;for(let x of row){if(!t.has(x))t.set(x,new Map);t=t.get(x);}}return T;}
function ext(P,base,first=false){
 let nr=base.length, o=[[],[],[],[]],mass=base[0];
 for(let k=0;k<4;k++)o[k]=fst(base.map(v=>v[k])).map(x=>x/nr);
 if(o.flat().some(x=>x<0||!Number.isInteger(x)))throw Error("bad base");
 let [n,m,k,l]=mass;
 let E=Array.from({length:nr},(_,h)=>{
  let p=P[nr+h],out=new Map;
  for(let a=-n;a<=n;a+=2)for(let b=-m;b<=m;b+=2){
    let u=(p*p+4*p*a+a*a+b*b-37)/6,v=(2*p+a)*b/3,r=[a,b,u,v];
    if(Math.abs(u)<=k&&Math.abs(v)<=l&&(u-k)%2===0&&(v-l)%2===0&&OK(r)){
      let s=out.get(a)||[];s.push([b,u,v]);out.set(a,s);
    }
  }return out;
 });
 let [A,B,C,D]=o.map(choices), ts=[B,C,D].map(trie),out=[];
 for(let a of A){
  let L=[];
  function rec(j,T){
   if(j===nr){out.push(base.concat(L.map(r=>[...r])));return first;}
   for(let v of E[j].get(a[j])||[])if(T.every((t,k)=>t.has(v[k]))){
     L.push([a[j],...v]);
     if(rec(j+1,T.map((t,k)=>t.get(v[k]))))return true;
     L.pop();
   }
   return false;
  }
  if(rec(0,ts))break;
 }
 return out;
}
function canon(R,swaps) {
 let n=R.length;
 let maps=[Array.from({length:n},(_,i)=>i),...swaps.map(([a,b])=>Array.from({length:n},(_,i)=>i^((i>>a&1)^(i>>b&1)?(1<<a)^(1<<b):0)))];
 let k=R.flat().join(",");
 for(let M of maps)for(let t=0;t<n;t++){
    let q=M.flatMap((v,i)=>[R[v][0],chi(t,i)*R[v][1],R[v][2],chi(t,i)*R[v][3]]).join(",");
    if(q<k)return false;
 }return true;
}

function weight(x){let n=0;while(x){x&=x-1;n++;}return n;}
function star(d){return Array.from({length:1<<d},(_,i)=>10-2*(weight(i)+(weight(i)%2)));}
function permutations(L){if(!L.length)return [[]];return L.flatMap(v=>permutations(L.filter(x=>x!==v)).map(r=>[v,...r]));}
function starMaps(d){
 let n=1<<d;
 return permutations(Array.from({length:d+1},(_,i)=>i)).map(perm=>Array.from({length:n},(_,i)=>{
   let r=(i<<1)^(weight(i)%2),out=0;
   for(let j=0;j<=d;j++)if(r>>j&1)out^=1<<perm[j];
   return out>>>1;
 }));
}
function orbitD(A,d){
 let maps=starMaps(d), key=R=>R.flat().join(','), n=1<<d;
 let R=new Map(A.map(r=>[key(r),r])), out=[];
 for(let [k,v] of R){
  out.push(v);for(let M of maps)for(let t=0;t<n;t++){
    let q=M.flatMap((w,i)=>[v[w][0],chi(t,i)*v[w][1],v[w][2],chi(t,i)*v[w][3]]).join(',');
    R.delete(q);
  }
 }
 return out;
}
let all=[];
for(let omega of [1,0]){
 let A=solver(omega?[14,17,14,22]:[15,16,20,16],star(3)),R=orbitD(A,3);
 let counts=R.map(r=>ext(star(4),r).length);
 if(counts.some(Boolean))throw Error(JSON.stringify(counts));
 all.push([A.length,R.length]);console.log(JSON.stringify({omega,n:A.length,r:R.length,extension:counts}));
}
if(JSON.stringify(all)!=="[[408,7],[820,22]]")throw Error(JSON.stringify(all));