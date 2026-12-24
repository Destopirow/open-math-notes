console.log(JSON.stringify((()=>{const fact=[1];for(let i=1;i<=9;i++)fact[i]=fact[i-1]*i;
function L(s,q){let mask=Array(10).fill(0);for(let i=0;i<q.length;i++)mask[Number(q[i])]|=1<<i;let D=0;for(let x of s){let u=mask[Number(x)]|D;D=u&~(u-((D<<1)|1))}let z=0;while(D){D&=D-1;z++}return z}
function Y(s,q){let r=0;for(let x of q)if(s.includes(x))r++;return r}
function R(s,q){let a=[],v=0;for(let i=1;i<q.length;i++){if(s.includes(q[i-1]+q[i]))v++;else if(v){a.push(v);v=0}}if(v)a.push(v);return a.sort((x,y)=>x-y).join(",")}
let total=0,W=[],ks=Array(10).fill(0),raws=Array(10).fill(0);
for(let k=0;k<=9;k++){function gen(s,m){if(s.length===k){total++;if(L(s,"123456789")===1){W.push({s,m,k,w:fact[9-k]});ks[k]++;raws[k]+=fact[9-k]}return}for(let x=0;x<10;x++)if(x!==k&&!(m>>x&1))gen(s+x,m|1<<x)}gen("",0)}
let P=W.filter(o=>Y(o.s,"13")===1),union=P.reduce((s,o)=>s|o.m,0),intersection=P.reduce((s,o)=>s&o.m,1023);
if(P.some(o=>Y(o.s,"2313")!==Y(o.s,"23")+1))throw Error("padding");
let Q=P.filter(o=>Y(o.s,"23")===1);if(Q.length!==P.filter(o=>Y(o.s,"2313")===2).length)throw Error("child");
let tests={formula:0,Lpad:0,Rpad:0};const words=["201","210","021","0201","010","0","21","987654321","098765432","987605432","987654320","9080706","8070503","976310"];
for(let o of W)for(let q of words){let core=[...q].filter(x=>x!=="0"&&o.s.includes(x));let base=new Set(core).size;
let eta=0;if(o.s.includes("0"))for(let i=0;i<q.length;i++)if(q[i]==="0"&&core.every(x=>(q.indexOf(x)<i)===(o.s.indexOf(x)<o.s.indexOf("0")))){eta=1;break}
if(L(o.s,q)!==base+eta)throw Error("formula "+q);tests.formula++;
if(q.length<9){let i=q.length>>1,qp=q.slice(0,i)+q[i]+q.slice(i);if(L(o.s,q)!==L(o.s,qp))throw Error("L pad");tests.Lpad++;if(R(o.s,q)!==R(o.s,q+q.at(-1)))throw Error("R pad");tests.Rpad++}
}
let bins={};for(let [q,fn]of [["201",L],["211",Y]]){let b={};for(let o of Q){let l=fn(o.s,q);const x=b[l]??={count:0,mass:0,max:0,guess:null};x.count++;x.mass+=o.w;if(o.w>x.max){x.max=o.w;x.guess=o.s}}bins[q]={b,score5:Object.values(b).reduce((s,x)=>s+Math.max(0,6*x.max-x.mass),0),score6:Object.values(b).reduce((s,x)=>s+Math.max(0,7*x.max-x.mass),0)}}
return {total,Wcount:W.length,Wraw:raws.reduce((s,v)=>s+v,0),ks,raws,Pcount:P.length,Praw:P.reduce((s,o)=>s+o.w,0),union,intersection,Qcount:Q.length,Qraw:Q.reduce((s,o)=>s+o.w,0),tests,bins};})(),null,2));
