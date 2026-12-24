// Independent exhaustive literal-target fixture, no external evaluator.
// Rank from explicit connectivity, LCS from increasing subsequence of target positions.
const N=9,CUT=[3,5,7,10],fact=[1];for(let i=1;i<=N;i++)fact[i]=i*fact[i-1];
const result={words:0,score:0,rankHist:Array(10).fill(0),massHist:Array(10).fill(0),cuts:CUT.map(c=>({c,bad:0,badRaw:0,truncated:0,desc:new Map()}))};
const rot=(w,j)=>w.slice(j%w.length)+w.slice(0,j%w.length);
const p=new Int8Array(10),comp=new Int8Array(11),seq=[];
function lis(s){const a=[];for(const x of s){const v=p[+x];if(v<0)continue;let i=0;while(i<a.length&&a[i]<v)i++;a[i]=v}return a.length}
function simulate(k){
 for(let i=0;i<11;i++)comp[i]=i;let rank=0,b=10,used=0,side=[],birth=[],trace=[],snap=new Map(),s=0;
 function fee(w){let m=1<<w.length;b-=used&m?2:1;used|=m}
 function checkpoint(){if(!CUT.includes(rank))return;snap.set(rank,{side:side.join(','),birth:birth.join(','),trace:trace.join('|'),rank,bad:true})}
 function join(a,z,slot){let A=comp[a],Z=comp[z];if(A===Z)return;for(let i=0;i<11;i++)if(comp[i]===Z)comp[i]=A;rank++;birth.push(slot);checkpoint()}
 function l(w){fee(w);let v=lis(w);trace.push('L'+w+'='+v);side.push(v);return v}
 function y(w){fee(w);let v=0;for(let x of w)v+=p[+x]>=0;trace.push('Y'+w+'='+v);side.push(v);return v}
 function g(w,cut,t){fee(w);let a=0,c=0;trace.push('G'+w+':'+cut);for(let i=0;i<w.length;i++){if(p[+w[i]]===i){if(i<cut)a++;else c++;join(10,+w[i],t*9+i)}}trace.push(a+','+c);return a+c}
 function r(w,t){fee(w);let v=0,len=0,runs=[];trace.push('R'+w);for(let i=0;i+1<w.length;i++){let a=+w[i],z=+w[i+1];if(p[a]>=0&&p[z]===p[a]+1){v++;len++;join(a,z,t*9+i)}else if(len){runs.push(len);len=0}}if(len)runs.push(len);trace.push(runs.sort((a,b)=>a-b).join(','));return v}
 let l0=l('012345678'),terminal='F';
 if(l0===0)terminal='';else{let t=g(rot('00123456',l0),l0%5+1,1),rr=r(t===0?rot('0120120',l0):rot('0123456',l0+t),2),yy=y(rot('113456',l0+rr));
 if(yy===0&&t===0&&rr===0&&l0===1)terminal='1';else{let ll=l(rot('01234',l0+rr+yy)),r2=r(rot(ll%2?'010234567':'012345678',l0+yy+ll),5);if(r2>0&&t>0)terminal='012'}}
 if(terminal!=='F')s=terminal===seq.join('')?b:-1;
 const raw=fact[9-k];result.words++;result.score+=s*raw;result.rankHist[rank]++;result.massHist[rank]+=raw;
 for(let q of result.cuts){let z=snap.get(q.c),bad=!!z;if(!bad)z={side:side.join(','),birth:birth.join(','),trace:trace.join('|')+';'+terminal,rank,bad:false};q.bad+=bad;q.badRaw+=bad*raw;q.truncated+=bad?0:s*raw;let key=k+';'+z.side+';'+z.birth+';'+bad,signature=z.trace+';'+z.rank;if(q.desc.has(key)&&q.desc.get(key)!==signature)throw Error('collision '+key);q.desc.set(key,signature)}
}
for(let k=0;k<=N;k++){p.fill(-1);seq.length=0;function go(mask){if(seq.length===k){simulate(k);return}for(let x=0;x<=N;x++)if(x!==k&&!(mask&(1<<x))){p[x]=seq.length;seq.push(x);go(mask|(1<<x));seq.pop();p[x]=-1}}go(0)}
for(let q of result.cuts){q.descriptors=q.desc.size;delete q.desc}
console.log(JSON.stringify(result,null,2))