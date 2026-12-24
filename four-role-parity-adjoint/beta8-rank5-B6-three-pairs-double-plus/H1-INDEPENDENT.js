
const N=8,M=16,B=[2,2,2,0,2,0,0,0],zero=n=>Array(n).fill(0),key=a=>a.join(","),sum=a=>a.reduce((s,x)=>s+x,0);
function comp(m,n=8){if(n===1)return [[m]];let out=[];for(let i=0;i<=m;i++)for(let a of comp(m-i,n-1))out.push([i,...a]);return out}
let compBank=Array.from({length:6},(_,i)=>comp(i));
function wal(a){let z=[...a];for(let s=1;s<z.length;s*=2)for(let b=0;b<z.length;b+=2*s)for(let j=0;j<s;j++){let u=z[b+j],v=z[b+j+s];z[b+j]=u+v;z[b+j+s]=u-v}return z}
const conv=(k,a)=>Array.from({length:a.length},(_,i)=>k.reduce((s,v,j)=>s+v*a[i^j],0));
const vec=(...xs)=>xs[0].map((x,i)=>xs.reduce((s,a)=>s+a[i],0)),mul=(a,k)=>a.map(x=>k*x),diff=(a,b)=>a.map((x,i)=>x-b[i]),le=(a,b)=>a.every((x,i)=>x<=b[i]),cell=(a,r)=>r?[...zero(8),...a]:[...a,...zero(8)];
const out=[];
for(let d of [2,6,10])for(let g=0;g<8;g++){
 let A=zero(16),alpha=zero(16),w=g?1:2,U=g?[0,g,8,8^g]:[0,8];
 for(let i of U)A[i]=w;if(g)for(let i of U)alpha[i^3]=i===0?-1:1;else alpha[3]=2;
 let Ah=wal(alpha),T=a=>{let z=wal(wal(a).map((x,i)=>x*Ah[i]));return z.every(v=>v%32===0)?z.map(v=>v/32):null};
 let init={d,g,opts0:0,opts1:0,pairs:0,int:0,pop:0,uniq:0,cap:0},ordinary={d,g,local0:0,local1:0,join:0},term={d,g,signs:0,int:0,uniq:0,cap:0,pop:0,fill:0,cellOptions:0};
 let forward=d!==10,bank=[[],[]],pops=d===10?[[1,6,10,0],[3,4,6,4],[5,2,2,8]]:d===2?[[2,6,10,2],[4,4,6,6],[6,2,2,10]]:[[2,6,8,0],[4,4,4,4],[6,2,0,8]],Lrhs=A.map(x=>16+3*x),Hrhs=Array(16).fill(16);
 const capP=c=>forward?[mul(conv(B,c),2),conv(A,c)]:[conv(A,c),mul(conv(B,c),2)];
 const capD=c=>forward?[conv(B,c),mul(conv(A,c),2)]:[mul(conv(A,c),2),conv(B,c)];
 // C and D on opposite block from known initial D have these load contributions.
 // Known P compulsory C lives opposite known D, whose contributions are switched.
 function initLoads(C,D){return forward?[vec(mul(conv(B,C),2),mul(conv(A,D),2)),vec(conv(A,C),conv(B,D))]:[vec(conv(A,C),conv(B,D)),vec(mul(conv(B,C),2),mul(conv(A,D),2))]}
 // contribution for ordinary C at same block as initial D.
 const sameC=c=>forward?[conv(A,c),mul(conv(B,c),2)]:[mul(conv(B,c),2),conv(A,c)];
 // contribution for later Q D on opposite block from initial D.
 const laterD=c=>forward?[conv(B,c),mul(conv(A,c),2)]:[mul(conv(A,c),2),conv(B,c)];
 for(let r=0;r<2;r++){
  let pc=d===2?(r?0:2):d===6?(r?1:3):1,mc=d===2?0:1;
  for(let p of compBank[pc])for(let m of compBank[mc]){let D=vec(p,m),Y=p.map((v,i)=>-v+m[i]+(forward&&!r&&!i?2:0));if(sum(Y.slice(0,4))||sum(Y.slice(4)))continue;let W=conv(B,D).map(x=>x%4);if(g&&W.some((x,i)=>x!==W[i^g]))continue;bank[r].push({D,Y,W:key(W)});}
  init["opts"+r]=bank[r].length;
 }
 let unique=new Map,stage=[];
 for(let u of bank[0])for(let v of bank[1]){if(u.W!==v.W)continue;init.pairs++;let X=T([...u.Y,...v.Y]);if(!X)continue;let P=X.map((x,i)=>x-(!forward&&!i?1:0));if(P.some(x=>Math.abs(x)>4))continue;init.int++;let C=P.map(Math.abs),D=[...u.D,...v.D],c0=sum(C.slice(0,8)),c1=sum(C.slice(8));if(!pops.some(([a,b])=>a>=c0&&b>=c1&&(a-c0)%2===0&&(b-c1)%2===0))continue;init.pop++;let k=key(C)+"/"+key(D);if(unique.has(k))continue;unique.set(k,1);init.uniq++;let [a,b]=initLoads(C,D),lo=diff(Lrhs,a),hi=diff(Hrhs,b);if(lo.some(x=>x<0)||hi.some(x=>x<0))continue;init.cap++;stage.push({C,D,lo,hi});}
 let cTemplates=[[],[]];for(let r=0;r<2;r++){let k=forward&&!r?3:4;for(let c of compBank[k]){let [l,h]=sameC(cell(c,r));cTemplates[r].push({c,l,h,base:conv(B,mul(c,2))})}}
 function signOptions(c,r){let out=[],p=zero(8);function rec(i,s0,s1){if(i===8){if(s0!==(forward&&!r?-1:0)||s1)return;let z=[...p];if(forward&&!r)z[0]++;out.push(z);return}for(let v=-Math.min(c[i],8-c[i]);v<=Math.min(c[i],8-c[i]);v+=2){p[i]=v;rec(i+1,s0+(i<4?v:0),s1+(i>=4?v:0))}}rec(0,0,0);return out}
 // Independent terminal: enumerate all whole-cell C,D even increments by weak compositions, then hash both exact residual vectors across the two actual labels.
 const contribution=(c,e,r)=>{let C=cell(mul(c,2),r),D=cell(mul(e,2),r);let p=capP(C),q=capD(D);return [vec(p[0],q[0]),vec(p[1],q[1])]};
 function terminal(C,D,lo,hi,q) {
  let bank=new Set;
  for(let r=0;r<2;r++){
   let cc=C.slice(r*8,r*8+8),dd=D.slice(r*8,r*8+8),qC=q[r],qD=q[r+2],cx=compBank[qC],dx=compBank[qD];
   for(let a of cx){if(a.some((v,i)=>cc[i]+dd[i]+2*v>8))continue;let f=capP(cell(mul(a,2),r));if(!le(f[0],lo)||!le(f[1],hi))continue;
    for(let b of dx){if(b.some((v,i)=>cc[i]+dd[i]+2*(v+a[i])>8))continue;let e=capD(cell(mul(b,2),r)),x=vec(f[0],e[0]),y=vec(f[1],e[1]);if(!le(x,lo)||!le(y,hi))continue;term.cellOptions++;if(!r)bank.add(key(x)+"/"+key(y));else if(bank.has(key(diff(lo,x))+"/"+key(diff(hi,y))))return true;}
   }
   if(!r&&bank.size===0)return false;
  }
  return false;
 }
 for(let t of stage){
   let banks=[[],[]];
   for(let r=0;r<2;r++){let Db=t.D.slice(8*r,8*r+8),base=conv(B,Db);for(let v of cTemplates[r]){if(v.c.some((x,i)=>x+Db[i]>8)||!le(v.l,t.lo)||!le(v.h,t.hi))continue;let W=vec(v.base,base);if(g&&W.some((x,i)=>x!==W[i^g]))continue;banks[r].push({...v,W:key(W)});}ordinary["local"+r]+=banks[r].length;}
   let keyed=new Map;for(let v of banks[1]){if(!keyed.has(v.W))keyed.set(v.W,[]);keyed.get(v.W).push(v)}
   for(let u of banks[0])for(let v of keyed.get(u.W)||[]){let ll=diff(t.lo,vec(u.l,v.l)),hh=diff(t.hi,vec(u.h,v.h));if(ll.some(x=>x<0)||hh.some(x=>x<0))continue;ordinary.join++;let uniq=new Set;
     for(let x of signOptions(u.c,0))for(let y of signOptions(v.c,1)){term.signs++;let Tz=T([...x,...y]);if(!Tz)continue;let Q=Tz.map((v,i)=>(!forward&&!i?2:0)-v);if(Q.some(v=>Math.abs(v)>4))continue;term.int++;let D=Q.map(Math.abs),k=key(D);if(uniq.has(k))continue;uniq.add(k);term.uniq++;
       if(D.some((x,i)=>x+t.C[i]>8))continue;let [a,b]=laterD(D),lo=diff(ll,a),hi=diff(hh,b);if(lo.some(x=>x<0)||hi.some(x=>x<0))continue;term.cap++;
       let counts=[sum(t.C.slice(0,8)),sum(t.C.slice(8)),sum(D.slice(0,8)),sum(D.slice(8))];for(let p of pops){let q=diff(p,counts);if(q.some(x=>x<0||x%2))continue;term.pop++;if(terminal(t.C,D,lo,hi,q.map(v=>v/2)))term.fill++;}
     }
   }
 }
 out.push({init,ordinary,term});
}
return out;