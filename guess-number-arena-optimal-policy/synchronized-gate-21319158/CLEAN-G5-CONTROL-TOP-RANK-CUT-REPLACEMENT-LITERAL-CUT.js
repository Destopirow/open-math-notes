
const digits='0123456789',qs=['00102','00103','00104','00201','00203','00204'];
const h=Object.fromEntries(qs.map(q=>[q,Array.from({length:10},()=>Array(12).fill(0))]));let n=0;
function gen(k,t,left){if(t.length<k){for(let a of left)gen(k,t+a,left.replace(a,''));return;}n++;
for(let q of qs){let a=0,b=0;for(let i=0;i<5;i++)if(q[i]===t[i]){if(i<2)a++;else b++;}h[q][k][4*a+b]++;}}
for(let k=0;k<=9;k++)gen(k,'',digits.replace(k,''));
const hw=h[qs[0]];if(n!==986410||qs.some(q=>JSON.stringify(h[q])!==JSON.stringify(hw)))throw 'literal co-visibility fail';
for(const [r,expect] of [[3,[0,0,0,0,0,30,120,360,720,720]],[6,[0,0,0,0,0,60,240,720,1440,1440]]])if(hw.map(v=>v[r]).join()!=expect.join())throw 'bad cohort';
function runs(bits){return bits.toString(2).split(/0+/).filter(Boolean).map(x=>x.length).sort((a,b)=>a-b).join(',');}
const a=[1];for(let m=1;m<=9;m++)a.push(Math.max(m+1,m===1?2:Math.max(...Array.from({length:m-1},(_,j)=>(j+2)*(m-j))),new Set(Array.from({length:1<<(m-1)},(_,b)=>runs(b))).size));
function rank(p,d){let v=1;for(let m=1;m<=9;m++){let bit=1<<m,c=1+Number(!!(p&bit));if(c<=d)v=Math.max(v,a[m]*rank(p|bit,d-c));}return v;}
const widths=[0,1,2].map(d=>rank(1<<5,d));if(widths.join()!=='1,30,750')throw 'bad ranks';
let ff=[1];for(let i=1;i<=9;i++)ff.push(ff.at(-1)*i);
let c=[3,6].map(j=>{let z=[];for(let k=0;k<=9;k++)for(let x=0;x<hw[k][j];x++)z.push(ff[9-k]);let w=z.reduce((s,x)=>s+x,0),caps=widths.map(k=>z.slice(0,k).reduce((s,x)=>s+x,0));return {j,w,caps,raw:6*w+caps.reduce((s,x)=>s+x,0),refundScaled:240000*hw[5][j]*ff[4]};});
if(JSON.stringify(c)!==JSON.stringify([{j:3,w:3600,caps:[24,720,2400],raw:24744,refundScaled:172800000},{j:6,w:7200,caps:[24,720,3780],raw:47724,refundScaled:345600000}]))throw 'bad cut';
text({qs,n,widths,c});