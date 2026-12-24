const NEG=Number(process.argv[2]);if(![1,2].includes(NEG))throw Error('provide 1 or 2');

const N=32,A=[0,5,16,21],b=[0,1,2,3,0,4,8,12];const B=new Int32Array(N);for(const x of b)B[x]++;const Bs=Int32Array.from(B);Bs[NEG]-=2;const a=new Int32Array(N);for(let u of A)a[u]=u===0?-1:1;
function wh(a){a=Array.from(a);for(let h=1;h<a.length;h*=2)for(let i=0;i<a.length;i+=2*h)for(let j=i;j<i+h;j++){let x=a[j],y=a[j+h];a[j]=x+y;a[j+h]=x-y}return a}
const alpha=wh(a),beta=wh(Bs);function conv(P,Q){let p=wh(P),q=wh(Q);const w=wh(p.map((v,i)=>v*q[i]));return w.map(z=>z/N)}
const Aarr=new Int32Array(N);for(const x of A)Aarr[x]=1;
function opt(){const o=[];for(let i=0;i<16;i++)for(let j=i;j<16;j++){const D=Array(16).fill(0);D[i]++;D[j]++;if(i===j){o.push({D,y:Array(16).fill(0)});continue;}for(let s of [-1,1]){const y=Array(16).fill(0);y[i]=s;y[j]=-s;o.push({D,y})}}return o}
const opts=opt();
function localCandidates(D,offset){
 const list=[],C=new Int32Array(16);function rec(idx,left){if(idx===16){if(left)return;const row=Array(4).fill(0),col=Array(4).fill(0);for(let j=0;j<16;j++){const q=2*C[j]+D[j+offset];row[j%4]+=q;col[Math.floor(j/4)]+=q;if(C[j]+D[j+offset]>4)return}
 if(row[0]!==row[1]||row[2]!==row[3]||col[0]!==col[1]||col[2]!==col[3])return;
 const V=new Int32Array(N);V.set(C,offset);list.push({av:conv(Aarr,V),bv:conv(B,V)});return}
 for(let v=0;v<=left;v++){C[idx]=v;rec(idx+1,left-v)}C[idx]=0;
 }rec(0,4);return list
}
let stats={int:0,pop:0,cap:0,nonzero:0,pos0:0,pos1:0,local0:0,local1:0};let locCache=new Map();
for(const o of opts)for(const t of opts){const yy=o.y.concat(t.y);const Xnum=wh(wh(yy).map((v,i)=>v*alpha[i]*beta[i]));if(Xnum.some((v,i)=>v%(4*N)!==0||Math.abs(v/(4*N)-+(i===0))>2))continue;
 const P=Xnum.map((v,i)=>v/(4*N)-+(i===0));stats.int++;const C=P.map(Math.abs),c0=C.slice(0,16).reduce((a,b)=>a+b),c1=C.slice(16).reduce((a,b)=>a+b);if(![[1,6],[3,4],[5,2]].some(([u,v])=>u>=c0&&v>=c1&&(u-c0)%2===0&&(v-c1)%2===0))continue;stats.pop++;
 const D=o.D.concat(t.D);const AC=conv(Aarr,C),BD=conv(B,D),AD=conv(Aarr,D),BC=conv(B,C);const lo=AC.map((v,i)=>8+3*Aarr[i]-v-BD[i]),hi=AD.map((v,i)=>8-2*v-2*BC[i]);if(lo.some(x=>x<0)||hi.some(x=>x<0))continue;stats.cap++;if(yy.every(x=>x===0))continue;stats.nonzero++;for(let z=0;z<2;z++){const k=z+":"+D.slice(z*16,z*16+16).join("");let list=locCache.get(k);if(!list){list=localCandidates(D,z*16);locCache.set(k,list)}
 const count=list.filter(v=>v.av.every((x,i)=>x<=hi[i])&&v.bv.every((x,i)=>2*x<=lo[i])).length;stats["local"+z]+=count;stats["pos"+z]+=Number(count>0)
 }
}
console.log(JSON.stringify({stats,options:opts.length,cache:locCache.size}));
