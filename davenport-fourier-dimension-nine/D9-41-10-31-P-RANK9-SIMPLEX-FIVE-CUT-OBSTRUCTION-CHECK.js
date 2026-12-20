const bad=[0,1,2,32,35,36];
function wt(x){let z=0;while(x){x&=x-1;z++;}return z;}
function fwt(L){let r=L.slice();for(let d=1;d<r.length;d*=2)for(let s=0;s<r.length;s+=2*d)for(let j=s;j<s+d;j++){let a=r[j],b=r[j+d];r[j]=a+b;r[j+d]=a-b;}return r;}
function k(p,q){let w=(253-p*p-4*p*q-q*q)/12;if(!Number.isInteger(w)||w<0||w>36||bad.includes(w))return null;return 36-2*w;}
function p(i){return 10-2*wt(i);}
function rows(d){
 let n=1<<d,R=Array.from({length:n},(_,i)=>Array.from({length:32},(_,j)=>2*j-31).map(q=>[q,k(p(i),q)]).filter(x=>x[1]!==null));
 function fld(L){let m=L.length;return [0,1].every(k=>fwt(L.map(x=>x[k])).every(v=>v>=0&&v%m===0));}
 let L=[[31,36]],out=[];
 function go(h){
   if(h===n){out.push(L.map(x=>[...x]));return;}
   for(let r of R[h]){
     L[h]=r;
     if(((h+1)&h)===0&&!fld(L.slice(0,h+1)))continue;
     let ok=true;for(let i=1;i<h;i++){let j=h^i;if(i>=j||j>=h)continue;if(!fld([L[0],L[i],L[j],L[h]])){ok=false;break;}}
     if(ok)go(h+1);
   }
 }
 go(1);return out;
}
function perms(L){if(!L.length)return [[]];return L.flatMap(v=>perms(L.filter(x=>x!==v)).map(r=>[v,...r]));}
function maps(d){return perms(Array.from({length:d},(_,i)=>i)).map(P=>Array.from({length:1<<d},(_,i)=>P.reduce((s,j,k)=>s^((i>>k&1)<<j),0)));}
function orb(R,d){let G=maps(d),key=r=>r.flat().join(','),S=new Map(R.map(r=>[key(r),r])),out=[];for(let [_,r] of S){out.push(r);for(let g of G)S.delete(key(g.map(i=>r[i])));}return out;}
function ext(r, first=false){
 let n=r.length, mass=[0,1].map(k=>fwt(r.map(x=>x[k])).map(v=>v/n));
 for(let M of mass)if(M.some(x=>x<0||!Number.isInteger(x)))throw Error('mass');
 const T=Array.from({length:n},(_,h)=>{let l=new Map;for(let q=-31;q<=31;q+=2){let v=k(p(n+h),q);if(v!==null)l.set(q,v);}return l;});
 const U=mass[0],W=mass[1],out=[];
 let L=Array(n).fill(0);
 function rec(j){
  if(j===n){
   let a=fwt(L),b=[];for(let h=0;h<n;h++){let z=T[h].get(a[h]);if(z===undefined)return false;b.push(z);}
   let c=fwt(b);if(c.some((x,i)=>x%n||Math.abs(x)>n*W[i]||((x/n-W[i])&1)))return false;
   out.push(r.concat(a.map((x,h)=>[x,b[h]])));return first;
  }
  for(let a=-U[j];a<=U[j];a+=2){L[j]=a;if(rec(j+1))return true;}
  return false;
 }
 rec(0);return out;
}
function extRows(R){
 let n=R.length,U=[0,1].map(k=>fwt(R.map(row=>row[k])).map(x=>x/n));
 let req=[0,1].map(k=>Array.from({length:Math.log2(n)+1},(_,d)=>{
  let m=1<<d,v=Array(m).fill(0);for(let i=0;i<n;i++)v[i&(m-1)]+=U[k][i];return v;
 }));
 let T=Array.from({length:n},(_,i)=>Array.from({length:32},(_,j)=>2*j-31).map(q=>[q,k(p(n+i),q)]).filter(z=>z[1]!==null));
 function ok4(c,a,b,d){
  return [c+a+b+d,c+a-b-d,c-a+b-d,c-a-b+d].every(x=>x>=0&&x%4===0);
 }
 function good(U,b){let F=fwt(b);return F.every((x,i)=>x%b.length===0&&Math.abs(x)<=b.length*U[i]&&((x/b.length-U[i])&1)===0);}
 let L=[],out=[];
 function go(i){
  if(i===n){out.push(R.concat(L.slice(0,n).map(x=>[...x])));return;}
  for(let z of T[i]){
   if(L.slice(0,i).some((r,j)=>r.some((x,k)=>!ok4(R[0][k],x,R[i^j][k],z[k]))))continue;
   L[i]=z;
   let m=i+1;if((m&i)===0){
    let d=Math.log2(m);if(![0,1].every(k=>good(req[k][d],L.slice(0,m).map(r=>r[k]))))continue;
   }
   go(i+1);
  }
 }
 go(0);return out;
}
let A=rows(3), hist=[A.length];
for(let d=3;d<5;d++){
 let R=orb(A,d);hist.push(R.length);A=R.flatMap(r=>extRows(r));hist.push(A.length);
}
if(hist.join()!=="682,128,207,44,0")throw Error(JSON.stringify(hist));
console.log(JSON.stringify({hist}));
