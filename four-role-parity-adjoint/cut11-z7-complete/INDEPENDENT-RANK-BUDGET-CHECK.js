function gate(types){
 let all=[];
 for(let T of types){let {n,r}=T,d0=(9-n)/2,tab=Object.entries(T.table).filter(([k,c])=>c>0).map(([k,c])=>[...k.split(',').map(Number),c]),maxCos=Math.min(6,1<<(7-r)),states=new Map;
 // Enumerate ordered-in-type multisets of nonempty possible population blocks, truncated shared cost.
 function go(start,a,b,c,num,active,comb){let k=[a,b,c].join(','),v=states.get(k);if(v===undefined||active>v)states.set(k,active);if(num===maxCos)return;for(let j=start;j<tab.length;j++){let [p,q,w]=tab[j];if(c+w>6||a+p>10||b+q>20)continue;go(j,a+p,b+q,c+w,num+1,active+(p>0?1:0),comb.concat([tab[j]]))}}
 go(0,0,0,0,0,0,[]);
 let hits=[];for(let p=0;p<=3;p++)for(let q=0;q<=10;q++)for(let m=0;m<=3-p;m++){let ke=(d0-1+p+q+2*m)/3;if(ke%1||ke<0||ke>3)continue;let a=10-2*p,b=20-2*q-m,need=Math.max(0,8-r-d0-p),budget=6-2*(p+m),max=-1;if(a<0||b<0)continue;for(let c=0;c<=budget;c++)max=Math.max(max,states.get([a,b,c].join(','))??-1);if(max<need)continue;
 let combos=[];function exact(start,x,y,c,num,active,comb){if(x===a&&y===b){if(active>=need)combos.push({cost:c,active,blocks:comb});return}if(num===maxCos)return;for(let j=start;j<tab.length;j++){let [p,q,w]=tab[j];if(c+w>budget||x+p>a||y+q>b)continue;exact(j,x+p,y+q,c+w,num+1,active+(p>0?1:0),comb.concat([tab[j]]))}}exact(0,0,0,0,0,0,[]);
 hits.push({p,q,m,ke,need,budget,max,combos})}
 all.push({n,r,c:T.c,t:T.t,hits});
 }return all}

const fs=require('fs'),read=n=>JSON.parse(fs.readFileSync(__dirname+'/'+n,'utf8'));
console.log(JSON.stringify(gate(read('ALPHA5-PINNED-INDEPENDENT-INPUT.json').concat(read('INDEPENDENT-TRADE-RESULTS.json')))));