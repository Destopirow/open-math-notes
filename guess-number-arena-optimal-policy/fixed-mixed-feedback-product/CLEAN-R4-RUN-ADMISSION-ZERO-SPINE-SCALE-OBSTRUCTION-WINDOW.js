let best=[0,null];function go(w,p){if(w.length===9){let s=new Set;
for(let i=0;i<6;i++){let a=w.slice(i,i+4);if(new Set(a).size!==4)continue;let d=[0,1,2,3,4].find(x=>!a.includes(x));s.add(d+a);s.add(a+d);}
if(s.size>best[0])best=[s.size,w];return;}
for(let d=0;d<Math.min(p+1,5);d++)go(w+d,Math.max(p,d+1));}go("",0);console.log(best);
