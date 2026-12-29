// Independent actual-name pass for one genuine root pair and one deliberately naive copy.
// Never imports or executes a participant. Safe zero is the R52 proved legal drain-completion.
const fs=require('fs'),P=JSON.parse(fs.readFileSync(process.argv[2]))['8'][0],digits='0123456789',acts=P.menu;
const left=Object.fromEntries(acts.map(z=>[z.r,z.original])),right=Object.fromEntries(acts.map(z=>[z.s,z.translated]));
function word(v){return v.map((j,i)=>String(i).repeat(j)).join('')}
const qs=[word(P.source_vector),word(P.other_vector),word(P.other_vector)],bs=[left,right,left], ms=[new Map(),new Map(),new Map()];
function weight(t){let w=1;for(let i=2;i<=9-t.length;i++)w*=i;return w}
function group(t,q,br){let a=0;for(let d of q)if(t.includes(d))a++;
 let p=br[a];if(!p)throw Error('missing reply');if(p==='hold')return [a+':-',9];let b=p[0]==='Y'?t.includes(p[1]):t[0]===p[1];return [a+':'+Number(b),8];}
function walk(f){for(let k=0;k<10;k++){function visit(t,u){if(t.length===k)return f(t);for(let i=0;i<10;i++)if(!(u>>i&1))visit(t+digits[i],u|1<<i)}visit('',1<<k)}}
let names=0,prior=0;
walk(t=>{names++;let w=weight(t);prior+=w;for(let j=0;j<3;j++){let [key,b]=group(t,qs[j],bs[j]),M=ms[j];if(!M.has(key))M.set(key,{t,w,mass:0,b});let o=M.get(key);o.mass+=w;if(w>o.w||w===o.w&&t<o.t){o.w=w;o.t=t}}});
for(let M of ms)for(let o of M.values())o.safe=((o.b+1)*o.w<=o.mass);
let sig=ms.map(()=>[0,0,0,0]);
walk(t=>{let w=weight(t);for(let j=0;j<3;j++){let o=ms[j].get(group(t,qs[j],bs[j])[0]),z=sig[j];
 if(o.safe)z[3]++;else if(t===o.t){z[0]+=o.b*w;z[1]++}else{z[0]-=w;z[2]++}}});
if(names!==986410||prior!==3628800||sig[0][0]!==P.source_total||sig[1][0]!==P.transferred_total||sig[2][0]!==P.same_numeric_reply_and_untouched_second_read)throw Error('signed mismatch')
console.log(JSON.stringify({names,prior,first_words:qs,full_root_signed:sig,scope:'attained policy scores, not globally competitive optimality bounds'},null,2))
