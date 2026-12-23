// Append to the pinned clean engine body inside new Function('sky', engine + body).

const q='00012', SCALE=1000000n,K0=21320157510779n;
const [ca,cb]=[3,6],K0sh=21319752185230n;
const hist=new Map, price=Array.from({length:12},(_,j)=>{let s=Math.floor(j/4)+j%4;return s===0?450000:s<=2?100000:0;});
function hs(k,role){
 let key=k+'/'+role;if(hist.has(key))return hist.get(key);
 const x=Math.min(k,2),y=Math.max(0,Math.min(k,5)-2),p=Array.from({length:3},()=>[0,0]),e=Array.from({length:x+1},()=>Array(y+1).fill(0));e[0][0]=1;
 for(let i=0;i<Math.min(k,5);i++){let g=+q[i];if(g!==role)p[g][+(i>=2)]++;}
 for(let [l,r] of p)for(let i=x;i>=0;i--)for(let j=y;j>=0;j--)e[i][j]+=(i?l*e[i-1][j]:0)+(j?r*e[i][j-1]:0);
 let h=Array(12).fill(0);for(let i=0;i<=x;i++)for(let j=0;j<=y;j++)for(let u=i;u<=x;u++)for(let v=j;v<=y;v++)h[i*4+j]+=(-1)**(u+v-i-j)*ch(u,i)*ch(v,j)*e[u][v]*(F[9-u-v]/F[9-k]);
 if(h.reduce((s,x)=>s+x,0)!==N[k])throw 'census';hist.set(key,h);return h;
}
const rest=BigInt(price.reduce((a,b)=>a+b,0))*SCALE+TAX/11n*5765760n;
function total(h,r){return h.reduce((z,A,k)=>z+meet(k,5,price[r],A[r]),0n);}
const widths=[0,1,2].map(d=>E.kraft(1<<4,d));if(widths.join()!=='1,30,750')throw ['arity',widths];
function charge(h,r){let n=h.map(A=>A[r]),m=n.reduce((s,x,k)=>s+x*W[k],0);if(n.slice(0,5).some(Boolean)||price[r]!==0)throw ['sign scope',n];
 const cap=widths.map((A,d)=>{let x=Math.min(A,n[5],d===1?(r===3?7:18):Infinity),v=W[5]*x;A-=x;for(let k=6;k<10;k++){x=Math.min(A,n[k]);v+=W[k]*x;A-=x;}return v;});
 const raw=6*m+cap.reduce((x,y)=>x+y,0),refund=REFUND*B(n[5]*W[5]),old=total(h,r),bound=B(raw)*SCALE+refund;
 return {r,n,m,cap,raw,refund:String(refund),old:String(old),bound:String(bound),save:String(old>bound?old-bound:0n)};
}
let maxOld=-1n,maxNew=-1n,after=null,base=null,high=0,hi=[],freq=0,first=null;
for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)if(new Set([a,b,c]).size===3){
 let word=''+a+a+a+b+c, roles=[a,b,c],h=Array.from({length:10},(_,k)=>{let r=roles.indexOf(k);return hs(k,r<0?3:r);});
 let old=rest;for(let j=0;j<12;j++)old+=total(h,j);
 if(old>maxOld){maxOld=old;base=word;}
 let pieces=[charge(h,ca),charge(h,cb)],value=old-pieces.reduce((s,r)=>s+BigInt(r.save),0n);
 if(old>K0sh)high++,hi.push([word,String(old),String(value)]);
 if(value>maxNew){maxNew=value;after={word,old:String(old),pieces};}
 if(word==='00012')first=pieces;
 freq++;
}
if(freq!==720||maxOld!==K0)throw 'root max';
return ({widths,count:freq,high,hi,base,maxOld:String(maxOld),maxNew:String(maxNew),after,first});