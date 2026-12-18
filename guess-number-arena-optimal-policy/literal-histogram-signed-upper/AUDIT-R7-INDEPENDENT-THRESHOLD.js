const common=[0,2,3,4,5,6,9], digits=[0,1,2,3,4,5,6,7,8,9];
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const mask=a=>a.reduce((m,x)=>m|1<<x,0);
const p7=mask([...common,8]),p8=mask([...common,7]), all=[];
for(let p of [p7,p8])for(let x of digits)if(p>>x&1)all.push([p===p7?7:8,(p^(1<<x))|(p===p8?2:0),x]);
const first=Array.from({length:9},()=>[]), seen=new Map;
const second=Array.from({length:9},()=>new Map);
function profile(v,w){
 const commonSum=common.reduce((s,j)=>s+v[j],0);
 const b7=commonSum+v[8],b8=commonSum+v[7]+v[1];
 let blocks=Array(w+1).fill(0);
 for(let i=0;i<16;i++){let [k,,x]=all[i];blocks[(k===7?b7:b8)-v[x]]|=1<<i;}
 blocks=blocks.filter(Boolean).sort((a,b)=>a-b);
 if(w<=6&&common.every((x,i)=>i===0||v[common[i-1]]<=v[x])) first[w].push(blocks);
 if(blocks.length>1)second[w].set(blocks.join(','),blocks);
}
for(let w=1;w<=8;w++){
 const v=Array(10).fill(0);
 function visit(j,r){if(j===9){v[j]=r;profile(v,w);return;}for(let x=0;x<=r;x++){v[j]=x;visit(j+1,r-x);}}
 visit(0,w);
}
function get(H){
 if(seen.has(H))return seen.get(H);
 let k=pop(H),out=[0,99];
 for(let w=k-1;w<=8;w++){if(w<1)continue;for(let B of second[w].values()){
  if(B.length<k)continue;
  if(B.every(b=>((b&H)&((b&H)-1))===0)){out[0]|=1<<w;break;}
 }}
 const I=all.filter((_,i)=>H>>i&1);
 for(let q=1;q<1024;q++)if(pop(q)<out[1]&&new Set(I.map(([,p])=>pop(q&p))).size===k)out[1]=pop(q);
 seen.set(H,out);return out;
}
function gate(a,j,g) {
 let r={};
 for(let w=1;w<=j;w++){
 let n=0;
 for(let f of first[w])if(f.some(H=>{let k=pop(H);if(k<=1||(g&&k<=2))return false;
 let [Y,LM]=get(H);return !((Y&~(1<<w))&((1<<(a+1))-1))&&LM>a;}))n++;
 r[w]=[first[w].length,n];
 }return r;
}
const y=(q,p)=>[...q].reduce((s,c)=>s+(p>>c&1),0);
const code={3:"2334449",4:"1677799",5:"2334449",6:"699"};
const witness=all.map(([k,S,x])=>{let a=y("023488",S);return [k,x,a,y(code[a],S)];});
if(new Set(witness.map(([, ,a,b])=>a+":"+b)).size!==16)throw Error("bad witness");
return {a:gate(8,5,true),b:gate(6,6,false),witness};