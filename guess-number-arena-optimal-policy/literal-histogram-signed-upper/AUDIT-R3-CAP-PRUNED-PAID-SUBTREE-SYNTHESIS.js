/* Independent direct replay of inert original BASE and new POLICY JSON trees. No file/network/contestant access. */
function audit(base,pol){
let W=[], byId={}; let factorial=[1,1,2,6,24,120,720,5040,40320,362880]; let off=0;
for(let k=0;k<=9;k++){
 let alph=[..."0123456789"].filter(d=>Number(d)!==k);
 if(k===3||k===4){
  function gen(prefix,remaining,id){
    if(prefix.length===k){if([...prefix].filter(x=>x!=="1").length===3){byId[id]=W.length;W.push({word:prefix,k,mass:factorial[9-k],supp:[...prefix].sort().join("")});}return;}
    let block=factorial[remaining.length-1]/factorial[9-k];
    remaining.forEach((v,i)=>gen(prefix+v,remaining.filter(x=>x!==v),id+i*block));
  }gen("",alph,off)
 }off+=factorial[9]/factorial[9-k];
}
let X=W.map((_,i)=>i), mem=new Map;
function qkey(q){return q.join("/")}
function reply(w,[m,s,c]){
 if(typeof m==="string")m="YGRL".indexOf(m);
 if(m===0)return [...s].filter(a=>w.includes(a)).length;
 if(m===1){let l=0,r=0;for(let i=0;i<s.length;i++)if(s[i]===w[i]){if(i<c)l++;else r++;}return 10*l+r}
 if(m===2){let z=0;for(let len=2;len<=s.length;len++){let ct=0;for(let i=0;i+len<=s.length;i++)if(w.includes(s.slice(i,i+len)))ct++;z+=(len===2?1:8*9**(len-3))*ct}return z}
 for(let len=w.length;len>=1;len--)for(let h=1;h<(1<<w.length);h++){
   let word="";for(let i=0;i<w.length;i++) if(h&(1<<i))word+=w[i];if(word.length!==len)continue;
   let j=0;for(let c of s)if(c===word[j])j++;if(j===len)return len
 }return 0;
}

let output=[];
for(let nStart of [base,pol]){
const nmode=nStart===pol;
let B=Array(10).fill(0),N=0,wrong=0,wrongWeight=0,zeros=0,maxpaid=0,g1=0,score=0;
for(let {word,mass} of W){N++;let b=9,p=512,n=nStart;
 while(Array.isArray(n)&&n[0]!=="T"){
  let q=nmode?n.slice(0,3):n[0], kids=nmode?n[3]:n[1];
  let [m,s,c]=q;if(typeof m==="string")m="YGRL".indexOf(m);
  if(![0,1,2,3].includes(m)||!/^\d{1,9}$/.test(s)||m===1&&(s.length===1 ? ![0,1].includes(c) : !(c>=1&&c<s.length)))throw Error("query");
  if(m===1&&s.length===1)g1++;
  let f=1+!!(p&(1<<s.length));b-=f;p|=1<<s.length;if(b<0)throw Error("b");
  let a=reply(word,q);if(!(a in kids))throw Error("reply");n=kids[a];
 }
 maxpaid=Math.max(maxpaid,9-b);
 if(n===null){zeros++;continue}
 let g=nmode?n:W[byId[n[1]]]?.word;
 if(g===word){B[b]+=mass;score+=mass*b;}else{wrong++;wrongWeight+=mass;score-=mass;}
}
output.push({score,N,wrong,wrongWeight,zeros,maxpaid,g1,B});}
return output;}
if(typeof module!=="undefined") module.exports=audit;
// CLI accepts only the team's inert search baseline and its new frozen policy.
if(typeof require!=="undefined"&&require.main===module){
  const fs=require('node:fs');
  if(process.argv.length!==4)throw Error('pass the published team -SEARCH.js and -POLICY.json');
  const line=fs.readFileSync(process.argv[2],'utf8').split('\n').find(x=>x.startsWith('const BASE='));
  const begin='const BASE='.length,end=line.indexOf(',YY=');
  if(end<begin)throw Error('missing inert baseline');
  const result=audit(JSON.parse(line.slice(begin,end)),JSON.parse(fs.readFileSync(process.argv[3],'utf8')));
  if(result[0].N!==1680||result[1].N!==1680||result[0].score!==1756320||result[1].score!==1823280||result[1].wrong!==16||result[1].wrongWeight!==1920||result.some(x=>x.zeros))throw Error('unexpected replay');
  console.log(JSON.stringify(result));
}
