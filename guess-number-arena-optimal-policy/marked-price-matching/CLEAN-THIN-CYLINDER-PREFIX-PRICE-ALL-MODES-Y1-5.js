'use strict';
const fs=require("node:fs"),crypto=require("node:crypto");
const [sourceFile,...files]=process.argv.slice(2);
if(files.length!==5)throw Error("pass pinned Y678.js, skyline parts 1–3, then Y7/Y8 manifests");
const rr=fs.readFileSync(sourceFile),srcBlob=crypto.createHash('sha1').update('blob '+rr.length+'\0').update(rr).digest('hex');
if(srcBlob!=="24262c057ba680f40f5898db310bf47ca07c5528")throw Error("pin Y678.js");
const hashes="[\"32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf\",\"8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4\",\"e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd\",\"bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b\",\"2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178\"]";
const IN=files.map((f,i)=>{const a=fs.readFileSync(f);if(crypto.createHash('sha256').update(a).digest('hex')!==JSON.parse(hashes)[i])throw Error("input pin "+i);return JSON.parse(a);});
let original=rr.toString('utf8').split("const mode=process.argv")[0];
original=original.slice(original.indexOf("function stopTilt")).replace('21658460000000','21638061000000');
const extend = `
source=source.replace("let all6=[...E.partitions(6)].map(p=>proof(6,p,[],P6)).sort((a,b)=>b.max-a.max);", "let all6=[];")
.replace("let OUT=[{m:6,c:all6.length,n:all6.reduce((s,x)=>s+x.count,0),rank:all6.slice(0,2)}];", "let OUT=[];for(let m=1;m<=5;m++){let P=[375000,...Array(m).fill(100000)],A=[...E.partitions(m)].map(p=>proof(m,p,[],P)).sort((a,b)=>b.max-a.max);OUT.push({m,c:A.length,n:A.reduce((s,z)=>s+z.count,0),rank:A.slice(0,1)});}")
.replace("for(let m of [7,8]){","for(let m of []){");
`;
let attach="\nsource=\"\\nfunction weightLines(a,mode,K,m,price){\\nconst cost=1+(m===a),U=BigInt(Gl[a]),C=BigInt(E.kraft(1<<(m-1),cost));let g=a===1?Math.min(K,1)+1:Math.max(...Array.from({length:a-1},(_,i)=>(Math.min(K,i+1)+1)*(1+Math.max(0,Math.min(a,K)-i-1))));\\nlet fan=[a+1,g,1+Math.min(a,K),rs[K][a].length][mode],b=0,h=0;\\nif(mode===1){const z=Math.min(a,K);h=1;for(let j=0;j<=K-z;j++)b+=F[9-z]/F[9-z-j];}\\nelse if(mode===2&&K<=a){h=1;b=ch(a,K);}\\nelse if(mode===3&&K>=2&&K<=a){h=rs[K][a].filter(e=>e===K-1).length;b=a-K+1;}\\nconst p=BigInt(price);let R=(p*BigInt(Math.min(fan,Gl[a]))+U-1n)/U;\\nif(h){let w=BigInt(h)*C,j=BigInt(b)*U,den=U*C,v=(p*(BigInt(fan-h)*C+(w<j?w:j))+den-1n)/den;if(v<R)R=v;}\\nreturn Number(R);\\n}\\n\"+source.replace(\"const v=Math.max(stop,...Q);raw+=Math.min(h,v);\",\"let optStop=-P[r]*S;for(let k0 of alive){let w0=E.W[k0];optStop=Math.max(optStop,(10*w0-mass-P[r])*S-(k0<=1?Number(TAX)*w0:0)+Number(REFUND)*(mid-(k0>=2&&k0<=5?w0:0)));}\\nlet xh=optStop,K=alive.at(-1),price=P[r]*S;\\nif(K!==undefined)for(let j=0;j<36;j++){let a=1+(j>>2);xh=Math.max(xh,Math.min(h,Q[j])-price+weightLines(a,j%4,K,m,price));}\\nraw+=Math.min(h,xh);\");if(!source.includes(\"raw+=Math.min(h,xh)\"))throw Error('missing thin splice');\nfor(let t of [550000n]){let f=Function(\"sky\",\"manifest\",\"CAP\",\"CAP7\",\"CAP43\",\"TAX\",\"UNIFORM\",\"PRECISE\",source),r=f(IN.slice(0,3).flat(),{7:IN[3],8:IN[4]},614741430516n,270409302672n,429175290192n,t,false,true);\nconsole.log(JSON.stringify({t:String(t),summary:r.OUT.map(z=>[z.m,z.c,z.n,z.rank[0].max]),gates:r.gateRows.length,still:r.gateRows.filter(x=>x.exact>=21638061000000).map(x=>[x.m,x.v,x.exact])}));}";
attach=attach.replace("\nfor(let t of [550000n]",extend+"\nfor(let t of [0n]");
new Function("IN","console",original+attach)(IN,console);
