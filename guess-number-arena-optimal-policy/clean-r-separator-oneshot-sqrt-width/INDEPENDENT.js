
function injections(m,t){let out=[];function rec(a,left){if(!t||a.length===t){out.push(a);return}for(let x of left)rec([...a,x],left.filter(k=>k!==x))}rec([],Array.from({length:m},(_,i)=>i));return out}
const hist=(target,query,max)=>{const E=new Set;for(let i=1;i<target.length;i++)E.add(target[i-1]*100+target[i]);let arr=Array(max+1).fill(0),run=0;for(let i=1;i<query.length;i++){if(E.has(query[i-1]*100+query[i]))run++;else if(run){arr[run]++;run=0}}if(run)arr[run]++;return arr};
function check(m){let perms=injections(m,m),t=1;while(3*t*(t+1)/2<m)t++;
 // independent subset sum of labelled channels (size, extension)
 let cand=[];for(let i=1;i<=t;i++)for(let j=0;j<3;j++)cand.push([i,j]);
 let dp=new Map([[0,[]]]);for(let a of cand)for(let [s,v] of [...dp])if(s+a[0]<=m&&!dp.has(s+a[0]))dp.set(s+a[0],[...v,a]);
 let layout=dp.get(m);if(!layout)throw Error("layout");
 // reassign extensions per equal size to 0..count-1; put a 0 extension last
 let seen=new Map;layout=layout.map(([i,j])=>{let n=seen.get(i)||0;seen.set(i,n+1);return [i,n]});let k=layout.findIndex(x=>x[1]===0);layout.push(...layout.splice(k,1));
 const template=[];for(let i=0;i<m;i++){template.push(i,1000+i);if(i<m-1)template.push(2*m+i)}
 // symbols <100 actual; 1000+i marks variable row i in template
 const fullWord=p=>template.map(x=>x>=1000?m+p[x-1000]:x);
 let groups=[],offset=0;
 for(let [n,h] of layout){let slice=template.slice(3*offset,3*(offset+n)-1+h),opts=injections(m,n).reverse();let words=opts.map(v=>slice.map(x=>x>=1000?m+v[x-1000-offset]:x));let q=[];for(let i=0;i<words.length;i++)for(let j=0;j<=i;j++)q.push(...words[i],0);groups.push({n,h,offset,opts,words,q,lambda:3*n-2+h});offset+=n}
 let query=groups.flatMap(g=>g.q),max=3*t,unique=new Set;
 for(let p of perms){let w=fullWord(p),H=hist(w,query,max);unique.add(H.join(","));let result=Array(m).fill(-1);for(let g of groups.slice().sort((a,b)=>b.lambda-a.lambda)){let c=H[g.lambda],tuple=g.opts[c-1];if(!tuple)throw Error("code");tuple.forEach((x,i)=>result[g.offset+i]=x);let actual=g.words[c-1],sub=hist(actual,g.q,max);for(let i=1;i<=max;i++){H[i]-=sub[i];if(H[i]<0)throw Error("negative residual")}}if(H.slice(1).some(Boolean)||result.join()!==p.join())throw Error("decode");}
 // Verify exact occurrence probabilities of actual length-3s windows by direct enumeration.
 let wp=[];for(let s=1;3*s<=3*m-1;s++){let f=new Map;for(let p of perms){let w=fullWord(p);for(let j=0;j+3*s<=w.length;j++){let k=w.slice(j,j+3*s).join(",");f.set(k,(f.get(k)||0)+1)}}let expect=injections(m-s,m-s).length;if([...f.values()].some(v=>v!==expect))throw Error("window counts");wp.push({s,windows:f.size,each:expect});}
 return {m,layout,width:query.length,n:perms.length,unique:unique.size,wp};
}
const native=["03614725","03615724","04613725","04615723","05613724","05614723"].map(w=>Array.from(w,Number));let literal=[];
for(let n=1;n<=5;n++){let q=[],max=0,witness=null,count=0;function rec(){if(q.length===n){count++;let out=new Set(native.map(w=>hist(w,q,n).join(",")));if(out.size>max){max=out.size;witness=q.join("")}return}for(let j=0;j<9;j++){q.push(j);rec();q.pop()}}rec();literal.push({n,count,max,witness})}
let q=[0,3,7,2,4,7],labels=native.map(w=>({w:w.join(""),H:hist(w,q,6)}));
return {general:[2,3,4,5,6].map(check),literal,labels,score:36};
