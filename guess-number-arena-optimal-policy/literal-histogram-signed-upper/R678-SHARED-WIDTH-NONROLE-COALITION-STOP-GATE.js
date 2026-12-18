"use strict";
const fs=require('node:fs'),crypto=require('node:crypto');
const files=process.argv.slice(2),hash=['261341f5dab79c5278909a1b086ff1a7f5ba41b2','32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd'];
if(files.length!==4)throw Error('team proof js, three pinned skyline json');
const [raw,...sky]=files.map((f,i)=>{const a=fs.readFileSync(f);let digest=i?crypto.createHash('sha256').update(a).digest('hex'):crypto.createHash('sha1').update('blob '+a.length+'\0').update(a).digest('hex');if(digest!==hash[i])throw Error('pinned hash '+i);return a.toString('utf8');});
let src=raw.slice(raw.indexOf("function makeEngine"),raw.indexOf("function catalogAudit")).replace("function chain(k,m,price,mask,d) {","function chain(k,m,price,mask,d,only=0) {").replace("[k,price?m:0,price,mask,d].join('/')","[k,price?m:0,price,mask,d,only].join('/')").replace("if(d<8)for(let a=1;a<=9;a++){","if(d<8)for(let a=1;a<=9;a++){if(only&&only!==a)continue;").replace("return {root,partitions,N,W,F,kraft,value};","return {root,partitions,N,W,F,kraft,value,chain};");
const E=new Function("sky",src+"return makeEngine(sky);")(sky.flatMap(JSON.parse));
const result=(()=>{
function pop(m){let z=0;for(;m;m&=m-1)z++;return z;}
function bin(n,k){if(k<0||n<k||n<0)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;}
function chooseSupport(r,k,names){
 let H=Array(8).fill(0);
 for(let m=0;m<1024;m++)if(pop(m)===k&&!(m>>k&1)&&Boolean(m&2)===(k===r+1)){
 let x=0;for(let j=0;j<3;j++)if(m>>names[j]&1)x|=1<<j;H[x]++;}
 return H;
}
function pureDist(k,M){
 const d=[];for(let x=0;x<3;x++)if(M>>x&1)d.push(x);
 let out=[],t=d.length;
 function gen(P,D){if(D.length){for(let i=0;i<D.length;i++)gen(P.concat(D[i]),D.slice(0,i).concat(D.slice(i+1)));return;}
 for(let A=0;A<1<<Math.max(0,t-1);A++){
 let zero=pop(A),nz=Math.max(0,t-1)-zero,free=t+1-zero,num=bin(k-t-nz+free-1,free-1)*E.F[k-t];if(!num)continue;
 let x=0,y=0;
 for(let j=0;j<t-1;j++)if(A>>j&1)x|=1<<(3*P[j]+P[j+1]);
 if(t===3&&A===3)y=1<<(P[0]*9+P[1]*3+P[2]);
 out.push({P,x,y,num});
 }}
 gen([],d);if(out.reduce((z,x)=>z+x.num,0)!==E.F[k])throw Error('gaps');return out;
}
const tables=[...Array(10).keys()].map(k=>k>=6?[...Array(8).keys()].map(M=>pureDist(k,M)):null);
const Gmemo=new Map();
function rook(k,M,blocks){
 let W=[];for(let i=0;i<3;i++)if(M>>i&1)W.push(10*blocks[i][0]+blocks[i][1]);W.sort((a,b)=>a-b);
 let key=[k,...W].join(',');if(Gmemo.has(key))return Gmemo.get(key);
 let A=Array(16).fill(0);A[0]=1;for(let z of W){let a=z/10|0,b=z%10;for(let x=3;x>=0;x--)for(let y=3;y>=0;y--)A[4*x+y]+=(x?a*A[4*(x-1)+y]:0)+(y?b*A[4*x+y-1]:0);}
 const H=[];for(let x=0;x<=3;x++)for(let y=0;y<=3-x;y++){let n=0;for(let i=x;i<=3;i++)for(let j=y;j<=3-i;j++)n+=(-1)**(i+j-x-y)*bin(i,x)*bin(j,y)*A[4*i+j]*E.F[k-i-j];if(n<0)throw Error('negative');if(n)H.push([10*x+y,n]);}
 if(H.reduce((a,x)=>a+x[1],0)!==E.F[k])throw Error('rook');Gmemo.set(key,H);return H;
}
function L(P,w){let d=[0,0,0,0];for(let x of w){let p=0;for(let i=1;i<=P.length;i++){let z=d[i];d[i]=Math.max(d[i],d[i-1],p+(x===P[i-1]));p=z;}}return d[P.length];}
function run(r,D,a){
 const names=[1,r,D],ks=[r,r+1],sizes=ks.map(k=>chooseSupport(r,k,names));
 let C=ks.map(k=>E.chain(k,9,0,256|1<<(a-1),2+(a===9))),memo=[new Map,new Map];
 function cap(c,n){if(!n)return 0n;if(memo[c].has(n))return memo[c].get(n);let H=C[c];for(let i=1;i<H.length;i++)if(n<=H[i][0]){let [x,a]=H[i-1],[y,b]=H[i],d=BigInt(y-x),p=(b-a)*BigInt(n-x),v=a+(p<=0n?p/d:(p+d-1n)/d);memo[c].set(n,v);return v;}throw Error('n');}
 let max=Array(4).fill(-1n),wit=Array(4), seenG=new Set,seenY=new Set,seenR=new Set,n=0;
 function consider(mode,H,w,c){let z=0n;for(let k=0;k<2;k++)for(let n of H[k])z+=cap(k,n);if(z>max[mode]){max[mode]=z;wit[mode]=[w.map(i=>names[i]).join(''),c,H];}}
 const w=[];
 function go(){
  n++;let M=[0,0,0],E2=Array(9).fill(0),E3=Array(27).fill(0);
  for(let i=0;i<a;i++){M[w[i]]++;if(i&&w[i]!==w[i-1])E2[3*w[i-1]+w[i]]++;if(i>=2&&w[i]!==w[i-1]&&w[i]!==w[i-2]&&w[i-1]!==w[i-2])E3[9*w[i-2]+3*w[i-1]+w[i]]++;}
  let key=M.join(',');if(!seenY.has(key)){seenY.add(key);let H=ks.map((k,c)=>{let h=Array(a+1).fill(0);for(let m=0;m<8;m++)if(sizes[c][m]){let z=0;for(let x=0;x<3;x++)z+=M[x]*(m>>x&1);h[z]+=sizes[c][m]*E.F[k];}return h;});consider(0,H,w,0);}
  for(let cut=1;cut<Math.max(2,a);cut++){
    let B=ks.map(k=>{let b=[[0,0],[0,0],[0,0]];for(let i=0;i<Math.min(k,a);i++)b[w[i]][i<cut?0:1]++;return b;});
    let key=B.flat(2).join(',');if(seenG.has(key))continue;seenG.add(key);
    let H=ks.map((k,c)=>{let h=Array(31).fill(0);for(let m=0;m<8;m++)if(sizes[c][m])for(let [z,v] of rook(k,m,B[c]))h[z]+=v*sizes[c][m];return h;});
    consider(1,H,w,cut);
  }
  let LM=new Map;let H=ks.map((k,c)=>{let h=Array(4).fill(0);for(let m=0;m<8;m++)if(sizes[c][m])for(let p of tables[k][m]){let key=p.P.join(''),v=LM.get(key);if(v===undefined){v=L(p.P,w);LM.set(key,v);}h[v]+=sizes[c][m]*p.num;}return h;});consider(2,H,w,0);
  let rk=E2.join('')+E3.join('');if(!seenR.has(rk)){seenR.add(rk);
   let H=ks.map((k,c)=>{let h=Array(90).fill(0);for(let m=0;m<8;m++)if(sizes[c][m])for(let p of tables[k][m]){
    let z=0;for(let x=p.x;x;x&=x-1)z+=E2[31-Math.clz32(x&-x)];if(p.y)z+=10*E3[31-Math.clz32(p.y)];
    h[z]+=sizes[c][m]*p.num;
   }return h;});consider(3,H,w,0);}
 }
 function gen(){if(w.length===a){go();return;}for(let i=0;i<3;i++){w.push(i);gen();w.pop();}}
 gen();return {r,D,a,U:max.map(String),wit,n,G:seenG.size,Y:seenY.size,R:seenR.size};
}
let out=[];
for(let r of [6,7,8])for(let D of [0,r+1])for(let a=1;a<=9;a++){let x=run(r,D,a);out.push(x);if(typeof notify==='function')notify([r,D,a,x.U]);}
return out;
})();
const ternary=(()=>{
function direct(r,fixture){
 let h=[r,r+1].map(()=>Array.from({length:4},()=>new Map));
 function key(s,m,w,c){
 if(m===0){let z=0;for(let x of w)if(s.includes(x))z++;return z;}
 if(m===1){let l=0,r=0;for(let i=0;i<Math.min(s.length,w.length);i++)if(s[i]===w[i]){if(i<c)l++;else r++;}return 10*l+r;}
 if(m===3){let count=[];for(let d=2;d<=w.length;d++){let n=0;for(let i=0;i+d<=w.length;i++)if(s.includes(w.slice(i,i+d)))n++;count.push(n);}
 if(count.slice(2).some(Boolean))throw Error('window >3');return (count[0]??0)+10*(count[1]??0);}
 let d=new Uint8Array(w.length+1);for(let y of s){let p=0;for(let i=1;i<=w.length;i++){let z=d[i];d[i]=Math.max(d[i],d[i-1],p+(w[i-1]===y));p=z;}}return d[w.length];
 }
 function go(k,s,used){
 if(s.length===k){if(k-Number(s.includes("1"))!==r)return;
 for(let m=0;m<4;m++){let [w,c]=fixture[m].w, v=key(s,m,w,c),z=h[k-r][m];z.set(v,(z.get(v)??0)+1);}
 return;}
 for(let d=0;d<10;d++)if(!(used>>d&1))go(k,s+d,used|1<<d);
 }
 for(let k of [r,r+1])go(k,"",1<<k);
 for(let m=0;m<4;m++)for(let c=0;c<2;c++)for(let j of new Set([...h[c][m].keys(),...fixture[m].w[2][c].keys()])){
 if((h[c][m].get(j)??0)!==(fixture[m].w[2][c][j]??0))throw Error([r,m,c,j,fixture[m].w[0],h[c][m].get(j),fixture[m].w[2][c][j]]);
 }
}
let tops=[];
for(let r of [6,7,8]){
 let f=[];
 for(let m=0;m<4;m++){
 let a=result.filter(x=>x.r===r).reduce((a,b)=>BigInt(a.U[m])>BigInt(b.U[m])?a:b);
 f[m]={d:a.D,a:a.a,m,value:a.U[m],w:a.wit[m]};
 }
 direct(r,f);tops.push([r,f]);
}
const v=tops.map(([r,a])=>Number(a.map(x=>BigInt(x.value)).reduce((x,y)=>x>y?x:y)/1000000n));
if(v.join()!=='1130691,963715,897490')throw Error('gate');
const base=12426312,U=base+v.reduce((x,y)=>x+y,0);if(U!==15418208)throw Error('whole');
return {caps:v,stop:U,tops};})();
const quad=(()=>{
function pop(m){let z=0;for(;m;m&=m-1)z++;return z;}
function bin(n,k){if(k<0||n<k||n<0)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;}
function rook(k,M,blocks){
 let W=[];for(let i=0;i<4;i++)if(M>>i&1)W.push(10*blocks[i][0]+blocks[i][1]);W.sort((a,b)=>a-b);
 let key=[k,...W].join(',');if(Gmemo.has(key))return Gmemo.get(key);
 let A=Array(25).fill(0);A[0]=1;for(let z of W){let a=z/10|0,b=z%10;for(let x=4;x>=0;x--)for(let y=4;y>=0;y--)A[5*x+y]+=(x?a*A[5*(x-1)+y]:0)+(y?b*A[5*x+y-1]:0);}
 const H=[];for(let x=0;x<=4;x++)for(let y=0;y<=4-x;y++){let n=0;for(let i=x;i<=4;i++)for(let j=y;j<=4-i;j++)n+=(-1)**(i+j-x-y)*bin(i,x)*bin(j,y)*A[5*i+j]*E.F[k-i-j];if(n<0)throw Error('negative');if(n)H.push([10*x+y,n]);}
 if(H.reduce((a,x)=>a+x[1],0)!==E.F[k])throw Error('rook');Gmemo.set(key,H);return H;
}

const Gmemo=new Map(),out=[];
function support(r,k,names){let H=Array(16).fill(0);for(let m=0;m<1024;m++)if(pop(m)===k&&!(m>>k&1)&&Boolean(m&2)===(k===r+1)){let x=0;for(let j=0;j<4;j++)if(m>>names[j]&1)x|=1<<j;H[x]++;}return H;}
function each(t,fn){for(let a=0;a<=t;a++)for(let b=0;b<=t-a;b++)for(let c=0;c<=t-a-b;c++)fn([a,b,c,t-a-b-c]);}
for(let r of [6,7,8])for(let names of [[1,r,0,2],[1,r,r+1,0]])for(let a=1;a<=9;a++){
 const ks=[r,r+1],sizes=ks.map(k=>support(r,k,names));
 let C=ks.map(k=>E.chain(k,9,0,256|1<<(a-1),2+(a===9))),memo=[new Map,new Map],seen=new Set;
 function cap(c,n){if(!n)return 0n;if(memo[c].has(n))return memo[c].get(n);let H=C[c];for(let i=1;i<H.length;i++)if(n<=H[i][0]){let [x,a]=H[i-1],[y,b]=H[i],d=BigInt(y-x),p=(b-a)*BigInt(n-x),v=a+(p<=0n?p/d:(p+d-1n)/d);memo[c].set(n,v);return v;}throw Error('n');}
 let max=-1n,win,near=0,plus=-1n,winPlus; const floor={6:1132030,7:974121,8:899807}[r];
 const C2=ks.map(k=>[...Array(10).keys()].map(w=>E.chain(k,9,0,256|1<<(a-1),2+(a===9),w)));const mem2=ks.map(()=>Array.from({length:10},()=>new Map));
 function v2(i,w,n){if(!n)return 0n;let m=mem2[i][w];if(m.has(n))return m.get(n);let H=C2[i][w];for(let j=1;j<H.length;j++)if(n<=H[j][0]){let [x,a]=H[j-1],[y,b]=H[j],d=BigInt(y-x),p=(b-a)*BigInt(n-x),v=a+(p<=0n?p/d:(p+d-1n)/d);m.set(n,v);return v;}throw Error('n2');}
 function tighten(H){let z=0n;for(let i=0;i<41;i++){if(!(H[0][i]+H[1][i]))continue;let v=0n;for(let w=1;w<=9;w++){let x=v2(0,w,H[0][i])+v2(1,w,H[1][i]);if(x>v)v=x;}z+=v;}return z;}
 function emit(l,j,cut,extra){
 let x=l.map((v,i)=>[v,j[i]]),y=x.map(x=>x.slice());if(extra>=0)y[extra][cut>r?0:1]++;
 let key=[x,y].flat(2).join(',');if(seen.has(key))return;seen.add(key);
 const B=[x,y],H=ks.map((k,c)=>{let h=Array(41).fill(0);for(let m=0;m<16;m++)if(sizes[c][m])for(let [z,v] of rook(k,m,B[c]))h[z]+=v*sizes[c][m];return h;});
 let v=0n;for(let k=0;k<2;k++)for(let n of H[k])v+=cap(k,n);if(v>max||v/1000000n>=BigInt(floor)){let w='';for(let i=0;i<4;i++)w+=String(names[i]).repeat(l[i]);for(let i=0;i<4;i++)w+=String(names[i]).repeat(j[i]);if(extra>=0)w+=names[extra];if(w.length<a)w+=String(names[0]).repeat(a-w.length);if(v>max){max=v;win=[w,cut,H];}if(v/1000000n>=BigInt(floor)){near++;let u=tighten(H);if(u>plus){plus=u;winPlus=[w,cut,H,String(v)];}}}
 }
 for(let cut=1;cut<Math.max(a,2);cut++){
 let p=Math.min(a,r),L=Math.min(cut,p),R=p-L;
 each(L,l=>each(R,j=>{if(a<=r)emit(l,j,cut,-1);else for(let z=0;z<4;z++)emit(l,j,cut,z);}));
 }out.push([r,names,a,String(max),win,seen.size,near,String(plus),winPlus]);
}
return out;})();

function directG(r,w,c,H){
 const Z=[new Int32Array(41),new Int32Array(41)];
 function run(k,s,m){if(s.length===k){if(k-Number(s.includes("1"))!==r)return;let v=0;for(let i=0;i<Math.min(k,w.length);i++)if(s[i]===w[i])v+=i<c?10:1;Z[k-r][v]++;return;}
 for(let d=0;d<10;d++)if(!(m>>d&1))run(k,s+d,m|1<<d);}
 for(let k of [r,r+1])run(k,"",1<<k);
 if(Z.some((a,i)=>a.some((z,j)=>z!==H[i][j])))throw Error('direct quad witness');
}
let q0=[],q1=[],audit=[];
for(let r of [6,7,8]){
 let row=quad.filter(x=>x[0]===r),v=row.reduce((z,x)=>BigInt(x[3])>BigInt(z[3])?x:z),u=row.reduce((z,x)=>BigInt(x[7])>BigInt(z[7])?x:z);
 let whole=Number(BigInt(v[3])/1000000n),plus=Number(BigInt(u[7])/1000000n),floor={6:1132030,7:974121,8:899807}[r];
 directG(r,v[4][0],v[4][1],v[4][2]);directG(r,u[8][0],u[8][1],u[8][2]);
 q0.push(whole);q1.push(Math.max(plus,floor-1));
 audit.push({r,count:row.reduce((z,x)=>z+x[6],0),old:v[3],new:u[7],win:v[4].slice(0,2),tightWinner:u[8].slice(0,2),near:row.filter(x=>x[6]>0).map(x=>[x[2],x[6]])});
}
const base=12426312,goal=15442046,three=base+ternary.caps.reduce((x,y)=>x+y),combo=base+q0.reduce((x,y)=>x+y),coupled=base+q1.reduce((x,y)=>x+y);
if(q0.join()!=='1136918,979009,904695'||q1.join()!=='1136242,974120,900848'||three!==15418208||combo!==15446934||coupled!==15437522||audit.map(x=>x.count).join()!=='27,16,104')throw Error('gate');
console.log(JSON.stringify({base,goal,ternary:ternary.caps,unrestrictedNextWidth:q0,commonNextWidth:q1,three,combo,coupled,audit,maxTernary:ternary.tops.map(([r,a])=>[r,a.map(t=>[t.m,t.a,t.value,t.w.slice(0,2)])])}));