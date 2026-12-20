'use strict';
const text=x=>console.log(JSON.stringify(x));
const V=Array.from({length:16},(_,i)=>i), bs=[1,2,4,8], pc=n=>n?n%2+pc(n>>1):0,X=V.map(t=>V.map(x=>1-2*(pc(t&x)%2))), H=(v,t)=>v.reduce((s,n,i)=>s+n*X[t][i],0), map={};
for(let p=-8;p<=4;p+=2){map[p]={};for(let w=0;w<78125;w++){let b=w,C=[3];for(let j=1;j<8;j++){C[j]=2*(b%5-2);b=Math.floor(b/5);}let z6=(p+6)**2+C.slice(1).reduce((s,c)=>s+c*c,0)-64;if(z6%12||Math.abs(z6)>48)continue;let ok=true;for(let u=0;u<8&&ok;u++){let q=H(C,u),k=253-p*p-4*p*q-q*q;ok=k%12===0&&k>=0&&k<=432&&![12,24,384,432].includes(k);if(u){let t=C.reduce((s,n,i)=>s+n*C[i^u],0)+4*p*C[u];ok&&=t%12===0&&Math.abs(t)<=24;}}if(ok){(map[p][z6/6]??=new Set()).add(7-2*C.filter(c=>Math.abs(c)===2).length);}}}
const list=(r,min,a,fn)=>{if(!r){fn(a);return}for(let i=min;i<16;i++)list(r-1,i,[...a,i],fn);};
const glyph=(a,t)=>a.reduce((s,x)=>s+X[t][x],0), T=V.slice(1);
let three=[0,0,0,0];for(let m=0;m<65536;m++)if(pc(m)===4&&!(m&22)){let s=V.filter(x=>m>>x&1);list(2,0,[],r=>{three[0]++;for(let [k,part] of [[1,[7,8,15]],[2,[1,2,3,4,5,6]],[3,[9,10,11,12,13,14]]]){if(!part.every(t=>map[2*glyph([1,2,4],t)+glyph(s,t)]?.[2*glyph([1,2,4],t)+glyph(r,t)]))return;three[k]++;}});}
let seen=new Set(), reps=[], sizes=[];let aut=[];
const basis=(m,a)=>{if(a.length===4){aut.push(m);return;}for(let x=1;x<16;x++)if(!m.includes(x))basis([...m,...m.map(z=>z^x)],[...a,x]);};basis([0],[]);
for(let m=0;m<65536;m++)if(pc(m)===10&&(m&278)===278&&!seen.has(m)){let s=V.filter(x=>m>>x&1),orb=new Set();for(let a of aut){let n=0;for(let x of s)n|=1<<a[x];if((n&278)===278)orb.add(n);}for(let n of orb)seen.add(n);reps.push(m);sizes.push(orb.size);}
let trie={};list(7,0,[],b=>{let q=trie;for(let t of T)q=q[glyph(b,t)]??={};});
let output={three,sizes,maps:aut.length};
for(let d=0;d<=2;d++){let D=d===0?[]:d===1?[1]:[1,2],ban=D.reduce((s,x)=>s|(1<<x),0);let ret=[0,0,0,0,0,0,0];let masks=d===0?reps:Array.from({length:65536},(_,m)=>m).filter(m=>!(m&ban)&&pc(m)===10-2*d);
for(let m of masks){ret[0]++;let M=V.map(x=>(m>>x&1)+2*D.includes(x)),p=V.map(t=>H(M,t));if(T.some(t=>!Object.keys(map[p[t]]??{}).length))continue;
let L=V.map(t=>t?Math.max(0,2*D.includes(t),Math.ceil((M.reduce((s,n,x)=>s+n*M[x^t],0)+12*M[t]-16)/6)):0), left=8-L.reduce((s,x)=>s+x,0);if(left<0)continue;ret[1]++;
let z0=V.map(t=>H(L,t));list(left,0,[],r=>{let z=V.map(t=>z0[t]+glyph(r,t)), opts=T.map(t=>map[p[t]][z[t]]);if(opts.some(x=>!x))return;ret[2]++;ret[3]+=opts.reduce((s,x)=>s*x.size,1);
let wave=[trie];for(let o of opts){wave=wave.flatMap(v=>Array.from(o,n=>v[n]).filter(Boolean));if(!wave.length)return;}ret[4]+=wave.length;ret[5]++;if(!T.some(t=>p[t]===-6&&z[t]===8&&(!d||X[t][1]===1)))ret[6]++;
});}
output[d]=ret;}
text(output);
