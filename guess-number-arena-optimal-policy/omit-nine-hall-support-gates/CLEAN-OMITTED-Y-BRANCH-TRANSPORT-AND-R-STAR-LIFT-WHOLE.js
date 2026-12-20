
'use strict';
function synthesize(base, short, long, coded, log){
 const quiet={log(){}}, shortSource=short.replace("function execute(t){","function execute(t,rootPaid=false){").replace("let b=10,p=0,h=depth;","let b=rootPaid?9:10,p=rootPaid?512:0,h=depth;").replace("if(ask('Y',ROOT)!==1)","if(!rootPaid&&ask('Y',ROOT)!==1)");
 if(!shortSource.includes("rootPaid?512:0"))throw Error("short module splice");
 const SHORT=new Function("console",shortSource+"\nreturn {run:execute,v:ans.v};")(quiet);
 if(SHORT.v!==2792160)throw Error('short exact score');
 let longSource=long.split("const requested=")[0].replace("for(let route of [false,true])","for(let route of [false])").replace("function replay(node,t){","function replay(node,t,rootPaid=false){").replace("let b=10,p=0;","let b=rootPaid?9:10,p=rootPaid?512:0;").replace("if(obs0('Y',ROOT)!==k)","if(!rootPaid&&obs0('Y',ROOT)!==k)").replace("for(let t of W){let [v,c,a,b]=replay(plan,t);z+=v;C[c]++;D[0]+=a;D[1]+=b;}","z=plan.v;").replace("result.push(u);","result.push({...u,run:t=>replay(plan,t,true)});");
 if(!longSource.includes("run:t=>")||!longSource.includes("rootPaid?512:0"))throw Error("long module splice");
 const LONG=new Function("console",longSource+"\nreturn [stage(8)[0],stage(9)[0]];")(quiet);
 if(LONG[0].z!==55412||LONG[1].z!==106022)throw Error('long exact scores');
 const G=coded.map(s=>new Function("process","console",s+"\nreturn result.T;")({argv:["node","script","1"]},quiet));
 if(G[0].p!==1521504||G[1].p!==882864)throw Error('coded exact scores');
 const patch=`
 const SWAP=q=>[...q].map(x=>x==='1'?'9':x==='9'?'1':x).join('');
 function actualGrafted(t,g){
 let z=G[g-4],b=9,p=512,k=t.length;
 if(k===1||k===9)throw Error('forbidden digit outside swap scope');
 function resp(M,q,c){if(M==='Y')return [...q].reduce((r,d)=>r+t.includes(d),0);
 if(M==='G'){if(q.length>1&&(c<1||c>=q.length))throw Error('cut');return g3(t,q,c);}
 if(M==='L'){let best=0;for(let M=0;M<1<<t.length;M++){let a=[...t].filter((_,j)=>M>>j&1),i=0;for(let d of q)if(a[i]===d)i++;if(i===a.length)best=Math.max(best,i);}return best;}
 if(M==='R'){let z=0;for(let l=2;l<=q.length;l++)for(let j=0;j+l<=q.length;j++)if(t.includes(q.slice(j,j+l)))z+=1<<((l-2)*4);return z;}
 throw Error('mode');
 }
 while(z.a){let q=SWAP(z.q),c=z.c??0,a=q.length;if(a<1||a>9)throw Error('width');b=Math.max(0,b-1-(p>>a&1));p|=1<<a;z=z.next[resp(z.a,q,c)];if(!z)throw Error('observable answer');}
 if(typeof z.guess!=='string')throw Error('active final');
 let ok=t===SWAP(z.guess);return {z:(ok?b:-1)*F[9-k],k,a:ok?(b?0:2):1};
 }
 `;
 const scores={1:SHORT.v,4:G[0].p,5:G[1].p,8:LONG[0].z,9:LONG[1].z};
 const line="for(let [g,D] of groups){let T=build(D,9,1<<9,4);",old="let Q=tree.get(ask('Y',root));";
 if(!base.includes(line)||!base.includes(old)||!base.includes("const root='012345678'"))throw Error("pure branch input");
 let t=base.replace(line,"for(let [g,D] of groups){if(g in scores){predicted+=scores[g];continue;}let T=build(D,9,1<<9,4);")
 .replace("function run(t,m){",patch+"\nfunction run(t,m){")
 .replace(old,`let rg=ask('Y',root);if(rg===4||rg===5)return actualGrafted(t,rg);
  if(rg===1){const [z,a]=SHORT.run(t,true);return{z,a,k};}
  if(rg===8||rg===9){if(k!==rg)throw Error('pure long support branch');const [z,a]=LONG[rg-8].run(t);return{z,a,k};}
  let Q=tree.get(rg);`)
 .replace("if(out!==predicted)","if(out!==12518140||out!==predicted)");
 const out=[];new Function("G","SHORT","LONG","scores","console",t)(G,SHORT,LONG,scores,{log(x){out.push(x);log(x);}});
 return out;
}

const fs=require('node:fs'), crypto=require('node:crypto'),inputs=process.argv.slice(2);
const pins=["480ea99031f51338df521283f36a947e8fa04f0b5336c74a98a343c018a7239b","694538fcfd2cc0c8476d5ffad4d41b7c8eb66804386ce65443f546cb7d5c4e87","7024a3da2ccab3781370dbe593f1b2581825ee3991af0eb91e7b96215ea39da4","6eeb7a5db207239730d4f0bfdfff093b986f4e1012930ea032e48d001668812a","f3572e7870e3959feb76af086e33ffe460ea632fa8001f26546fc1c760561467"];
if(inputs.length!==pins.length)throw Error('pass pinned base, short, long, coded r4, coded r5');
const text=inputs.map((p,i)=>{const a=fs.readFileSync(p);if(crypto.createHash('sha256').update(a).digest('hex')!==pins[i])throw Error('clean input pin '+i);return a.toString('utf8');});
synthesize(text[0],text[1],text[2],text.slice(3),x=>console.log(x));
