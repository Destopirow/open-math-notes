function audit(){
let n=32,B=Array(n).fill(0);for(let k of [0,1,2,3,0,4,8,12])B[k]++;let Bs=B.map((v,i)=>v-(i===0?2:0));let sum=a=>a.reduce((s,v)=>s+v,0),mass=(a,r)=>sum(a.slice(16*r,16*r+16));let wt=x=>{let k=0;while(x){x&=x-1;k++}return k};
function W(a){return Array.from({length:n},(_,i)=>a.reduce((s,v,j)=>s+v*(wt(i&j)%2?-1:1),0))}
function cn(a,b){let c=Array(n).fill(0);for(let k=0;k<n;k++)if(a[k])for(let j=0;j<n;j++)if(b[j])c[k^j]+=a[k]*b[j];return c}
function comp(m,allow,fn){let x=Array(n).fill(0);function go(i,r){if(r===0){fn(x);return}if(i===allow.length)return;let j=allow[i];for(let v=0;v<=r;v++){x[j]=v;go(i+1,r-v)}x[j]=0}go(0,m)}
function sub(a,b){return a.map((x,i)=>x-b[i])}function le(a,b){for(let i=0;i<n;i++)if(a[i]>b[i])return false;return true}
let initial=[],terminal=[],details=[],rows=[[2,6,10,2],[4,4,6,6],[6,2,2,10]];
for(let g of [5])for(let a of [1,2,4,7,8,11,13,14]){
let A=Array(n).fill(0),As=Array(n).fill(0);[0,g,16,16^g].forEach((k,i)=>{A[k]=1;As[k]=a>>i&1?-1:1});
let T=W(W(As).map((v,i)=>v*W(Bs)[i])).map(v=>v/128);
let inv=X=>cn(X,T);
let c={g,a,int:0,cappop:0,cap:0},s={g,a,opts0:0,opts1:0,join:0,int:0,cap:0,profiles:0,fill:0},profile=[];
let sites=Array.from({length:n},(_,i)=>i);
comp(2,sites.slice(0,16),D=>{let Y=D.map((v,i)=>(i===0?2:0)-v);let P=inv(Y);if(P.some(v=>!Number.isInteger(v)||Math.abs(v)>2))return;c.int++;let C=P.map(Math.abs),c2=mass(C,0),c3=mass(C,1);if(!rows.some(([x,y])=>c2<=x&&c3<=y&&(x-c2)%2===0&&(y-c3)%2===0))return;c.cappop++;
let ad=cn(A,D),bc=cn(B,C),ac=cn(A,C),bd=cn(B,D),lo=A.map((v,i)=>8+3*v-2*ad[i]-2*bc[i]),hi=A.map((v,i)=>8-ac[i]-bd[i]);if(lo.some(v=>v<0)||hi.some(v=>v<0))return;c.cap++;if(sum(C)===0)return;if(sum(C)!==8)throw Error('C mass');
let opts=[[],[]];for(let r=0;r<2;r++){let allowed=sites.filter(j=>j>>4===r&&sites.every(i=>A[i^j]<=lo[i]&&2*B[i^j]<=hi[i]));comp(3+r,allowed,U=>{if(U.some((x,i)=>x+D[i]>4))return;let l=cn(A,U),h=cn(B,U).map(x=>2*x);if(!le(l,lo)||!le(h,hi))return;
let X=Array(n).fill(0),active=allowed.filter(j=>U[j]);if(r===0)X[0]=1;function split(k,p){if(k===active.length){if(p===0)opts[r].push({l,h,Q:inv(X).map(v=>-v)});return}let j=active[k],v=U[j];for(let i=Math.max(0,v-2);i<=Math.min(2,v,p);i++){X[j]=2*i-v+(!r&&j===0?1:0);split(k+1,p-i)}X[j]=!r&&j===0?1:0}split(0,r?2:1)})}
s.opts0+=opts[0].length;s.opts1+=opts[1].length;
for(let u of opts[0])for(let v of opts[1]){let ok=true;for(let i=0;i<n;i++)if(u.l[i]+v.l[i]>lo[i]||u.h[i]+v.h[i]>hi[i]){ok=false;break}if(!ok)continue;s.join++;
let Q=Array(n);for(let i=0;i<n;i++){let z=u.Q[i]+v.Q[i];if(!Number.isInteger(z)||Math.abs(z)>2){ok=false;break}Q[i]=Math.abs(z)}if(!ok)continue;s.int++;if(Q.some((z,i)=>z+C[i]>4))continue;
let bq=cn(B,Q),aq=cn(A,Q),lr=lo.map((x,i)=>x-u.l[i]-v.l[i]-bq[i]),hr=hi.map((x,i)=>x-u.h[i]-v.h[i]-2*aq[i]);if(lr.some(v=>v<0)||hr.some(v=>v<0))continue;s.cap++;
for(let [c22,c33,d22,d33] of rows){let d2=mass(Q,0),d3=mass(Q,1);if(c22!==c2||c33!==c3||d22<d2||d33<d3||(d22-d2)%2||(d33-d3)%2)continue;s.profiles++;
let banks=[[],[]];for(let r=0;r<2;r++){let eligible=sites.filter(j=>j>>4===r&&Q[j]+C[j]+2<=4&&sites.every(i=>2*B[i^j]<=lr[i]&&4*A[i^j]<=hr[i]));comp(([d22-d2,d33-d3][r])/2,eligible,X=>{let Z=X.map(v=>2*v);if(Z.some((v,i)=>v+Q[i]+C[i]>4))return;let L=cn(B,Z),H=cn(A,Z).map(x=>2*x);if(le(L,lr)&&le(H,hr))banks[r].push({L,H})})}
let paired=0;for(let x of banks[0])for(let y of banks[1])if(x.L.every((v,i)=>v+y.L[i]===lr[i])&&x.H.every((v,i)=>v+y.H[i]===hr[i]))paired++;if(paired)s.fill++;profile.push({d2,d3,n0:banks[0].length,n1:banks[1].length,paired});
}}});initial.push(c);terminal.push(s);details.push({g,a,profile})}
return {initial,terminal,details};
}return audit();