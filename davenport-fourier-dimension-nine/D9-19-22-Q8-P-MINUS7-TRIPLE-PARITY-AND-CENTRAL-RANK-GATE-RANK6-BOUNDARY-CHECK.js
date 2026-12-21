const n=4; function sg(x){let z=1;while(x){z=-z;x&=x-1}return z}
const M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>sg(i&j)));
const fw=a=>M.map(row=>row.reduce((x,v,i)=>x+v*a[i],0));
const inv=a=>fw(a).map(x=>x/n);
let count=[0,0,0],out=[];

function rank(a){let i=a.findIndex(x=>x);let D=new Set([0]);for(let j=0;j<n;j++)if(a[j]) for(const u of [...D])D.add(u^j^i);return D.size}
let A=Array(n).fill(0);
function sol(){
let ah=fw(A); if(ah.slice(1).some(a=>Math.abs(a)>2))return; count[0]++;
let f=[13],q=[22],fh,qh;
function rr(i){if(i===n){
 fh=inv(f);if(fh.some(x=>x<0||x%1)||rank(fh)<2)return;
 qq(1);return;
}for(let z of ah[i]===0?[7]:[3,13])for(let t of [-1,1]){f[i]=z*t;rr(i+1)}}
function qq(i){if(i===n){
 qh=inv(q);if(qh.some(x=>x<0||x%1))return;
 count[1]++;
 let S=A.map((x,j)=>x+2*qh[j]),ex=fh.map((_,t)=>(fh.reduce((z,x,j)=>z+x*S[j^t],0)-128)/3);if(ex.some(x=>x<0||x%1))return;
 count[2]++;if(out.length<100)out.push({A:A.slice(),F:fh.slice(),Q:qh.slice(),ex});
 return;
}let lim=({3:14,7:12,13:6})[Math.abs(f[i])];for(let z of [-lim,lim]){q[i]=z-2*ah[i];qq(i+1)}}
rr(1);}
function gen(i,left){if(i===n){if(!left)sol();return;}for(let j=0;j<=Math.min(left,6);j++){A[i]=j;gen(i+1,left-j);}}
gen(0,6);console.log(count,out);
if(count.join()!=[14,416,48].join())throw Error('wrong replay');
for(const z of out){if(z.A.toSorted().join()!=='1,1,1,3'||z.F.toSorted().join()!=='0,0,5,8'||z.Q.toSorted((a,b)=>a-b).join()!=='1,5,5,11'||z.ex.toSorted((a,b)=>a-b).join()!=='5,5,7,29')throw Error('unexpected margins');if((z.F.indexOf(5)^z.F.indexOf(8))!==(z.A.indexOf(3)^z.Q.indexOf(1)))throw Error('wrong common direction');for(let t=0;t<4;t++)if(z.ex[t]===5&&(z.A[t^z.F.indexOf(5)]!==1||z.A[t^z.F.indexOf(8)]!==1))throw Error('wrong pair box');}