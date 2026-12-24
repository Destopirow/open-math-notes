function replay(tree,leaves){
 let dict=new Map(leaves.map(x=>[x.m,{...x,count:0}])),all=0,perLen=Array(10).fill(0),nr=0;
 function visit(w,k,m){all++;let b=10,p=0,node=tree;while(node.mode==='Y'){let label=0;for(let a of node.q)if(w.includes(a))label++;let width=node.q.length;b-=p>>width&1?2:1;p|=1<<width;node=node.children[label];if(!node)throw "no child"}let a=dict.get(m);if(node.mode!=='order'||node.support!==m||!a||a.k!==k||a.b!==b||a.paid!==p)throw "leaf mismatch";a.count++}
 function perm(w,k,m,i){if(i===w.length){visit(w,k,m);return}for(let j=i;j<w.length;j++){[w[i],w[j]]=[w[j],w[i]];perm(w,k,m,i+1);[w[i],w[j]]=[w[j],w[i]]}}
 for(let [m,a] of dict){let w=[];for(let i=0;i<=9;i++)if(m>>i&1)w.push(i);if(w.includes(w.length)||w.length!==a.k)throw "bad support";perm(w,a.k,m,0)}
 let fact=n=>{let a=1;for(let i=2;i<=n;i++)a*=i;return a};for(let a of dict.values()){if(a.count!==fact(a.k))throw "count";perLen[a.k]+=a.v}
 function internal(t){if(t.mode!=="Y")return 0;return 1+Object.values(t.children).reduce((a,b)=>a+internal(b),0)}
 return{all,count:dict.size,internal:internal(tree),perLength:perLen,total:perLen.reduce((s,x)=>s+x,0),counts:[...dict.values()].map(x=>[x.m,x.count])}}

const fs=require('fs'),p=__dirname;const rd=n=>JSON.parse(fs.readFileSync(p+'/'+n,'utf8'));const expected=Array.from({length:10},(_,k)=>rd('ALL-'+k+'-0.json').A.concat(rd('ALL-'+k+'-7.json').A));
console.log(JSON.stringify(replay(rd('TREE.json'),rd('LEAVES.json'))));