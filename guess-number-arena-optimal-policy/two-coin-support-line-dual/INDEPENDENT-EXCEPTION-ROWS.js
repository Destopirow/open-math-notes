'use strict';
const fs=require("node:fs"), crypto=require("node:crypto");
// node this.js [clean Y678 driver] [clean ledger] [sky1] [sky2] [sky3] [manifest7] [manifest8]
const [driver,ledger,...files]=process.argv.slice(2);
const known=["32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf","8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4","e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd","bca6608e0eb06e8102b2b5cc5928eb9a37dcf7f34ab1fe7fe8b53e229f13337b","2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178"];
if(files.length!==5)throw Error('arguments');
const A=files.map((f,i)=>{const a=fs.readFileSync(f);if(crypto.createHash('sha256').update(a).digest('hex')!==known[i])throw Error('unsafe/wrong input');return JSON.parse(a)});
function pinnedText(path,sha){let b=fs.readFileSync(path);if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!==sha)throw Error('wrong public proof dependency');return b.toString('utf8');}
let file=pinnedText(driver,'24262c057ba680f40f5898db310bf47ca07c5528');
let s=Function("require",file.slice(0,file.indexOf("const mode=process.argv"))+"return source;")(()=>({}));
let prefix=s.slice(0,s.indexOf("function proof("));
const solve=Function("sky","manifest","CAP","CAP7","CAP43","TAX","INPUTROWS",prefix+
"\nconst getMass=(v)=>{let H=Array.from({length:10},()=>Array(10).fill(0));\n for(let b=0;b<1024;b++){let n=0,r=0;for(let i=0;i<10;i++)if(b>>i&1){n++;r+=v[i]}if(n===10||b>>n&1)continue;H[n][r]+=E.F[n];}return H;};\nfunction exact(row){\n let {m,p,A,v}=row;let P=m===6?[375000,100000,100000,100000,100000,115000,100000]:manifest[m].find(z=>z.p.join()===p.join()).groups.find(z=>z.A.join()===A.join()).P;\n if(m===8&&p.join()==='1,1,1,2,3'&&A.join()==='2,0,0')P=[375000,30000,60000,60000,30000,100000,60000,60000,30000];\n let nmat=getMass(v), sum=1000000n*BigInt(P.reduce((x,y)=>x+y,0)), rows=[];\n const r0=m-A[1];\n for(let r=0;r<=m;r++){\n let htot=0n, action=Array(36).fill(0n), weights=0, mids=0, present=[];\n for(let k=0;k<10;k++){let n=nmat[k][r],e=v[k];if(!n)continue;let w=E.W[k];weights+=n*w;present.push(k);if(k>=2&&k<=5)mids+=n*w;\n let y=E.value(k,m,P[r],n), h=opt({k,m,p:P[r],n,r,e,prof:p,y});\n if(m===8){\n if(k===8&&r===r0&&P[r0]===100000&&n===161280&&p.length-+(A[1]>0)===5&&h>CAP)h=CAP;\n if(k===7&&r===m-e&&P[r]===100000&&p.length-+(e>0)===5&&n===30240&&h>CAP7)h=CAP7;\n if(k===7&&r===m-e&&P[r]===100000&&p.length-+(e>0)===4&&n===50400&&h>CAP43)h=CAP43;\n }\n htot+=h;\n for(let a=1;a<=9;a++)for(let mode=0;mode<4;mode++){let z=contracts(E,k,m,P[r],n,a,mode);action[(a-1)*4+mode]+=z<h?z:h;}\n }\n let best=action.reduce((x,y)=>x>y?x:y),stop=0n;\n for(let k of present){let w=BigInt(E.W[k]);let z=1000000n*(10n*w-BigInt(weights+P[r]));if(k<=1)z-=TAX*w;z+=REFUND*(BigInt(mids)-(k>=2&&k<=5?w:0n));if(z>stop)stop=z;}\n let a=best>stop?best:stop;sum+=a<htot?a:htot;\n rows.push([r,weights,mids,String(stop),String(best),String(htot)]);\n }return {v,P,raw:Number(sum),rows};\n}\nreturn INPUTROWS.map(exact);"
);
const args=[A.slice(0,3).flat(),{7:A[3],8:A[4]},614741430516n,270409302672n,429175290192n];
const seven=JSON.parse(pinnedText(ledger,'81c9c02e43ee5b4f3727bc9a777deae56fe975cf')).preciseY678.gateRows;
let a=solve(...args,550000n,seven),b=solve(...args,660000n,[seven.find(x=>x.v.join()==="3,0,0,0,2,1,1,1,0,0")]);
if(a.some((x,i)=>x.raw!==seven[i].raw))throw Error("literal outer mismatch");
if(b[0].raw+660000*685440!==21656793382290)throw Error("target mismatch");
console.log(JSON.stringify({a,b},null,2));
