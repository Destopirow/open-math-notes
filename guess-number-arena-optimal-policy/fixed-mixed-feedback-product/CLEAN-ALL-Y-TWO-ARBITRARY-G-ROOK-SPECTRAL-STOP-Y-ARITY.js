
function pop(m){return m.toString(2).replaceAll("0","").length;}let cap=Array(5).fill(0),win=[];
function gen(P,rem,q){if(P.length===9){for(let k=0;k<=4;k++){let a=new Set;for(let m=0;m<512;m++)if(pop(m)===k)a.add(P.reduce((z,x,i)=>z+((m>>i&1)?x:0),0));if(a.size>cap[k]){cap[k]=a.size;win[k]=P;}}return;}for(let j=q;j<=rem;j++)gen([...P,j],rem-j,j);}gen([],9,0);console.log(cap,win);
