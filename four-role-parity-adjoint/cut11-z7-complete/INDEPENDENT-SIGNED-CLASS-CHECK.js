function classify(author){
 const par=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
 let all=[];
 for(let block of author){let {n,d}=block,N=1<<d,raw=0,valid=0,valids=[],counts=new Uint8Array(N);
 // enumerate stars-bars nondecreasing column sequences, not composition coordinates
 function visit(last,j){if(j===n){raw++;for(let a=1;a<N;a++){let w=0;for(let b=0;b<N;b++)if(par(a&b))w+=counts[b];if(w<4||w%2)return}valid++;valids.push(Array.from(counts));return}for(let x=last;x<N;x++){counts[x]++;visit(x,j+1);counts[x]--}}
 visit(0,0);
 let maps=[];if(!d)maps.push([0]);else{
 // generate all ordered independent dual rows, mapping by dot products instead of ordered image bases
 function rows(R,S){if(R.length===d){maps.push(Array.from({length:N},(_,x)=>R.reduce((s,v,j)=>s|(par(x&v)<<j),0)));return}
 for(let a=1;a<N;a++)if(!(S&(1<<a))){let Q=S;for(let x=0;x<N;x++)if(S>>x&1)Q|=1<<(x^a);rows(R.concat(a),Q)}}rows([],1)}
 const key=c=>c.join(',');function mapped(c,g){let t=Array(N).fill(0);for(let i=0;i<N;i++)t[g[i]]=c[i];return t}
 let reps=[],seen=new Set;for(let c of valids){if(seen.has(key(c)))continue;let min=null;for(let g of maps){let h=key(mapped(c,g));seen.add(h);if(min===null||h<min)min=h}let canon=min.split(',').map(Number),stab=maps.filter(g=>key(mapped(canon,g))===min),sig=new Set;for(let t=0;t<N;t++){let z=Math.min(...stab.map(g=>g[t]));sig.add(z)}for(let t of sig)reps.push(min+'|'+t)}
 let actual=[];for(let u of block.classes){
 // Independently verify literal generator columns produce entire relation space of augmented physical points.
 let cols=[];for(let a=0;a<N;a++)for(let j=0;j<u.c[a];j++)cols.push(a);
 let linear=new Set;for(let a=0;a<N;a++){let m=0;for(let j=0;j<n;j++)if(par(a&cols[j]))m|=1<<j;linear.add(m)}
 let kernel=new Set;for(let m=0;m<1<<n;m++){let z=0,p=0;for(let j=0;j<n;j++)if(m>>j&1){z^=u.points[j];p^=1}if(z===0&&p===0)kernel.add(m)}
 if(kernel.size!==N||[...kernel].some(x=>!linear.has(x))||new Set(u.points).size!==n||u.r!==n-d-1)throw 'point relation mismatch';
 let sy=0;for(let j=0;j<n;j++)if(u.sign[j]===-1)sy^=cols[j];if(sy!==u.t)throw 'syndrome';
 let min=null;for(let g of maps){let k=key(mapped(u.c,g))+'|'+g[u.t].toString().padStart(2,'0');if(min===null||k<min)min=k}
 let [str,t]=min.split('|');actual.push(str+'|'+Number(t))}
 let A=new Set(actual),R=new Set(reps);if(A.size!==actual.length||A.size!==R.size||[...R].some(x=>!A.has(x)))throw 'orbit mismatch';
 all.push({n,d,raw,valid,gl:maps.length,signed:reps.length,exactMatch:true,actualRelationCheck:block.classes.length})
 }return all}

const fs=require('fs'),read=n=>JSON.parse(fs.readFileSync(__dirname+'/'+n,'utf8'));
console.log(JSON.stringify(classify(read('ALPHA7-9-ALL-SIGNED-CLASSES.json'))));