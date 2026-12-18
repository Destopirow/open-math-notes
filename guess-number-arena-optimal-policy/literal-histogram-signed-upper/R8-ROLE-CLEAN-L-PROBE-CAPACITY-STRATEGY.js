"use strict";
const engine=new Function('K','BAL','MASK','COND',"const all=[];function f(s,used){if(s.length===K){all.push({s,k:K,m:used,w:1});return;}for(let i=0;i<K;i++)if(!(used>>i&1))f(s+i,used|1<<i);}f(\"\",0);\nfunction lab(t,q){\n let [m,w,c]=q;\n if(m===0){let s=0;for(let x of w)s+=t.m>>x&1;return s;}\n if(m===1){let l=0,r=0;for(let i=0;i<Math.min(t.k,w.length);i++)if(t.s[i]===w[i])i<c?l++:r++;return 10*l+r;}\n if(m===2){let z=0,j=0;for(let i=0;i<w.length-1;i++)if(t.s.includes(w[i]+w[i+1]))z+=9**j++;else j=0;return z;}\n let d=[0,0,0,0,0,0,0,0,0,0];for(let x of w){let p=0;for(let i=1;i<=t.k;i++){let u=d[i];d[i]=Math.max(d[i],d[i-1],p+(x===t.s[i-1]));p=u;}}return d[t.k];\n}\nlet seed=2731987,steps=0,tips=0,zeros=0,maxdepth=0;\nfunction rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}\nfunction sample(S,n){if(S.length<=n)return S;let a=[],B=S.length;for(let j=0;j<n;j++){let i=Math.floor((j+rnd(4096)/4096)*B/n);a.push(S[i]);}return a;}\nfunction terminal(S,b){let w=0,t=-1,s=0;for(let x of S){let z=all[x].w;s+=z;if(z>w){w=z;t=x;}}return [Math.max(0,(b+1)*w-s),t,s,w];}\nfunction menu(X,b,M){\n let q=new Map,common=1023,used=0,ps=Array(10).fill(0),major=Array.from({length:9},()=>Array(10).fill(0));\n for(let x of X){let t=all[x];common&=t.m;used|=t.m;for(let i=0;i<10;i++)ps[i]+=t.m>>i&1;for(let i=0;i<t.k;i++)major[i][+t.s[i]]++;}\n let u=[...Array(10).keys()].filter(i=>used>>i&1),core=[...u].sort((a,b)=>(Math.abs(ps[b]-X.length/2)-Math.abs(ps[a]-X.length/2))||a-b),mid=[...u].sort((a,b)=>(Math.abs(ps[a]-X.length/2)-Math.abs(ps[b]-X.length/2))||a-b),pad=0;\n while((used>>pad&1)&&pad<9)pad++;\n let fresh=[];\n for(let a=1;a<=9;a++)if((M>>a&1)===0)fresh.push(a);\n function push(m,w,c=0){if(!w.length||w.length>9||1+(M>>w.length&1)>b)return;\n  if(m===1){if(w.length>1)c=Math.min(w.length-1,Math.max(1,c));else c=1;}let id=m+\":\"+w+\":\"+c;if(!q.has(id))q.set(id,[m,w,c]);}\n let widths=fresh.length?fresh:[1,2,3,4,5,6,7,8,9];\n if(X.length<=8){let yy=u.filter(i=>!(common>>i&1)),A=widths.slice(0,3);\n  for(let a of A){for(let d of yy)push(0,String(d).repeat(a));if(a>=2)for(let ii=0;ii<u.length;ii++)for(let jj=ii+1;jj<u.length;jj++){\n  let h=u[ii],j=u[jj],v=0;for(let id of X){let s=all[id].s,p=s.indexOf(h),q=s.indexOf(j),x=p<0||q<0?0:p<q?1:2;v|=1<<x;}\n  if(v===6){push(3,String(h).repeat(a-1)+j);push(3,String(j).repeat(a-1)+h);}}}\n  for(let id of X){let t=all[id];for(let a of A){let w=(t.s+String(pad).repeat(a)).slice(0,a);push(1,w,a>>1);if(a>1){push(2,w);push(3,w);}}}\n }\n for(let a of widths){let c=a>>1;\n  let mode=[...Array(a).keys()].map(i=>i<9?major[i].indexOf(Math.max(...major[i])):pad).join(\"\");\n  push(1,mode,c);\n  let u0=mid.length?mid:[0,1,2,3,4,5,6,7,8,9];\n  let e=a>=7?[[4,2,1],[3,2,1]]:a>=4?[[2,1],[3,1]]:[[1]];\n  for(let f of e){let w=f.map((x,i)=>String(u0[i%u0.length]).repeat(x)).join(\"\");for(let i=w.length;i<a;i++)w+=u0[(i-w.length+3)%u0.length];push(0,w.slice(0,a));}\n  let reps=X.length<=10?1:X.length<40?2:4;\n  for(let j=0;j<reps;j++){let t=all[X[rnd(X.length)]],v=all[X[rnd(X.length)]];\n   let w=t.s.slice(0,a);\n   while(w.length<a)w+=j===0?pad:v.s.length?v.s[rnd(v.s.length)]:rnd(10);\n   let w2=j===0?[...w].reverse().join(\"\"):w;\n   push(1,w,j&1?1:c);if(a>1){push(2,w2);push(3,w);}\n   if(j===0&&a>=3){let rw=[...Array(a).keys()].map(i=>u0[rnd(u0.length)]).join(\"\");push(3,rw);push(2,rw);}\n  }\n }\n if(!widths.length)push(0,\"0\");\n return [...q.values()];\n}\nfunction childsets(S,q){let h=new Map;for(let x of S){let l=lab(all[x],q);let a=h.get(l);if(a)a.push(x);else h.set(l,[x]);}return h;}\nfunction proxy(b,n,W,w){\n if(b<=0||!n)return 0;\n let ret=Math.max(0,(b+1)*w-W);\n for(let d=1;d<b;d++){let h=(b-d)*Math.min(W,Math.pow(3.55,d)*W/n);if(h>ret)ret=h;}\n return ret;\n}\n\nfunction evaluate(S,samp,q,b,M){\n let a=q[1].length,c=1+(M>>a&1),bb=b-c,rat=S.length/samp.length,h=new Map;\n for(let id of samp){let t=all[id],k=lab(t,q),x=h.get(k);if(x){x[0]++;x[1]+=t.w;x[2]=Math.max(x[2],t.w);}else h.set(k,[1,t.w,t.w]);}\n if(h.size===1&&samp.length===S.length)return -1;\n let v=0;\n for(let [n,w,u] of h.values())v+=proxy(bb,n*rat,w*rat,u);\n return v+c*1e-6+h.size*1e-8;\n}\nlet firstR=-1;\nfunction recur(S,b,M,depth){\n maxdepth=Math.max(maxdepth,depth);\n let [value,t,W,w]=terminal(S,b);\n if(!b||S.length===1){tips++;return [value,b?[\"T\",t]:null];}\n let X=sample(S,S.length>10000?140:S.length>600?125:S.length>120?100:S.length), qs=menu(X,b,M), rank=qs.map(q=>[evaluate(S,X,q,b,M),q]).sort((a,b)=>b[0]-a[0]);\n let action=null,h0=null;\n // Closing at one coin uses exact payoff. For deeper states choose realistic credit estimate, not entropy.\n if(b===1){\n  for(let [_,q] of rank.slice(0,S.length>100?22:rank.length)){let h=childsets(S,q),bb=b-(1+(M>>q[1].length&1)),z=0;\n   for(let C of h.values())z+=terminal(C,bb)[0];if(z>value){value=z;action=q;h0=h;}}\n  if(!action){tips++;if(!value)zeros++;return [value,value?[\"T\",t]:null];}\n }\n else if(b===2 && S.length<=35){\n  let limit=Math.min(rank.length,8);\n  let winner=value,winTree=null;\n  for(let i=0;i<limit;i++){let q=rank[i][1],a=q[1].length,bb=b-1-(M>>a&1),h=childsets(S,q);if(h.size<=1)continue;let score=0,children={};\n   for(let [l,C] of h){let [s,u]=recur(C,bb,M|1<<a,depth+1);score+=s;children[l]=u;}\n   if(score>winner){winner=score;winTree=[q,children];}}\n  if(winTree){steps++;return [winner,winTree];}\n  tips++;if(!value)zeros++;return [value,value?[\"T\",t]:null];\n }\n else if(false){let best=-1;\n  for(let [_,q] of rank.slice(0,20)){let [v,h]=exactOpening(q,firstR,b);if(h.size>1&&v>best){best=v;action=q;}}\n  if(action&&best>=value){h0=childsets(S,action);let h=exactOpening(action,firstR,b)[1];if(h.size!==h0.size||[...h0].some(([z,C])=>h.get(z)[0]!==C.length))throw Error('opening histogram');}\n  else {tips++;if(!value)zeros++;return [value,value?['T',t]:null];}\n }\n else {\n  let cap=rank.length?Math.min(rank.length,S.length>4000?6:3):0,best=-1;\n  for(let i=0;i<cap;i++){let q=rank[i][1],z=evaluate(S,S,q,b,M);if(z>best){best=z;action=q;}}\n  if(action&&best>=value){h0=childsets(S,action);if(h0.size<=1)action=null;}else action=null;\n  if(!action){tips++;if(!value)zeros++;return [value,value?[\"T\",t]:null];}\n }\n let a=action[1].length,bb=b-1-(M>>a&1),w0=0,ch={};\n for(let [l,C] of h0){let [v,n]=recur(C,bb,M|1<<a,depth+1);w0+=v;ch[l]=n;}\n if(w0<=value){tips++;if(!value)zeros++;return [value,value?[\"T\",t]:null];}\n steps++;return [w0,[action,ch]];\n}\n\nconst S=all.map((_,i)=>i).filter(i=>COND(all[i].s));const [value,tree]=recur(S,BAL,MASK,0);function literal(n){if(!n)return n;if(n[0]===\"T\")return [\"T\",all[n[1]].s];return [n[0],Object.fromEntries(Object.entries(n[1]).map(([a,b])=>[a,literal(b)]))];}return {value,tree:literal(tree),N:S.length};");

function replayR8(policy){
function L(s,w){let d=Array(w.length+1).fill(0);for(let x of s){let p=0;for(let i=1;i<=w.length;i++){let u=d[i];d[i]=Math.max(d[i],d[i-1],p+(x===w[i-1]));p=u;}}return d[w.length];}
function key(s,m,w,c){
 if(m===0)return [...w].filter(d=>s.includes(d)).length;
 if(m===3)return L(s,w);
 if(m===1){let l=0,r=0;for(let i=0;i<Math.min(s.length,w.length);i++)if(s[i]===w[i])i<c?l++:r++;return 10*l+r;}
 const h=[];for(let a=2;a<=w.length+1;a++){let n=0;for(let j=0;j+a<=w.length;j++)n+=s.includes(w.slice(j,j+a));h.push(n);}
 let z=0;for(let i=0;i+1<h.length;i++)z+=(h[i]-h[i+1])*9**i;return z;
}
let raw=0,N=0,maxQueries=0,rows={};const D="0123456789";
function one(s){
 let b=10,M=new Set,n=0;
 function ask([m,w,c]){if(!/^[0-9]{1,9}$/.test(w)||m===1&&(w.length===1?c!==1:c<1||c>=w.length))throw "literal";
 b=Math.max(0,b-1-Number(M.has(w.length)));M.add(w.length);n++;return key(s,m,w,c);}
 if(ask([0,"023456789"])!==8)throw "not r8";
 let r=ask(policy.q),entry=policy.branches[r];if(!entry||entry.k!==s.length)throw "bad dispatched cohort";
 let p=entry.tree,A=entry.map;
 while(p&&p[0]!=="T"){let [q,h]=p,[m,w,c]=q;let z=ask([m,[...w].map(d=>A[d]).join(""),c]);if(!Object.hasOwn(h,z))throw ["miss",s,r,q,z];p=h[z];}
 let guess;
 if(p)guess=[...p[1]].map(d=>A[d]).join("");
 else{
  while(b)ask([0,"0"]);
  let d=[...D].filter(x=>ask([0,x]));
  let u=[];for(let x of d){let j=0;while(j<u.length&&ask([3,u[j]+x,0])===2)j++;u.splice(j,0,x);}
  guess=u.join("");if(guess!==s||b!==0)throw "zero";
 }
 let v=guess===s?b:-1;
 raw+=v;N++;maxQueries=Math.max(maxQueries,n);
 let h=rows[r]??=[0,0,0,0];h[0]++;h[1]+=v;h[2]+=v<0;h[3]+=v===0;
}
function gen(A,s){if(!A.length){one(s);return;}for(let i=0;i<A.length;i++)gen(A.slice(0,i)+A.slice(i+1),s+A[i]);}
for(let A of ["02345679","012345678"])gen(A,"");
return {raw,N,maxQueries,rows};
}

function planL(w){
 const M=(1<<9)|(1<<w.length), a='0234567918', b='2034567918', c='0123456789';
 const l=(s,q)=>{let d=Array(s.length+1).fill(0);for(let x of q){let p=0;for(let i=1;i<=s.length;i++){let z=d[i];d[i]=Math.max(d[i],d[i-1],p+(x===s[i-1]));p=z;}}return d[s.length];};
 const f=(k,r,m)=>engine(k,8,M,s=>l([...s].map(x=>m[x]).join(''),w)===r);
 const t=f(8,1,a),u=f(9,3,c),v=f(9,4,c);
 return {q:[3,w,0],branches:{1:{k:8,map:a,tree:t.tree},2:{k:8,map:b,tree:t.tree},3:{k:9,map:c,tree:u.tree},4:{k:9,map:c,tree:v.tree}}};
}
function planY(w){let M=(1<<9)|(1<<w.length),a=engine(8,8,M,()=>true),b=engine(9,8,M,()=>true);return {q:[0,w,0],branches:{0:{k:8,map:'0234567918',tree:a.tree},[w.length]:{k:9,map:'0123456789',tree:b.tree}}};}
function planL2(){let M=(1<<9)|(1<<2),a=engine(8,8,M,()=>true),b=engine(9,8,M,s=>s.indexOf('1')<s.indexOf('8'));return {q:[3,'18',0],branches:{0:{k:8,map:'0234567918',tree:a.tree},1:{k:9,map:'0823456719',tree:b.tree},2:{k:9,map:'0123456789',tree:b.tree}}};}
const mode=process.argv[2]??'L7';
const p=mode==='L7'?planL('1801281'):mode==='L8'?planL('01802812'):mode==='Y1'?planY('1'):mode==='Y2'?planY('11'):mode==='Y8'?planY('11111111'):mode==='L2'?planL2():null;
if(!p)throw Error('L7, L8, Y1, Y2, Y8, or L2');
const r=replayR8(p);if(r.N!==403200)throw Error('worlds');
const expected={L7:59646,L8:46904,Y1:99685,Y2:82697,Y8:24204,L2:121952};if(expected[mode]!==undefined&&r.raw!==expected[mode])throw Error('raw');
console.log(JSON.stringify({mode,...r}));
if(process.env.DUMP_POLICY==="1"){
 function trans(n,M){if(!n)return n;let map=s=>[...s].map(x=>M[x]).join("");if(n[0]==="T")return ["T",map(n[1])];let [[m,w,c],h]=n;return [[m,map(w),c],Object.fromEntries(Object.entries(h).map(([z,p])=>[z,trans(p,M)]))];}
 console.log(JSON.stringify([p.q,Object.fromEntries(Object.entries(p.branches).map(([z,b])=>[z,trans(b.tree,b.map)]))]));
}
