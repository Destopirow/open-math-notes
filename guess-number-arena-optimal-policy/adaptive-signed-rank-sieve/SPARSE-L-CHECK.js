// Author pure mathematics: adaptive signed pin/arc expansion, exact terminal sums.
const n=9,B=10;
const Q=(mode,w,cut=0)=>({mode,w,cut}), S=w=>({mode:'S',w}), F=()=>({mode:'F'});
function policy(h){let r=h[0]?.label;if(!h.length)return Q('Y','123456789');if(r==='0')return S('');if(r==='1'){
 if(h.length===1)return Q('G','010',1);
 let g=h[1].label;if(g==='1,1')return S('01');
 if(h.length===2)return Q('Y','11223');
 let y=h[2].label;if(y!=='2'&&y!=='1')return F();
 if(h.length===3)return Q('R',y==='2'?'102':'030');
 let a=h[3].label!=='';
 if(y==='2')return S(a?(g.startsWith('1,')?'02':'10'):'1');
 return S(a?(g.startsWith('1,')?'03':'30'):'3');
 }if(r==='2'){
 if(h.length===1)return Q('G','1122',2);
 if(h[1].label!=='1,1')return F();
 if(h.length===2)return Q('L','012');
 return S(h[2].label==='2'?'102':'012');
 }return F()}
function pop(x){let a=0;while(x){x&=x-1;a++}return a}
function fac(k){let a=1;for(let i=2;i<=k;i++)a*=i;return a}
function yval(mask,w){let a=0;for(let d of w)a+=mask>>Number(d)&1;return a}
function label(a,bits){if(a.mode==='G'){let p=0,q=0;for(let i=0;i<bits.length;i++)if(bits[i]){if(i<a.cut)p++;else q++}return p+','+q}let runs=[],l=0;for(let z of [...bits,0]){if(z)l++;else if(l){runs.push(l);l=0}}return runs.sort((x,y)=>x-y).join(',')}
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let next=[0];for(let j=1;j<=b.length;j++)next[j]=x===b[j-1]?d[j-1]+1:Math.max(d[j],next[j-1]);d=next}return d[b.length]}
function truth(a,w,m){if(a.mode==='Y')return String(yval(m,a.w));if(a.mode==='L')return String(lcs(w,a.w));let bits=[];for(let i=0;i<a.w.length-(a.mode==='R'?1:0);i++)bits.push(a.mode==='G'?w[i]===a.w[i]:w.includes(a.w.slice(i,i+2)));return label(a,bits)}
function fee(m,a){let b=1<<a.w.length;return {m:m|b,c:m&b?2:1}}
let direct=Array(10).fill(0),worlds=0,correct=0,wrong=0,zero=0;
function play(w,m){let h=[],mask=0,b=10;while(1){let a=policy(h);if(a.mode==='F'||!b){zero++;return 0}
 if(a.mode==='S'){if(a.w===w){correct++;return b}else{wrong++;return -1}}
 let f=fee(mask,a);mask=f.m;b=Math.max(0,b-f.c);h.push({a,label:truth(a,w,m)})}}
for(let k=0;k<=n;k++){function go(w,m){if(w.length===k){worlds++;direct[k]+=play(w,m)*fac(n-k);return}for(let d=0;d<=n;d++)if(d!==k&&!(m>>d&1))go(w+d,m|1<<d)}go('',0)}
// C entries [mode, a, b], G a=d,b=row; R a->b. Components of selected positive equations.
function info(C,k){let succ=Array(10).fill(-1),pred=Array(10).fill(-1),pins=Array(10).fill(-1),present=new Set;
for(let [t,a,b]of C){if(t==='G'){if(a===k||b>=k||pins[a]>=0&&pins[a]!==b)return null;pins[a]=b;present.add(a)}
else{if(a===k||b===k||a===b||succ[a]>=0&&succ[a]!==b||pred[b]>=0&&pred[b]!==a)return null;succ[a]=b;pred[b]=a;present.add(a);present.add(b)}}
let blocks=[],loc=Array(10),visited=new Set,occ=0;
for(let a of present)if(pred[a]<0){let ar=[],d=a,at=-1;while(d>=0){if(visited.has(d))return null;visited.add(d);loc[d]=[blocks.length,ar.length];if(pins[d]>=0){let s=pins[d]-ar.length;if(s<0||at>=0&&at!==s)return null;at=s}ar.push(d);d=succ[d]}if(at>=0){if(at+ar.length>k)return null;let m=((1<<ar.length)-1)<<at;if(m&occ)return null;occ|=m}blocks.push({ar,at})}
if(visited.size!==present.size||present.size>k)return null;
let rank=present.size-blocks.filter(b=>b.at<0).length;
let pm=[...present].reduce((a,d)=>a|1<<d,0);
return {blocks,loc,occ,pm,rank}}
function implied(I,e,k){let [t,a,b]=e;if(a===k||t==='G'&&b>=k||t==='R'&&(a===b||b===k))return false;
let p=I.loc[a];if(t==='G'){if(!p)return null;let A=I.blocks[p[0]];return A.at>=0?A.at+p[1]===b:null}
let q=I.loc[b];if(!p||!q)return null;let A=I.blocks[p[0]],D=I.blocks[q[0]];if(p[0]===q[0])return q[1]===p[1]+1;if(A.at>=0&&D.at>=0)return D.at+q[1]===A.at+p[1]+1;return null}
function placements(I,k){let bs=I.blocks.filter(b=>b.at<0);function go(j,m){if(j===bs.length)return 1;let l=bs[j].ar.length,s=0;for(let p=0;p+l<=k;p++){let a=((1<<l)-1)<<p;if(!(m&a))s+=go(j+1,m|a)}return s}return go(0,I.occ)}
let memo=new Map;
function baseMass(I,Y,k,absent=0){let K=k+';'+absent+';'+I.blocks.map(b=>b.ar.join('')+'@'+b.at).sort().join('|')+';'+Y.map(z=>z.a.w+'='+z.label).join('|');if(memo.has(K))return memo.get(K);
let X=0;for(let m=0;m<1024;m++)if(!(m&absent)&&!(m>>k&1)&&pop(m)===k&&(m&I.pm)===I.pm&&Y.every(z=>String(yval(m,z.a.w))===z.label))X++;
let a=X*placements(I,k)*fac(k-pop(I.pm))*fac(n-k);memo.set(K,a);return a}
function mass(I,Y,k,L=[]){if(!L.length)return baseMass(I,Y,k);
let names=[...new Set(L.flatMap(z=>[...z.a.w].map(Number)))],C=[];
for(let b of I.blocks){for(let i=1;i<b.ar.length;i++)C.push(['R',b.ar[i-1],b.ar[i]]);if(b.at>=0)C.push(['G',b.ar[0],b.at])}
function go(i,abs,occ,P,A){if(i===names.length){let J=info([...C,...P],k);if(!J||(J.pm&abs))return 0;let w=A.sort((a,b)=>a[1]-b[1]).map(z=>z[0]).join('');if(!L.every(z=>String(lcs(w,z.a.w))===z.label))return 0;return baseMass(J,Y,k,abs)}
let d=names[i],s=0;if(!(I.pm>>d&1))s+=go(i+1,abs|1<<d,occ,P,[...A]);if(d!==k)for(let p=0;p<k;p++)if(!(occ>>p&1)){let Q=[...P,['G',d,p]];if(info([...C,...Q],k))s+=go(i+1,abs,occ|1<<p,Q,[...A,[d,p]])}return s}return go(0,0,0,[],[])}
function fits(w,I,Y,k,L=[]){if(!L.every(z=>String(lcs(w,z.a.w))===z.label))return false;if(w.length!==k||w.includes(String(k))||new Set(w).size!==k)return false;let m=[...w].reduce((a,x)=>a|1<<Number(x),0);if(!Y.every(z=>String(yval(m,z.a.w))===z.label))return false;for(let b of I.blocks){let s=b.ar.join('');if(b.at>=0?w.slice(b.at,b.at+s.length)!==s:!w.includes(s))return false}return true}
function evaluate(cut){let result=[],counts=[];for(let k=0;k<=n;k++){let ct={terms:0,cut:0,positive:0,lo:0,hi:0};
function boundary(h,b,I,sgn){ct.cut++;let M=mass(I,h.filter(z=>z.a.mode==='Y'),k,h.filter(z=>z.a.mode==='L'));ct.lo-=M*(sgn===1?1:b);ct.hi+=M*(sgn===1?b:1);return 0}
function node(h,mask,b,C,I,sgn=1){if(I.rank>=cut)return boundary(h,b,I,sgn)
if(!b)return 0;let a=policy(h);
if(a.mode==='F')return 0;
if(a.mode==='S'){ct.terms++;let Y=h.filter(z=>z.a.mode==='Y'),L=h.filter(z=>z.a.mode==='L');return (b+1)*(fits(a.w,I,Y,k,L)?fac(n-k):0)-mass(I,Y,k,L)}
let f=fee(mask,a),bb=Math.max(0,b-f.c);if(!bb)return 0;
let cont=lab=>node([...h,{a,label:lab}],f.m,bb,C,I,sgn);
if(a.mode==='Y'||a.mode==='L'){let s=0;for(let j=0;j<= (a.mode==='L'?new Set(a.w).size:a.w.length);j++)s+=cont(String(j));return s}
function bits(i,ar,C1,I1,sgn1){if(I1.rank>=cut)return boundary(h,bb,I1,sgn1)
if(i>=a.w.length-(a.mode==='R'?1:0))return node([...h,{a,label:label(a,ar)}],f.m,bb,C1,I1,sgn1);
let e=a.mode==='G'?['G',Number(a.w[i]),i]:['R',Number(a.w[i]),Number(a.w[i+1])];let z=implied(I1,e,k);
if(z!==null)return bits(i+1,[...ar,z],C1,I1,sgn1);
let s=bits(i+1,[...ar,false],C1,I1,sgn1),C2=[...C1,e],I2=info(C2,k);
if(I2){if(I2.rank!==I1.rank+1)throw Error('rank');ct.positive++;s+=bits(i+1,[...ar,true],C2,I2,sgn1)-bits(i+1,[...ar,false],C2,I2,-sgn1)}return s}
return bits(0,[],C,I,sgn)}
result.push(node([],0,10,[],info([],k)));counts.push(ct)}
return {cut,result,total:result.reduce((a,b)=>a+b,0),counts:counts.reduce((s,t)=>({terms:s.terms+t.terms,cut:s.cut+t.cut,positive:s.positive+t.positive,lo:s.lo+t.lo,hi:s.hi+t.hi}),{terms:0,cut:0,positive:0,lo:0,hi:0})}}
let expansion=[1,2,3,4,5,6,10].map(evaluate);
if(expansion.at(-1).result.some((x,i)=>x!==direct[i]))throw Error('direct mismatch');
for(let e of expansion)if(e.total+e.counts.lo>direct.reduce((a,b)=>a+b,0)||e.total+e.counts.hi<direct.reduce((a,b)=>a+b,0))throw Error('interval');
let out={worlds,correct,wrong,zero,direct,total:direct.reduce((a,b)=>a+b,0),expansion};
console.log(JSON.stringify(out,null,2))