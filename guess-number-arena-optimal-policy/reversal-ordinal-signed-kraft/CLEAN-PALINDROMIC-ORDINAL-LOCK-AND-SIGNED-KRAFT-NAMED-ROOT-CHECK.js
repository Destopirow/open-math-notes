
const fact=k=>k<2?1:k*fact(k-1),D=[0,0,2,3,7,7,7,7,7,7];
function F(d,N){let t=0;for(let p=1;p<=N;p++){
 let h=0,u=1;while(u<p){u*=d;h++;}
 t=Math.max(t,(8-h)*p+Math.floor((u-p)/(d-1)));}return t;}
const C=new Map();
for(const q of ['301242103','012373210']){
 const a=q==='301242103'?'R':'L',per=[];
 for(let k=2;k<=9;k++){
 const M=new Map();function leaf(s,u){if(s.length===k){
 let z;
 if(a==='R') {let rr=[];for(let l=q.length;l>=2;l--){let c=0;for(let j=0;j+l<=q.length;j++)c+=Number(s.includes(q.slice(j,j+l)));rr.push(c);}z=rr.join(',');}
 else {let r=Array(k+1).fill(0);for(const d of q){let p=0;for(let i=1;i<=k;i++){let b=r[i];r[i]=s[i-1]===d?p+1:Math.max(r[i],r[i-1]);p=b;}}z=r[k];}
 const u0=M.get(u)||new Map();u0.set(z,(u0.get(z)||0)+1);M.set(u,u0);return;}
 for(let d=0;d<10;d++)if(d!==k&&!(u>>d&1))leaf(s+d,u|1<<d);
 }leaf('',0);
 let z=0;for(const hist of M.values())for(const count of hist.values()){if(count%2)throw 0;
 const key=D[k]+':'+count;if(!C.has(key))C.set(key,F(D[k],count/2));z+=C.get(key)*fact(9-k);}
 per.push(z);}
 console.log(a,q,per,6531840+per.reduce((u,v)=>u+v));}
