"use strict";
// Node runner accepts one manifest and the directory holding all its frozen .b64 parts.
// Source-only payload format: G wire key 10*a+b; R wire key is joined adjacency run lengths.
const ck=(ok,s)=>{if(!ok)throw Error(s);};
const pins=[
 {r:7,bytes:3926904,sha256:"90b3e4e4e60cb133886c5f14180e7c3f7af442135da2675c998f94a783d4b01f",
 compressedBytes:1493664,compressedSha256:"8f83d3be50364db82e1c2b48628d2edbeed4cceaf6a5bc0a647398f4e7eef6e9",
 count:31,head:["L","17",0],wanted:[362880,403200,222277,117060,238505,7315]}
];
function pin(M){
 const p=pins.find(v=>v.sha256===M.sha256);ck(p&&p.bytes===M.bytes&&p.compressedBytes===M.compressedBytes&&p.compressedSha256===M.compressedSha256&&p.count===M.files.length,"manifest identity");return p;
}
function decode(s,n){
 const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", to=new Int16Array(128);to.fill(-1);
 for(let i=0;i<64;i++)to[alphabet.charCodeAt(i)]=i;
 const b=new Uint8Array(s.length*3/4);let bl=0,bits=0,v=0;
 ck(s.length%4===0&&/^[A-Za-z0-9+/]+={0,2}$/.test(s),"base64 domain");
 for(let i=0;i<s.length&&s.charCodeAt(i)!==61;i++){
   v=(v<<6)|to[s.charCodeAt(i)];bits+=6;
   if(bits>=8){bits-=8;b[bl++]=v>>>bits;v&=(1<<bits)-1;}
 }
 ck(v===0,"base64 canonical padding");
 const a=new Uint8Array(n);let i=0,o=0;
 while(i<bl){
   const flags=b[i++];
   for(let f=1;f<=128&&i<bl;f<<=1){
     if((flags&f)===0){ck(o<n,"literal overflow");a[o++]=b[i++];continue;}
     ck(i+2<bl,"truncated reference");const back=b[i]+256*b[i+1], k=3+b[i+2];i+=3;
     ck(back>0&&back<=o&&o+k<=n,"LZ range");
     for(let j=0;j<k;j++){a[o]=a[o-back];o++;}
   }
 }
 ck(o===n,"uncompressed length");
 let raw=""; for(let i=0;i<n;i+=16384)raw+=String.fromCharCode.apply(null,a.subarray(i,i+16384));
 ck(/^[\x20-\x7e]+$/.test(raw),"fixed JSON is ASCII");
 return raw;
}
function validated(M,b,H){
 const p=pin(M);
 ck(b.length===p.compressedBytes&&H(b)===p.compressedSha256,"joined compressed identity");
 const t=decode(b,p.bytes);
 ck(H(t)===p.sha256,"uncompressed tree identity");
 return t;
}
function inspect(text,p) {
 const begin=Date.now(), root=JSON.parse(text);
 const D="0123456789", own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k), add=(o,k,n=1)=>o[k]=(o[k]||0)+n;
 const validS=s=>typeof s==="string"&&s.length<=9&&/^[0-9]*$/.test(s)&&new Set(s).size===s.length&&!s.includes(String(s.length));
 const fc=[1];for(let j=1;j<=9;j++)fc.push(j*fc[j-1]);
 const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 const counts={questions:0,terminals:0,fallbackMacros:0,queryKinds:{Y:0,G:0,L:0,R:0},allMinWidth:9,allMaxWidth:1};
 const Q=new Map();
 function build(m,s,c){
  ck(["Y","G","L","R"].includes(m)&&typeof s==="string"&&s.length>=1&&s.length<=9&&/^[0-9]+$/.test(s),"query format");
  ck(m==="G"?(s.length===1?c===1:Number.isInteger(c)&&c>0&&c<s.length):c===0,"cut legality/encoding");
  const key=m+"/"+s+"/"+c;if(Q.has(key))return Q.get(key);
  const a=Array.from(s,Number), lm=new Uint16Array(10);
  for(let i=0;i<a.length;i++)lm[a[i]]|=1<<i;
  const obj={m,a,w:s.length,widthBit:1<<s.length,c,lm,s}; Q.set(key,obj);return obj;
 }
 function graph(node){
  if(node===null){counts.fallbackMacros++;return node;}
  if(typeof node==="string"){ck(validS(node),"illegal explicit S");counts.terminals++;return node;}
  ck(node&&typeof node==="object"&&!Array.isArray(node)&&node.H&&typeof node.H==="object"&&!Array.isArray(node.H),"policy node shape");
  counts.questions++;counts.queryKinds[node.m]++;
  const query=build(node.m,node.q,node.c);
  counts.allMinWidth=Math.min(counts.allMinWidth,query.w);counts.allMaxWidth=Math.max(counts.allMaxWidth,query.w);
  ck(Object.keys(node.H).length>0,"empty question");
  for(const k of Object.keys(node.H))node.H[k]=graph(node.H[k]);
  return {query,children:node.H};
 }
 ck(root&&typeof root==="object"&&!Array.isArray(root),"head-child map");
 for(const k of Object.keys(root))root[k]=graph(root[k]);
 const y0=build("Y","023456789",0), hd=build(...p.head);
 const burns=build("Y","0",0), yDigit=Array.from(D,d=>build("Y",d,0));
 const lp=Array.from(D,d=>Array.from(D,e=>build("L",d+e,0)));
 const pos=new Int8Array(10);pos.fill(-1);
 const seq=[];
 const types={Y:0,G:0,L:0,R:0};
 let novel=0,reuse=0,all=0,maxDepth=0,retained=0,fullRaw=0,validatedR=0,validatedL=0;
 let mask=0,textTarget="",bank=0,paid=0,steps=0;
 const mix={}, bins={};
 function rliteral(q){
  const n=Array(q.w+3).fill(0);
  for(let l=2;l<=q.w;l++)for(let i=0;i+l<=q.w;i++)if(textTarget.includes(q.s.slice(i,i+l)))n[l]++;
  const a=[];
  for(let l=2;l<=q.w;l++){const z=n[l]-2*n[l+1]+n[l+2];ck(z>=0,"window inverse");for(let j=0;j<z;j++)a.push(l-1);}
  return a.join(".");
 }
 function lslow(q){
   let a=Array(seq.length+1).fill(0);
   for(const u of q.a){let b=[0];for(let i=0;i<seq.length;i++)b.push(u===seq[i]?a[i]+1:Math.max(a[i+1],b[i]));a=b;}
   return a[seq.length];
 }
 function respond(q){
   if(q.m==="Y"){let n=0;for(const d of q.a)n+=((mask>>>d)&1);return n;}
   if(q.m==="G"){
      let first=0,second=0;for(let i=0;i<q.w;i++)if(pos[q.a[i]]===i){if(i<q.c)first++;else second++;}
      return 10*first+second; // data key; legal unary has no physical cut and writes key 10 for one hit.
   }
   if(q.m==="L"){
     let row=0;
     for(const d of seq){const x=q.lm[d]|row;row=x&~(x-((row<<1)|1));}
     const l=pop(row);
     if((all&511)===0){ck(l===lslow(q),"L bit-vector crosscheck");validatedL++;}
     return l;
   }
   let tail=pos[q.a[0]],len=0;const blocks=[];
   for(let i=1;i<q.w;i++) {
      const now=pos[q.a[i]];
      if(tail>=0&&now===1+tail)len++;else if(len){blocks.push(len);len=0;}
      tail=now;
   }
   if(len)blocks.push(len);
   const r=blocks.sort((a,b)=>a-b).join(".");
   if((all&255)===0){ck(r===rliteral(q),"R component-to-window crosscheck");validatedR++;}
   return r;
 }
 function ask(q){
  if(paid&q.widthBit){bank=Math.max(0,bank-2);reuse++;}
  else{bank=Math.max(0,bank-1);paid|=q.widthBit;novel++;}
  steps++;types[q.m]++;return respond(q);
 }
 function s(what){ck(validS(what),"illegal constructed S");return what===textTarget?bank:-1;}
 function seek(t,n,k){
   all++;fullRaw+=fc[9-k];
   // Run real first Y (but account only matching branch in economic totals).
   const r=respond(y0);ck(r===k-((mask>>>1)&1),"literal first Y and popcount");
   if(r!==p.r)return;
   retained++;const weight=fc[9-k];
   steps=0;bank=10;paid=0;ck(ask(y0)===p.r,"root observation");
   const key=ask(hd);ck(own(root,key),"undefined head reply "+key);
   let node=root[key], usedRecovery=false;
   while(node!==null&&typeof node!=="string"){
     const v=ask(node.query);ck(own(node.children,v),"undefined physical reply "+v);
     node=node.children[v];
   }
   let recovery=0;
   if(node===null){
     usedRecovery=true;
     const at=steps;
     while(bank>0)ask(burns);
     const order=[];
     for(let d=0;d<10;d++){
       if(ask(yDigit[d])===0)continue;
       // Defined recovery macro: the actual L(x,d) comparisons are run in order.
       let cut=order.length;
       for(let j=0;j<order.length;j++)if(ask(lp[order[j]][d])<2){cut=j;break;}
       order.splice(cut,0,d);
     }
     node=order.join("");ck(bank===0&&node===t,"physical zero fallback reconstruction");
     recovery=steps-at;
   }
   const credit=s(node);ck(credit>=0||credit===-1,"wrong S charge");
   const a=mix[key]??={n:0,raw:0,score:0,positive:0,zero:0,wrong:0,wrongRaw:0,positiveGross:0,activeS:0,questions:0,recovery:0,recoveryQuestions:0,explicitS:0};
   a.n++;a.raw+=weight;a.score+=credit*weight;a.activeS++;a.questions+=steps;
   if(usedRecovery){a.recovery++;a.recoveryQuestions+=recovery;}else a.explicitS++;
   if(credit>0){a.positive++;a.positiveGross+=credit*weight;}
   else if(credit===0)a.zero++;else {a.wrong++;a.wrongRaw+=weight;}
   add(bins,bank+"/"+credit,weight);maxDepth=Math.max(maxDepth,steps);
 }
 function run(left,t,k){
   if(seq.length===k){textTarget=t;seek(t,mask,k);return;}
   for(let s=left;s;s&=s-1){
     const u=s&-s, d=31-Math.clz32(u);
     pos[d]=seq.length;seq.push(d);mask|=u;run(left^u,t+D[d],k);
     mask^=u;seq.pop();pos[d]=-1;
   }
 }
 for(let k=0;k<=9;k++)run(1023^(1<<k),"",k);
 const totals={};for(const a of Object.values(mix))for(const [k,v] of Object.entries(a))add(totals,k,v);
 ck(all===986410&&fullRaw===3628800&&retained===totals.n,"full legal universe");
 ck(totals.activeS===totals.n&&totals.score===totals.positiveGross-totals.wrongRaw,"active S and signed weighted score");
 ck(["n","raw","score","positive","zero","wrong"].map(k=>totals[k]).join()===p.wanted.join(),"independent target ledger differs");
 return {r:p.r,head:p.head,all,fullRaw,retained,counts,totals,headBreakdown:mix,bonusBins:bins,types,novel,reuse,maxDepth,validatedL,validatedR,milliseconds:Date.now()-begin};
}

function finiteDerivative(){
 const started=Date.now(), q="703521", S="01234567", sMask=(s,d)=>s.includes(d), vals={};
 const literal=(w,t)=>{
   let s=Array(t.length+1).fill(0);
   for(const c of w){const n=[0];for(let i=0;i<t.length;i++)n.push(c===t.charAt(i)?s[i]+1:Math.max(s[i+1],n[i]));s=n;}
   return s[t.length];
 };
 const firstY=t=>[..."023456789"].reduce((s,c)=>s+Number(sMask(t,c)),0);
 function predict(t){
   const proj=[], idx=[];
   for(let i=0;i<t.length;i++)if(q.includes(t.charAt(i))){idx[i]=proj.length;proj.push(q.indexOf(t.charAt(i)));}else idx[i]=-1;
   const a=proj.map(()=>1),b=proj.map(()=>1);
   for(let i=0;i<proj.length;i++)for(let j=0;j<i;j++)if(proj[j]<proj[i])a[i]=Math.max(a[i],a[j]+1);
   for(let i=proj.length-1;i>=0;i--)for(let j=i+1;j<proj.length;j++)if(proj[i]<proj[j])b[i]=Math.max(b[i],b[j]+1);
   const max=Math.max(0,...a), T=Array(max+1).fill(0), v=proj.map((_,j)=>a[j]+b[j]===max+1);
   for(let j=0;j<proj.length;j++)if(v[j])T[a[j]]++;
   const ans=[];
   for(let i=0;i<t.length-1;i++){
     const x=idx[i],y=idx[i+1];let d=0;
     if(x>=0&&y>=0&&v[x]&&v[y]){
       if(a[x]===a[y])d=1;else if(T[a[x]]===1&&T[a[y]]===1)d=-1;
     }
     ans.push(d);
   }
   return {max,ans};
 }
 let worlds=0,allEdges=0,within=0,absentEdge=0;const same={},allHist={};
 const acc=(m,k)=>m[k]=(m[k]||0)+1;
 function perm(left,t) {
   if(left){
      for(const d of left)perm(left.replace(d,""),t+d);
      return;
   }
   if(literal("17",t)!==1)return;
   ck(firstY(t)===7&&!t.includes(String(t.length)),"true r7 support");
   worlds++;
   const z=predict(t), r=literal(q,t);ck(z.max===r,"literal and LIS origin match");
   for(let i=0;i<t.length-1;i++){
     const u=t.slice(0,i)+t[i+1]+t[i]+t.slice(i+2), d=literal(q,u)-r;
     ck(z.ans[i]===d,"injective adjacent derivative mismatch "+t+"/"+i);
     allEdges++;acc(allHist,d);
     if(!q.includes(t[i])||!q.includes(t[i+1])){if(d!==0)throw Error("absent pair");absentEdge++;}
     if(literal("17",u)===1){within++;acc(same,d);}
   }
 }
 perm(S,"");
 const counter=["0123","1023","0132","1032"].map(t=>[t,firstY(t),literal("0213",t)]);
 ck(worlds===20160&&allEdges===141120&&counter.every(x=>x[1]===3)&&counter.map(x=>x[2]).join()==="3,3,3,2","finite cohort and noncomposition");
 return {q,actualSupport:S,head:"Y023456789=7 then L17=1",worlds,allOrientedAdjacentChecks:allEdges,samePhysicalParentOrientedChecks:within,absentEdge,allHistogram:allHist,sameParentHistogram:same,counterexample:counter,milliseconds:Date.now()-started};
}

if(typeof process!=="undefined"&&process.versions?.node){
 const fs=require("node:fs"), path=require("node:path"), crypto=require("node:crypto");
 const M=JSON.parse(fs.readFileSync(process.argv[2],"utf8")), dir=process.argv[3]||path.dirname(process.argv[2]), p=pin(M);
 const H=t=>crypto.createHash("sha256").update(t,"utf8").digest("hex");
 const words=M.files.map(([n,z,h])=>{const s=fs.readFileSync(path.join(dir,path.basename(n)),"utf8");ck(s.length===z&&H(s)===h,"part data "+n);return s;});
 console.log(JSON.stringify({scoring:inspect(validated(M,words.join(""),H),p),derivative:finiteDerivative()},null,2));
}
