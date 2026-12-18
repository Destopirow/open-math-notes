// Non-author verification; old hull/contracts shared, real local words/hull and complete outer independent.
function solve(H, records) {
const fact=[1];for(let i=1;i<=10;i++)fact.push(i*fact.at(-1));let weight=k=>fact[9-k],nAll=k=>fact[9]/weight(k);
const labels=[0,2,4,6,9,12,16,20,25,30]; // check actual G formulas below
for(let a=1;a<=9;a++){let rr=new Set();for(let x=0;x<(1<<(a-1));x++){let q=(x.toString(2).match(/1+/g)||[]).map(x=>x.length).sort();rr.add(q.join());} labels[a]=Math.max(a+1, a===1?2:Math.max(...Array.from({length:a-1},(_,i)=>(i+2)*(a-i))),rr.size);}
const K=new Map(), term=(M,b)=>{if(!b)return 1;let key=M*16+b;if(K.has(key))return K.get(key);let v=1;for(let i=0;i<9;i++){let w=1<<i,d=1+Number(!!(M&w));if(d<=b)v=Math.max(v,labels[i+1]*term(M|w,b-d));}K.set(key,v);return v;};
const D=1000000n,P=375000n*D,ceil=(a,b)=>a/b+(a%b>0n?1n:0n),plus=x=>x>0n?x:0n;
const C=new Map();
function make(k,M,d,ask) {
 let key=[k,M,d,ask].join('/');if(C.has(key))return C.get(key);
 let pts=new Map([[0,0n]]),set=(x,v)=>{if(!pts.has(x)||pts.get(x)<v)pts.set(x,v)};
 const N=nAll(k), W=BigInt(weight(k))*D,p=P/BigInt(term(128,d));
 if(!ask)for(let x of [1,N])set(x,plus(BigInt(10-d-x)*W-p));
 const widths=ask?[ask]:[1,2,3,4,5,6,7,8,9];
 for(let a of widths){let w=1<<(a-1),e=d+1+Number(!!(M&w));if(e>8)continue;
  let child=make(k,M|w,e,0),sl=[];for(let i=1;i<child.length;i++)sl.push(ceil(child[i][1]-child[i-1][1],BigInt(child[i][0]-child[i-1][0])));
  for(let hist of H[k][a-1]){let last=0,z=0n;for(let i=0;i<sl.length;i++){let cur=hist.reduce((v,j)=>v+Math.min(j,child[i+1][0]),0);z+=BigInt(cur-last)*sl[i];set(cur,z);last=cur;}if(last!==N)throw Error('mass');}
 }
 let hull=[];for(let b of [...pts].sort((a,b)=>a[0]-b[0])){while(hull.length>1){let a=hull.at(-2),c=hull.at(-1);if((c[1]-a[1])*BigInt(b[0]-c[0])>(b[1]-c[1])*BigInt(c[0]-a[0]))break;hull.pop();}hull.push(b);}
 C.set(key,hull);return hull;
}
return {make,ceil,term,weight};}
function literalOverhang(E){
const root=[3,0,0,1,2,1,1,0,0,0], z=root.map((x,i)=>x===0?i:-1).filter(x=>x>=0), words=[''];
for(let n=1;n<10;n++){function walk(str){if(str.length===n){words.push(str);return;}for(let v of z)if(v!==n&&!str.includes(v))walk(str+v);}walk('');}
const out=[];
for(let a of [6,7,9]){
 let mask=128|1<<(a-1), C=Array.from({length:6},(_,k)=>E.make(k,mask,1,0)), [p,q,r]=C[3], s0=E.ceil(q[1]-p[1],BigInt(q[0]-p[0])), s1=E.ceil(r[1]-q[1],BigInt(r[0]-q[0]));if(p[0]!==0||p[1]!==0n)throw Error('origin');
 const val=(n,k)=>{if(!n)return 0n;for(let i=1;i<C[k].length;i++){let [p,q]=C[k][i-1],[r,s]=C[k][i];if(n<=r)return q+E.ceil((s-q)*BigInt(n-p),BigInt(r-p));}throw Error("range")};
 let W=[],count=0,exact=-1n,win,per=Array(6).fill(0n),excess=Infinity,orbitMin=Infinity,table;
 function check(left){let wd=z.map((v,j)=>String(v).repeat(W[j])).join('')+"0".repeat(left),h=Array.from({length:a+1},()=>Array(6).fill(0));for(let s of words){let r=0;for(let x of wd)if(s.includes(x))r++;h[r][s.length]++;}
 let total=0n;for(let k=0;k<6;k++){let x=h.reduce((p,row)=>p+val(row[k],k),0n);total+=x;if(x>per[k])per[k]=x;}
 let e=h.reduce((p,r)=>p+Math.max(0,r[3]-q[0]),0);excess=Math.min(excess,e);
 let classes=new Map();for(let x of W)classes.set(x,(classes.get(x)||0)+1);let bin=[...classes.values()],oe=0;
 function choose(i,left,size){if(i===bin.length){if(!left)oe+=Math.max(0,6*size-q[0]);return;}let c=1;for(let j=0;j<=Math.min(left,bin[i]);j++){choose(i+1,left-j,size*c);c=c*(bin[i]-j)/(j+1)}}choose(0,3,1);if(e<oe)throw Error("false excess");orbitMin=Math.min(orbitMin,oe);
 count++;if(total>exact){exact=total;win=[...W];table=h;}}
 function compose(i,left){if(i===5){check(left);return;}for(let n=0;n<=left;n++){W[i]=n;compose(i+1,left-n)}}compose(0,a);
 let loss=BigInt(3*(12-q[0]))*(s0-s1),caps=4907261875040n-loss;out.push({a,z,count,kick:q[0],s0:String(s0),s1:String(s1),loss:String(loss),analytic:String(caps),exact:String(exact),per:per.map(String),sum:String(per.reduce((a,b)=>a+b)),excess,orbitMin,win,table,worlds:words.length});
}
return out;
}
function outerOrbit(manifest,core,inside,local){
const {E,opt,contracts}=core, D=1000000, fact=[1];for(let i=1;i<=10;i++)fact.push(i*fact.at(-1));let maxima=[],active=[],n=0;
const ids=['3000211100','3010211000']; const threshold=21681953*D+D-1;
function worldTable(profile,k,e){let vv=profile.slice();vv.splice(vv.indexOf(e),1);let tab=Array(9).fill(0);for(let z=0;z<512;z++){let k0=0,r=0;for(let i=0;i<9;i++)if(z&(1<<i)){k0++;r+=vv[i];}if(k===k0)tab[r]+=fact[k];}return tab;}
for(let row of manifest[8])for(let raw of row.groups){
 let p=row.p,x=p.concat(Array(10-p.length).fill(0)),P=raw.P,key=p.join()+'/'+raw.A.join();
 if(key==='1,1,1,2,3/2,0,0')P=[375000,30000,60000,60000,30000,100000,60000,60000,30000];
 let types=[...new Set(x)], fixed={2:raw.A[0],8:raw.A[1],9:raw.A[2]}, W=fact.slice(0,10).reverse();
 let data=Array.from({length:10},(_,k)=>new Map(types.filter(e=>fixed[k]===undefined||fixed[k]===e).map(e=>[e,worldTable(x,k,e).map((w,r)=>{
  if(!w)return null;let h=opt({k,m:8,p:P[r],n:w,r,e,prof:p,y:E.value(k,8,P[r],w)});
  if(k===8&&r===8-raw.A[1]&&p.length-+(raw.A[1]>0)===5&&P[r]===100000&&w===161280)h=h<614741430516n?h:614741430516n;
  if(k===7&&r===8-e&&P[r]===100000){let q=p.length-+(e>0),c=q===5&&w===30240?270409302672n:q===4&&w===50400?429175290192n:h;h=h<c?h:c;}
  let V=[];for(let a=1;a<=9;a++)for(let mode=0;mode<4;mode++){let z=contracts(E,k,8,P[r],w,a,mode);V.push(Number(z<h?z:h));}
  return {mass:w*W[k],w:W[k],V,h:Number(h)};
 })])));
 let bag=types.map(e=>x.filter(y=>y===e).length),chosen=[],count=0,bMax=-1,cMax=-1,wOld,wNew,lMax=-1,lWin;
 function walk(k){
  if(k<10){for(let i=0;i<types.length;i++)if(bag[i]&&data[k].has(types[i])){bag[i]--;chosen.push(types[i]);walk(k+1);chosen.pop();bag[i]++;}return;}
  n++;count++;let va=0,vl=0,diag=null;let restore=P.reduce((a,b)=>a+b,0)*D,v=restore,v0=restore, id=ids.indexOf(chosen.join('')),matched=null;
  for(let r=0;r<=8;r++){
   const C=chosen.map((e,k)=>data[k].get(e)[r]).filter(Boolean);if(!C.length)continue;
   let mass=C.reduce((a,c)=>a+c.mass,0), ws=Math.max(...C.map(c=>c.w)),old=C.reduce((a,c)=>a+c.h,0);
   let caps=Array.from({length:36},(_,j)=>C.reduce((a,c)=>a+c.V[j],0));
   let stop=Math.max(0,(10*ws-mass-P[r])*D), u=Math.min(old,Math.max(stop,...caps));v0+=u;
   if(r===0&&id>=0&&P[r]===375000){matched={oldSelected:[20,24,32].map(j=>caps[j]),unchanged:Math.max(stop,...caps.filter((_,j)=>![20,24,32].includes(j)))};for(let [z,i] of [20,24,32].entries())caps[i]=Math.min(caps[i],Number(inside[id*3+z].newv));}
   let beforeAdd=Math.min(old,Math.max(stop,...caps));v+=beforeAdd;
   if(r===0&&chosen.join('')==='3001211000'&&P[r]===375000){diag={oldY:[20,24,32].map(j=>caps[j]),unchanged:Math.max(stop,...caps.filter((_,j)=>![20,24,32].includes(j))),old:beforeAdd};let CA=caps.slice(),CL=caps.slice();for(let [z,i] of [20,24,32].entries()){CA[i]=Math.min(CA[i],Number(local[z].analytic));CL[i]=Math.min(CL[i],Number(local[z].exact));}va+=Math.min(old,Math.max(stop,...CA))-beforeAdd;vl+=Math.min(old,Math.max(stop,...CL))-beforeAdd;}

  }
  if(v>threshold)active.push({v0,v,va:v+va,vl:v+vl,chosen:chosen.slice(),matched,diag});
  if(v0>bMax){bMax=v0;wOld=chosen.slice();}if(v+va>cMax){cMax=v+va;wNew=chosen.slice();}if(v+vl>lMax){lMax=v+vl;lWin=chosen.slice();}
 }
 walk(0);maxima.push({key,count,bMax,cMax,lMax,lWin,wOld,wNew});
}
return {g:maxima.length,n,active,rank:maxima.sort((a,b)=>b.cMax-a.cMax).slice(0,4)};
}const fs=require('node:fs'),crypto=require('node:crypto');
const [js,prior,...inputs]=process.argv.slice(2);
if(inputs.length!==8)throw Error('pass named team-authored REPLAY.js and prior independent third-width RESULT.json, then exact eight public mathematics inputs');
const pins=['261341f5dab79c5278909a1b086ff1a7f5ba41b2','c6bf7e0e8f91147ffce171fc2c0469ccb51be52b','a00c8640100d05012432b5c8f6e4a1cbef2e5997','f67c77a0caaf96214ad557699fcac46a65ccb16a','58c88039d9b1d596fc8797b4bd8c99ce8e747b39','0f6518244cd743f5d5df0c61145717ba928b4a09','a116ad3681604c4b0077ad7cbc5e6accfdb08a10','2f6d1769446b8fd1ce410a3be97ae808e9a68bc9'];
let v=inputs.map((p,i)=>{let b=fs.readFileSync(p);let sha=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');if(sha!==pins[i])throw Error('pin '+i);return b.toString('utf8');});
function pinnedText(path,sha){const raw=fs.readFileSync(path);if(crypto.createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex')!==sha)throw Error('wrong public proof dependency');return raw.toString('utf8');}
let j=pinnedText(js,'1e23d6a81c84fc6a7744585b563eb740071d05b7'),s=v[0],A=v.slice(1,4).flatMap(JSON.parse),manifest={8:JSON.parse(v[5])},R=JSON.parse(v[7]),B0=v[6];
let base=B0.split('const bounds=[]')[0].replace('const tails=[[Array.from','R=R.map((x,j)=>Math.min(x,('+JSON.stringify(R)+')[k][a-1][j]));\nconst tails=[[Array.from');
let middle=j.slice(j.indexOf('const restricted='),j.indexOf('const local='));
if(!middle.includes('let OUT=[];'))throw Error('missing exit marker (approved team math only)');
middle=middle.replace('let OUT=[];','return {E,opt,contracts};let OUT=[];')+';return result';
let L=literalOverhang(solve(A,[]));const old=JSON.parse(pinnedText(prior,'ccba94f0554daaaa4f069131acf852aae6cfcba8')).local.ret;
let core=new Function('engine','base','A','manifest',middle)(s.slice(s.indexOf('function makeEngine'),s.indexOf('function catalogAudit')),base,A,manifest);
console.log(JSON.stringify({local:L,outer:outerOrbit(manifest,core,old,L)},null,2));
