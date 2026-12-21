const n=8; function sg(x){let z=1;while(x){z=-z;x&=x-1}return z}
const M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>sg(i&j)));
const fw=a=>M.map(row=>row.reduce((x,v,i)=>x+v*a[i],0));
const inv=a=>fw(a).map(x=>x/8);
let count=[0,0,0],out=[];

function rank(a){let i=a.findIndex(x=>x);let D=new Set([0]);for(let j=0;j<8;j++)if(a[j]) for(const u of [...D])D.add(u^j^i);return D.size}
let A=Array(8).fill(0);
function sol(){
let ah=fw(A); if(ah.slice(1).some(a=>Math.abs(a)>2))return; count[0]++;
let f=[13],q=[22],fh,qh;
function rr(i){if(i===8){
 fh=inv(f);if(fh.some(x=>x<0||x%1)||rank(fh)<4)return;
 qq(1);return;
}for(let z of ah[i]===0?[7]:[3,13])for(let t of [-1,1]){f[i]=z*t;rr(i+1)}}
function qq(i){if(i===8){
 qh=inv(q);if(qh.some(x=>x<0||x%1))return;
 count[1]++;
 let S=A.map((x,j)=>x+2*qh[j]),ex=fh.map((_,t)=>(fh.reduce((z,x,j)=>z+x*S[j^t],0)-64)/3);if(ex.some(x=>x<0||x%1))return;
 count[2]++;if(out.length<2)out.push({A:A.slice(),F:fh.slice(),Q:qh.slice(),ex});
 return;
}let lim=({3:14,7:12,13:6})[Math.abs(f[i])];for(let z of [-lim,lim]){q[i]=z-2*ah[i];qq(i+1)}}
rr(1);}
function gen(i,left){if(i===8){if(!left)sol();return;}for(let j=0;j<=Math.min(left,2);j++){A[i]=j;gen(i+1,left-j);}}
gen(0,6);console.log(count,out);
if(count.join()!=[84,448,0].join())throw Error('wrong replay');