const C=["00000","11000","00011","01111"],D=["00000","10100","00011","10111"];
function inj(X,s){return new Set(X.map(x=>[...x].filter((_,i)=>s>>i&1).join(""))).size===X.length}
function cuts(X){return Array.from({length:32},(_,s)=>s).filter(s=>inj(X,s)&&inj(X,31^s))}
const d=[{t:2,e:[[0,1]],p:[1,1]},{t:4,e:[[0,1],[2,3]],p:[1,1,1,1]},{t:3,e:[[0,2]],p:[1,0,1]}];
const g=d.map(({t,e,p})=>{let sum=[0,0];for(let x=0;x<2**t;x++){let k=p.reduce((a,v,i)=>a+v*(x>>i&1),0)+2*e.reduce((a,[i,j])=>a+((x>>i&1)&(x>>j&1)),0);k%=4;if(k%2===0)sum[0]+=k===0?1:-1;else sum[1]+=k===1?1:-1;}
return {sum,num:sum.reduce((s,z)=>s+z*z,0),den:4**t}});
const c=cuts(C), dd=cuts(D);
if(!c.includes(13)||!dd.includes(9)||c.some(x=>dd.includes(x)))throw Error("bad cut");
if(g.some(({num,den},i)=>num*(i===1?4:2)!==den))throw Error("bad phase");

console.log({c,dd,g});
