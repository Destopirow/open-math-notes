console.log(JSON.stringify((function(){
function audit(){
const n=16,B=Array.from({length:n},(_,i)=>(i<4?1:0)+(i%4===0?1:0)),Bs=B.slice();
function W(v){v=[...v];for(let m=1;m<n;m*=2)for(let i=0;i<n;i+=2*m)for(let j=0;j<m;j++){let a=v[i+j],b=v[i+j+m];v[i+j]=a+b;v[i+j+m]=a-b}return v}
const Csets=[[],[]];
function recC(cell,remaining,pos,arr){if(pos===n){if(remaining)return;let plus=cell?2:1;let C=arr.slice(),P=Array(n).fill(0);function recP(i,p){if(i===n){if(p===0)Csets[cell].push({C,P:[...P]});return}for(let a=Math.max(0,C[i]-2);a<=Math.min(2,C[i],p);a++){P[i]=2*a-C[i];recP(i+1,p-a)}}recP(0,plus);return}for(let c=0;c<=Math.min(4,remaining);c++){arr[pos]=c;recC(cell,remaining-c,pos+1,arr)}}recC(0,3,0,Array(n).fill(0));recC(1,4,0,Array(n).fill(0));
function conv(x,y){let a=Array(n).fill(0);for(let i=0;i<n;i++)if(x[i])for(let j=0;j<n;j++)if(y[j])a[i^j]+=x[i]*y[j];return a}
const add=(x,y,k=1)=>x.map((a,i)=>a+k*y[i]);
let out=[],cases=[];
for(let neg of [1,2])for(let a=0;a<16;a++)if([1,2,4,7,8,11,13,14].includes(a)){let U=[0,1,4,5],A=Array(n).fill(0),alpha=Array(n).fill(0);U.forEach((u,i)=>{A[u]=1;alpha[u]=a>>i&1?-1:1});cases.push({mode:"out",neg,a,A,alpha,ks:[null]})}
for(let g of [1,2,4,5,6])for(let a of [0,g])for(let sign of [-1,1]){let A=Array(n).fill(0),alpha=Array(n).fill(0);A[0]=A[g]=2;alpha[a]=2*sign;cases.push({mode:"in",neg:1,g,a,sign,A,alpha,ks:Array.from({length:n},(_,i)=>i)})}
for(let c of cases){let {A,alpha,ks,a,mode,neg}=c,kernel=B.slice();kernel[neg]-=2;let BW=W(kernel),AW=W(alpha),opts=Csets.map((list,cell)=>list.flatMap(({C,P})=>{let X=P.slice();if(cell===0)X[0]++;let PX=W(X),Y=W(PX.map((v,i)=>v*AW[i]*BW[i]));let Q=Y.map((v,i)=>(cell===1&&i===0?128:0)-v);if(Q.some(v=>v%64||Math.abs(v)>128))return [];let D=Q.map(v=>Math.abs(v)/64),d=D.reduce((s,x)=>s+x,0);return d<=8?[{C,D,d}]:[]}));
let h={mode,neg,a,g:c.g,sign:c.sign,n0:opts[0].length,n1:opts[1].length,join:0,cap:0,reg:0,profiles:0,completionPairs:0,fill:0};
for(let u of opts[0])for(let v of opts[1]){let masses=[2,4,6,8].filter(d0=>d0>=v.d&&8-d0>=u.d&&(d0-v.d)%2===0&&(8-d0-u.d)%2===0);if(!masses.length)continue;h.join++;let C0=u.C,C1=v.C,D0=v.D,D1=u.D;if(C0.some((x,i)=>x+D0[i]>4)||C1.some((x,i)=>x+D1[i]>4))continue;let src0=add(conv(A,add(C0,D0,2)),conv(B,add(D1,C1,2))),src1=add(conv(A,add(C1,D1,2)),conv(B,add(D0,C0,2)));let hi=src1.map(x=>8-x);if(hi.some(x=>x<0))continue;let possible=[];for(let k of ks){let lo=src0.map((x,i)=>8-x+(mode==="out"?3*A[i]:6*(+(i===a)+ +(i===k))));if(lo.every(x=>x>=0))possible.push({lo,hi})}if(!possible.length)continue;h.cap++;
for(let {lo,hi} of possible){h.reg++;for(let d0 of masses){h.profiles++;let qs=[(d0-v.d)/2,(8-d0-u.d)/2];
function patterns(cell){let C=cell?C1:C0,D=cell?D1:D0,L=cell?hi:lo,H=cell?lo:hi,choices=[],J=Array(n).fill(0);let allowed=Array.from({length:n},(_,i)=>Math.floor((4-C[i]-D[i])/2));function en(i,left){if(i===n){if(left)return;let a=conv(A,J).map(x=>4*x),b=conv(B,J).map(x=>2*x);if(a.every((x,j)=>x<=L[j])&&b.every((x,j)=>x<=H[j]))choices.push(cell?[b,a]:[a,b]);return}for(let z=0;z<=Math.min(left,allowed[i]);z++){J[i]=z;en(i+1,left-z)}J[i]=0}en(0,qs[cell]);return choices}
let left=patterns(0),right=patterns(1);for(let [l,h1] of left)for(let [l2,h2] of right){h.completionPairs++;if(l.every((x,i)=>x+l2[i]===lo[i])&&h1.every((x,i)=>x+h2[i]===hi[i]))h.fill++}
}}}
out.push(h)}
return {pre:Csets.map(x=>x.length),out};
}return audit();
})()));