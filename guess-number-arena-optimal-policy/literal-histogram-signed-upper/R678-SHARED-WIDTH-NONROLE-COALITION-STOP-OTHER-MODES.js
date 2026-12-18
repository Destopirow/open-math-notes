"use strict";
const fs=require('node:fs'),crypto=require('node:crypto');
const files=process.argv.slice(2),hash=['261341f5dab79c5278909a1b086ff1a7f5ba41b2','32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd'];
if(files.length!==4)throw Error('team proof js, three pinned skyline json');
const [raw,...sky]=files.map((f,i)=>{const a=fs.readFileSync(f);let digest=i?crypto.createHash('sha256').update(a).digest('hex'):crypto.createHash('sha1').update('blob '+a.length+'\0').update(a).digest('hex');if(digest!==hash[i])throw Error('pinned hash '+i);return a.toString('utf8');});
let src=raw.slice(raw.indexOf("function makeEngine"),raw.indexOf("function catalogAudit")).replace("function chain(k,m,price,mask,d) {","function chain(k,m,price,mask,d,only=0) {").replace("[k,price?m:0,price,mask,d].join('/')","[k,price?m:0,price,mask,d,only].join('/')").replace("if(d<8)for(let a=1;a<=9;a++){","if(d<8)for(let a=1;a<=9;a++){if(only&&only!==a)continue;").replace("return {root,partitions,N,W,F,kraft,value};","return {root,partitions,N,W,F,kraft,value,chain};");
const E=new Function("sky",src+"return makeEngine(sky);")(sky.flatMap(JSON.parse));
const R_Y=(()=>{
function pop(m){let z=0;for(;m;m&=m-1)z++;return z;}
function bin(n,k){if(k<0||n<k||n<0)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;}
function support(r,k,names){let H=Array(16).fill(0);for(let m=0;m<1024;m++)if(pop(m)===k&&!(m>>k&1)&&Boolean(m&2)===(k===r+1)){let x=0;for(let j=0;j<4;j++)if(m>>names[j]&1)x|=1<<j;H[x]++;}return H;}
const ids=new Map,words=[];
function names(w,M){if(w.length>=2){ids.set(w.join(''),words.length);words.push(w);}for(let i=0;i<4;i++)if(!(M>>i&1))names(w.concat(i),M|1<<i);}
names([],0);if(words.length!==60)throw Error('window codes');
const pats=[];
for(let M=0;M<16;M++){
 let A=[...Array(4).keys()].filter(x=>M>>x&1);
 function markperm(P,D){if(D.length){for(let i=0;i<D.length;i++)markperm(P.concat(D[i]),D.slice(0,i).concat(D.slice(i+1)));return;}
 for(let mask=0;mask<1<<Math.max(0,P.length-1);mask++){
 let at=[[],[],[]],t=P.length;
 for(let j=0;j<t;j++)for(let d=2;j+d<=t;d++){let bits=((1<<(d-1))-1)<<j;if((bits&mask)===bits)at[d-2].push(ids.get(P.slice(j,j+d).join('')));}
 let z=pop(mask),v=Math.max(0,t-1)-z,g=t+1-z;
 pats.push({M,at,weight:[6,7,8,9].map(k=>bin(k-t-v+g-1,g-1)*E.F[k-t])});
 }}
 markperm([],A);
}
const lists=[];
for(let r of [6,7,8])for(let roles of [[1,r,0,2],[1,r,r+1,0]]){const sizes=[r,r+1].map(k=>support(r,k,roles));
 const weight=pats.map(p=>[p.weight[r-6]*sizes[0][p.M],p.weight[r-5]*sizes[1][p.M]]);
 for(let c=0;c<2;c++)if(weight.reduce((z,x)=>z+x[c],0)!==E.F[r+c]*sizes[c].reduce((z,x)=>z+x,0))throw Error('mass');
 lists.push({r,roles,sizes,weight});
}
let runs=[],Yruns=[];
let W=[],C=new Uint8Array(60),Y=new Uint8Array(4),sig=Array.from({length:10},()=>new Set),ys=Array.from({length:10},()=>new Set);
function prep(a,r){
 let C=[r,r+1].map(k=>E.chain(k,9,0,256|1<<(a-1),2+(a===9))),memo=[new Map,new Map];
 return (i,n)=>{if(!n)return 0n;if(memo[i].has(n))return memo[i].get(n);let H=C[i];for(let j=1;j<H.length;j++)if(n<=H[j][0]){let [x,a]=H[j-1],[y,b]=H[j],d=BigInt(y-x),p=(b-a)*BigInt(n-x),v=a+(p<=0n?p/d:(p+d-1n)/d);memo[i].set(n,v);return v;}throw Error('n');};
}
const caps=Array.from({length:10},(_,a)=>a?Array.from({length:3},(_,j)=>prep(a,j+6)):[]);
let best=Array.from({length:10},()=>Array.from({length:6},()=>[-1n,null])),bestY=Array.from({length:10},()=>Array.from({length:6},()=>[-1n,null]));
function reversedLE(){for(let i=0;i<W.length/2;i++)if(W[i]!==W[W.length-1-i])return W[i]<W[W.length-1-i];return true;}
function checkR(a){
 if(!reversedLE())return;
 let key=C.join('');if(sig[a].has(key))return;sig[a].add(key);
 let v=pats.map(p=>{
  const z=p.at.map(a=>a.reduce((z,x)=>z+C[x],0));return z[0]+10*z[1]+100*z[2];});
 for(let j=0;j<lists.length;j++){
  const {weight,roles,r}=lists[j];let h=[new Int32Array(900),new Int32Array(900)],b=[new Set,new Set];
  for(let i=0;i<v.length;i++){let z=v[i];for(let c=0;c<2;c++)if(weight[i][c]){h[c][z]+=weight[i][c];b[c].add(z);}}
  const cap=caps[a][r-6];let z=0n;for(let c=0;c<2;c++)for(let d of b[c])z+=cap(c,h[c][d]);
  if(z>best[a][j][0])best[a][j]=[z,[W.map(i=>roles[i]).join(''),h.map(a=>Array.from(a))]];
 }
}
function checkY(a){
 let key=Y.join(',');if(ys[a].has(key))return;ys[a].add(key);
 const v=Array.from({length:16},(_,m)=>Y.reduce((z,x,j)=>z+x*(m>>j&1),0));
 for(let j=0;j<lists.length;j++){
 let {sizes,r,roles}=lists[j], h=sizes.map((s,c)=>{let H=Array(a+1).fill(0);for(let m=0;m<16;m++)H[v[m]]+=E.F[r+c]*s[m];return H;});
 let cap=caps[a][r-6],z=0n;for(let c=0;c<2;c++)for(let n of h[c])z+=cap(c,n);
 if(z>bestY[a][j][0])bestY[a][j]=[z,[W.map(i=>roles[i]).join(''),h]];
 }
}
function go(){let a=W.length;if(a){checkR(a);checkY(a);}if(a===9)return;
 for(let x=0;x<4;x++){W.push(x);Y[x]++;let upd=[];
  for(let l=2;l<=Math.min(W.length,4);l++){let id=ids.get(W.slice(-l).join(''));if(id!==undefined){upd.push(id);C[id]++;}}
 go();for(let x of upd)C[x]--;Y[x]--;W.pop();}
}
go();
function ret(A,S){return A.slice(1).flatMap((a,i)=>a.map(([v,w],j)=>[lists[j].r,lists[j].roles,i+1,String(v),w,S[i+1].size]));}
return {R:ret(best,sig),Y:ret(bestY,ys)};
})();
const L=(()=>{
function pop(m){let z=0;for(;m;m&=m-1)z++;return z;}
const P=[],ix=new Map;
function perms(w,m){ix.set(w.join(''),P.length);P.push(w);for(let d=0;d<4;d++)if(!(m>>d&1))perms(w.concat(d),m|1<<d);}
perms([],0);if(P.length!==65)throw Error('states');
const add=P.map(w=>[...Array(4).keys()].map(d=>w.includes(d)?0n:1n<<BigInt(ix.get(w.concat(d).join('')))));
const bits=P.map((_,j)=>1n<<BigInt(j)),sub=P.map(w=>{let l=[];for(let m=0;m<1<<w.length;m++){let z=w.filter((_,i)=>m>>i&1),i=ix.get(z.join(''));l.push([z.length,bits[i]]);}l.sort((a,b)=>b[0]-a[0]);return l;});
const pm=P.map(w=>w.reduce((m,x)=>m|1<<x,0));
const Evolve=Array.from({length:10},()=>new Map);
function down(S,d,depth){const key=S.toString()+':'+d;let Z=Evolve[depth].get(key);if(Z!==undefined)return Z;
 Z=S;for(let i=0;i<65;i++)if(S&bits[i])Z|=add[i][d];Evolve[depth].set(key,Z);return Z;}
const Sig=Array.from({length:10},()=>new Map);
function build(w,S){if(!Sig[w.length].has(S))Sig[w.length].set(S,w);
 if(w.length===9)return;
 for(let d=0;d<4;d++){let Z=down(S,d,w.length);if(!Sig[w.length+1].has(Z))build(w.concat(d),Z);}
}
build([],1n);
function support(r,k,names){let H=Array(16).fill(0);for(let m=0;m<1024;m++)if(pop(m)===k&&!(m>>k&1)&&Boolean(m&2)===(k===r+1)){let x=0;for(let j=0;j<4;j++)if(m>>names[j]&1)x|=1<<j;H[x]++;}return H;}
const outs=[];
for(let r of [6,7,8])for(let names of [[1,r,0,2],[1,r,r+1,0]])for(let a=1;a<=9;a++){
 const ks=[r,r+1],sizes=ks.map(k=>support(r,k,names));
 let C=ks.map(k=>E.chain(k,9,0,256|1<<(a-1),2+(a===9))),memo=[new Map,new Map];
 function cap(c,n){if(!n)return 0n;if(memo[c].has(n))return memo[c].get(n);let H=C[c];for(let i=1;i<H.length;i++)if(n<=H[i][0]){let [x,a]=H[i-1],[y,b]=H[i],d=BigInt(y-x),p=(b-a)*BigInt(n-x),v=a+(p<=0n?p/d:(p+d-1n)/d);memo[c].set(n,v);return v;}throw Error('n');}
 let max=-1n,win;
 for(let [S,w] of Sig[a]){
 let h=ks.map(()=>Array(5).fill(0));
 for(let j=0;j<65;j++){let v=sub[j].find(([,b])=>Boolean(S&b))[0], M=pm[j];for(let c=0;c<2;c++)h[c][v]+=sizes[c][M]*E.F[ks[c]]/E.F[P[j].length];}
 let val=0n;for(let c=0;c<2;c++)for(let n of h[c])val+=cap(c,n);
 if(val>max){max=val;win=[w.map(i=>names[i]).join(''),h];}
 }
 outs.push([r,names,a, String(max),win,Sig[a].size]);
}
return outs;})();

const modes=[R_Y.Y, L, R_Y.R],tops=[];
function check(r,ks){
 let h=[r,r+1].map(()=>Array.from({length:3},()=>new Map));
 function key(s,m,w){if(m===0)return [...w].filter(x=>s.includes(x)).length;
  if(m===2){let z=0,j=1;for(let a=2;a<=w.length;a++){let n=0;for(let i=0;i+a<=w.length;i++)n+=s.includes(w.slice(i,i+a));if(a>4&&n)throw Error('window >4');z+=j*n;j*=10;}return z;}
  let d=new Uint8Array(w.length+1);for(let y of s){let p=0;for(let i=1;i<=w.length;i++){let z=d[i];d[i]=Math.max(d[i],d[i-1],p+(w[i-1]===y));p=z;}}return d[w.length];
 }
 function go(k,s,used){if(s.length===k){if(k-Number(s.includes("1"))!==r)return;
 for(let m=0;m<3;m++){let z=key(s,m,ks[m][4][0]),H=h[k-r][m];H.set(z,(H.get(z)??0)+1);}return;}
 for(let d=0;d<10;d++)if(!(used>>d&1))go(k,s+d,used|1<<d);
 }
 for(let k of [r,r+1])go(k,"",1<<k);
 for(let c=0;c<2;c++)for(let m=0;m<3;m++){let H=ks[m][4][1][c],map=h[c][m];for(let j of new Set([...map.keys(),...H.keys()]))if((map.get(j)??0)!==(H[j]??0))throw Error([r,c,m,j]);}
}
for(let r of [6,7,8]){
 let f=modes.map(a=>a.filter(x=>x[0]===r).reduce((a,b)=>BigInt(a[3])>=BigInt(b[3])?a:b));
 check(r,f);tops.push(f.map(x=>[Number(BigInt(x[3])/1000000n),x[4][0],x[2]]));
}
if(tops.map(a=>a.map(x=>x[0]).join('/')).join(',')!=='1139940/1079893/970816,881171/920200/817664,546728/821605/777658')throw Error('modes');
const final=[1139940,974120,900848];
const coalition=12426312+final.reduce((a,b)=>a+b);if(coalition!==15441220)throw Error('coalition');
console.log(JSON.stringify({tops,final,coalition,deficit:15442046-coalition}));