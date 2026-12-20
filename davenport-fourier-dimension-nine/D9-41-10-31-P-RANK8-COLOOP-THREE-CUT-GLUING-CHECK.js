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
let p=[10,8,8,6,8,6,6,4];
let X=solver([14,17,14,22],p),Y=solver([15,16,20,16],p);
if(X.length!==0||Y.length!==12||Y.some(v=>[1,2,4].filter(i=>v[i][0]===1).length!==2))
 throw Error(JSON.stringify([X,Y]));
console.log(JSON.stringify({nonzeroOmega:X.length,zeroOmega:Y.length,zeroRows:Y}));