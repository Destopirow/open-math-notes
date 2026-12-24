function run(){
const F=[1,1,2,6,24,120,720,5040,40320,362880],ks=[],words=[],start=[],end=[],code=[],mask=[],N=986410,D=5,pc=Array.from({length:1024},(_,i)=>{let m=0;while(i){i&=i-1;m++}return m});
for(let k=0;k<=9;k++){let batch=[],elig=Array.from({length:10},(_,i)=>i).filter(x=>x!==k);for(let m=0;m<512;m++)if(pc[m]===k){let A=elig.filter((_,i)=>m>>i&1);function perm(i){if(i===k){batch.push(A.join(''));return}for(let j=i;j<k;j++){[A[i],A[j]]=[A[j],A[i]];perm(i+1);[A[i],A[j]]=[A[j],A[i]]}}perm(0)}batch.sort();start[k]=words.length;for(let w of batch){words.push(w);ks.push(k);code.push(Number(w));mask.push([...w].reduce((m,x)=>m|(1<<Number(x)),0))}end[k]=words.length}
if(words.length!==N)throw 'size';
let pos=new Int8Array(N*10).fill(-1);for(let i=0;i<N;i++)for(let j=0;j<ks[i];j++)pos[i*10+Number(words[i][j])]=j;
let C=(x)=>x*(x-1)/2;
let L=Array.from({length:D},()=>new Uint32Array(N)),Nodes=Array.from({length:D},()=>new Uint32Array(N)),bal=Array.from({length:D},()=>new Uint8Array(N)),cap=Array.from({length:D},()=>new Uint8Array(N)),cm=Array.from({length:D},()=>new Uint16Array(N)),O=Array.from({length:D},()=>new Uint16Array(N)),A=Array.from({length:D},()=>new Uint16Array(N)),leafbal=new Uint8Array(N),score=new Int8Array(N),nowO=new Uint16Array(N),nowA=new Uint16Array(N),num=0,modes={};
function obs(i,mode,q,cut){let k=ks[i],w=words[i],base=i*10,m=0;
 if(mode==='Y'){let y=0;for(let z of q)if(pos[base+Number(z)]>=0){y++;m|=1<<Number(z)}return[y,(9-k)*Math.min(k,y),m]}
 if(mode==='G'){let a=0,b=0;for(let j=0;j<q.length;j++)if(j<k&&q[j]===w[j]){if(j<cut)a++;else b++;m|=1<<Number(w[j])}let h=a+b;return[a*16+b,C(h)+h*(9-h),m]}
 if(mode==='R'){let a=0,sum=0,arr=[];for(let j=0;j+1<q.length;j++){let u=Number(q[j]),v=Number(q[j+1]),x=pos[base+u],y=pos[base+v];if(x>=0&&y===x+1){a++;sum++;m|=1<<u|1<<v}else if(a){arr.push(a);a=0}}if(a)arr.push(a);arr.sort((a,b)=>a-b);let enc=0;for(let x of arr)enc=10*enc+x;let s=Math.min(k,2*sum);return[sum*100000000+enc,C(s)+s*(9-s),m]}
 // Full 2-D LCS DP states encoded as length + count penalty + numerical mask tie,
 // independent of author's rolling-row implementation.
 let len=q.length,rows=Array.from({length:k+1},()=>new Uint16Array(len+1));
 function better(a,b){let pa=pc[a],pb=pc[b];if(pa!==pb)return pa>pb?a:b;let ca=pc[a&~nowO[i]],cb=pc[b&~nowO[i]];return ca!==cb?(ca<cb?a:b):Math.min(a,b)}
 for(let x=1;x<=k;x++)for(let y=1;y<=len;y++){let z=better(rows[x-1][y],rows[x][y-1]);if(w[x-1]===q[y-1])z=better(z,rows[x-1][y-1]|1<<Number(w[x-1]));rows[x][y]=z}
 m=rows[k][len];let h=pc[m];return[h,h?C(h)+(h-1)*(k-h)+(9-k)*h:0,m]}
 function walk(S,b,paid,depth,h){let mass=S.reduce((s,i)=>s+F[9-ks[i]],0),top=S[0];for(let i of S)if(ks[i]<ks[top])top=i;let stop=(b+1)*F[9-ks[top]]-mass;if((depth>0&&stop>0&&(S.length<=3||stop*2>=mass))||depth===D||b<=1){if(stop>0&&b>0)for(let i of S){score[i]=i===top?b:-1;leafbal[i]=b}return}
 let mode,q,cut;if(depth===0){mode='Y';q='123456789';cut=0}else if(depth===1){let r=h[0];[mode,q,cut]=r<=2?['Y','0112222',0]:r<=5?['L','12345678',0]:['R','98765432',0]}else{let p=(h.at(-1)+depth)%4;mode=['G','L','R','Y'][p];let w=depth===3&&p===0?9:[0,0,7,6,5][depth];q=(words[top]+'0123456789').slice(0,w);cut=Math.max(1,Math.floor(w/2))}
 let fee=(paid>>q.length&1)?2:1,B=Math.max(0,b-fee),id=++num; modes[mode]=(modes[mode]||0)+1;let groups=new Map;
 for(let i of S){let [l,v,m]=obs(i,mode,q,cut);L[depth][i]=l;Nodes[depth][i]=id;bal[depth][i]=B;cap[depth][i]=v;cm[depth][i]=m;nowA[i]|=m;if(mode!=='Y')nowO[i]|=m;O[depth][i]=nowO[i];A[depth][i]=nowA[i];if(!groups.has(l))groups.set(l,[]);groups.get(l).push(i)}
 for(let [l,G] of groups)walk(G,B,paid|1<<q.length,depth+1,h.concat(l))}
 walk(Array.from({length:N},(_,i)=>i),10,0,0,[]);
 let rows=[],total=0,net=0;
 for(let k=0;k<=9;k++){let size=end[k]-start[k],d=C(k)+k*(9-k),unit=0,edges=0,map=new Map;for(let i=start[k];i<end[k];i++)map.set(code[i],i);
 let K=["W","wrong","charge","actual","incident","cut","unsep","union","sumO","sumR"],z=Object.fromEntries(K.map(x=>[x,Array(11).fill(0)])),down=new Uint8Array(size*D);
 for(let i=start[k];i<end[k];i++){unit+=score[i];for(let t=1;t<=10;t++){if(score[i]>=t)z.W[t]++;if(score[i]<0&&leafbal[i]>=t)z.wrong[t]++;let o=0,a=0;for(let r=0;r<D;r++)if(Nodes[r][i]&&bal[r][i]>=t){z.charge[t]+=cap[r][i];o=O[r][i];a=A[r][i]}let m=pc[o],n=pc[a];z.sumO[t]+=m;z.sumR[t]+=n;z.union[t]+=C(m)+m*(k-m)+(9-k)*n}}
 let powers=Array.from({length:k},(_,i)=>10**(k-i-1)),names=Array.from({length:10},(_,i)=>i).filter(x=>x!==k),pair=[];for(let u=0;u<9;u++)for(let v=u+1;v<9;v++)pair.push([names[u],names[v]]);
 for(let i=start[k];i<end[k];i++)for(let [u,v] of pair){let x=pos[i*10+u],y=pos[i*10+v];if(x<0&&y<0)continue;let nc=code[i]+(x>=0?(v-u)*powers[x]:0)+(y>=0?(u-v)*powers[y]:0),j=map.get(nc);if(j===undefined)throw 'bad neighbor';if(j<=i)continue;edges++;let split=-1;
 for(let r=0;r<D;r++){if(Nodes[r][i]!==Nodes[r][j])throw 'missed split';if(!Nodes[r][i])break;if(L[r][i]===L[r][j])continue;split=r;let vtx=L[r][i]>L[r][j]?i:j;if(!(cm[r][vtx]&((1<<u)|(1<<v))))throw 'bad cert';let ii=(vtx-start[k])*D+r;down[ii]++;if(down[ii]>cap[r][vtx])throw 'local cap';if(bal[r][i]!==bal[r][j])throw 'fee';for(let t=1;t<=bal[r][i];t++)z.actual[t]++;break}
 let a=Math.max(score[i],0),b=Math.max(score[j],0);for(let t=1;t<=Math.max(a,b);t++){z.incident[t]++;if((a>=t)!==(b>=t))z.cut[t]++;if(split<0){z.unsep[t]++;if(score[i]>=0&&score[j]>=0)throw 'wrong missing'}else if(bal[split][i]<t)throw 'late'}
 }
 if(edges!==size*d/2)throw 'degree';for(let t=1;t<=10;t++){if(2*z.incident[t]!==d*z.W[t]+z.cut[t]||z.cut[t]*size<9*z.W[t]*(size-z.W[t])||z.unsep[t]>z.wrong[t]||z.incident[t]-z.unsep[t]>z.actual[t]||z.actual[t]>z.charge[t]||z.actual[t]>z.union[t]||2*size*z.union[t]>size*(z.sumO[t]*(2*k-1)+2*(9-k)*z.sumR[t])-z.sumO[t]**2)throw 'check';}
 total+=edges;net+=unit*F[9-k];rows.push({k,size,d,edges,unit,raw:unit*F[9-k],...z})
 }return {N,nodeCount:num,modeCounts:modes,totalEdges:total,net,rows}}

console.log(JSON.stringify(run()));
