// Independent root-shape census; the checked manifest is the pinned Y8 JSON.
const fs=require('node:fs'),crypto=require('node:crypto');
const raw=fs.readFileSync(process.argv[2]);if(crypto.createHash('sha256').update(raw).digest('hex')!=='2884f1007cbe94f6f75564ae81f03ac21a33adc38ae50ebdf72fb0601a8b5178')throw Error('Y8 manifest pin');
const manifest=JSON.parse(raw);
const C=new Map;let total=0;function gen(v,left){if(v.length===9){v=[...v,left];const p=v.filter(x=>x).sort((a,b)=>a-b),key=p+'|'+[v[2],v[8],v[9]];C.set(key,(C.get(key)??0)+1);total++;return;}for(let q=0;q<=left;q++)gen([...v,q],left-q);}gen([],8);let seen=new Set();for(let {p,groups} of manifest)for(let {A,P} of groups){let k=[...p].sort((a,b)=>a-b)+'|'+A;if(seen.has(k)||!C.has(k)||P.length!==9)throw Error('manifest');seen.add(k);}if(total!==24310||C.size!==477||seen.size!==C.size)throw Error('coverage');console.log(JSON.stringify({total,groups:seen.size}));
