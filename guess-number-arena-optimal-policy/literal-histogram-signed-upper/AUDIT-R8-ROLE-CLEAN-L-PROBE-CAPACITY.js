/* Independent direct replay of an inert fully literal [query, children] policy JSON for actual R8. No contestant/device/file access. */
function audit(policy){
let groups={},N=0,score=0,wrong=0,maxQueries=0,activeZero=0;
function one(word){
 let b=10,M=0,queries=0;let bits=new Int16Array(10);for(let i=0;i<word.length;i++)bits[+word[i]]=1<<i;
 function lcs(q){let S=0;for(let x of q){let z=S|bits[+x];S=z&~(z-((S<<1)|1));}let t=0;for(;S;S&=S-1)t++;return t;}
 function ask(q){let [m,s,c=0]=q;if(!/^\d{1,9}$/.test(s)||![0,1,2,3].includes(m)||m===1&&(s.length===1 ? ![0,1].includes(c) : !(c>=1&&c<s.length)))throw Error("illegal "+q);
 let fee=1+!!(M&(1<<s.length));b=Math.max(0,b-fee);M|=1<<s.length;queries++;
 if(m===0){let a=0;for(let d of s)if(bits[+d])a++;return a}
 if(m===1){let l=0,r=0;for(let i=0;i<s.length;i++)if(s[i]===word[i])i<c?l++:r++;return 10*l+r}
 if(m===3)return lcs(s);
 let count=0;for(let k=2;k<=s.length;k++){let n=0;for(let i=0;i+k<=s.length;i++)n+=word.includes(s.slice(i,i+k));count+=n*(k===2?1:8*9**(k-3));}return count;
 }
 if(ask([0,"023456789"])!==8)throw Error("prefix");
 let key=ask(policy[0]);let p=policy[1][key];if(p===undefined)throw Error("root dispatch");
 while(p!==null && p[0]!=="T"){let a=ask(p[0]);if(!(a in p[1]))throw Error("missing "+word);p=p[1][a]}
 let guess=p?.[1];
 if(guess===undefined){
   activeZero++;while(b)ask([0,"0"]);
   let order=[];for(let c of "0123456789")if(ask([0,c])){let i=0;while(i<order.length&&ask([3,order[i]+c])===2)i++;order.splice(i,0,c)}
   guess=order.join("");if(guess!==word)throw Error("zero decoder");
 }
 if(!/^\d{8,9}$/.test(guess))throw Error("terminal");
 let z=guess===word?b:-1;
 let row=groups[key]??={N:0,score:0,wrong:0,zero:0};row.N++;row.score+=z;row.wrong+=z<0;row.zero+=z===0;N++;score+=z;wrong+=z<0;maxQueries=Math.max(maxQueries,queries);
}
function gen(A,s){if(!A.length){one(s);return;}for(let i=0;i<A.length;i++)gen(A.slice(0,i)+A.slice(i+1),s+A[i])}
gen("02345679","");gen("012345678","");
return {groups,N,score,wrong,maxQueries,activeZero};
}
function classify(){let A=["0","1","2","8"];function perm(A){if(!A.length)return [""];return A.flatMap((x,i)=>perm(A.filter((_,j)=>i!==j)).map(p=>x+p))}let P=perm(A);function lc(p,w){let mask={};for(let k=0;k<p.length;k++)mask[p[k]]=1<<k;let S=0;for(let x of w){let X=S|(mask[x]??0),Y=(S<<1)|1;S=X&~(X-Y)}let out=0;for(;S;S&=S-1)out++;return out}
let r=[];for(let n=1;n<=8;n++){let cnt=0,hi=0,best=[];function go(w){if(w.length<n){for(let x of A)if(!(x==="0"&&w.includes("2")))go(w+x);return}if(new Set(w).size!==4)return;let v=P.map(p=>lc(p,w)),top=v.filter(x=>x===4).length;if(v.some(x=>x<3)||top===0||top===24)return;cnt++;if(top>hi){hi=top;best=[]}if(top===hi)best.push(w)}go("");r.push({n,cnt,hi,best})}return r}
if(typeof module!=="undefined") module.exports={audit,classify};
if(typeof require!=="undefined"&&require.main===module){if(process.argv.length===2)console.log(JSON.stringify(classify()));else if(process.argv.length===3){const q=require('node:fs').readFileSync(process.argv[2],'utf8').trim().split('\n').at(-1);console.log(JSON.stringify(audit(JSON.parse(q))));}else throw Error('give at most one saved team-only literal JSONL');}
