const bank=Array.from({length:10},()=>[]);
const dom=(a,b)=>a.length>=b.length&&b.every((x,i)=>a[i]<=x);
function put(w,list){list.sort((a,b)=>a-b);const B=bank[w];if(B.some(a=>dom(a,list)))return;bank[w]=B.filter(a=>!dom(list,a));bank[w].push(list);}
for(let w=1;w<=9;w++){
if(w===1)put(w,[0,1]);else for(let t=1;t<w;t++){let z=[];for(let j=0;j<=w-t;j++)for(let i=0;i<=t;i++)z.push(j?t+j:i);put(w,z)}
function partition(n,lo,q){if(n===0){let d=Array(w+1).fill(999);d[0]=0;for(const b of q)for(let x=w-b;x>=0;x--)d[x+b]=Math.min(d[x+b],d[x]+1);put(w,d.filter(x=>x<999));return;}for(let v=lo;v<=n;v++)partition(n-v,v,[...q,v]);}partition(w,1,[]);
function rg(q,m){if(q.length<w){for(let a=0;a<=m+1;a++)rg([...q,a],Math.max(m,a));return;}
let arcs=[],slots=[];for(let i=1;i<w;i++){const a=q[i-1],b=q[i];if(a===b){slots.push(-1);continue;}let k=arcs.findIndex(([x,y])=>x===a&&y===b);if(k<0){k=arcs.length;arcs.push([a,b]);}slots.push(k);}
let replies=new Map();for(let mask=0;mask<2**arcs.length;mask++){
let out=Array(m+1).fill(-1),ind=Array(m+1).fill(-1),valid=true;
for(let i=0;i<arcs.length;i++)if(mask>>i&1){const [a,b]=arcs[i];if(out[a]>=0||ind[b]>=0){valid=false;break;}out[a]=b;ind[b]=a;}
if(!valid)continue;
let touched=0;for(let v=0;v<=m;v++){if(out[v]>=0||ind[v]>=0)touched++;let x=v;for(let k=0;k<=m&&x>=0;k++){x=out[x];if(x===v){valid=false;break;}}if(!valid)break;}if(!valid)continue;
let len=0,r=[];for(const i of [...slots,-1]){if(i>=0&&(mask>>i&1))len++;else if(len){r.push(len);len=0;}}r.sort((a,b)=>a-b);let key=r.join(',');replies.set(key,Math.min(touched,replies.get(key)??999));}
put(w,[...replies.values()]);
}rg([0],0);
}
const weights=[362880,40320,5040,720,120,24,6,2,1,1], settings=[[3,[0,315840,34440,4200,0,0,0,0,0,0]],[4,[0,303330,34200,4212,676,0,0,0,0,0]],[5,[0,271285,34385,4217,697,121,0,0,0,0]]];
function calc(s,lambda,pen){const D=Array.from({length:11},()=>new Float64Array(5120));for(let b=1;b<=10;b++)for(let m=0;m<512;m++)for(let j=0;j<=9;j++){
let q=0;for(let k=j;k<=9;k++)q=Math.max(q,(b-(k>s?pen:0))*weights[k]-lambda[k]);
for(let w=1;w<=9;w++){let bit=1<<(w-1),c=1+(m&bit?1:0);if(c>=b)continue;let nxt=D[b-c],idx=(m|bit)*10;for(const pal of bank[w]){let v=0;for(const x of pal)v+=nxt[idx+Math.max(x,j)];q=Math.max(q,v);}}
D[b][m*10+j]=q;
}return D[10][0]+lambda.reduce((a,v,i)=>a+v*362880/weights[i],0);}
const report={counts:bank.slice(1).map(x=>x.length),results:settings.map(([s,l])=>[s,calc(s,l,11),calc(s,l,8)])};if(typeof text==='function')text(report);else console.log(JSON.stringify(report));

const widths=Array.from({length:10},(_,k)=>bank.map(p=>p.reduce((m,t)=>Math.max(m,t.filter(x=>x<=k).length),0)));
let fact=[1];for(let i=1;i<10;i++)fact.push(fact[i-1]*i);
const Ns=widths.map((a,k)=>{let L=Array.from({length:10},()=>new Uint32Array(512).fill(1));for(let b=1;b<=9;b++)for(let m=0;m<512;m++)for(let w=1;w<=9;w++){let bit=1<<(w-1),c=1+((m&bit)>0);if(b>=c)L[b][m]=Math.min(fact[k],Math.max(L[b][m],a[w]*L[b-c][m|bit]));}return L});
let deadline=[];for(let h=1;h<=7;h++){let all=0,K4=0,K5=0, byk=[];for(let k=0;k<=9;k++){let val=0;for(let m=0;m<512;m++){let p=m.toString(2).replace(/0/g,'').length,b=10-2*h+p;if(p>h||p===0||b<=0)continue;let v=0;for(let d=0;d<b;d++)v+=Ns[k][d][m];val=Math.max(val,v);}
byk.push(val);const mult=362880/fact[k];all+=Math.max(0,10-fact[k],val)*mult;if(k>=4)K4+=val*mult;if(k>=5)K5+=val*mult;}deadline.push({h,all,K4,K5,byk});}
if(typeof text==='function')text(deadline);else console.log(JSON.stringify(deadline));
