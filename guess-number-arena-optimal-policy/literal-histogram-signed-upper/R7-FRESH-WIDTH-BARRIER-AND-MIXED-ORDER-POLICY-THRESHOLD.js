"use strict";
const C=(()=>{
function data(r){
 const S=[];
 for(let m=0;m<1024;m++){let n=0;for(let x=m;x;x&=x-1)n++;if((n===r||n===r+1)&&!(m>>n&1)&&n-(m>>1&1)===r)S.push({m,n});}
 return S;
}
const S=data(7),D=[0,2,3,4,5,6,9],P=Array(10).fill(0),table=Array.from({length:10},()=>[]);
function add(w){let sig=S.map(({m})=>P.reduce((s,z,i)=>s+z*(m>>i&1),0));let word=P.map((z,i)=>String(i).repeat(z)).join("");
table[w].push([word,sig]);}
function gen(j,d,w){if(j===9){P[j]=d;add(w);return;}for(let a=0;a<=d;a++){P[j]=a;gen(j+1,d-a,w);}}
for(let w=1;w<=9;w++)gen(0,w,w);
const first=[];
function canonical(word){let m=Array(10).fill(0);for(let x of word)m[x]++;return D.every((x,j)=>j===0||m[D[j-1]]>=m[x]);}
for(let w=1;w<=9;w++)for(let [z,v] of table[w])if(canonical(z)){
 let h={};for(let i=0;i<S.length;i++)(h[v[i]]??=[]).push(i);first.push({w,z,h});
}
const memo=new Map;
function queries(I){let k=I.join('/');if(memo.has(k))return memo.get(k);
 let w=Array(10).fill(null);if(I.length>10){memo.set(k,w);return w;}
 for(let j=Math.max(1,I.length-1);j<=9;j++){
  for(let [word,v] of table[j])if(new Set(I.map(i=>v[i])).size===I.length){w[j]=word;break;}}
 memo.set(k,w);return w;
}
const rec=[];
for(let f of first){let h={};for(let [r,I] of Object.entries(f.h)){
 h[r]={n7:I.filter(i=>S[i].n===7).length,n8:I.filter(i=>S[i].n===8).length,q:I.length===1?null:queries(I)};
 }rec.push({...f,choices:h});
}
const viable=rec.filter(f=>f.w<=8&&Object.values(f.choices).every(c=>!c.q||c.q.some((q,i)=>q&&i!==f.w&&i<=8)));
return {S,rec,viable,distinct:memo.size};
})();
const r=(()=>{
function pop(m){let z=0;for(;m;m&=m-1)z++;return z;}
function legalL(S,I,a){for(let m=1;m<1024;m++)if(pop(m)<=a&&new Set(I.map(i=>pop(S[i].m&m))).size===I.length)return true;return false;}
function gate(max,firstMax,g){let out={};for(let f of C.rec){if(f.w>firstMax)continue;out[f.w]??=[0,0];out[f.w][0]++;
 if(Object.entries(f.choices).some(([r,c])=>c.q&&!c.q.some((q,i)=>q&&i!==f.w&&i<=max)&&!(g&&f.h[r].length<=2)&&!legalL(C.S,f.h[r],max)))out[f.w][1]++;}
 return out;}
const g1=gate(8,5,true),g2=gate(6,6,false);
const code={"3":"2334449","4":"1677799","5":"2334449","6":"699"};
const ys=(m,w)=>[...w].filter(x=>m>>x&1).length;
const H={};for(let {m,n} of C.S){let a=ys(m,"023488"),b=ys(m,code[a]);H[a]??=[];if(H[a].some(([z])=>z===b))throw Error('constructive collision');H[a].push([b,n,m]);}
return {g1,g2,H};})();
const s=(()=>{
function goIndependent(){
 const supports=[];
 const common="0234569";
 for(let k of [7,8]){
  let U=common+(k===7?'8':'7');
  for(let d of U){let S=[...U].filter(x=>x!==d).join('')+(k===8?'1':'');supports.push([...S].reduce((z,x)=>z|1<<x,0));}
 }
 const C=Array.from({length:9},()=>[]),first=[],weights=Array(10).fill(0);
 function emit(w){
  const v=supports.map(m=>{let z=0;for(let i=0;i<10;i++)if(m>>i&1)z+=weights[i];return z;});
  C[w].push(v);
  if(w<=6&&[...common].every((x,j)=>j===0||weights[common[j-1]]>=weights[x])){
   let M=Array(w+1).fill(0);for(let i=0;i<16;i++)M[v[i]]|=1<<i;first.push([w,M.filter(Boolean)]);
  }
 }
 function tuples(w,l,low){if(!l){emit(w);return;}for(let d=low;d<10;d++){weights[d]++;tuples(w,l-1,d);weights[d]--;}}
 for(let w=1;w<=8;w++)tuples(w,w,0);
 const lens=new Map,L=new Map;
 function goodWidths(H){
  if(lens.has(H))return lens.get(H);
  const I=Array.from({length:16},(_,i)=>i).filter(i=>H>>i&1),ls=I.length;
  let m=0;for(let w=ls-1;w<=8;w++){if(w<1)continue;
   if(C[w].some(v=>{let used=0;for(let i of I){if(used>>v[i]&1)return false;used|=1<<v[i];}return true;}))m|=1<<w;}
  lens.set(H,m);return m;
 }
 function lmax(H,limit){
  const key=H+':'+limit;if(L.has(key))return L.get(key);
  let yes=false;function pc(z){let n=0;for(;z;z&=z-1)n++;return n;}
  for(let m=1;m<1024;m++)if(pc(m)<=limit){let used=0,i=0;for(;i<16;i++)if(H>>i&1){let l=pc(m&supports[i]);if(used>>l&1)break;used|=1<<l;}if(i===16){yes=true;break;}}
  L.set(key,yes);return yes;
 }
 const g1={},g2={};
 for(let [w,M] of first){
  const test=(max,allowG)=>M.some(H=>{
   if(!(H&(H-1)))return false;
   if(goodWidths(H)&(((1<<(max+1))-1)^(1<<w)))return false;
   if(allowG&&!(H&(H-1)&((H&(H-1))-1)))return false;
   if(lmax(H,max))return false;
   return true;});
  if(w<=5){g1[w]??=[0,0];g1[w][0]++;if(test(8,true))g1[w][1]++;}
  g2[w]??=[0,0];g2[w][0]++;if(test(6,false))g2[w][1]++;
 }
 return {g1,g2};
}
return goIndependent();})();
if(JSON.stringify(r.g1)!==JSON.stringify(s.g1)||JSON.stringify(r.g2)!==JSON.stringify(s.g2)||Object.values(r.g1).some(([x,y])=>x!==y)||Object.values(r.g2).some(([x,y])=>x!==y)||C.viable.length!==48)throw Error('gates');
console.log(JSON.stringify({gates:r,bothYFreshProfiles:C.viable.length}));