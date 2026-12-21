
const I=n=>Array.from({length:n},(_,i)=>i),pc=a=>{let n=0;for(;a;a&=a-1)n++;return n};
function* sets(A,k,j=0){if(!k){yield [];return}for(let i=j;i<=A.length-k;i++)for(let q of sets(A,k-1,i+1))yield [A[i],...q]}
const W=(H,mask,n,off=0)=>I(n).map(j=>H.reduce((s,x,i)=>s+((i>=off&&(mask>>(i-off)&1))?-1:1)*(pc(x&j)%2?-1:1),0));
let r7={};{
let n=64,H=[0,1,2,4,8,16,32],f=W(H,0,n),count=0,ok=0;
for(let g=0;g<64;g++){let G=W(H,g,n,1);
for(let x=-1;x<n;x++)for(let m of x<0?[0]:[-2,2]){
if(x>=0&&H.includes(x)&&m*(H.indexOf(x)===0?1:1-2*(g>>(H.indexOf(x)-1)&1))<0)continue;
count++;let a=G.map((v,j)=>3*(v+(x<0?0:m*((pc(x&j)&1)?-1:1)))/f[j]);if(a.some(v=>!Number.isInteger(v)))continue;
let b=I(n).map(x=>a.reduce((s,v,j)=>s+v*((pc(x&j)&1)?-1:1),0)/n);if(b.filter(v=>Math.abs(v)===1).length===1&&b.every(v=>[0,1,2].includes(Math.abs(v))))ok++;
}}
r7={count,ok};}
let out=[];
for(let d of [5,6]){
 let n=1<<d,base=[0,...I(d).map(i=>1<<i)],st=[0,0,0,0],v=I(n).filter(x=>!base.includes(x)),table=I(n).map(x=>I(n).map(j=>pc(x&j)%2?-1:1));
 for(let S of sets(v,9-base.length)){
  let H=base.concat(S);st[0]++;
  let F=I(1<<S.length).map(s=>{let f=W(H,s,n,base.length);let ix=I(n).sort((a,b)=>Math.abs(f[b])-Math.abs(f[a]));st[1]++;return [f,ix]});
  let G=W(H,0,n),prev=0;
  for(let b=0;b<256;b++){
   let gray=b^(b>>1);if(b){let h=Math.log2(gray^prev),a=2*(gray>>h&1)?-2:2,row=table[H[h+1]];for(let i=0;i<n;i++)G[i]+=a*row[i]}prev=gray;
   for(let [f,ix] of F){let sq=0,ok=true;for(let i of ix){let z=3*G[i]/f[i];if(!Number.isInteger(z)){ok=false;break}sq+=z*z}if(ok){st[2]++;if(sq===29*n||sq===33*n){st[3]++;let a=I(n).map(j=>3*G[j]/f[j]);let p=I(n).map(x=>a.reduce((s,v,j)=>s+v*table[x][j],0)/n);if(p.filter(x=>Math.abs(x)===1).length===1&&p.every(x=>[0,1,2].includes(Math.abs(x))))throw Error('survivor');}}}
  }
 }out.push(st);
}
if(r7.ok||JSON.stringify(out)!=='[[2600,20800,21700,660],[1596,6384,6384,0]]')throw Error(JSON.stringify({r7,out}));
console.log(JSON.stringify({r7,out}));
