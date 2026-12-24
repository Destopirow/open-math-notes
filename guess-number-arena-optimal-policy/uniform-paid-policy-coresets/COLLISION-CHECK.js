// Native abstract game only. Verify true descriptor reconstruction with independent weighted-potential union-find.
// No contestant/evaluator sources.
const n=9,d=6;
function Q(mode,w,cut=0){return {mode,w,cut}}
function F(){return {mode:'F'}}
function S(w){return {mode:'S',w}}
function rotate(w,j){j%=w.length;return w.slice(j)+w.slice(0,j)}
function policy(h){
 if(h.length===0)return Q('L','012345678');
 let l=Number(h[0].label);
 if(h.length===1){if(l===0)return S('');return Q('G',rotate('00123456',l),l%5+1)}
 let g=h[1].label.split(',').map(Number),t=g[0]+g[1];
 if(h.length===2)return Q('R',t===0?rotate('0120120',l):rotate('0123456',l+t));
 let r=h[2].label===''?0:h[2].label.split(',').reduce((a,b)=>a+Number(b),0);
 if(h.length===3)return Q('Y',rotate('113456',l+r));
 let y=Number(h[3].label);
 if(h.length===4){if(y===0&&t===0&&r===0&&l===1)return S('1');return Q('L',rotate('01234',l+r+y))}
 let j=Number(h[4].label);
 if(h.length===5)return Q('R',rotate(j%2?'010234567':'012345678',l+y+j));
 return (h[5].label!==''&&t>0)?S('012'):F()
}
function fac(k){let a=1;for(let i=2;i<=k;i++)a*=i;return a}
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let j=1;j<=b.length;j++)e[j]=x===b[j-1]?d[j-1]+1:Math.max(d[j],e[j-1]);d=e}return d[b.length]}
function aggregate(a,bs){if(a.mode==='G'){let c=0,d=0;for(let i=0;i<bs.length;i++)if(bs[i]){if(i<a.cut)c++;else d++}return c+','+d}
 let l=0,z=[];for(let b of [...bs,false])if(b)l++;else if(l){z.push(l);l=0}return z.sort((a,b)=>a-b).join(',')}
function dsu(){let p=Array.from({length:11},(_,i)=>i),w=Array(11).fill(0);
 function f(a){if(p[a]===a)return [a,0];let [z,t]=f(p[a]);w[a]+=t;p[a]=z;return[z,w[a]]}
 function diff(a,b){let[x,u]=f(a),[y,v]=f(b);return x===y?v-u:null}
 function add(a,b,h){let[x,u]=f(a),[y,v]=f(b);if(x===y){if(v-u!==h)throw Error('inconsistent');return false}p[y]=x;w[y]=h+u-v;return true}return {diff,add}}
function simulate(k,w,descriptor=null,cut=10){
 let U=dsu(),h=[],side=[],piv=0n,rank=0,b=10,mask=0,trace=[],Si=0;
 let pos=Array(10).fill(-1);if(w!==null)for(let i=0;i<w.length;i++)pos[Number(w[i])]=i;
 function finish(bad,score,a=null){return {bad,score,rank,side,piv:piv.toString(),trace:trace.join('|'),terminal:a?.mode==='S'?a.w:'F'}}
 while(1){if(!b)return finish(false,0);let a=policy(h);if(a.mode==='S'||a.mode==='F'){return finish(false,a.mode==='F'||w===null?0 : a.w===w?b:-1,a)}
  let fee=mask>>a.w.length&1?2:1;mask|=1<<a.w.length;b=Math.max(0,b-fee);trace.push(a.mode+a.w+':'+a.cut+'@'+b);
  let lab;
  if(a.mode==='Y'||a.mode==='L'){if(w!==null)lab=a.mode==='Y'?String([...a.w].reduce((s,x)=>s+(pos[Number(x)]>=0),0)):String(lcs(w,a.w));else lab=descriptor.side[Si];side.push(lab);Si++}
  else{let bits=[];for(let i=0;i<a.w.length-(a.mode==='R'?1:0);i++){
    let A=a.mode==='G'?10:Number(a.w[i]),B=a.mode==='G'?Number(a.w[i]):Number(a.w[i+1]),val=a.mode==='G'?i:1;
    let z= false,invalid=A===k||B===k||A===B||a.mode==='G'&&i>=k;
    if(!invalid){let delta=U.diff(A,B),key=1n<<BigInt(h.length*n+i);
       if(delta!==null)z=delta===val;
       else {z=w!==null?(a.mode==='G'?pos[B]===i:pos[A]>=0&&pos[B]===pos[A]+1):Boolean(BigInt(descriptor.piv)&key);
          if(z){U.add(A,B,val);rank++;piv|=key;if(rank>=cut){trace.push('cut:'+i);return finish(true,0)}}}
    }
    if(w!==null){let actual=a.mode==='G'?pos[B]===i:pos[A]>=0&&pos[B]===pos[A]+1;if(z!==actual)throw Error('forced incorrect')}
    bits.push(z);
  }lab=aggregate(a,bits)}
  trace.push(lab);h.push({a,label:lab})
 }
}
let full=0,ct=0,rankHist=Array(10).fill(0),massHist=Array(10).fill(0),rows=[];
let cuts=[3,5,10],stats=cuts.map(r=>({r,bad:0,badRaw:0,truncated:0,descriptors:new Map,replays:0}));
for(let k=0;k<=n;k++){let per={k,words:0,full:0};function go(w,used){if(w.length===k){ct++;per.words++;let raw=fac(n-k),a=simulate(k,w);rankHist[a.rank]++;massHist[a.rank]+=raw;full+=a.score*raw;per.full+=a.score*raw;
  for(let j=0;j<cuts.length;j++){let s=stats[j],r=cuts[j],z=a.rank<r?a:simulate(k,w,null,r);s.bad+=z.bad;s.badRaw+=z.bad*raw;s.truncated+=z.score*raw;
    let desc=k+';'+z.piv+';'+z.side.join(',')+';'+(z.bad?'B':'N');
    let sig=z.trace+';'+z.terminal+';'+z.rank+';'+z.bad;if(!s.descriptors.has(desc)){s.descriptors.set(desc,sig);let re=simulate(k,null,z,r);s.replays++;if(re.trace!==z.trace||re.terminal!==z.terminal||re.bad!==z.bad||re.rank!==z.rank)throw Error('descriptor mismatch')}else if(s.descriptors.get(desc)!==sig)throw Error('descriptor collision')
  }return}for(let x=0;x<=n;x++)if(x!==k&&!(used>>x&1))go(w+x,used|1<<x)}
 go('',0);rows.push(per)}
let out={ct,full,rankHist,massHist,rows,stats:stats.map(z=>({...z,descriptors:z.descriptors.size}))};
for(let z of out.stats)if(Math.abs(full-z.truncated)>10*z.badRaw)throw Error('bad bound');
console.log(JSON.stringify(out,null,2))