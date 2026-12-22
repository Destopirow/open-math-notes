function l8Replay(base,cutSource){
 const admit=new Function("base","function patch(s,a,b){if(s.split(a).length!==2)throw Error(a);return s.replace(a,b);}\nfor(let [a,b]of [[\"let best=-1n,w,mc=0,profiles=0;\",\"let best=-1n,w,mc=0,profiles=0;const live=[];\"],[\"group.push([q,Number(v/D)]);\",\"group.push([q,r,String(v)]);if(r>=5){\\n const gate=21430001000000n+60000n*BigInt(6975360-[0,5765760,6209280,6226560,6053760,6168960,6320640,6257280,5765760][r]);\\n if(v>=gate){\\n function emit(k,S,z,p){\\n  if(z+solve(k,S)[0]+rest-(GAIN[r]??0n)<gate)return;\\n  if(k===10){live.push({q,p,v:String(z+rest-(GAIN[r]??0n))});return;}\\n  let c=pop(S);if(10-k>c)emit(k+1,S,z+X[0][k],[...p,0]);\\n  for(let b=S;b;b&=b-1){const t=b&-b,j=32-Math.clz32(t);emit(k+1,S^t,z+X[j][k],[...p,j]);}\\n }\\n emit(0,end,0n,[]);\\n }\\n}\"],[\"profiles,bound:Number(best/D),w\",\"profiles,bound:Number(best/D),w,group,live\"]])base=patch(base,a,b);let res;\nnew Function('console',base)({log:x=>res=JSON.parse(x)});\nif(res.result.profiles!==4140||res.result.group.length!==4140||res.result.w.subpoints!=='21493591649768')throw Error('base mismatch');\nconst G=[0,5765760,6209280,6226560,6053760,6168960,6320640,6257280,5765760];\nlet rankLo=0n;for(let [q,r,v]of res.result.group)if(r<=4){const x=BigInt(v)-60000n*BigInt(6975360-G[r]);if(x>rankLo)rankLo=x;}\n\nreturn {data:res.result,rankLo:String(rankLo)};")(base);
 const L=admit.data,f=new Function(base.slice(0,base.indexOf("const TAX=660000n,GAIN=[]"))+"return {histL,canon};")();
 const from="let b=8- +(u===9),M=(1<<9)|(1<<u),A=[],B=[],L=[]",to="let b=8- +(u===8),M=(1<<8)|(1<<u),A=[],B=[],L=[]";
 if(cutSource.split(from).length!==2)throw Error("true root-width patch");
 const C=new Function("module",cutSource.replace(from,to)+";return CUT;")({}),memo=new Map,caps=new Map,groups=new Map;
 function hist(q){if(!memo.has(q)){const a=[...q].map(Number),j=Math.max(...a)+1;memo.set(q,[q,...Array.from({length:j},(_,i)=>f.canon(a.filter(x=>x!==i)))].map(f.histL));}return memo.get(q);}
 function cut(a){const k=a.join(),p=caps.get(k);if(p!==undefined)return p;let v=0;
   for(let w=1;w<=9;w++)for(let m=0;m<4;m++)v=Math.max(v,C(a,w,m));caps.set(k,v);return v;}
 let count=0,max=0,win=null;for(const {q,p} of L.live){const A=hist(q);let u=0;
   for(let r=0;r<=8;r++){const a=p.map((j,k)=>A[j][k][r]??0);if(a.some(Boolean))u+=cut(a);}
   if(u>max){max=u;win={q,p,u}}const o=groups.get(q)??[0,0];groups.set(q,[o[0]+1,Math.max(o[1],u)]);count++;}
 return {count,max,win,cells:caps.size,groups:[...groups].sort((a,b)=>a[0].localeCompare(b[0])),rankLo:admit.rankLo};
}