function audit(tree){
const root=[0,"023456789",0], common="0234569", rows={}, D="0123456789"; let raw=0,worlds=0,weight=0,maxQueries=0;
function run(s){
 const bits=Array(10).fill(0);
 for(let i=0;i<s.length;i++)bits[+s[i]]|=1<<i;
 function key(m,w,c){
  if(m===0){let a=0;for(let i=0;i<w.length;i++)a+=!!bits[+w[i]];return a;}
  if(m===1){let l=0,r=0;for(let i=0;i<w.length&&i<s.length;i++)if(s.charCodeAt(i)===w.charCodeAt(i)){if(i<c)l++;else r++;}return 10*l+r;}
  if(m===2){let z=0,mul=1;for(let n=2;n<=w.length;n++){let x=0,y=0;for(let j=0;j+n<=w.length;j++)x+=s.indexOf(w.substring(j,j+n))>=0;for(let j=0;j+n+1<=w.length;j++)y+=s.indexOf(w.substring(j,j+n+1))>=0;z+=mul*(x-y);mul*=9;}return z;}
  let v=0;for(let j=0;j<w.length;j++){let x=v|bits[+w[j]];v=x&~(x-((v<<1)|1));}let n=0;for(;v;v&=v-1)n++;return n;
 }
 let b=10,M=0,fees=0,queries=0;
 function ask(q){if(!Array.isArray(q)||q.length!==3)throw Error("bad query");let [m,w,c]=q,n=w.length;
 if(!Number.isInteger(m)||m<0||m>3||!/^[0-9]{1,9}$/.test(w)|| (m===1&&(!Number.isInteger(c)|| (n===1?c!==1:c<1||c>=n))))throw Error("illegal "+JSON.stringify(q));
 let price=1+((M>>n)&1);fees+=price;b=Math.max(0,b-price);M|=1<<n;queries++;return key(m,w,c);}
 if(ask(root)!==7||b!==9)throw Error("root");let r=ask(tree[0]);
 if(!Object.hasOwn(tree[1],r)||b!==8||M!==516)throw Error("first");
 let node=tree[1][r];
 while(node!==null&&node[0]!=="T"){let a=ask(node[0]);if(!Object.hasOwn(node[1],a))throw Error("missing "+s+" "+JSON.stringify([node[0],a]));node=node[1][a];}
 let guess;
 if(node===null){
  while(b>0)ask([0,"0",0]);
  const names=[...D].filter(x=>ask([0,x,0])===1);
  const sorted=[];for(let x of names){let lo=0,hi=sorted.length;while(lo<hi){let mid=(lo+hi)>>1;if(ask([3,x+sorted[mid],0])===2)hi=mid;else lo=mid+1;}sorted.splice(lo,0,x);}
  guess=sorted.join("");if(guess!==s||b!==0)throw Error("zero decoder");
 }else guess=node[1];
 if(!/^[0-9]{7,8}$/.test(guess)||new Set(guess).size!==guess.length||guess.includes(String(guess.length)))throw Error("invalid final");
 const val=guess===s?b:-1,w=s.length===7?2:1;
 raw+=val*w;worlds++;weight+=w;maxQueries=Math.max(maxQueries,queries);
 let row=rows[r]??={worlds:0,weight:0,raw:0,wrong:0,weightedWrong:0,zero:0,feeByType:{}};
 row.worlds++;row.weight+=w;row.raw+=val*w;row.wrong+=val<0;row.weightedWrong+=val<0?w:0;row.zero+=val===0;row.feeByType[val]=(row.feeByType[val]??0)+w;
}
function perm(S,W=""){if(!S.length)return run(W);for(let i=0;i<S.length;i++)perm(S.slice(0,i)+S.slice(i+1),W+S[i]);}
for(let [set,mandatory] of [[common+"8",""],[common+"7","1"]])for(let omit of set)perm(set.replace(omit,"")+mandatory);
return {raw,worlds,weight,maxQueries,rows};
}

if(typeof require!=="undefined"&&require.main===module){if(process.argv.length!==3)throw Error('pass the saved team literal policy JSONL');const s=require('node:fs').readFileSync(process.argv[2],'utf8').trim().split(/\r?\n/).at(-1);console.log(JSON.stringify(audit(JSON.parse(s))));}
