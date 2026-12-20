
'use strict';
const F=[1];for(let j=1;j<=9;j++)F.push(F[j-1]*j);
const ROOT='023456789',T=[];
for(let d of '023456789')T.push({t:d,w:40320});
for(let d of '09345678'){T.push({t:'1'+d,w:5040});T.push({t:d+'1',w:5040});}
const NB=T.length,ALL=(1<<NB)-1;
const pos=T.map(x=>+x.t[0]),tail=T.map(x=>x.t.length===2?+x.t[1]:-1);
const wt=T.map(x=>x.w),has=T.map(x=>[...x.t].reduce((z,d)=>z|(1<<d),0));
const ctab=new Uint8Array(1<<13),wtab=new Int32Array(1<<13),wtab2=new Int32Array(1<<13);
for(let m=1;m<(1<<13);m++){let b=m&-m,d=31-Math.clz32(b);ctab[m]=1+ctab[m^b];wtab[m]=wt[d]+wtab[m^b];wtab2[m]=wt[d+12]+wtab2[m^b];}
const mass=m=>wtab[m&4095]+wtab2[m>>12],pop=m=>ctab[m&4095]+ctab[m>>12];
const top=m=>wt[31-Math.clz32(m&-m)];
const fsubmit=(m,b)=>Math.max(0,(b+1)*top(m)-mass(m));
function obs(M,q,t,c=0){
 if(M==='Y')return [...q].reduce((z,d)=>z+t.includes(d),0);
 if(M==='G'){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])i<c?a++:b++;return 10*a+b;}
 if(M==='R'){let z=0;for(let i=0;i+1<q.length;i++)if(t.includes(q.slice(i,i+2)))z++;return z;}
 if(t.length===1)return +q.includes(t);
 let j=q.indexOf(t[0]);return j>=0&&q.indexOf(t[1],j+1)>=0?2:+(j>=0||q.includes(t[1]));
}
const A=[],K=new Map();let called=0;
function add(M,q,c=0,labels=null){
 let H=Array(20).fill(0);
 for(let i=0;i<NB;i++)H[labels?labels[i]:obs(M,q,T[i].t,c)]|=1<<i;
 const H0=H.filter(Boolean).sort((a,b)=>a-b);if(H0.length<=1)return;
 let key=q.length+':'+H0.join('.');
 if(K.has(key))return;
 const rec={M,q,c,H:H.filter(Boolean),qv:H};K.set(key,rec);A.push(rec);
}
for(let a=1;a<=9;a++){
 let C=new Uint8Array(10);
 function gen(i,left){
  if(i===9){C[9]=left;
   let r=T.map((_,j)=>C[pos[j]]+(tail[j]<0?0:C[tail[j]]));
   let q='';for(let d=0;d<10;d++)q+=String(d).repeat(C[d]);add('Y',q,0,r);return;}
  for(let n=0;n<=left;n++){C[i]=n;gen(i+1,left-n);}
 }
 gen(0,a);
}
for(let x=0;x<10;x++)for(let y=0;y<10;y++)for(let a=2;a<=9;a++){
 let q=(''+x+y).padEnd(a,'2');add('G',q,1);if(a>=3)add('G',q,2);}
for(let S=1;S<1024;S++)if(!(S>>1&1)){let q=Array.from({length:10},(_,i)=>i).filter(i=>S>>i&1).join('');for(let w=q.length;w<=9;w++)add('L',q.padEnd(w,q.at(-1)));}
const ar='09345678';
for(let special=0;special<=1;special++){
 let roles=Array(8).fill(0);
 function gen(j){
  if(j===8){
   let a='',b='',c='';for(let i=0;i<8;i++){if(roles[i]===1)a+=ar[i];if(roles[i]===2)b+=ar[i];if(roles[i]===3)c+=ar[i];}
   let q=c.length<=1?a+c+'1'+c+b:a+'1'+c+'1'+b;
   if(special)q+='2';for(let w=q.length;w<=9;w++)add('L',q.padEnd(w,q.at(-1)));
   return;
  }
  for(let x=0;x<=3;x++){roles[j]=x;gen(j+1);}
 }gen(0);
}
for(let x of ar)for(let y of ar)for(let w=2;w<=9;w++){
 for(let q of ['1'+x,'1'+x+'1','1'+x+y+'1','1'+x+'1'+y+'1','1'+x+'1'+y+'1'+x+'1','1'+x+'2'+y+'1','1'+x+'2'+'1'+y+'2'+'1'+y]){
  if(q.length<=w)add('R',q.padEnd(w,q.at(-1)));
 }
}
console.log(JSON.stringify({menu:A.length}));
const BEST=new Map;let states=0,evals=0;
const pred=(m,b)=>{if(!b)return 0;let u=mass(m),w=top(m),n=pop(m),d=Math.log2(n)/1.8;
 return Math.max(fsubmit(m,b),u*Math.max(0,b-d-0.18));};
function solve(m,b,p,h){
 let key=[m,b,p,h].join(':');let old=BEST.get(key);if(old)return old;
 let v=fsubmit(m,b),best={v,g:T[31-Math.clz32(m&-m)].t};
 if(!v)best.g=null;
 states++;
 if(pop(m)<=1||h<=0||b<=1){BEST.set(key,best);return best;}
 let C=[],seen=new Set;
 for(let a of A){let w=a.q.length,fee=1+(p>>w&1),bb=b-fee;if(bb<=0)continue;
  const H=a.H.map(x=>x&m).filter(Boolean);if(H.length<=1)continue;
  let sig=w+':'+H.slice().sort((x,y)=>x-y).join('.');if(seen.has(sig))continue;seen.add(sig);
  let u=H.reduce((z,x)=>z+pred(x,bb),0);
  C.push([u,a,H,bb,p|1<<w]);
 }
 C.sort((a,b)=>b[0]-a[0]);
 for(let [_,a,H,bb,np]of C.slice(0,pop(m)<=3?5:3)){
  let v=H.reduce((s,x)=>s+solve(x,bb,np,h-1).v,0);evals++;
  if(v>best.v)best={v,a,m};
 }
 BEST.set(key,best);return best;
}
const depth=4,ans=solve(ALL,9,512,depth);
console.log(JSON.stringify({v:ans.v,states,evals,first:ans.a&&[ans.a.M,ans.a.q,ans.a.c]}));
function execute(t){
 let b=10,p=0,h=depth;
 function ask(M,q,c=0){
  let a=q.length;if(M==='G'&&a>1&&(c<1||c>=a))throw Error('cut');
  b=Math.max(0,b-1-(p>>a&1));p|=1<<a;
  // R raw full window counts in the literal verifier; high coordinates vanish at k <= 2.
  if(M==='R'){let L=[];for(let ell=a;ell>=2;ell--){let n=0;for(let j=0;j+ell<=a;j++)if(t.includes(q.slice(j,j+ell)))n++;L.push(n);}
   if(L.slice(0,-1).some(Boolean))throw Error('higher R');return L.at(-1)??0;}
  return obs(M,q,t,c);
 }
 if(ask('Y',ROOT)!==1)throw Error('root');
 let m=ALL,x;
 while((x=solve(m,b,p,h)).a){let a=x.a,r=ask(a.M,a.q,a.c),mask=a.qv[r];m&=mask;h--;if(!m)throw Error('reply');}
 if(x.g===null){while(b)ask('Y','0');let A=[];for(let d=0;d<10;d++)if(ask('Y',String(d))){let j=0;while(j<A.length&&ask('L',A[j]+d)===2)j++;A.splice(j,0,String(d));}if(A.join('')!==t)throw Error('active zero');return[0,2,0,0];}
 let w=F[9-t.length],ok=x.g===t;return[(ok?b:-1)*w,ok?0:1,ok&&b>=7?w:0,ok&&b>=5?w:0];
}
let z=0,C=[0,0,0],D=[0,0];
for(let {t}of T){let [v,c,a,b]=execute(t);z+=v;C[c]++;D[0]+=a;D[1]+=b;}
if(z!==ans.v)throw Error('true forward '+z+' '+ans.v);
console.log(JSON.stringify({z,C,D}));
